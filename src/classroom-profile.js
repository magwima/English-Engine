/* Psotek Classroom: the student's own profile (photo, a short bio, their goals) and the progress shown on their page.
   Routes (under /api/class):
     student: GET/PUT /my/profile, POST/DELETE /my/photo, GET /my/photo, GET /my/progress
     teacher: GET /students/:id/profile, GET /students/:id/photo
   Privacy: a photo is stored in the private R2 bucket (binding FILES) under profile/<studentId>/… and is only served
   to that student (chosen by the session, never by the request) or to the teacher. The page shrinks the photo to
   512 px before upload, which also drops the camera's hidden data (place, time, phone). No AI is called. */

const PHOTO_MAX = 2 * 1024 * 1024;
const PHOTO_TYPES = { "image/jpeg": [0xFF, 0xD8, 0xFF], "image/png": [0x89, 0x50, 0x4E, 0x47], "image/webp": [0x52, 0x49, 0x46, 0x46] };
const ID = "[A-Za-z0-9_-]{8,40}";

async function getProfile(env, sid) {
  return await env.DB.prepare("SELECT * FROM cl_profiles WHERE student_id = ?").bind(sid).first();
}
const profileOut = r => ({ bio: r?.bio || "", goals: r?.goals || "", hasPhoto: !!r?.photo_key, photoV: r?.photo_key ? r.updated : null });

async function servePhoto(env, json, sid) {
  const r = await getProfile(env, sid);
  if (!r?.photo_key || !env.FILES) return json({ error: "not found" }, 404);
  const obj = await env.FILES.get(r.photo_key);
  if (!obj) return json({ error: "not found" }, 404);
  return new Response(obj.body, { headers: {
    "content-type": obj.httpMetadata?.contentType || "image/jpeg",
    "cache-control": "private, max-age=86400",   // the page asks with ?v=<time of change>, so a new photo shows at once
    "x-content-type-options": "nosniff", "content-security-policy": "default-src 'none'; sandbox",
    "content-disposition": "inline; filename=photo" } });
}

