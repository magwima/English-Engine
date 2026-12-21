/* Psotek Classroom: Practice. Personal exercises for one student, in three kinds:
   - grammar:  a short quiz, checked here (the answers never reach the page before the student answers)
   - writing:  a task the student writes and sends; the teacher sends corrections
   - speaking: a task the student talks about on their own and records; the teacher listens and sends corrections
   The ready-made exercises for each student live in content/practice/<name>.mjs and are added once (see seedPractice).
   Routes (under /api/class):
     student: GET /my/practice, GET /my/practice/:id, POST /my/practice/:id/try (grammar/writing: JSON; speaking: form with "audio")
     teacher: GET /students/:id/practice, GET /practice/waiting, GET /practice/tries/:id, POST /practice/tries/:id/feedback (form: comment, audio)
              PATCH /practice/:id {archived}
     both:    GET /files/pt/:tryId (the recording), GET /files/ptf/:tryId (the teacher's voice note) */
import { takeAudio } from "./classroom-reading.js";
import * as P_ALEXANDRA from "../content/practice/alexandra.mjs";
import * as P_JUSTYNA from "../content/practice/justyna.mjs";
import * as P_MICHAL from "../content/practice/michal.mjs";
import * as P_AGNIESZKA from "../content/practice/agnieszka.mjs";
import * as P_DOROTA from "../content/practice/dorota.mjs";
import * as P_ADRIAN from "../content/practice/adrian.mjs";

