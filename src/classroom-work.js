/* Psotek Classroom: the work students do and the teacher's replies to it.
   Stage 4: homework (assign, online answers, uploads, marking queue, feedback, inbox).
   Stage 5: speaking homework (one recording per question) and the teacher's voice-note feedback.
   Every route checks who is asking: a student only ever reaches their own homework, submissions, files and inbox,
   always looked up by the student id from the session. Files live in R2 (binding FILES), never in the database. */

const KINDS = ["short", "long", "speaking"];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const MB = 1024 * 1024;
const FILE_MAX = 10 * MB;
/* What students may upload, and how it's served back. Anything else is refused. */
const FILE_TYPES = {
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
  "application/vnd.oasis.opendocument.text": "odt",
  "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/heic": "heic", "image/heif": "heif",
};
/* Recordings made in the browser (MediaRecorder): Chrome/Android give webm or ogg, iPhone gives mp4. */
const AUDIO_MAX = 8 * MB;
const AUDIO_TYPES = ["audio/webm", "audio/ogg", "audio/mp4", "audio/mpeg", "audio/aac", "audio/x-m4a", "audio/wav"];
const audioType = f => { const t = String(f.type || "").split(";")[0].trim().toLowerCase(); return t === "video/webm" ? "audio/webm" : t === "video/mp4" ? "audio/mp4" : t; };
function takeAudio(f, Bad, what) {
  if (!f || typeof f !== "object" || !f.size) return null;
  const type = audioType(f);
  if (!AUDIO_TYPES.includes(type)) throw new Bad(`${what}: this kind of recording can't be used`);
  if (f.size > AUDIO_MAX) throw new Bad(`${what} is too long (max 8 MB, about 8 minutes)`);
  return type;
}
const EXT_TYPES = Object.fromEntries(Object.entries(FILE_TYPES).map(([t, e]) => [e, t]));
EXT_TYPES.jpeg = "image/jpeg";

const validDate = s => { if (!DATE_RE.test(s)) return false; const d = new Date(s + "T00:00:00Z"); return !isNaN(d) && d.toISOString().slice(0, 10) === s; };
const safeName = n => String(n || "file").replace(/[^\p{L}\p{N}._ -]/gu, "_").slice(0, 120) || "file";
const parse = s => { try { return JSON.parse(s || "null"); } catch { return null; } };

/* Returns a Response when the path belongs to this module, otherwise null. */
export async function workRoute(x) {
  const { p, m, who } = x;
  if (who.role === "student") {
    if (p === "/my/homework" || p.startsWith("/my/homework/") || p === "/my/inbox") return studentWork(x);
  } else if (who.role === "teacher") {
    if (/^\/students\/[A-Za-z0-9_-]{8,40}\/homework$/.test(p) || p === "/queue" || p.startsWith("/homework/")) return teacherWork(x);
  }
  if (p.startsWith("/files/")) return serveFile(x);
  return null;
}

/* ---------- helpers ---------- */
async function classTask(env, classId, kind) {
  const c = await env.DB.prepare("SELECT title, short_task, long_task, speaking_task FROM cl_classes WHERE id = ?").bind(classId).first();
  if (!c) return { title: null, task: null };
  return { title: c.title, task: parse(kind === "short" ? c.short_task : kind === "long" ? c.long_task : c.speaking_task) };
}
const subOut = s => s && ({ id: s.id, created: s.created, ...(parse(s.answers) || {}) });   // answers, writing, file {name,type,size}, audio [{i,type,size}], audioGone after old recordings are removed
const fbOut = f => ({ id: f.id, score: f.score, verdict: f.verdict, comment: f.comment, hasAudio: !!f.audio_key, created: f.created });

