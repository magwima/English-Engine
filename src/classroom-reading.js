/* Psotek Classroom: Reading. Short stories a student reads on their own, then retells out loud; the teacher listens
   and sends corrections (text and/or a voice note).
   - A story with student_id NULL is for every student at its level; with a student_id it is only for that student.
   - A student only ever reaches the stories meant for them, and only their own recordings (looked up from the session).
   - Recordings live in R2 (binding FILES), like speaking homework: retell/<student>/<retell id> and retellfb/<student>/<retell id>. */

import { seedStories } from "./classroom-stories-seed.js";
export const ART = ["branch", "train", "envelope", "suitcase", "cup", "key", "shoe", "umbrella", "mountain", "postcard", "plane", "book"];
const ID = "([A-Za-z0-9_-]{8,40})";
const AUDIO_MAX = 8 * 1024 * 1024;
const AUDIO_TYPES = ["audio/webm", "audio/ogg", "audio/mp4", "audio/mpeg", "audio/aac", "audio/x-m4a", "audio/wav"];
const audioType = f => { const t = String(f.type || "").split(";")[0].trim().toLowerCase(); return t === "video/webm" ? "audio/webm" : t === "video/mp4" ? "audio/mp4" : t; };
export function takeAudio(f, Bad, what) {
  if (!f || typeof f !== "object" || !f.size) return null;
  const type = audioType(f);
  if (!AUDIO_TYPES.includes(type)) throw new Bad(`${what}: this kind of recording can't be used`);
  if (f.size > AUDIO_MAX) throw new Bad(`${what} is too long (max 8 MB, about 8 minutes)`);
  return type;
}
const parse = s => { try { return JSON.parse(s || "null"); } catch { return null; } };

const card = s => ({ id: s.id, title: s.title, description: s.description, art: s.art, level: s.level, studentId: s.student_id, sort: s.sort, archived: !!s.archived });
const retellOut = r => ({ id: r.id, storyId: r.story_id, created: r.created, hasAudio: !!r.audio_key,
  feedback: r.fb_at ? { comment: r.fb_comment, hasAudio: !!r.fb_audio_key, at: r.fb_at } : null });

/* Returns a Response when the path belongs to Reading, otherwise null. */
export async function readingRoute(x) {
  const { p, who } = x;
  if (p === "/my/stories" || p === "/stories") { try { await seedStories(x.env); } catch (e) { console.log("story seed: " + e.message); } }
  if (p.startsWith("/files/r/") || p.startsWith("/files/rf/")) return serveRetell(x);
  if (who.role === "student" && (p === "/my/stories" || p.startsWith("/my/stories/"))) return student(x);
  if (who.role === "teacher" && (p === "/stories" || p.startsWith("/stories/") || p === "/retells" || p.startsWith("/retells/") || /^\/students\/[A-Za-z0-9_-]{8,40}\/stories$/.test(p))) return teacher(x);
  return null;
}

