/* Psotek Classroom: the server side of /classroom (all routes under /api/class/).
   Stage 1: teacher sign-in, students (add, edit, pause, archive, personal keys) and level assignment.
   Stage 2: class library, a syllabus per level, each student's course (order, skips, extra classes),
            and the student's syllabus page ("Got it" on first sign-in).
   Stage 3: "taught today" (any date), and the student's Classes list with each class's materials.
   Stages 4+: homework, files, marking and the inbox live in classroom-work.js (same access rules).

   Access rules, checked on every request:
   - Only the Google account whose email hashes to TEACHER_EMAIL_SHA256 is the teacher. Only the teacher sees all students.
   - A student signs in with Google (the email the teacher entered) or with the personal key the teacher gave them.
     A student's session only ever reads that student's own row, chosen by the session, never by anything in the request.
   - An archived student is signed out at once and cannot sign in. A paused student can still sign in.
   - The teacher's private notes are never sent to a student.
   No AI is called anywhere. */
import { verifyGoogle } from "./google.js";
import { workRoute, removeOldRecordings } from "./classroom-work.js";
import { questionRoute, inboxReplies } from "./classroom-questions.js";
import { notifyRoute, makeNotify, sendReminders } from "./classroom-notify.js";
import { reportRoute } from "./classroom-report.js";
import { profileRoute } from "./classroom-profile.js";
import { statsRoute } from "./classroom-stats.js";
import { calendarRoute, feedRoute } from "./classroom-calendar.js";
import { exportRoute } from "./classroom-export.js";
import { registerRoute } from "./classroom-register.js";
import { myCourse } from "./classroom-syllabus.js";
import { readingRoute, removeOldRetellings } from "./classroom-reading.js";
import { pastRoute } from "./classroom-past.js";
import { practiceRoute } from "./classroom-practice.js";
import { parseSlides, classSlides, withoutAnswers, findExercise, exerciseProgress } from "./classroom-slides.js";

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

const parse = v => { try { return JSON.parse(v || "null"); } catch { return null; } };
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
export async function classroomApi(req, env, url, ctx) {
  try { return await route(req, env, url, ctx); }
  catch (e) { if (e instanceof Bad) return json({ error: e.message }, e.status); throw e; }
}