/* ---------- student ---------- */
async function studentWork(x) {
  const { p, m, env, who, json, Bad } = x;
  const sid = who.student.id;

  if (p === "/my/homework" && m === "GET") {
    const r = (await env.DB.prepare(`SELECT h.id, h.kind, h.due_on, h.status, h.created, c.title,
        (SELECT verdict FROM cl_feedback f WHERE f.homework_id = h.id ORDER BY f.created DESC LIMIT 1) verdict
      FROM cl_homework h LEFT JOIN cl_classes c ON c.id = h.class_id WHERE h.student_id = ?
      ORDER BY CASE h.status WHEN 'todo' THEN 0 WHEN 'submitted' THEN 1 ELSE 2 END, h.due_on, h.created DESC`).bind(sid).all()).results;
    return json({ homework: r.map(h => ({ id: h.id, kind: h.kind, due: h.due_on, status: h.status, title: h.title, tryAgain: h.verdict === "try_again" })) });
  }

  if (p === "/my/inbox" && m === "GET") {
    const fb = (await env.DB.prepare(`SELECT f.*, h.kind, h.id hid, c.title FROM cl_feedback f JOIN cl_homework h ON h.id = f.homework_id
      LEFT JOIN cl_classes c ON c.id = h.class_id WHERE f.student_id = ? ORDER BY f.created DESC LIMIT 100`).bind(sid).all()).results;
    const items = fb.map(f => ({ type: "feedback", homeworkId: f.hid, kind: f.kind, title: f.title, ...fbOut(f) }));
    if (x.inboxExtra) items.push(...await x.inboxExtra(sid));   // later stages add teacher replies to questions
    items.sort((a, b) => b.created - a.created);
    return json({ inbox: items });
  }

  const mm = p.match(/^\/my\/homework\/([A-Za-z0-9_-]{8,40})(\/submit)?$/);
  if (!mm) return json({ error: "not found" }, 404);
  const h = await env.DB.prepare("SELECT * FROM cl_homework WHERE id = ? AND student_id = ?").bind(mm[1], sid).first();
  if (!h) return json({ error: "not found" }, 404);   // someone else's, or none: the same answer

  if (!mm[2] && m === "GET") {
    const { title, task } = await classTask(env, h.class_id, h.kind);
    const sub = await env.DB.prepare("SELECT * FROM cl_submissions WHERE homework_id = ? ORDER BY created DESC LIMIT 1").bind(h.id).first();
    const fb = (await env.DB.prepare("SELECT * FROM cl_feedback WHERE homework_id = ? ORDER BY created DESC").bind(h.id).all()).results;
    return json({ homework: { id: h.id, kind: h.kind, due: h.due_on, status: h.status, title, task, submission: subOut(sub), feedback: fb.map(fbOut) } });
  }

  if (mm[2] && m === "POST") {
    const last = await env.DB.prepare("SELECT verdict FROM cl_feedback WHERE homework_id = ? ORDER BY created DESC LIMIT 1").bind(h.id).first();
    if (h.status === "marked" && last?.verdict !== "try_again") throw new Bad("this homework is already marked");
    if (who.student.status !== "active") throw new Bad("your lessons are paused, so homework can't be handed in now");
    let form; try { form = await x.req.formData(); } catch { throw new Bad("bad form"); }
    const raw = parse(form.get("answers")) || {};
    const answers = x.list(raw.answers, 30, 1000, "answer");
    const writing = x.text(raw.writing, 20000, "writing");
    const sub = { answers, writing, file: null, audio: [] };
    const subId = x.randomId(12), base = `sub/${sid}/${h.id}/${subId}/`;
    const puts = [];
    const file = form.get("file");
    if (file && typeof file === "object" && file.size) {
      const ext = safeName(file.name).split(".").pop().toLowerCase();
      const type = FILE_TYPES[file.type] ? file.type : EXT_TYPES[ext];
      if (!type) throw new Bad("this kind of file can't be uploaded: use PDF, Word or a photo");
      if (file.size > FILE_MAX) throw new Bad("the file is too big (max 10 MB)");
      sub.file = { name: safeName(file.name), type, size: file.size };
      puts.push([base + "file", file, type]);
    }
    if (h.kind === "speaking") {   // one recording per question: audio0, audio1, …
      const { task } = await classTask(env, h.class_id, "speaking");
      const n = (task?.questions || []).length || 1;
      for (let i = 0; i < Math.min(n, 5); i++) {
        const f = form.get("audio" + i), type = takeAudio(f, Bad, `recording ${i + 1}`);
        if (type) { sub.audio.push({ i, type, size: f.size }); puts.push([base + "audio" + i, f, type]); }
      }
    } else if ([...form.keys()].some(k => /^audio\d$/.test(k))) throw new Bad("recordings are only for speaking homework");
    if (!answers.length && !writing && !sub.file && !sub.audio.length) throw new Bad("there's nothing to hand in yet");
    if (puts.length && !env.FILES) throw new Bad("file storage isn't set up yet", 503);
    for (const [key, body, type] of puts) await env.FILES.put(key, body.stream ? body.stream() : body, { httpMetadata: { contentType: type } });
    await env.DB.batch([
      env.DB.prepare("INSERT INTO cl_submissions (id, homework_id, student_id, answers, file_key, audio_key, created) VALUES (?,?,?,?,?,?,?)")
        .bind(subId, h.id, sid, JSON.stringify(sub), sub.file ? base + "file" : null, sub.audio.length ? base : null, x.now()),
      env.DB.prepare("UPDATE cl_homework SET status = 'submitted' WHERE id = ?").bind(h.id)]);
    await x.notify?.("teacher", "submitted", { student: who.student.name, homeworkId: h.id, title: (await classTask(env, h.class_id, h.kind)).title });
    return json({ ok: true, submission: { id: subId, ...sub } }, 201);
  }
  return json({ error: "not found" }, 404);
}

