/* Psotek Classroom: the server side of /classroom (all routes under /api/class/).
   Stage 1: teacher sign-in, students (add, edit, pause, archive, personal keys) and level assignment.

   Access rules, checked on every request:
   - Only the Google account whose email hashes to TEACHER_EMAIL_SHA256 is the teacher. Only the teacher sees all students.
   - A student signs in with Google (the email the teacher entered) or with the personal key the teacher gave them.
     A student's session only ever reads that student's own row, chosen by the session, never by anything in the request.
   - An archived student is signed out at once and cannot sign in. A paused student can still sign in.
   - The teacher's private notes are never sent to a student.
   No AI is called anywhere. */
import { verifyGoogle } from "./google.js";

const TEACHER_DAYS = 30, STUDENT_DAYS = 60;
const KEY_WINDOW = 15 * 60e3, KEY_TRIES = 8;
const KEY_ABC = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";   // no 0/O or 1/I, so keys are easy to read out
const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
const STATUSES = ["active", "paused", "archived"];

/* ---------- helpers ---------- */
const now = () => Date.now();
const json = (o, status = 200, headers = {}) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers } });
const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const sha256 = async s => b64u(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
const sha256hex = async s => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, "0")).join("");
const randomId = (n = 16) => b64u(crypto.getRandomValues(new Uint8Array(n)));
function cookie(req, name) { const m = (req.headers.get("cookie") || "").match(new RegExp("(?:^|;\\s*)" + name + "=([^;]+)")); return m ? m[1] : null; }
const COOKIE = "psotek_cl";
const sessionCookie = (token, maxAge) => `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;

const normEmail = e => String(e || "").trim().toLowerCase();
const okEmail = e => e.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const normKey = k => String(k || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
const keyHash = norm => sha256("psotek-class-key:" + norm);
function newKey() {   // 12 characters, about 60 bits, shown as ABCD-EFGH-JKLM
  const r = crypto.getRandomValues(new Uint8Array(12));
  const k = [...r].map(b => KEY_ABC[b % 32]).join("");
  return { norm: k, shown: k.match(/.{4}/g).join("-") };
}
const isTeacherEmail = async (email, env) => !!env.TEACHER_EMAIL_SHA256 && (await sha256hex(normEmail(email))) === env.TEACHER_EMAIL_SHA256;

class Bad extends Error { constructor(msg, status = 400) { super(msg); this.status = status; } }
const text = (v, max, name) => {
  if (v === undefined || v === null) return null;
  if (typeof v !== "string") throw new Bad(name + ": not text");
  const t = v.trim(); if (t.length > max) throw new Bad(name + ": too long (max " + max + ")");
  return t || null;
};

/* What each side may see of a student. The student never sees notes, payer or company. */
const forTeacher = s => ({ id: s.id, name: s.name, email: s.email, hasKey: !!s.key_hash, level: s.level, goal: s.goal, job: s.job, interests: s.interests,
  payer: s.payer, company: s.company, notes: s.notes, status: s.status, created: s.created, updated: s.updated, lastSeen: s.last_seen });
const forStudent = s => ({ name: s.name, level: s.level, goal: s.goal, status: s.status, syllabusSeen: !!s.syllabus_seen });

/* ---------- sessions ---------- */
async function startSession(env, role, student) {
  const token = randomId(32), days = role === "teacher" ? TEACHER_DAYS : STUDENT_DAYS;
  const stmts = [env.DB.prepare("INSERT INTO cl_sessions (token_hash, role, student_id, created, expires) VALUES (?,?,?,?,?)")
    .bind(await sha256(token), role, student ? student.id : null, now(), now() + days * 864e5)];
  if (student) stmts.push(env.DB.prepare("UPDATE cl_students SET last_seen = ? WHERE id = ?").bind(now(), student.id));
  await env.DB.batch(stmts);
  return json(role === "teacher" ? { role } : { role, student: forStudent(student) }, 200, { "set-cookie": sessionCookie(token, days * 86400) });
}
/* Who is asking. For a student, the row is read fresh on every request, so archiving takes effect at once. */
async function whoIs(req, env) {
  const t = cookie(req, COOKIE); if (!t) return null;
  const s = await env.DB.prepare("SELECT * FROM cl_sessions WHERE token_hash = ? AND expires > ?").bind(await sha256(t), now()).first();
  if (!s) return null;
  if (s.role === "teacher") return { role: "teacher" };
  const st = await env.DB.prepare("SELECT * FROM cl_students WHERE id = ?").bind(s.student_id).first();
  if (!st || st.status === "archived") return null;
  return { role: "student", student: st };
}

/* ---------- the API ---------- */
export async function classroomApi(req, env, url) {
  try { return await route(req, env, url); }
  catch (e) { if (e instanceof Bad) return json({ error: e.message }, e.status); throw e; }
}

async function route(req, env, url) {
  const p = url.pathname.slice("/api/class".length), m = req.method;
  if (m !== "GET" && req.headers.get("x-psotek") !== "1") return json({ error: "bad request" }, 400);   // blocks other sites posting here
  const body = async () => { if (m === "GET") return {}; const b = await req.json().catch(() => null); if (!b || typeof b !== "object" || Array.isArray(b)) throw new Bad("bad body"); return b; };

  /* --- open to everyone --- */
  if (p === "/config" && m === "GET") return json({ clientId: env.GOOGLE_CLIENT_ID || "" });

  if (p === "/login" && m === "POST") {   // Google: the teacher, or a student whose email the teacher entered
    const { credential } = await body();
    if (!credential || typeof credential !== "string" || credential.length > 8000) throw new Bad("no credential");
    const g = await verifyGoogle(credential, env); if (!g) return json({ error: "sign-in failed" }, 401);
    if (await isTeacherEmail(g.email, env)) return startSession(env, "teacher", null);
    const st = await env.DB.prepare("SELECT * FROM cl_students WHERE email = ?").bind(normEmail(g.email)).first();
    if (!st || st.status === "archived") return json({ error: "not a student" }, 403);
    return startSession(env, "student", st);
  }

  if (p === "/key-login" && m === "POST") {   // students without Google
    const ip = req.headers.get("cf-connecting-ip") || "?", ipH = await sha256("cl-ip:" + ip);
    const fails = await env.DB.prepare("SELECT COUNT(*) n FROM cl_key_fails WHERE ip_hash = ? AND at > ?").bind(ipH, now() - KEY_WINDOW).first();
    if ((fails?.n || 0) >= KEY_TRIES) return json({ error: "too many tries, wait 15 minutes" }, 429);
    const { key } = await body();
    const norm = normKey(key);
    const st = norm.length === 12 ? await env.DB.prepare("SELECT * FROM cl_students WHERE key_hash = ?").bind(await keyHash(norm)).first() : null;
    if (!st || st.status === "archived") { await env.DB.prepare("INSERT INTO cl_key_fails (ip_hash, at) VALUES (?,?)").bind(ipH, now()).run(); return json({ error: "wrong key" }, 401); }
    return startSession(env, "student", st);
  }

  /* --- signed in --- */
  const who = await whoIs(req, env);
  if (!who) return json({ error: "signed out" }, 401, { "set-cookie": sessionCookie("", 0) });

  if (p === "/logout" && m === "POST") {
    const t = cookie(req, COOKIE); if (t) await env.DB.prepare("DELETE FROM cl_sessions WHERE token_hash = ?").bind(await sha256(t)).run();
    return json({ ok: true }, 200, { "set-cookie": sessionCookie("", 0) });
  }
  if (p === "/me" && m === "GET") {
    if (who.role === "teacher") return json({ role: "teacher" });
    const lv = who.student.level ? await env.DB.prepare("SELECT code, name FROM cl_levels WHERE code = ?").bind(who.student.level).first() : null;
    return json({ role: "student", student: forStudent(who.student), level: lv });
  }

  /* --- teacher only from here on --- */
  if (who.role !== "teacher") return json({ error: "teacher only" }, 403);
  return teacherRoute(p, m, body, env, url);
}

async function teacherRoute(p, m, body, env, url) {
  if (p === "/levels" && m === "GET")
    return json({ levels: (await env.DB.prepare("SELECT code, name FROM cl_levels ORDER BY sort").all()).results });

  if (p === "/students" && m === "GET") {
    const status = url.searchParams.get("status");
    const q = STATUSES.includes(status)
      ? env.DB.prepare("SELECT * FROM cl_students WHERE status = ? ORDER BY name COLLATE NOCASE").bind(status)
      : env.DB.prepare("SELECT * FROM cl_students ORDER BY name COLLATE NOCASE");
    return json({ students: (await q.all()).results.map(forTeacher) });
  }

  if (p === "/students" && m === "POST") {
    const b = await body();
    const f = studentFields(b, true);
    const id = randomId(12), t = now();
    let key = null;
    if (b.issueKey === true || !f.email) key = newKey();   // a student with no Google email always gets a key
    try {
      await env.DB.prepare(`INSERT INTO cl_students (id, name, email, key_hash, level, goal, job, interests, payer, company, notes, status, created, updated)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,'active',?,?)`)
        .bind(id, f.name, f.email, key ? await keyHash(key.norm) : null, f.level, f.goal, f.job, f.interests, f.payer, f.company, f.notes, t, t).run();
    } catch (e) { if (/UNIQUE/i.test(String(e))) throw new Bad("another student already has this email", 409); throw e; }
    if (f.level) await assignCourse(env, id, f.level);
    const st = await env.DB.prepare("SELECT * FROM cl_students WHERE id = ?").bind(id).first();
    return json({ student: forTeacher(st), key: key ? key.shown : null }, 201);
  }

  const mm = p.match(/^\/students\/([A-Za-z0-9_-]{8,40})(\/key)?$/);
  if (mm) {
    const id = mm[1];
    const st = await env.DB.prepare("SELECT * FROM cl_students WHERE id = ?").bind(id).first();
    if (!st) return json({ error: "no such student" }, 404);

    if (!mm[2] && m === "GET") return json({ student: forTeacher(st) });

    if (!mm[2] && m === "PATCH") {   // edit, change level, pause, archive, bring back
      const b = await body();
      const f = studentFields(b, false);
      const sets = [], vals = [];
      for (const k of ["name", "email", "level", "goal", "job", "interests", "payer", "company", "notes"]) if (k in f) { sets.push(k + " = ?"); vals.push(f[k]); }
      if ("status" in b) { if (!STATUSES.includes(b.status)) throw new Bad("status: active, paused or archived"); sets.push("status = ?"); vals.push(b.status); }
      if ("email" in f && !f.email && !st.key_hash) throw new Bad("a student needs an email or a personal key");
      if (!sets.length) return json({ student: forTeacher(st) });
      sets.push("updated = ?"); vals.push(now());
      const stmts = [env.DB.prepare(`UPDATE cl_students SET ${sets.join(", ")} WHERE id = ?`).bind(...vals, id)];
      if (b.status === "archived" || ("email" in f && f.email !== st.email)) stmts.push(env.DB.prepare("DELETE FROM cl_sessions WHERE student_id = ?").bind(id));   // sign them out (sessions only, no student data)
      try { await env.DB.batch(stmts); }
      catch (e) { if (/UNIQUE/i.test(String(e))) throw new Bad("another student already has this email", 409); throw e; }
      if ("level" in f && f.level && f.level !== st.level) await assignCourse(env, id, f.level);
      return json({ student: forTeacher(await env.DB.prepare("SELECT * FROM cl_students WHERE id = ?").bind(id).first()) });
    }

    if (mm[2] && m === "POST") {   // a new personal key: the old one stops working and the student is signed out
      if (st.status === "archived") throw new Bad("bring the student back before giving a key");
      const key = newKey();
      await env.DB.batch([
        env.DB.prepare("UPDATE cl_students SET key_hash = ?, updated = ? WHERE id = ?").bind(await keyHash(key.norm), now(), id),
        env.DB.prepare("DELETE FROM cl_sessions WHERE student_id = ?").bind(id)]);
      return json({ key: key.shown });
    }
  }
  return json({ error: "not found" }, 404);
}

/* Validates the student form. On create, name is required. Only the fields sent are returned. */
function studentFields(b, create) {
  const f = {};
  if (create || "name" in b) { f.name = text(b.name, 80, "name"); if (!f.name) throw new Bad("name is required"); }
  if (create || "email" in b) { const e = normEmail(text(b.email, 200, "email")); if (e && !okEmail(e)) throw new Bad("email doesn't look right"); f.email = e || null; }
  if (create || "level" in b) { const l = b.level ? String(b.level).toUpperCase() : null; if (l && !LEVELS.includes(l)) throw new Bad("level: A1–C2"); f.level = l; }
  for (const [k, max] of [["goal", 300], ["job", 120], ["interests", 300], ["company", 120], ["notes", 4000]]) if (create || k in b) f[k] = text(b[k], max, k);
  if (create || "payer" in b) { const pay = b.payer || "self"; if (!["self", "company"].includes(pay)) throw new Bad("payer: self or company"); f.payer = pay; }
  if (f.payer === "self" && create) f.company = null;
  return f;
}

/* Level assignment: adds the level's library classes to the student's course, in library order, after anything already there.
   Classes already in the course (and classes already taught) are kept; nothing is removed. */
async function assignCourse(env, studentId, level) {
  const top = await env.DB.prepare("SELECT COALESCE(MAX(position), 0) p FROM cl_course WHERE student_id = ?").bind(studentId).first();
  const cls = (await env.DB.prepare(`SELECT id FROM cl_classes WHERE level = ? AND student_id IS NULL AND archived = 0
    AND id NOT IN (SELECT class_id FROM cl_course WHERE student_id = ?) ORDER BY sort, created`).bind(level, studentId).all()).results;
  if (!cls.length) return 0;
  await env.DB.batch(cls.map((c, i) => env.DB.prepare("INSERT INTO cl_course (student_id, class_id, position) VALUES (?,?,?)").bind(studentId, c.id, top.p + i + 1)));
  return cls.length;
}

/* Daily: forget expired sign-ins and old wrong-key records. (No student data is deleted here.) */
export async function classroomCleanup(env) {
  try {
    await env.DB.batch([
      env.DB.prepare("DELETE FROM cl_sessions WHERE expires < ?").bind(now()),
      env.DB.prepare("DELETE FROM cl_key_fails WHERE at < ?").bind(now() - KEY_WINDOW)]);
  } catch (e) { console.error("classroom cleanup", e); }   // e.g. before the classroom tables exist
}