export async function profileRoute(x) {
  const { p, m, env, who, json, Bad, body, text, now } = x;

  if (who.role === "student") {
    const sid = who.student.id;
    if (p === "/my/profile" && m === "GET") return json({ profile: profileOut(await getProfile(env, sid)) });
    if (p === "/my/profile" && m === "PUT") {
      const b = await body();
      const bio = text(b.bio, 600, "bio"), goals = text(b.goals, 600, "goals");
      await env.DB.prepare(`INSERT INTO cl_profiles (student_id, bio, goals, updated) VALUES (?,?,?,?)
        ON CONFLICT(student_id) DO UPDATE SET bio = excluded.bio, goals = excluded.goals, updated = excluded.updated`).bind(sid, bio, goals, now()).run();
      return json({ profile: profileOut(await getProfile(env, sid)) });
    }
    if (p === "/my/photo" && m === "GET") return servePhoto(env, json, sid);
    if (p === "/my/photo" && m === "POST") {
      if (!env.FILES) throw new Bad("file storage isn't set up yet", 503);
      let form; try { form = await x.req.formData(); } catch { throw new Bad("bad form"); }
      const f = form.get("photo");
      if (!f || typeof f !== "object" || !f.size) throw new Bad("no photo");
      if (f.size > PHOTO_MAX) throw new Bad("the photo is too big (max 2 MB)");
      const head = new Uint8Array(await f.slice(0, 12).arrayBuffer());
      const type = Object.keys(PHOTO_TYPES).find(t => PHOTO_TYPES[t].every((v, i) => head[i] === v) && (t !== "image/webp" || String.fromCharCode(...head.slice(8, 12)) === "WEBP"));
      if (!type) throw new Bad("use a JPEG, PNG or WebP photo");
      const old = await getProfile(env, sid);
      const key = `profile/${sid}/${x.randomId(9)}`;
      await env.FILES.put(key, f.stream(), { httpMetadata: { contentType: type } });
      await env.DB.prepare(`INSERT INTO cl_profiles (student_id, photo_key, updated) VALUES (?,?,?)
        ON CONFLICT(student_id) DO UPDATE SET photo_key = excluded.photo_key, updated = excluded.updated`).bind(sid, key, now()).run();
      if (old?.photo_key) await env.FILES.delete(old.photo_key);   // only one photo is ever kept
      return json({ profile: profileOut(await getProfile(env, sid)) }, 201);
    }
    if (p === "/my/photo" && m === "DELETE") {
      const old = await getProfile(env, sid);
      if (old?.photo_key) {
        await env.DB.prepare("UPDATE cl_profiles SET photo_key = NULL, updated = ? WHERE student_id = ?").bind(now(), sid).run();
        if (env.FILES) await env.FILES.delete(old.photo_key);
      }
      return json({ profile: profileOut(await getProfile(env, sid)) });
    }
    if (p === "/my/progress" && m === "GET") {
      const c = await env.DB.prepare(`SELECT
          (SELECT COUNT(*) FROM cl_taught WHERE student_id = ?1) taught,
          (SELECT COUNT(DISTINCT class_id) FROM cl_taught WHERE student_id = ?1) taughtDistinct,
          (SELECT COUNT(*) FROM cl_course WHERE student_id = ?1 AND skipped = 0) course,
          (SELECT COUNT(*) FROM cl_course k WHERE k.student_id = ?1 AND k.skipped = 0 AND EXISTS (SELECT 1 FROM cl_taught t WHERE t.student_id = ?1 AND t.class_id = k.class_id)) courseDone,
          (SELECT COUNT(*) FROM cl_homework WHERE student_id = ?1) hwGiven,
          (SELECT COUNT(*) FROM cl_homework WHERE student_id = ?1 AND status = 'todo') hwTodo,
          (SELECT COUNT(*) FROM cl_homework WHERE student_id = ?1 AND status = 'submitted') hwIn,
          (SELECT COUNT(*) FROM cl_homework WHERE student_id = ?1 AND status = 'marked') hwMarked,
          (SELECT COUNT(*) FROM cl_past_files f JOIN cl_past p ON p.id = f.item_id WHERE p.student_id = ?1 AND p.kind = 'homework') hwEarlier,
          (SELECT COUNT(*) FROM (SELECT taught_on d FROM cl_taught WHERE student_id = ?1 UNION SELECT day FROM cl_register WHERE student_id = ?1 AND presence IN ('present','late')))
            + (SELECT classes_before FROM cl_students WHERE id = ?1) attended,
          (SELECT ROUND(AVG(score)) FROM (SELECT (SELECT f.score FROM cl_feedback f WHERE f.homework_id = h.id AND f.score IS NOT NULL ORDER BY f.created DESC LIMIT 1) score
             FROM cl_homework h WHERE h.student_id = ?1) WHERE score IS NOT NULL) avgScore`).bind(sid).first();
      return json({ progress: {
        classes: { taught: c?.taught || 0, attended: c?.attended || 0, inCourse: c?.course || 0, courseDone: c?.courseDone || 0 },
        homework: { given: c?.hwGiven || 0, todo: c?.hwTodo || 0, handedIn: c?.hwIn || 0, marked: c?.hwMarked || 0, earlier: c?.hwEarlier || 0, averageScore: c?.avgScore ?? null } } });
    }
    return null;
  }

  if (who.role === "teacher") {
    let mm = p.match(new RegExp(`^/students/(${ID})/profile$`));
    if (mm && m === "GET") return json({ profile: profileOut(await getProfile(env, mm[1])) });
    mm = p.match(new RegExp(`^/students/(${ID})/photo$`));
    if (mm && m === "GET") return servePhoto(env, json, mm[1]);
  }
  return null;
}