const SETS = [P_ALEXANDRA, P_JUSTYNA, P_MICHAL, P_AGNIESZKA, P_DOROTA, P_ADRIAN];
const ID = "([A-Za-z0-9_-]{8,40})";
const KINDS = ["grammar", "writing", "speaking"];
const parse = s => { try { return JSON.parse(s || "null"); } catch { return null; } };
/* how a typed answer is compared: case, extra spaces, curly quotes and a final full stop don't matter */
const norm = s => String(s ?? "").toLowerCase().replace(/[’‘`]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim().replace(/[.!]+$/, "");
const words = t => (String(t || "").trim().match(/\S+/g) || []).length;

/* ---------- the ready-made exercises: added once per exercise id, only for students who exist ---------- */
let seeded = false;
export async function seedPractice(env) {
  if (seeded || !env.DB) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS cl_seeded (id TEXT PRIMARY KEY, at INTEGER NOT NULL)").run();
  const have = new Set((await env.DB.prepare("SELECT id FROM cl_seeded WHERE id LIKE 'pr-%'").all()).results.map(r => r.id));
  const students = new Set((await env.DB.prepare("SELECT id FROM cl_students").all()).results.map(r => r.id));
  const t = Date.now(), stmts = [];
  for (const { studentId, items } of SETS) {
    if (!students.has(studentId)) continue;
    items.forEach((it, i) => {
      if (have.has(it.id)) return;
      stmts.push(env.DB.prepare(`INSERT OR IGNORE INTO cl_practice (id, student_id, kind, sort, title, intro, content, archived, created, updated)
        VALUES (?,?,?,?,?,?,?,0,?,?)`).bind(it.id, studentId, it.kind, i + 1, it.title, it.intro || null, JSON.stringify(it.content), t, t));
      stmts.push(env.DB.prepare("INSERT OR IGNORE INTO cl_seeded (id, at) VALUES (?,?)").bind(it.id, t));
    });
  }
  for (let i = 0; i < stmts.length; i += 50) await env.DB.batch(stmts.slice(i, i + 50));
  seeded = true;
}

/* what the page may see of an exercise: for grammar, the questions without the answers */
function forPage(it) {
  const c = parse(it.content) || {};
  const out = { id: it.id, kind: it.kind, title: it.title, intro: it.intro || "", sort: it.sort, archived: !!it.archived };
  if (it.kind === "grammar") out.items = (c.items || []).map(q => ({ q: q.q, options: q.options || null, hint: q.hint || null }));
  else out.task = { prompt: c.prompt || "", points: c.points || [], phrases: c.phrases || [], min: c.min || null, max: c.max || null, seconds: c.seconds || null, model: null };
  return out;
}
const tryOut = r => ({ id: r.id, practiceId: r.practice_id, created: r.created, score: r.score, total: r.total,
  text: r.text || null, hasAudio: !!r.audio_key, feedback: r.fb_at ? { comment: r.fb_comment || "", hasAudio: !!r.fb_audio_key, at: r.fb_at } : null });
function check(it, answers) {
  const c = parse(it.content) || {}, items = c.items || [];
  const res = items.map((q, i) => {
    const a = Array.isArray(answers) ? answers[i] : null;
    const right = q.options ? Number(a) === q.answer : (Array.isArray(q.answer) ? q.answer : [q.answer]).some(x => norm(x) === norm(a));
    return { ok: right, answer: q.options ? q.options[q.answer] : (Array.isArray(q.answer) ? q.answer[0] : q.answer), why: q.why || "" };
  });
  return { results: res, score: res.filter(r => r.ok).length, total: res.length };
}

export async function practiceRoute(x) {
  const { p, m, env, who, json, Bad } = x;
  if (p.startsWith("/files/pt/") || p.startsWith("/files/ptf/")) return serve(x);
  if (who.role === "student" && (p === "/my/practice" || p.startsWith("/my/practice/"))) return student(x);
  if (who.role === "teacher" && (p.startsWith("/practice/") || /^\/students\/[A-Za-z0-9_-]{8,40}\/practice$/.test(p))) return teacher(x);
  return null;
}

/* ---------- student ---------- */
async function student(x) {
  const { p, m, env, who, json, Bad } = x, st = who.student;
  try { await seedPractice(env); } catch (e) { console.log("practice seed: " + e.message); }
  if (p === "/my/practice" && m === "GET") {
    const rows = (await env.DB.prepare(`SELECT q.*, (SELECT COUNT(*) FROM cl_practice_tries t WHERE t.practice_id = q.id) tries,
        (SELECT MAX(score * 100 / MAX(total, 1)) FROM cl_practice_tries t WHERE t.practice_id = q.id AND t.total > 0) best,
        (SELECT COUNT(*) FROM cl_practice_tries t WHERE t.practice_id = q.id AND t.total IS NULL AND t.fb_at IS NULL) waiting,
        (SELECT MAX(fb_at) FROM cl_practice_tries t WHERE t.practice_id = q.id) checked
      FROM cl_practice q WHERE q.student_id = ? AND q.archived = 0 ORDER BY q.kind, q.sort, q.created`).bind(st.id).all()).results;
    return json({ practice: rows.map(r => ({ id: r.id, kind: r.kind, title: r.title, intro: r.intro || "", tries: r.tries, best: r.best ?? null,
      waiting: r.waiting, checked: r.checked || null, count: r.kind === "grammar" ? ((parse(r.content) || {}).items || []).length : null })) });
  }
  const mm = p.match(new RegExp(`^/my/practice/${ID}(/try)?$`));
  if (!mm) return json({ error: "not found" }, 404);
  const it = await env.DB.prepare("SELECT * FROM cl_practice WHERE id = ? AND student_id = ? AND archived = 0").bind(mm[1], st.id).first();
  if (!it) return json({ error: "not found" }, 404);
  if (!mm[2] && m === "GET") {
    const tries = (await env.DB.prepare("SELECT * FROM cl_practice_tries WHERE practice_id = ? ORDER BY created DESC LIMIT 20").bind(it.id).all()).results;
    return json({ practice: forPage(it), tries: tries.map(tryOut) });
  }
  if (mm[2] && m === "POST") {
    if (st.status !== "active") throw new Bad("your lessons are paused, so practice can't be sent now");
    const id = x.randomId(12), t = x.now();
    if (it.kind === "grammar") {
      const b = await x.body();
      if (!Array.isArray(b.answers)) throw new Bad("answers: a list");
      const r = check(it, b.answers.slice(0, 100).map(a => a === null || a === undefined ? null : String(a).slice(0, 200)));
      await env.DB.prepare("INSERT INTO cl_practice_tries (id, practice_id, student_id, text, score, total, created) VALUES (?,?,?,?,?,?,?)")
        .bind(id, it.id, st.id, JSON.stringify(b.answers.slice(0, 100)), r.score, r.total, t).run();
      return json({ ...r, tryId: id }, 201);
    }
    const waiting = await env.DB.prepare("SELECT COUNT(*) n FROM cl_practice_tries WHERE practice_id = ? AND fb_at IS NULL").bind(it.id).first();
    if (waiting.n >= 3) throw new Bad("you've sent 3 answers to this task already: wait for your teacher's corrections");
    if (it.kind === "writing") {
      const b = await x.body(), text = String(b.text || "").replace(/\r\n/g, "\n").trim();
      if (words(text) < 20) throw new Bad("write a little more first (at least 20 words)");
      if (text.length > 12000) throw new Bad("that's too long (about 2,000 words at most)");
      await env.DB.prepare("INSERT INTO cl_practice_tries (id, practice_id, student_id, text, created) VALUES (?,?,?,?,?)").bind(id, it.id, st.id, text, t).run();
    } else {
      let form; try { form = await x.req.formData(); } catch { throw new Bad("bad form"); }
      const f = form.get("audio"), type = takeAudio(f, Bad, "the recording");
      if (!type) throw new Bad("record yourself first");
      if (!env.FILES) throw new Bad("file storage isn't set up yet", 503);
      const key = `practice/${st.id}/${id}`;
      await env.FILES.put(key, f.stream(), { httpMetadata: { contentType: type } });
      await env.DB.prepare("INSERT INTO cl_practice_tries (id, practice_id, student_id, audio_key, audio_type, audio_size, created) VALUES (?,?,?,?,?,?,?)")
        .bind(id, it.id, st.id, key, type, f.size, t).run();
    }
    await x.notify?.("teacher", "practised", { student: st.name, title: it.title, kind: it.kind, tryId: id });
    return json({ ok: true, tryId: id }, 201);
  }
  return json({ error: "not found" }, 404);
}

/* ---------- teacher ---------- */
async function teacher(x) {
  const { p, m, env, json, Bad } = x;
  let mm = p.match(new RegExp(`^/students/${ID}/practice$`));
  if (mm && m === "GET") {
    try { await seedPractice(env); } catch (e) { console.log("practice seed: " + e.message); }
    const [items, tries] = await env.DB.batch([
      env.DB.prepare("SELECT * FROM cl_practice WHERE student_id = ? ORDER BY archived, kind, sort, created").bind(mm[1]),
      env.DB.prepare("SELECT * FROM cl_practice_tries WHERE student_id = ? ORDER BY created DESC").bind(mm[1])]);
    const by = {}; for (const t of tries.results) (by[t.practice_id] = by[t.practice_id] || []).push(tryOut(t));
    return json({ practice: items.results.map(it => ({ ...forPage(it), tries: by[it.id] || [] })) });
  }
  if (p === "/practice/waiting" && m === "GET") {
    const r = (await env.DB.prepare(`SELECT t.id, t.created, q.kind, q.title, s.name student, s.id studentId FROM cl_practice_tries t
      JOIN cl_practice q ON q.id = t.practice_id JOIN cl_students s ON s.id = t.student_id
      WHERE t.total IS NULL AND t.fb_at IS NULL ORDER BY t.created`).all()).results;
    return json({ waiting: r });
  }
  mm = p.match(new RegExp(`^/practice/${ID}$`));
  if (mm && m === "PATCH") {
    const b = await x.body();
    if (!("archived" in b)) throw new Bad("nothing to change");
    await env.DB.prepare("UPDATE cl_practice SET archived = ?, updated = ? WHERE id = ?").bind(b.archived ? 1 : 0, x.now(), mm[1]).run();
    return json({ ok: true });
  }
  mm = p.match(new RegExp(`^/practice/tries/${ID}(/feedback)?$`));
  if (!mm) return json({ error: "not found" }, 404);
  const t = await env.DB.prepare(`SELECT t.*, q.kind, q.title, q.content, s.name student FROM cl_practice_tries t
    JOIN cl_practice q ON q.id = t.practice_id JOIN cl_students s ON s.id = t.student_id WHERE t.id = ?`).bind(mm[1]).first();
  if (!t) return json({ error: "not found" }, 404);
  if (!mm[2] && m === "GET") {
    const c = parse(t.content) || {};
    return json({ try: { ...tryOut(t), kind: t.kind, title: t.title, student: t.student, studentId: t.student_id,
      task: { prompt: c.prompt || "", points: c.points || [], phrases: c.phrases || [], min: c.min || null, max: c.max || null } } });
  }
  if (mm[2] && m === "POST") {
    if (t.kind === "grammar") throw new Bad("grammar practice is checked automatically");
    let form; try { form = await x.req.formData(); } catch { throw new Bad("bad form"); }
    const comment = String(form.get("comment") || "").trim().slice(0, 8000);
    const vn = form.get("audio"), type = takeAudio(vn, Bad, "the voice note");
    if (!comment && !type) throw new Bad("write a correction or record a voice note");
    let key = t.fb_audio_key;
    if (type) {
      if (!env.FILES) throw new Bad("file storage isn't set up yet", 503);
      key = `practicefb/${t.student_id}/${t.id}`;
      await env.FILES.put(key, vn.stream(), { httpMetadata: { contentType: type } });
    }
    await env.DB.prepare("UPDATE cl_practice_tries SET fb_comment = ?, fb_audio_key = ?, fb_audio_type = ?, fb_at = ? WHERE id = ?")
      .bind(comment || null, key || null, type || t.fb_audio_type || null, x.now(), t.id).run();
    await x.notify?.(t.student_id, "practiceChecked", { title: t.title, practiceId: t.practice_id });
    return json({ ok: true });
  }
  return json({ error: "not found" }, 404);
}

/* ---------- the recordings: the teacher, or the student they belong to ---------- */
async function serve(x) {
  const { p, m, env, who, json } = x;
  const mm = p.match(new RegExp(`^/files/(pt|ptf)/${ID}$`));
  if (m !== "GET" || !mm) return json({ error: "not found" }, 404);
  const t = await env.DB.prepare("SELECT * FROM cl_practice_tries WHERE id = ?").bind(mm[2]).first();
  if (!t || (who.role !== "teacher" && who.student?.id !== t.student_id)) return json({ error: "not found" }, 404);
  const key = mm[1] === "pt" ? t.audio_key : t.fb_audio_key, type = mm[1] === "pt" ? t.audio_type : t.fb_audio_type;
  if (!key || !env.FILES) return json({ error: "not found" }, 404);
  const obj = await env.FILES.get(key);
  if (!obj) return json({ error: "this recording is no longer kept" }, 410);
  return new Response(obj.body, { headers: { "content-type": type || "audio/webm", "cache-control": "private, no-store", "x-content-type-options": "nosniff" } });
}