/* ---------- student ---------- */
const mine = "archived = 0 AND (student_id = ? OR (student_id IS NULL AND level = ?))";
async function student(x) {
  const { p, m, env, who, json, Bad } = x;
  const st = who.student;
  if (p === "/my/stories" && m === "GET") {
    const r = (await env.DB.prepare(`SELECT s.*, (SELECT COUNT(*) FROM cl_retells r WHERE r.story_id = s.id AND r.student_id = ?) retold,
        (SELECT MAX(fb_at) FROM cl_retells r WHERE r.story_id = s.id AND r.student_id = ?) checked
      FROM cl_stories s WHERE ${mine} ORDER BY (s.student_id IS NULL), s.sort, s.created`).bind(st.id, st.id, st.id, st.level || "").all()).results;
    return json({ stories: r.map(s => ({ ...card(s), retold: s.retold, checked: s.checked || null })) });
  }
  const mm = p.match(new RegExp(`^/my/stories/${ID}(/retell)?$`));
  if (!mm) return json({ error: "not found" }, 404);
  const s = await env.DB.prepare(`SELECT * FROM cl_stories WHERE id = ? AND ${mine}`).bind(mm[1], st.id, st.level || "").first();
  if (!s) return json({ error: "not found" }, 404);   // not meant for this student: the same answer as none
  if (!mm[2] && m === "GET") {
    const rs = (await env.DB.prepare("SELECT * FROM cl_retells WHERE story_id = ? AND student_id = ? ORDER BY created DESC").bind(s.id, st.id).all()).results;
    return json({ story: { ...card(s), body: s.body, words: parse(s.words) || [] }, retells: rs.map(retellOut) });
  }
  if (mm[2] && m === "POST") {
    if (st.status !== "active") throw new Bad("your lessons are paused, so recordings can't be sent now");
    const n = await env.DB.prepare("SELECT COUNT(*) n FROM cl_retells WHERE story_id = ? AND student_id = ? AND fb_at IS NULL").bind(s.id, st.id).first();
    if (n.n >= 3) throw new Bad("you've sent 3 recordings of this story already: wait for your teacher's corrections");
    let form; try { form = await x.req.formData(); } catch { throw new Bad("bad form"); }
    const f = form.get("audio"), type = takeAudio(f, Bad, "the recording");
    if (!type) throw new Bad("record your retelling first");
    if (!env.FILES) throw new Bad("file storage isn't set up yet", 503);
    const id = x.randomId(12), key = `retell/${st.id}/${id}`;
    await env.FILES.put(key, f.stream(), { httpMetadata: { contentType: type } });
    await env.DB.prepare("INSERT INTO cl_retells (id, story_id, student_id, audio_key, audio_type, audio_size, created) VALUES (?,?,?,?,?,?,?)")
      .bind(id, s.id, st.id, key, type, f.size, x.now()).run();
    await x.notify?.("teacher", "retold", { student: st.name, title: s.title, retellId: id });
    return json({ retell: retellOut({ id, story_id: s.id, created: x.now(), audio_key: key }) }, 201);
  }
  return json({ error: "not found" }, 404);
}