/* ---------- teacher ---------- */
async function teacherWork(x) {
  const { p, m, env, json, Bad, body } = x;

  let mm = p.match(/^\/students\/([A-Za-z0-9_-]{8,40})\/homework$/);
  if (mm) {
    const st = await env.DB.prepare("SELECT id, name, status FROM cl_students WHERE id = ?").bind(mm[1]).first();
    if (!st) return json({ error: "no such student" }, 404);
    if (m === "GET") {
      const r = (await env.DB.prepare(`SELECT h.*, c.title FROM cl_homework h LEFT JOIN cl_classes c ON c.id = h.class_id
        WHERE h.student_id = ? ORDER BY h.created DESC LIMIT 200`).bind(st.id).all()).results;
      return json({ homework: r.map(h => ({ id: h.id, kind: h.kind, due: h.due_on, status: h.status, title: h.title, classId: h.class_id })) });
    }
    if (m === "POST") {   // assign one, two or three tasks from a class, with one due date
      if (st.status === "archived") throw new Bad("bring the student back first");
      const b = await body();
      const kinds = Array.isArray(b.kinds) ? [...new Set(b.kinds)] : [];
      if (!kinds.length || !kinds.every(k => KINDS.includes(k))) throw new Bad("choose short, long or speaking");
      const due = String(b.due || "");
      if (!validDate(due)) throw new Bad("due date: YYYY-MM-DD");
      const c = await env.DB.prepare("SELECT * FROM cl_classes WHERE id = ?").bind(String(b.classId || "")).first();
      if (!c || (c.student_id && c.student_id !== st.id)) return json({ error: "no such class" }, 404);
      for (const k of kinds) if (!parse(k === "short" ? c.short_task : k === "long" ? c.long_task : c.speaking_task)) throw new Bad(`this class has no ${k} homework yet`);
      const rows = kinds.map(k => ({ id: x.randomId(12), kind: k }));
      await env.DB.batch(rows.map(r => env.DB.prepare("INSERT INTO cl_homework (id, student_id, class_id, kind, due_on, status, created) VALUES (?,?,?,?,?,'todo',?)")
        .bind(r.id, st.id, c.id, r.kind, due, x.now())));
      await x.notify?.(st.id, "assigned", { title: c.title, kinds, due });
      return json({ homework: rows.map(r => ({ ...r, due, status: "todo", title: c.title })) }, 201);
    }
  }

  if (p === "/queue" && m === "GET") {   // everything handed in and waiting for marking, oldest first
    const r = (await env.DB.prepare(`SELECT h.id, h.kind, h.due_on, s.name student, s.id student_id, c.title,
        (SELECT MAX(created) FROM cl_submissions WHERE homework_id = h.id) submitted
      FROM cl_homework h JOIN cl_students s ON s.id = h.student_id LEFT JOIN cl_classes c ON c.id = h.class_id
      WHERE h.status = 'submitted' ORDER BY submitted`).all()).results;
    return json({ queue: r.map(q => ({ id: q.id, kind: q.kind, due: q.due_on, student: q.student, studentId: q.student_id, title: q.title, submitted: q.submitted })) });
  }

  mm = p.match(/^\/homework\/([A-Za-z0-9_-]{8,40})(\/mark)?$/);
  if (!mm) return json({ error: "not found" }, 404);
  const h = await env.DB.prepare("SELECT h.*, s.name student FROM cl_homework h JOIN cl_students s ON s.id = h.student_id WHERE h.id = ?").bind(mm[1]).first();
  if (!h) return json({ error: "not found" }, 404);

  if (!mm[2] && m === "GET") {
    const { title, task } = await classTask(env, h.class_id, h.kind);
    const subs = (await env.DB.prepare("SELECT * FROM cl_submissions WHERE homework_id = ? ORDER BY created DESC").bind(h.id).all()).results;
    const fb = (await env.DB.prepare("SELECT * FROM cl_feedback WHERE homework_id = ? ORDER BY created DESC").bind(h.id).all()).results;
    return json({ homework: { id: h.id, kind: h.kind, due: h.due_on, status: h.status, student: h.student, studentId: h.student_id, title, task,
      submissions: subs.map(subOut), feedback: fb.map(fbOut) } });
  }
  if (!mm[2] && m === "DELETE") {   // take back homework given by mistake: only while nothing was handed in
    const n = await env.DB.prepare("SELECT COUNT(*) n FROM cl_submissions WHERE homework_id = ?").bind(h.id).first();
    if (n.n) throw new Bad("the student has already handed this in, so it can't be taken back");
    await env.DB.prepare("DELETE FROM cl_homework WHERE id = ?").bind(h.id).run();
    return json({ ok: true });
  }
  if (mm[2] && m === "POST") {
    let b, form = null;
    if ((x.req.headers.get("content-type") || "").startsWith("multipart/form-data")) {
      try { form = await x.req.formData(); } catch { throw new Bad("bad form"); }
      b = parse(form.get("mark")) || {};
    } else b = await body();
    let score = null, verdict = null;
    if (b.score !== undefined && b.score !== null && b.score !== "") {
      score = Number(b.score); if (!Number.isInteger(score) || score < 0 || score > 100) throw new Bad("score: 0–100");
    }
    if (b.verdict) { if (!["well_done", "try_again"].includes(b.verdict)) throw new Bad("verdict: well done or try again"); verdict = b.verdict; }
    const comment = x.text(b.comment, 5000, "comment");
    const fbId = x.randomId(12);
    let audioKey = null;
    let audioPut = null;
    const vn = form && form.get("audio"), vnType = takeAudio(vn, Bad, "the voice note");
    if (vnType) { audioKey = `fb/${h.student_id}/${h.id}/${fbId}`; audioPut = [audioKey, vn, vnType]; }
    if (score === null && !verdict && !comment && !audioKey) throw new Bad("add a score, a verdict, a comment or a voice note");
    if (audioPut) {
      if (!env.FILES) throw new Bad("file storage isn't set up yet", 503);
      await env.FILES.put(audioPut[0], audioPut[1].stream(), { httpMetadata: { contentType: audioPut[2] } });
    }
    await env.DB.batch([
      env.DB.prepare("INSERT INTO cl_feedback (id, homework_id, student_id, score, verdict, comment, audio_key, created) VALUES (?,?,?,?,?,?,?,?)")
        .bind(fbId, h.id, h.student_id, score, verdict, comment, audioKey, x.now()),
      env.DB.prepare("UPDATE cl_homework SET status = 'marked' WHERE id = ?").bind(h.id)]);
    await x.notify?.(h.student_id, "marked", { homeworkId: h.id, title: (await classTask(env, h.class_id, h.kind)).title });
    return json({ ok: true, feedback: { id: fbId, score, verdict, comment, hasAudio: !!audioKey } }, 201);
  }
  return json({ error: "not found" }, 404);
}

