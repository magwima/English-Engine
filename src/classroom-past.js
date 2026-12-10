/* Psotek Classroom: "Previous classes" and "Previous homework" — older work the teacher uploads for one student.
   Each item is a tile (title, optional date, optional note) with files attached to it.
   Routes (under /api/class):
     student: GET /my/past
     teacher: GET/POST /students/:id/past, PATCH/DELETE /past/:id, POST /past/:id/files (multipart, field "file", one or more),
              DELETE /past/files/:fileId
     both:    GET /files/p/:fileId   (the student only gets their own files; anyone else gets "not found")
   Files are kept in the private R2 bucket (binding FILES) under past/<studentId>/<itemId>/<fileId>. No AI is called. */

const MB = 1024 * 1024;
const FILE_MAX = 30 * MB, FILES_PER_ITEM = 30;
const ID = "[A-Za-z0-9_-]{8,40}";
const KINDS = ["class", "homework"];
/* what may be uploaded (old lesson materials and homework): documents, slides, photos, recordings */
const TYPES = {
  pdf: "application/pdf", doc: "application/msword", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  odt: "application/vnd.oasis.opendocument.text", ppt: "application/vnd.ms-powerpoint",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation", odp: "application/vnd.oasis.opendocument.presentation",
  xls: "application/vnd.ms-excel", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", txt: "text/plain",
  jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", heic: "image/heic", heif: "image/heif", gif: "image/gif",
  mp3: "audio/mpeg", m4a: "audio/mp4", wav: "audio/wav", ogg: "audio/ogg", webm: "audio/webm", mp4: "video/mp4",
};
const KNOWN = new Set(Object.values(TYPES));
const safeName = n => String(n || "file").replace(/[^\p{L}\p{N}._ -]/gu, "_").slice(0, 120) || "file";
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const validDate = s => { if (!DATE_RE.test(s)) return false; const d = new Date(s + "T00:00:00Z"); return !isNaN(d) && d.toISOString().slice(0, 10) === s; };

const fileOut = f => ({ id: f.id, name: f.name, type: f.type, size: f.size });
async function itemsOf(env, sid) {
  const [items, files] = await env.DB.batch([
    env.DB.prepare("SELECT * FROM cl_past WHERE student_id = ? ORDER BY COALESCE(day, '0000') DESC, created DESC").bind(sid),
    env.DB.prepare("SELECT f.* FROM cl_past_files f JOIN cl_past p ON p.id = f.item_id WHERE p.student_id = ? ORDER BY f.created").bind(sid)]);
  const by = {};
  for (const f of files.results) (by[f.item_id] = by[f.item_id] || []).push(fileOut(f));
  const words = w => { try { return JSON.parse(w || "[]") || []; } catch { return []; } };
  return items.results.map(i => ({ id: i.id, kind: i.kind, title: i.title, day: i.day || null, note: i.note || "", words: words(i.words), files: by[i.id] || [] }));
}
function fields(b, Bad, text, partial) {
  const out = {};
  if (!partial || "kind" in b) { if (!KINDS.includes(b.kind)) throw new Bad("kind: class or homework"); out.kind = b.kind; }
  if (!partial || "title" in b) { out.title = text(b.title, 200, "title"); if (!out.title) throw new Bad("write a title"); }
  if (!partial || "day" in b) { const d = b.day ? String(b.day) : null; if (d && !validDate(d)) throw new Bad("date: YYYY-MM-DD"); out.day = d; }
  if (!partial || "note" in b) out.note = text(b.note, 2000, "note") || null;
  if (!partial || "words" in b) {   // words and phrases from this class or homework: one per line, or a list; they count as words learned
    const raw = Array.isArray(b.words) ? b.words : String(b.words || "").split(/\r?\n|;/);
    const seen = new Set(), list = [];
    for (const w of raw.map(w => String(w ?? "").trim().replace(/\s+/g, " ")).filter(Boolean)) if (!seen.has(w.toLowerCase())) { seen.add(w.toLowerCase()); list.push(w); }
    if (list.length > 300) throw new Bad("words: at most 300 on one tile");
    if (list.some(w => w.length > 120)) throw new Bad("words: each word or phrase up to 120 characters");
    out.words = list.length ? JSON.stringify(list) : null;
  }
  return out;
}