async function route(req, env, url, ctx) {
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

  /* --- a student's private calendar link (calendar apps can't sign in; the link's secret is the key) --- */
  const feed = await feedRoute(env, p, m);
  if (feed) return feed;

  /* --- signed in --- */
  const who = await whoIs(req, env);
  if (!who) return json({ error: "signed out" }, 401, { "set-cookie": sessionCookie("", 0) });

  if (p === "/logout" && m === "POST") {
    const t = cookie(req, COOKIE); if (t) await env.DB.prepare("DELETE FROM cl_sessions WHERE token_hash = ?").bind(await sha256(t)).run();
    return json({ ok: true }, 200, { "set-cookie": sessionCookie("", 0) });
  }
  if (p === "/me" && m === "GET") {
    if (who.role === "teacher") {   // with counts for the tabs: questions waiting and homework to mark
      const c = await env.DB.prepare(`SELECT (SELECT COUNT(DISTINCT student_id) FROM cl_messages WHERE from_teacher = 0 AND read_at IS NULL) q,
        (SELECT COUNT(*) FROM cl_homework WHERE status = 'submitted') h,
        (SELECT COUNT(*) FROM cl_retells WHERE fb_at IS NULL) l,
        (SELECT COUNT(*) FROM cl_practice_tries WHERE total IS NULL AND fb_at IS NULL) pr,
        (SELECT COUNT(*) FROM cl_lesson_requests q JOIN cl_students s ON s.id = q.student_id WHERE q.status = 'open' AND s.status != 'archived') r`).first();
      return json({ role: "teacher", questions: c?.q || 0, toMark: c?.h || 0, toListen: c?.l || 0, toPractice: c?.pr || 0, moves: c?.r || 0 });
    }
    const lv = who.student.level ? await env.DB.prepare("SELECT code, name FROM cl_levels WHERE code = ?").bind(who.student.level).first() : null;
    return json({ role: "student", student: forStudent(who.student), level: lv });
  }

  /* --- the student's own syllabus (stage 2). Always the student's own level, taken from the session. --- */
  if (who.role === "student" && p === "/my/syllabus" && m === "GET") {
    const s = who.student;
    const syl = s.level ? await env.DB.prepare("SELECT y.intro, y.topics, l.code, l.name FROM cl_levels l LEFT JOIN cl_syllabus y ON y.level = l.code WHERE l.code = ?").bind(s.level).first() : null;
    return json({ level: syl ? { code: syl.code, name: syl.name } : null, intro: syl?.intro || null, topics: syl?.topics ? JSON.parse(syl.topics) : [], seen: !!s.syllabus_seen,
      classes: await myCourse(env, s.id) });   // only this student's own course and the classes taught to them
  }
  if (who.role === "student" && p === "/my/syllabus/seen" && m === "POST") {
    if (!who.student.syllabus_seen) await env.DB.prepare("UPDATE cl_students SET syllabus_seen = ? WHERE id = ?").bind(now(), who.student.id).run();
    return json({ ok: true });
  }

  /* --- the student's own classes (stage 3): only classes the teacher marked as taught to this student --- */
  if (who.role === "student" && p === "/my/classes" && m === "GET") {
    const r = (await env.DB.prepare(`SELECT t.id, t.taught_on, c.title, c.topic FROM cl_taught t JOIN cl_classes c ON c.id = t.class_id
      WHERE t.student_id = ? ORDER BY t.taught_on DESC, t.created DESC`).bind(who.student.id).all()).results;
    return json({ classes: r.map(x => ({ id: x.id, date: x.taught_on, title: x.title, topic: x.topic })) });
  }
  if (who.role === "student" && m === "GET") {
    const mc = p.match(/^\/my\/classes\/([A-Za-z0-9_-]{8,40})$/);
    if (mc) {
      const x = await env.DB.prepare(`SELECT t.id, t.taught_on, c.title, c.topic, c.content, c.short_task, c.long_task, c.speaking_task FROM cl_taught t JOIN cl_classes c ON c.id = t.class_id
        WHERE t.id = ? AND t.student_id = ?`).bind(mc[1], who.student.id).first();
      if (!x) return json({ error: "not found" }, 404);   // someone else's, or not taught: the same answer either way
      const c = JSON.parse(x.content || "{}");
      const slides = classSlides(c, x.title, x.topic, { shortTask: parse(x.short_task), longTask: parse(x.long_task), speakingTask: parse(x.speaking_task) });
      const done = {};   // exercises this student has started: their answers, and the key for the questions already answered
      for (const r of (await env.DB.prepare("SELECT ex_id, answers FROM cl_class_answers WHERE taught_id = ?").bind(x.id).all()).results) {
        const ex = findExercise(slides, r.ex_id); if (!ex) continue;
        done[r.ex_id] = exerciseProgress(ex, JSON.parse(r.answers || "[]"));
      }
      if (c.video?.trueFalse) c.video.trueFalse = c.video.trueFalse.map(t => ({ statement: t.statement }));   // statements only, so it works as revision
      delete c.readingQuestions; delete c.slidesText;   // these hold answers
      return json({ class: { id: x.id, date: x.taught_on, title: x.title, topic: x.topic, content: c, slides: withoutAnswers(slides), done } });
    }
  }
  /* --- an in-class exercise: the student confirms, the answers are checked and saved, and only then shown. No second try. --- */
  if (who.role === "student" && m === "POST") {
    const mc = p.match(/^\/my\/classes\/([A-Za-z0-9_-]{8,40})\/check$/);
    if (mc) {
      const x = await env.DB.prepare(`SELECT t.id, c.title, c.topic, c.content, c.short_task, c.long_task, c.speaking_task FROM cl_taught t JOIN cl_classes c ON c.id = t.class_id
        WHERE t.id = ? AND t.student_id = ?`).bind(mc[1], who.student.id).first();
      if (!x) return json({ error: "not found" }, 404);
      const b = await body();
      const slides = classSlides(JSON.parse(x.content || "{}"), x.title, x.topic, { shortTask: parse(x.short_task), longTask: parse(x.long_task), speakingTask: parse(x.speaking_task) });
      const ex = findExercise(slides, String(b.ex || ""));
      if (!ex) throw new Bad("no such exercise", 404);
      const old = await env.DB.prepare("SELECT answers FROM cl_class_answers WHERE taught_id = ? AND ex_id = ?").bind(x.id, ex.id).first();
      if (old) { const answers = JSON.parse(old.answers || "[]"); return json({ already: true, ...exerciseProgress(ex, answers) }, 409); }
      if (b.answers !== undefined && !Array.isArray(b.answers)) throw new Bad("answers: not a list");
      if ((b.answers || []).length > ex.items.length) throw new Bad("answers: too many");
      const answers = ex.items.map((_, i) => text((b.answers || [])[i] ?? "", 2000, "answer " + (i + 1)) || "");
      if (!answers.some(Boolean)) throw new Bad("answer at least one question first");
      await env.DB.prepare("INSERT INTO cl_class_answers (taught_id, ex_id, student_id, answers, created) VALUES (?,?,?,?,?)")
        .bind(x.id, ex.id, who.student.id, JSON.stringify(answers), now()).run();
      return json(exerciseProgress(ex, answers), 201);
    }
    /* --- one question at a time (the quiz screen): the answer is saved first, then the student sees if it was right.
       An answered question can't be changed. "Don't know" saves an empty answer and shows the key. --- */
    const mq = p.match(/^\/my\/classes\/([A-Za-z0-9_-]{8,40})\/answer$/);
    if (mq) {
      const x = await env.DB.prepare(`SELECT t.id, c.title, c.topic, c.content, c.short_task, c.long_task, c.speaking_task FROM cl_taught t JOIN cl_classes c ON c.id = t.class_id
        WHERE t.id = ? AND t.student_id = ?`).bind(mq[1], who.student.id).first();
      if (!x) return json({ error: "not found" }, 404);
      const b = await body();
      const slides = classSlides(JSON.parse(x.content || "{}"), x.title, x.topic, { shortTask: parse(x.short_task), longTask: parse(x.long_task), speakingTask: parse(x.speaking_task) });
      const ex = findExercise(slides, String(b.ex || ""));
      if (!ex) throw new Bad("no such exercise", 404);
      const i = b.i;
      if (!Number.isInteger(i) || i < 0 || i >= ex.items.length) throw new Bad("no such question");
      const answer = b.dontKnow ? "" : text(b.answer ?? "", 2000, "answer") || "";
      if (!answer && !b.dontKnow) throw new Bad("answer the question first");
      await env.DB.prepare("INSERT OR IGNORE INTO cl_class_answers (taught_id, ex_id, student_id, answers, created) VALUES (?,?,?,?,?)")
        .bind(x.id, ex.id, who.student.id, JSON.stringify(ex.items.map(() => null)), now()).run();
      const path = "$[" + i + "]";   // only fills a question that is still empty, so two quick taps can't change an answer
      const u = await env.DB.prepare("UPDATE cl_class_answers SET answers = json_set(answers, ?, ?) WHERE taught_id = ? AND ex_id = ? AND json_type(answers, ?) = 'null'")
        .bind(path, answer, x.id, ex.id, path).run();
      const row = await env.DB.prepare("SELECT answers FROM cl_class_answers WHERE taught_id = ? AND ex_id = ?").bind(x.id, ex.id).first();
      const pr = exerciseProgress(ex, JSON.parse(row.answers || "[]"));
      const out = { ...pr, i, answer: pr.answers[i], correct: pr.results[i], keyAnswer: pr.key[i] };   // right/total = the score so far
      return json(u.meta.changes ? out : { already: true, ...out }, u.meta.changes ? 201 : 409);
    }
  }

  /* --- homework, files, inbox (stage 4+): classroom-work.js checks the role itself --- */
  const x = { req, env, url, ctx, p, m, who, body, json, Bad, text, list, now, randomId, inboxExtra: sid => inboxReplies(env, sid), notify: makeNotify(env, ctx) };
  /* --- notification settings and this device's phone notifications (stage 7), both roles --- */
  const nr = await notifyRoute(x);
  if (nr) return nr;
  /* --- the student's own profile (photo, bio, goals) and progress; the teacher can see a student's profile --- */
  const pr = await profileRoute(x);
  if (pr) return pr;
  /* --- numbers for the side panels (the student's own, or the whole classroom for the teacher) --- */
  const st = await statsRoute(x);
  if (st) return st;
  /* --- the lesson calendar: the student's own lessons, or booking and moving lessons for the teacher --- */
  const cal = await calendarRoute(x);
  if (cal) return cal;
  /* --- reading: stories, retellings and the teacher's corrections (before workRoute, which answers every other /files/ path) --- */
  const rd = await readingRoute(x);
  if (rd) return rd;
  /* --- previous classes and homework: older work the teacher uploads for one student (also before workRoute, for /files/p/) --- */
  const pa = await pastRoute(x);
  if (pa) return pa;
  /* --- practice: personal grammar, writing and speaking exercises for each student (also before workRoute, for /files/pt/) --- */
  const prc = await practiceRoute(x);
  if (prc) return prc;
  const work = await workRoute(x);
  if (work) return work;
  /* --- questions to the teacher (stage 6): classroom-questions.js checks the role itself --- */
  const q = await questionRoute(x);
  if (q) return q;
  /* --- progress report (stage 8): teacher only, checked inside --- */
  const rep = await reportRoute(x);
  if (rep) return rep;
  /* --- the register (present, late, absent; homework given and checked) and monthly reviews --- */
  const rg = await registerRoute(x);
  if (rg) return rg;
  /* --- the teacher's spreadsheets and backup: teacher only, checked inside --- */
  const ex = await exportRoute(x);
  if (ex) return ex;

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
  return libraryRoute(p, m, body, env, url);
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
export async function classroomReminders(env, ctx) {   // daily, late afternoon: homework due tomorrow
  try { await sendReminders(env, ctx); } catch (e) { console.error("reminders", e); }
}
export async function classroomCleanup(env) {
  try {
    await env.DB.batch([
      env.DB.prepare("DELETE FROM cl_sessions WHERE expires < ?").bind(now()),
      env.DB.prepare("DELETE FROM cl_key_fails WHERE at < ?").bind(now() - KEY_WINDOW)]);
  } catch (e) { console.error("classroom cleanup", e); }   // e.g. before the classroom tables exist
  try { await removeOldRecordings(env); } catch (e) { console.error("old recordings", e); }
  try { await removeOldRetellings(env); } catch (e) { console.error("old retellings", e); }
}

/* ======================= Stage 2: class library, syllabus, courses (teacher only) ======================= */

const ID_RE = "[A-Za-z0-9_-]{8,40}";
const list = (v, max, maxLen, name) => {   // an array of short texts
  if (v === undefined || v === null) return [];
  if (!Array.isArray(v)) throw new Bad(name + ": not a list");
  if (v.length > max) throw new Bad(name + ": too many (max " + max + ")");
  return v.map((x, i) => text(x, maxLen, name + " " + (i + 1))).filter(Boolean);
};
const rows = (v, max, keys, maxLen, name) => {   // an array of small objects with the given text fields
  if (v === undefined || v === null) return [];
  if (!Array.isArray(v)) throw new Bad(name + ": not a list");
  if (v.length > max) throw new Bad(name + ": too many (max " + max + ")");
  return v.map((x, i) => {
    if (!x || typeof x !== "object") throw new Bad(name + " " + (i + 1) + ": not right");
    const o = {}; for (const k of keys) o[k] = text(x[k], maxLen, name + " " + (i + 1) + " " + k);
    return o;
  }).filter(o => o[keys[0]]);
};
function videoUrl(v) {
  const u = text(v, 300, "video link"); if (!u) return null;
  let x; try { x = new URL(u); } catch { throw new Bad("video link doesn't look right"); }
  if (x.protocol !== "https:") throw new Bad("video link must start with https://");
  return x.href;
}
function task(v, name) {   // homework: instructions, questions (one per item, ___ marks a gap) and an optional writing task
  if (v === undefined || v === null) return null;
  if (typeof v !== "object" || Array.isArray(v)) throw new Bad(name + ": not right");
  const t = { instructions: text(v.instructions, 2000, name + " instructions"), questions: list(v.questions, 30, 500, name + " question"),
    writing: text(v.writing, 1000, name + " writing task"), minWords: null };
  /* answer key: one per question, same order; "" = no fixed answer; "a / b" = either is right. Students see it only after handing in. */
  if (v.answers !== undefined && v.answers !== null) {
    if (!Array.isArray(v.answers)) throw new Bad(name + " answers: not a list");
    if (v.answers.length > 30) throw new Bad(name + " answers: too many (max 30)");
    const a = v.answers.slice(0, t.questions.length).map((x, i) => text(x ?? "", 300, name + " answer " + (i + 1)) || "");
    while (a.length && !a[a.length - 1]) a.pop();
    if (a.length) t.answers = a;
  }
  if (v.minWords !== undefined && v.minWords !== null && v.minWords !== "") {
    const n = Number(v.minWords); if (!Number.isInteger(n) || n < 1 || n > 2000) throw new Bad(name + ": word count 1–2000"); t.minWords = n;
  }
  return (t.instructions || t.questions.length || t.writing) ? t : null;
}
/* The class form. Everything is plain text; lists are arrays. Nothing here is ever sent to an AI. */
function slidesText(v) {   // the class's own slides, in the text format (classroom-slides.js); checked here so mistakes show when saving
  const t = text(v, 60000, "slides"); if (!t) return null;
  const { slides, errors } = parseSlides(t);
  if (errors.length) throw new Bad("slides: " + errors.slice(0, 3).join("; "));
  if (!slides.length) return null;
  return t;
}
export function classFields(b, create) {
  const f = {};
  if (create || "title" in b) { f.title = text(b.title, 150, "title"); if (!f.title) throw new Bad("title is required"); }
  if (create || "topic" in b) f.topic = text(b.topic, 150, "topic");
  if (create || "level" in b) { const l = b.level ? String(b.level).toUpperCase() : null; if (l && !LEVELS.includes(l)) throw new Bad("level: A1–C2"); f.level = l; }
  if ("sort" in b) { const n = Number(b.sort); if (!Number.isInteger(n) || n < 0 || n > 9999) throw new Bad("order: a whole number"); f.sort = n; }
  if ("archived" in b) f.archived = b.archived ? 1 : 0;
  if (create || "content" in b) {
    const c = b.content || {};
    if (typeof c !== "object" || Array.isArray(c)) throw new Bad("content: not right");
    f.content = JSON.stringify({
      warmup: list(c.warmup, 10, 300, "warm-up question"),
      vocab: rows(c.vocab, 20, ["word", "meaning", "example"], 300, "word"),
      reading: { title: text(c.reading?.title, 150, "reading title"), text: text(c.reading?.text, 8000, "reading") },
      video: { url: videoUrl(c.video?.url), title: text(c.video?.title, 150, "video title"), trueFalse: rows(c.video?.trueFalse, 15, ["statement", "answer"], 300, "true/false"), discussion: list(c.video?.discussion, 10, 300, "video question") },
      speaking: list(c.speaking, 15, 500, "speaking task"),
      phrases: rows(c.phrases, 20, ["phrase", "meaning", "example"], 300, "phrase"),
      wrapup: text(c.wrapup, 1000, "wrap-up"),
      goals: list(c.goals, 6, 300, "goal"),
      readingQuestions: rows(c.readingQuestions, 10, ["question", "answer"], 500, "reading question"),
      slidesText: slidesText(c.slidesText),
    });
  }
  if (create || "shortTask" in b) f.short_task = JSON.stringify(task(b.shortTask, "short homework"));
  if (create || "longTask" in b) f.long_task = JSON.stringify(task(b.longTask, "long homework"));
  if (create || "speakingTask" in b) { const q = list(b.speakingTask?.questions, 5, 500, "speaking homework question"); f.speaking_task = JSON.stringify(q.length ? { questions: q } : null); }
  return f;
}
const classSummary = c => ({ id: c.id, level: c.level, studentId: c.student_id, sort: c.sort, title: c.title, topic: c.topic, archived: !!c.archived, updated: c.updated });
const classFull = c => { const o = { ...classSummary(c), content: JSON.parse(c.content || "{}"), shortTask: JSON.parse(c.short_task || "null"), longTask: JSON.parse(c.long_task || "null"), speakingTask: JSON.parse(c.speaking_task || "null") };
  o.slides = classSlides(o.content, o.title, o.topic, o);   // the teacher's view: answers included, for presenting
  return o; };

async function libraryRoute(p, m, body, env, url) {
  /* --- class library --- */
  if (p === "/classes" && m === "GET") {
    const lv = url.searchParams.get("level");
    const q = LEVELS.includes(lv)
      ? env.DB.prepare("SELECT * FROM cl_classes WHERE level = ? AND student_id IS NULL ORDER BY archived, sort, created").bind(lv)
      : env.DB.prepare("SELECT * FROM cl_classes WHERE student_id IS NULL ORDER BY level, archived, sort, created");
    const cardInfo = c => { let v = 0; try { v = (JSON.parse(c.content || "{}").vocab || []).length; } catch {}
      return { ...classSummary(c), vocab: v, tasks: [["short", c.short_task], ["long", c.long_task], ["speaking", c.speaking_task]].filter(([, t]) => t && t !== "null").map(([k]) => k).filter(Boolean) }; };
    return json({ classes: (await q.all()).results.map(cardInfo) });
  }
  if (p === "/classes" && m === "POST") {
    const b = await body(), f = classFields(b, true);
    let studentId = null;
    if (b.studentId) {   // an extra class made for one student only
      const st = await env.DB.prepare("SELECT id, level FROM cl_students WHERE id = ?").bind(String(b.studentId)).first();
      if (!st) throw new Bad("no such student", 404);
      studentId = st.id; if (!f.level) f.level = st.level;
    } else if (!f.level) throw new Bad("choose a level");
    if (f.sort === undefined) {
      const top = await env.DB.prepare("SELECT COALESCE(MAX(sort), 0) s FROM cl_classes WHERE level IS ? AND student_id IS NULL").bind(f.level).first();
      f.sort = studentId ? 0 : top.s + 1;
    }
    const id = randomId(12), t = now();
    await env.DB.prepare(`INSERT INTO cl_classes (id, level, student_id, sort, title, topic, content, short_task, long_task, speaking_task, archived, created, updated)
      VALUES (?,?,?,?,?,?,?,?,?,?,0,?,?)`).bind(id, f.level, studentId, f.sort, f.title, f.topic, f.content, f.short_task, f.long_task, f.speaking_task, t, t).run();
    /* add it to the course of the student it's for, or of every current student at that level */
    const targets = studentId ? [{ id: studentId }]
      : (await env.DB.prepare("SELECT id FROM cl_students WHERE level = ? AND status != 'archived'").bind(f.level).all()).results;
    if (targets.length) await env.DB.batch(targets.map(s => env.DB.prepare(
      "INSERT OR IGNORE INTO cl_course (student_id, class_id, position) VALUES (?, ?, (SELECT COALESCE(MAX(position), 0) + 1 FROM cl_course WHERE student_id = ?))").bind(s.id, id, s.id)));
    return json({ class: classFull(await env.DB.prepare("SELECT * FROM cl_classes WHERE id = ?").bind(id).first()) }, 201);
  }
  let mm = p.match(new RegExp(`^/classes/(${ID_RE})$`));
  if (mm) {
    const c = await env.DB.prepare("SELECT * FROM cl_classes WHERE id = ?").bind(mm[1]).first();
    if (!c) return json({ error: "no such class" }, 404);
    if (m === "GET") return json({ class: classFull(c) });
    if (m === "PATCH") {   // edit, reorder (sort) or archive. Archived classes stay in courses where they were taught; nothing is deleted.
      const b = await body(), f = classFields(b, false);
      if ("level" in f && c.student_id) delete f.level;
      const keys = Object.keys(f); if (!keys.length) return json({ class: classFull(c) });
      await env.DB.prepare(`UPDATE cl_classes SET ${keys.map(k => k + " = ?").join(", ")}, updated = ? WHERE id = ?`).bind(...keys.map(k => f[k]), now(), c.id).run();
      return json({ class: classFull(await env.DB.prepare("SELECT * FROM cl_classes WHERE id = ?").bind(c.id).first()) });
    }
  }

  /* --- syllabus per level --- */
  mm = p.match(/^\/syllabus\/(A1|A2|B1|B2|C1|C2)$/);
  if (mm) {
    if (m === "GET") {
      const y = await env.DB.prepare("SELECT * FROM cl_syllabus WHERE level = ?").bind(mm[1]).first();
      return json({ level: mm[1], intro: y?.intro || null, topics: y ? JSON.parse(y.topics) : [], updated: y?.updated || null });
    }
    if (m === "PUT") {
      const b = await body();
      const intro = text(b.intro, 3000, "introduction"), topics = rows(b.topics, 40, ["title", "summary"], 500, "topic");
      await env.DB.prepare("INSERT INTO cl_syllabus (level, intro, topics, updated) VALUES (?,?,?,?) ON CONFLICT(level) DO UPDATE SET intro = excluded.intro, topics = excluded.topics, updated = excluded.updated")
        .bind(mm[1], intro, JSON.stringify(topics), now()).run();
      return json({ level: mm[1], intro, topics });
    }
  }

  /* --- one student's course --- */
  mm = p.match(new RegExp(`^/students/(${ID_RE})/course(/sync)?$`));
  if (mm) {
    const st = await env.DB.prepare("SELECT id, level FROM cl_students WHERE id = ?").bind(mm[1]).first();
    if (!st) return json({ error: "no such student" }, 404);
    const course = async () => (await env.DB.prepare(`SELECT c.id, c.title, c.topic, c.level, c.student_id, c.archived, k.position, k.skipped,
      (c.short_task IS NOT NULL AND c.short_task != 'null') hs, (c.long_task IS NOT NULL AND c.long_task != 'null') hl, (c.speaking_task IS NOT NULL AND c.speaking_task != 'null') hp,
      (SELECT json_group_array(json_object('id', t.id, 'date', t.taught_on)) FROM (SELECT id, taught_on FROM cl_taught WHERE student_id = k.student_id AND class_id = c.id ORDER BY taught_on) t) taught
      FROM cl_course k JOIN cl_classes c ON c.id = k.class_id WHERE k.student_id = ? ORDER BY k.position`).bind(st.id).all()).results
      .map(r => ({ id: r.id, title: r.title, topic: r.topic, level: r.level, extra: !!r.student_id, archived: !!r.archived, skipped: !!r.skipped, taught: JSON.parse(r.taught || "[]"),
        homework: [r.hs && "short", r.hl && "long", r.hp && "speaking"].filter(Boolean) }));
    if (!mm[2] && m === "GET") return json({ course: await course() });
    if (mm[2] && m === "POST") { const added = st.level ? await assignCourse(env, st.id, st.level) : 0; return json({ added, course: await course() }); }
    if (!mm[2] && m === "PUT") {   // new order and skips: the list must hold exactly the classes already in the course
      const b = await body();
      if (!Array.isArray(b.items) || b.items.length > 500) throw new Bad("items: a list");
      const have = new Set((await env.DB.prepare("SELECT class_id FROM cl_course WHERE student_id = ?").bind(st.id).all()).results.map(r => r.class_id));
      const ids = b.items.map(i => String(i?.id || ""));
      if (ids.length !== have.size || new Set(ids).size !== ids.length || !ids.every(id => have.has(id))) throw new Bad("the course changed, reload and try again", 409);
      if (ids.length) await env.DB.batch(b.items.map((it, i) => env.DB.prepare("UPDATE cl_course SET position = ?, skipped = ? WHERE student_id = ? AND class_id = ?").bind(i + 1, it.skipped ? 1 : 0, st.id, String(it.id))));
      return json({ course: await course() });
    }
  }
  /* --- "taught today" (stage 3) --- */
  mm = p.match(new RegExp(`^/students/(${ID_RE})/taught$`));
  if (mm && m === "POST") {
    const st = await env.DB.prepare("SELECT id, status FROM cl_students WHERE id = ?").bind(mm[1]).first();
    if (!st) return json({ error: "no such student" }, 404);
    if (st.status === "archived") throw new Bad("bring the student back first");
    const b = await body();
    const date = String(b.date || "");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || isNaN(Date.parse(date + "T00:00:00Z")) || new Date(date + "T00:00:00Z").toISOString().slice(0, 10) !== date) throw new Bad("date: YYYY-MM-DD");
    if (Date.parse(date + "T00:00:00Z") > now() + 2 * 864e5) throw new Bad("that date is in the future");
    const c = await env.DB.prepare("SELECT id, student_id FROM cl_classes WHERE id = ?").bind(String(b.classId || "")).first();
    if (!c || (c.student_id && c.student_id !== st.id)) throw new Bad("no such class", 404);   // another student's extra class can't be given
    const dup = await env.DB.prepare("SELECT id FROM cl_taught WHERE student_id = ? AND class_id = ? AND taught_on = ?").bind(st.id, c.id, date).first();
    if (dup) return json({ taught: { id: dup.id, date } });
    const id = randomId(12);
    await env.DB.batch([
      env.DB.prepare("INSERT INTO cl_taught (id, student_id, class_id, taught_on, created) VALUES (?,?,?,?,?)").bind(id, st.id, c.id, date, now()),
      env.DB.prepare("INSERT OR IGNORE INTO cl_course (student_id, class_id, position) VALUES (?, ?, (SELECT COALESCE(MAX(position), 0) + 1 FROM cl_course WHERE student_id = ?))").bind(st.id, c.id, st.id)]);
    return json({ taught: { id, date } }, 201);
  }
  mm = p.match(new RegExp(`^/taught/(${ID_RE})$`));
  if (mm && m === "DELETE") {   // undo a "taught" ticked by mistake (the class itself and the course stay)
    const [, r] = await env.DB.batch([env.DB.prepare("DELETE FROM cl_class_answers WHERE taught_id = ?").bind(mm[1]), env.DB.prepare("DELETE FROM cl_taught WHERE id = ?").bind(mm[1])]);
    return r.meta.changes ? json({ ok: true }) : json({ error: "not found" }, 404);
  }
  return json({ error: "not found" }, 404);
}