/* ---------- files: /files/s/<submissionId>/<file|audio0…audio4> and /files/f/<feedbackId> ---------- */
async function serveFile(x) {
  const { p, m, env, who, json } = x;
  if (m !== "GET") return json({ error: "not found" }, 404);
  let key = null, type = null, name = "file", owner = null;
  let mm = p.match(/^\/files\/s\/([A-Za-z0-9_-]{8,40})\/(file|audio[0-4])$/);
  if (mm) {
    const s = await env.DB.prepare("SELECT * FROM cl_submissions WHERE id = ?").bind(mm[1]).first();
    if (!s) return json({ error: "not found" }, 404);
    owner = s.student_id;
    const a = parse(s.answers) || {};
    if (mm[2] === "file" && a.file && s.file_key) { key = s.file_key; type = a.file.type; name = a.file.name; }
    if (mm[2] !== "file" && s.audio_key) { const i = +mm[2].slice(5), au = (a.audio || []).find(u => u.i === i); if (au) { key = s.audio_key + "audio" + i; type = au.type; name = "answer-" + (i + 1); } }
  }
  mm = p.match(/^\/files\/f\/([A-Za-z0-9_-]{8,40})$/);
  if (mm) {
    const f = await env.DB.prepare("SELECT * FROM cl_feedback WHERE id = ?").bind(mm[1]).first();
    if (f?.audio_key) { owner = f.student_id; key = f.audio_key; name = "voice-note"; }
  }
  if (!key) return json({ error: "not found" }, 404);
  if (who.role !== "teacher" && who.student?.id !== owner) return json({ error: "not found" }, 404);   // another student's file: same answer
  if (!env.FILES) return json({ error: "file storage isn't set up yet" }, 503);
  const obj = await env.FILES.get(key);
  if (!obj) return json({ error: "this file is no longer kept" }, 410);
  type = type || obj.httpMetadata?.contentType || "application/octet-stream";
  const inline = type.startsWith("image/") || type.startsWith("audio/") || type === "application/pdf";
  return new Response(obj.body, { headers: {
    "content-type": type, "cache-control": "private, no-store", "x-content-type-options": "nosniff",
    "content-security-policy": "default-src 'none'; img-src 'self'; media-src 'self'; style-src 'unsafe-inline'; sandbox",
    "content-disposition": `${inline ? "inline" : "attachment"}; filename*=UTF-8''${encodeURIComponent(name)}`,
    ...(obj.size ? { "content-length": String(obj.size) } : {}) } });
}