export async function pastRoute(x) {
  const { p, m, env, who, json, Bad, body, text, now, randomId } = x;

  /* a file, for the teacher or its own student */
  let mm = p.match(new RegExp(`^/files/p/(${ID})$`));
  if (mm) {
    if (m !== "GET") return json({ error: "not found" }, 404);
    const f = await env.DB.prepare("SELECT f.*, p.student_id FROM cl_past_files f JOIN cl_past p ON p.id = f.item_id WHERE f.id = ?").bind(mm[1]).first();
    if (!f || (who.role !== "teacher" && who.student?.id !== f.student_id)) return json({ error: "not found" }, 404);
    if (!env.FILES) return json({ error: "file storage isn't set up yet" }, 503);
    const obj = await env.FILES.get(f.file_key);
    if (!obj) return json({ error: "this file is no longer kept" }, 410);
    const inline = /^(image|audio|video)\//.test(f.type) || f.type === "application/pdf" || f.type === "text/plain";
    return new Response(obj.body, { headers: {
      "content-type": f.type === "text/plain" ? "text/plain; charset=utf-8" : f.type, "cache-control": "private, no-store", "x-content-type-options": "nosniff",
      "content-security-policy": "default-src 'none'; img-src 'self'; media-src 'self'; style-src 'unsafe-inline'; sandbox",
      "content-disposition": `${inline ? "inline" : "attachment"}; filename*=UTF-8''${encodeURIComponent(f.name)}`,
      ...(obj.size ? { "content-length": String(obj.size) } : {}) } });
  }

  if (who.role === "student") {
    if (p === "/my/past" && m === "GET") return json({ items: await itemsOf(env, who.student.id) });
    return null;
  }
  if (who.role !== "teacher") return null;

  mm = p.match(new RegExp(`^/students/(${ID})/past$`));
  if (mm) {
    const st = await env.DB.prepare("SELECT id FROM cl_students WHERE id = ?").bind(mm[1]).first();
    if (!st) return json({ error: "no such student" }, 404);
    if (m === "GET") return json({ items: await itemsOf(env, st.id) });
    if (m === "POST") {
      const f = fields(await body(), Bad, text, false), id = randomId(12), t = now();
      await env.DB.prepare("INSERT INTO cl_past (id, student_id, kind, title, day, note, words, created, updated) VALUES (?,?,?,?,?,?,?,?,?)")
        .bind(id, st.id, f.kind, f.title, f.day, f.note, f.words, t, t).run();
      return json({ item: { id, ...f, note: f.note || "", words: f.words ? JSON.parse(f.words) : [], files: [] } }, 201);
    }
    return json({ error: "not found" }, 404);
  }

  mm = p.match(new RegExp(`^/past/(${ID})(/files)?$`));
  if (mm) {
    const it = await env.DB.prepare("SELECT * FROM cl_past WHERE id = ?").bind(mm[1]).first();
    if (!it) return json({ error: "not found" }, 404);
    if (!mm[2] && m === "PATCH") {
      const f = fields(await body(), Bad, text, true), keys = Object.keys(f);
      if (keys.length) await env.DB.prepare(`UPDATE cl_past SET ${keys.map(k => k + " = ?").join(", ")}, updated = ? WHERE id = ?`).bind(...keys.map(k => f[k]), now(), it.id).run();
      return json({ ok: true });
    }
    if (!mm[2] && m === "DELETE") {
      const files = (await env.DB.prepare("SELECT file_key FROM cl_past_files WHERE item_id = ?").bind(it.id).all()).results;
      await env.DB.batch([env.DB.prepare("DELETE FROM cl_past_files WHERE item_id = ?").bind(it.id), env.DB.prepare("DELETE FROM cl_past WHERE id = ?").bind(it.id)]);
      if (env.FILES) for (const f of files) await env.FILES.delete(f.file_key);
      return json({ ok: true });
    }
    if (mm[2] && m === "POST") {
      if (!env.FILES) throw new Bad("file storage isn't set up yet", 503);
      let form; try { form = await x.req.formData(); } catch { throw new Bad("bad form"); }
      const list = form.getAll("file").filter(f => f && typeof f === "object" && f.size);
      if (!list.length) throw new Bad("choose a file");
      const have = (await env.DB.prepare("SELECT COUNT(*) n FROM cl_past_files WHERE item_id = ?").bind(it.id).first()).n;
      if (have + list.length > FILES_PER_ITEM) throw new Bad(`at most ${FILES_PER_ITEM} files on one tile`);
      const rows = list.map(f => {
        const name = safeName(f.name), ext = name.split(".").pop().toLowerCase();
        const type = KNOWN.has(String(f.type).split(";")[0]) ? String(f.type).split(";")[0] : TYPES[ext];
        if (!type) throw new Bad(`${name}: this kind of file can't be uploaded (use PDF, Word, PowerPoint, Excel, a photo or a recording)`);
        if (f.size > FILE_MAX) throw new Bad(`${name} is too big (max 30 MB)`);
        const id = randomId(12);
        return { id, f, name, type, size: f.size, key: `past/${it.student_id}/${it.id}/${id}` };
      });
      for (const r of rows) await env.FILES.put(r.key, r.f.stream(), { httpMetadata: { contentType: r.type } });
      const t = now();
      await env.DB.batch(rows.map(r => env.DB.prepare("INSERT INTO cl_past_files (id, item_id, name, type, size, file_key, created) VALUES (?,?,?,?,?,?,?)")
        .bind(r.id, it.id, r.name, r.type, r.size, r.key, t)));
      return json({ files: rows.map(fileOut) }, 201);
    }
    return json({ error: "not found" }, 404);
  }

  mm = p.match(new RegExp(`^/past/files/(${ID})$`));
  if (mm && m === "DELETE") {
    const f = await env.DB.prepare("SELECT * FROM cl_past_files WHERE id = ?").bind(mm[1]).first();
    if (!f) return json({ error: "not found" }, 404);
    await env.DB.prepare("DELETE FROM cl_past_files WHERE id = ?").bind(f.id).run();
    if (env.FILES) await env.FILES.delete(f.file_key);
    return json({ ok: true });
  }
  return null;
}