/* ---------- teacher ---------- */
function fields(x, b, create) {
  const { Bad } = x, f = {};
  if (create || "title" in b) { f.title = x.text(b.title, 120, "title"); if (!f.title) throw new Bad("the story needs a title"); }
  if (create || "description" in b) f.description = x.text(b.description, 300, "description");
  if (create || "body" in b) { f.body = x.text(b.body, 15000, "story"); if (!f.body || f.body.length < 40) throw new Bad("write the story first"); }
  if (create || "words" in b) f.words = JSON.stringify(x.list(b.words, 12, 60, "word"));
  if (create || "art" in b) { f.art = String(b.art || "book"); if (!ART.includes(f.art)) throw new Bad("choose a picture"); }
  if ("sort" in b) { const n = Number(b.sort); if (!Number.isInteger(n) || n < 0 || n > 9999) throw new Bad("order: 0–9999"); f.sort = n; }
  if ("archived" in b) f.archived = b.archived ? 1 : 0;
  return f;
}
async function teacher(x) {
  const { p, m, env, json, Bad, body, url } = x;

  if (p === "/stories" && m === "GET") {   // ?level=B1 (that level's shared stories) or ?student=<id> (everything that student sees, plus their own)
    const sid = url.searchParams.get("student"), level = url.searchParams.get("level");
    let r;
    if (sid) {
      const st = await env.DB.prepare("SELECT id, level FROM cl_students WHERE id = ?").bind(sid).first();
      if (!st) return json({ error: "no such student" }, 404);
      r = (await env.DB.prepare(`SELECT s.*, (SELECT COUNT(*) FROM cl_retells r WHERE r.story_id = s.id AND r.student_id = ?) retold FROM cl_stories s
        WHERE s.student_id = ? OR (s.student_id IS NULL AND s.level = ?) ORDER BY s.archived, (s.student_id IS NULL), s.sort, s.created`).bind(st.id, st.id, st.level || "").all()).results;
    } else {
      r = (await env.DB.prepare(`SELECT s.*, (SELECT COUNT(*) FROM cl_retells r WHERE r.story_id = s.id) retold FROM cl_stories s
        WHERE s.student_id IS NULL AND s.level = ? ORDER BY s.archived, s.sort, s.created`).bind(String(level || "")).all()).results;
    }
    return json({ stories: r.map(s => ({ ...card(s), retold: s.retold })) });
  }
  if (p === "/stories" && m === "POST") {
    const b = await body(), f = fields(x, b, true);
    let level = null, sid = null;
    if (b.studentId) {
      const st = await env.DB.prepare("SELECT id, level FROM cl_students WHERE id = ?").bind(String(b.studentId)).first();
      if (!st) return json({ error: "no such student" }, 404);
      sid = st.id; level = st.level;
    } else {
      const lv = await env.DB.prepare("SELECT code FROM cl_levels WHERE code = ?").bind(String(b.level || "")).first();
      if (!lv) throw new Bad("choose a level or a student");
      level = lv.code;
    }
    const id = x.randomId(12), t = x.now();
    const sort = f.sort ?? ((await env.DB.prepare("SELECT COALESCE(MAX(sort), 0) + 1 n FROM cl_stories WHERE " + (sid ? "student_id = ?" : "student_id IS NULL AND level = ?")).bind(sid || level).first()).n);
    await env.DB.prepare("INSERT INTO cl_stories (id, level, student_id, sort, title, description, body, words, art, archived, created, updated) VALUES (?,?,?,?,?,?,?,?,?,0,?,?)")
      .bind(id, level, sid, sort, f.title, f.description, f.body, f.words, f.art, t, t).run();
    return json({ story: { id } }, 201);
  }
  if (p === "/retells" && m === "GET") {   // waiting to be listened to (oldest first), and the last 30 checked
    const q = `SELECT r.*, s.title, st.name student FROM cl_retells r JOIN cl_stories s ON s.id = r.story_id JOIN cl_students st ON st.id = r.student_id`;
    const waiting = (await env.DB.prepare(q + " WHERE r.fb_at IS NULL ORDER BY r.created").all()).results;
    const done = (await env.DB.prepare(q + " WHERE r.fb_at IS NOT NULL ORDER BY r.fb_at DESC LIMIT 30").all()).results;
    const o = r => ({ ...retellOut(r), title: r.title, student: r.student, studentId: r.student_id });
    return json({ waiting: waiting.map(o), done: done.map(o) });
  }
  let mm = p.match(new RegExp(`^/students/${ID}/stories$`));
  if (mm && m === "GET") {   // the student page: what they retold, newest first
    const r = (await env.DB.prepare(`SELECT r.*, s.title FROM cl_retells r JOIN cl_stories s ON s.id = r.story_id WHERE r.student_id = ? ORDER BY r.created DESC LIMIT 50`).bind(mm[1]).all()).results;
    return json({ retells: r.map(r => ({ ...retellOut(r), title: r.title })) });
  }
  mm = p.match(new RegExp(`^/stories/${ID}$`));
  if (mm) {
    const s = await env.DB.prepare("SELECT * FROM cl_stories WHERE id = ?").bind(mm[1]).first();
    if (!s) return json({ error: "not found" }, 404);
    if (m === "GET") return json({ story: { ...card(s), body: s.body, words: parse(s.words) || [] } });
    if (m === "PUT") {
      const f = fields(x, await body(), false), keys = Object.keys(f);
      if (keys.length) await env.DB.prepare(`UPDATE cl_stories SET ${keys.map(k => k + " = ?").join(", ")}, updated = ? WHERE id = ?`).bind(...keys.map(k => f[k]), x.now(), s.id).run();
      return json({ ok: true });
    }
    if (m === "DELETE") {   // a story nobody retold is deleted; otherwise it is only hidden, so the recordings keep their story
      const n = await env.DB.prepare("SELECT COUNT(*) n FROM cl_retells WHERE story_id = ?").bind(s.id).first();
      if (n.n) await env.DB.prepare("UPDATE cl_stories SET archived = 1, updated = ? WHERE id = ?").bind(x.now(), s.id).run();
      else await env.DB.prepare("DELETE FROM cl_stories WHERE id = ?").bind(s.id).run();
      return json({ ok: true, hidden: !!n.n });
    }
  }
  mm = p.match(new RegExp(`^/retells/${ID}(/feedback)?$`));
  if (mm) {
    const r = await env.DB.prepare(`SELECT r.*, s.title, s.body, s.words, st.name student FROM cl_retells r JOIN cl_stories s ON s.id = r.story_id
      JOIN cl_students st ON st.id = r.student_id WHERE r.id = ?`).bind(mm[1]).first();
    if (!r) return json({ error: "not found" }, 404);
    if (!mm[2] && m === "GET") {
      const others = (await env.DB.prepare("SELECT * FROM cl_retells WHERE story_id = ? AND student_id = ? AND id != ? ORDER BY created DESC").bind(r.story_id, r.student_id, r.id).all()).results;
      return json({ retell: { ...retellOut(r), title: r.title, student: r.student, studentId: r.student_id,
        story: { body: r.body, words: parse(r.words) || [] }, earlier: others.map(retellOut) } });
    }
    if (mm[2] && m === "POST") {
      let form; try { form = await x.req.formData(); } catch { throw new Bad("bad form"); }
      const comment = x.text(form.get("comment"), 5000, "corrections");
      const vn = form.get("audio"), type = takeAudio(vn, Bad, "the voice note");
      if (!comment && !type) throw new Bad("write your corrections or record a voice note");
      let key = null;
      if (type) {
        if (!env.FILES) throw new Bad("file storage isn't set up yet", 503);
        key = `retellfb/${r.student_id}/${r.id}`;
        await env.FILES.put(key, vn.stream(), { httpMetadata: { contentType: type } });
      }
      await env.DB.prepare("UPDATE cl_retells SET fb_comment = ?, fb_audio_key = COALESCE(?, fb_audio_key), fb_at = ? WHERE id = ?").bind(comment, key, x.now(), r.id).run();
      await x.notify?.(r.student_id, "retellChecked", { title: r.title, storyId: r.story_id });
      return json({ ok: true }, 201);
    }
  }
  return json({ error: "not found" }, 404);
}