/* ---------- old recordings (privacy notice: voice recordings are kept 6 months after marking) ----------
   Runs from the daily cron, but only when the variable DELETE_OLD_RECORDINGS is "on". It is off until the teacher agrees. */
const KEEP_RECORDINGS = 183 * 24 * 3600 * 1000;
export async function removeOldRecordings(env, now = Date.now()) {
  if (env.DELETE_OLD_RECORDINGS !== "on" || !env.FILES) return { off: true };
  const cutoff = now - KEEP_RECORDINGS;
  const subs = (await env.DB.prepare(`SELECT s.id, s.audio_key, s.answers FROM cl_submissions s JOIN cl_homework h ON h.id = s.homework_id
    WHERE s.audio_key IS NOT NULL AND h.status = 'marked'
      AND (SELECT MAX(created) FROM cl_feedback f WHERE f.homework_id = h.id) < ? LIMIT 100`).bind(cutoff).all()).results;
  for (const s of subs) {
    await env.FILES.delete([0, 1, 2, 3, 4].map(i => s.audio_key + "audio" + i));
    const a = parse(s.answers) || {};
    a.audio = []; a.audioGone = true;
    await env.DB.prepare("UPDATE cl_submissions SET audio_key = NULL, answers = ? WHERE id = ?").bind(JSON.stringify(a), s.id).run();
  }
  const fbs = (await env.DB.prepare("SELECT id, audio_key FROM cl_feedback WHERE audio_key IS NOT NULL AND created < ? LIMIT 100").bind(cutoff).all()).results;
  for (const f of fbs) {
    await env.FILES.delete(f.audio_key);
    await env.DB.prepare("UPDATE cl_feedback SET audio_key = NULL WHERE id = ?").bind(f.id).run();
  }
  return { submissions: subs.length, voiceNotes: fbs.length };
}
