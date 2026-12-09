/* Psotek Classroom stage 6: students ask the teacher questions; the teacher answers.
   One private conversation per student (table cl_messages). A student only ever reaches their own conversation,
   always found by the student id from the session; the teacher sees all of them. */

const MAX_LEN = 2000, PER_DAY = 20;
const ID = "[A-Za-z0-9_-]{8,40}";
const msgOut = r => ({ id: r.id, fromTeacher: !!r.from_teacher, replyTo: r.reply_to, body: r.body, created: r.created, read: !!r.read_at });

/* Returns a Response when the path is a questions route, otherwise null. */
export async function questionRoute(x) {
  const { p, m, who } = x;
  if (who.role === "student" && (p === "/my/questions" || p === "/my/questions/seen")) return studentQ(x);
  if (who.role === "teacher" && (p === "/questions" || new RegExp(`^/students/${ID}/questions(/seen)?$`).test(p))) return teacherQ(x);
  return null;
}

async function studentQ(x) {
  const { p, m, env, who, json, Bad } = x;
  const sid = who.student.id;
  if (p === "/my/questions" && m === "GET") {
    const r = (await env.DB.prepare("SELECT * FROM cl_messages WHERE student_id = ? ORDER BY created DESC LIMIT 200").bind(sid).all()).results;
    return json({ messages: r.map(msgOut) });
  }
  if (p === "/my/questions" && m === "POST") {
    const b = await x.body();
    const body = x.text(b.body, MAX_LEN, "question");
    if (!body) throw new Bad("write your question first");
    const n = await env.DB.prepare("SELECT COUNT(*) n FROM cl_messages WHERE student_id = ? AND from_teacher = 0 AND created > ?").bind(sid, x.now() - 864e5).first();
    if (n.n >= PER_DAY) throw new Bad("that's a lot of questions for one day: save the rest for your next lesson", 429);
    const id = x.randomId(12), created = x.now();
    await env.DB.prepare("INSERT INTO cl_messages (id, student_id, from_teacher, reply_to, body, created) VALUES (?,?,0,NULL,?,?)").bind(id, sid, body, created).run();
    await x.notify?.("teacher", "question", { student: who.student.name, studentId: sid });
    return json({ message: { id, fromTeacher: false, replyTo: null, body, created, read: false } }, 201);
  }
  if (p === "/my/questions/seen" && m === "POST") {   // the student has read the teacher's answers
    await env.DB.prepare("UPDATE cl_messages SET read_at = ? WHERE student_id = ? AND from_teacher = 1 AND read_at IS NULL").bind(x.now(), sid).run();
    return json({ ok: true });
  }
  return json({ error: "not found" }, 404);
}

async function teacherQ(x) {
  const { p, m, env, json, Bad } = x;
  if (p === "/questions" && m === "GET") {   // one row per student who has written, unanswered first
    const r = (await env.DB.prepare(`SELECT s.id, s.name, s.status,
        SUM(CASE WHEN m.from_teacher = 0 AND m.read_at IS NULL THEN 1 ELSE 0 END) unread,
        MAX(m.created) last,
        (SELECT body FROM cl_messages l WHERE l.student_id = s.id ORDER BY l.created DESC LIMIT 1) last_body,
        (SELECT from_teacher FROM cl_messages l WHERE l.student_id = s.id ORDER BY l.created DESC LIMIT 1) last_from_teacher
      FROM cl_messages m JOIN cl_students s ON s.id = m.student_id
      GROUP BY s.id ORDER BY (unread > 0) DESC, last DESC LIMIT 200`).all()).results;
    return json({ conversations: r.map(c => ({ studentId: c.id, name: c.name, status: c.status, unread: c.unread, last: c.last,
      lastBody: String(c.last_body || "").slice(0, 140), lastFromTeacher: !!c.last_from_teacher })) });
  }
  const mm = p.match(new RegExp(`^/students/(${ID})/questions(/seen)?$`));
  const st = await env.DB.prepare("SELECT id, name, status FROM cl_students WHERE id = ?").bind(mm[1]).first();
  if (!st) return json({ error: "no such student" }, 404);
  if (!mm[2] && m === "GET") {
    const r = (await env.DB.prepare("SELECT * FROM cl_messages WHERE student_id = ? ORDER BY created DESC LIMIT 200").bind(st.id).all()).results;
    return json({ student: { id: st.id, name: st.name, status: st.status }, messages: r.map(msgOut) });
  }
  if (mm[2] && m === "POST") {
    await env.DB.prepare("UPDATE cl_messages SET read_at = ? WHERE student_id = ? AND from_teacher = 0 AND read_at IS NULL").bind(x.now(), st.id).run();
    return json({ ok: true });
  }
  if (!mm[2] && m === "POST") {   // the teacher's answer (or a message the teacher starts)
    if (st.status === "archived") throw new Bad("bring the student back first");
    const b = await x.body();
    const body = x.text(b.body, 5000, "answer");
    if (!body) throw new Bad("write your answer first");
    let replyTo = null;
    if (b.replyTo) {
      const q = await env.DB.prepare("SELECT id FROM cl_messages WHERE id = ? AND student_id = ? AND from_teacher = 0").bind(String(b.replyTo), st.id).first();
      if (!q) throw new Bad("that question isn't from this student");
      replyTo = q.id;
    }
    const id = x.randomId(12), t = x.now();
    await env.DB.batch([
      env.DB.prepare("INSERT INTO cl_messages (id, student_id, from_teacher, reply_to, body, created) VALUES (?,?,1,?,?,?)").bind(id, st.id, replyTo, body, t),
      env.DB.prepare("UPDATE cl_messages SET read_at = ? WHERE student_id = ? AND from_teacher = 0 AND read_at IS NULL").bind(t, st.id)]);
    await x.notify?.(st.id, "answer", {});
    return json({ message: { id, fromTeacher: true, replyTo, body, created: t, read: false } }, 201);
  }
  return json({ error: "not found" }, 404);
}

/* The teacher's answers, for the student's inbox (next to homework feedback). */
export async function inboxReplies(env, sid) {
  const r = (await env.DB.prepare(`SELECT a.*, q.body question FROM cl_messages a LEFT JOIN cl_messages q ON q.id = a.reply_to AND q.student_id = a.student_id
    WHERE a.student_id = ? AND a.from_teacher = 1 ORDER BY a.created DESC LIMIT 50`).bind(sid).all()).results;
  return r.map(a => ({ type: "answer", id: a.id, body: a.body, question: a.question ? String(a.question).slice(0, 300) : null, created: a.created, unread: !a.read_at }));
}