/* ---------- files: /files/r/<retellId> (the student's recording) and /files/rf/<retellId> (the teacher's voice note) ---------- */
async function serveRetell(x) {
  const { p, m, env, who, json } = x;
  if (m !== "GET") return json({ error: "not found" }, 404);
  const mm = p.match(new RegExp(`^/files/(r|rf)/${ID}$`));
  if (!mm) return json({ error: "not found" }, 404);
  const r = await env.DB.prepare("SELECT * FROM cl_retells WHERE id = ?").bind(mm[2]).first();
  if (!r || (who.role !== "teacher" && who.student?.id !== r.student_id)) return json({ error: "not found" }, 404);   // someone else's: same answer
  const key = mm[1] === "r" ? r.audio_key : r.fb_audio_key;
  if (!key) return json({ error: "not found" }, 404);
  if (!env.FILES) return json({ error: "file storage isn't set up yet" }, 503);
  const obj = await env.FILES.get(key);
  if (!obj) return json({ error: "this recording is no longer kept" }, 410);
  const type = (mm[1] === "r" ? r.audio_type : null) || obj.httpMetadata?.contentType || "audio/webm";
  return new Response(obj.body, { headers: { "content-type": type, "cache-control": "private, no-store", "x-content-type-options": "nosniff",
    "content-security-policy": "default-src 'none'; media-src 'self'; sandbox", "content-disposition": `inline; filename="${mm[1] === "r" ? "retelling" : "voice-note"}"`,
    ...(obj.size ? { "content-length": String(obj.size) } : {}) } });
}

/* ---------- old recordings: the same rule as speaking homework (kept 6 months after the teacher answered) ---------- */
const KEEP = 183 * 24 * 3600 * 1000;
export async function removeOldRetellings(env, now = Date.now()) {
  if (env.DELETE_OLD_RECORDINGS !== "on" || !env.FILES) return { off: true };
  const r = (await env.DB.prepare("SELECT id, audio_key, fb_audio_key FROM cl_retells WHERE fb_at IS NOT NULL AND fb_at < ? AND (audio_key IS NOT NULL OR fb_audio_key IS NOT NULL) LIMIT 100").bind(now - KEEP).all()).results;
  for (const x of r) {
    await env.FILES.delete([x.audio_key, x.fb_audio_key].filter(Boolean));
    await env.DB.prepare("UPDATE cl_retells SET audio_key = NULL, fb_audio_key = NULL WHERE id = ?").bind(x.id).run();
  }
  return { retellings: r.length };
}
