/* Psotek Classroom: the register and monthly reviews.
   The teacher marks each lesson: present, late, absent (no notice) or excused, and ticks "homework given" and
   "homework checked". Homework given or marked in the Classroom that day counts by itself (shown as "in the Classroom").
   Once a month the teacher writes a short review of each student: six 1–5 ratings, what went well, what to work on,
   and a private note. The student sees a review only after the teacher shares it, and never the private note
   or the register notes.

   Routes (under /api/class):
     teacher: GET /register?day=YYYY-MM-DD                 the day's lessons with their marks
              PUT /register/:studentId/:day                 mark one student for one day (empty = the mark is removed)
              POST /register/:day/all-present               every unmarked lesson that day becomes "present"
              GET /register/month?month=YYYY-MM             every student's month at a glance
              GET|PUT /students/:id/review/:month           one student's month and the review
     student: GET /my/reviews                               the student's own shared reviews
   Days are Polish time (Europe/Warsaw), like the calendar. No AI is called. */
import { warsawNow, warsawToUtc, addDays, validDay } from "./classroom-calendar.js";

const ID = "[A-Za-z0-9_-]{8,40}";
const PRESENCE = ["present", "late", "absent", "excused"];
export const SKILLS = ["speaking", "listening", "reading", "writing", "vocabulary", "effort"];
const MONTH_RE = /^\d{4}-(0[1-9]|1[0-2])$/;
const monthEnd = mo => { const [y, m] = mo.split("-").map(Number); return mo + "-" + String(new Date(Date.UTC(y, m, 0)).getUTCDate()).padStart(2, "0"); };
const dayStart = d => warsawToUtc(d, "00:00");
const wDay = ms => warsawNow(ms).day;

/* Everything about one month (for one student, or everyone): lessons, register marks, homework and marking. */
async function loadMonth(env, month, sid) {
  const from = month + "-01", to = monthEnd(month), t0 = dayStart(from), t1 = dayStart(addDays(to, 1));
  const one = sid ? " AND x.student_id = ?" : "", b = sid ? [sid] : [];
  const [lessons, reg, hw, fb, taught] = await env.DB.batch([
    env.DB.prepare(`SELECT x.id, x.student_id, x.day, x.time, x.minutes, x.status FROM cl_lessons x WHERE x.day BETWEEN ? AND ?${one} ORDER BY x.day, x.time`).bind(from, to, ...b),
    env.DB.prepare(`SELECT x.* FROM cl_register x WHERE x.day BETWEEN ? AND ?${one}`).bind(from, to, ...b),
    env.DB.prepare(`SELECT x.id, x.student_id, x.created, x.due_on, x.status,
      (SELECT MIN(created) FROM cl_submissions s WHERE s.homework_id = x.id) handed FROM cl_homework x WHERE x.created >= ? AND x.created < ?${one}`).bind(t0, t1, ...b),
    env.DB.prepare(`SELECT x.student_id, x.created, x.score FROM cl_feedback x WHERE x.created >= ? AND x.created < ?${one}`).bind(t0, t1, ...b),
    env.DB.prepare(`SELECT x.student_id, x.taught_on, c.title FROM cl_taught x JOIN cl_classes c ON c.id = x.class_id WHERE x.taught_on BETWEEN ? AND ?${one} ORDER BY x.taught_on`).bind(from, to, ...b)]);
  return { month, from, to, lessons: lessons.results, reg: reg.results, hw: hw.results, fb: fb.results, taught: taught.results };
}

/* One student's month, from loadMonth's data. withNotes = the teacher's view. */
function summarize(data, sid, withNotes) {
  const today = warsawNow().day, days = new Map();
  const get = d => { if (!days.has(d)) days.set(d, { day: d, time: null, lessonId: null, cancelled: false, presence: null, hwGiven: false, hwChecked: false, autoGiven: 0, autoChecked: 0, note: "" }); return days.get(d); };
  for (const l of data.lessons) if (l.student_id === sid) {
    const d = days.get(l.day);
    if (d && d.lessonId && !d.cancelled && l.status === "cancelled") continue;   // a cancelled lesson never hides a real one the same day
    const x = get(l.day); x.time = l.time; x.lessonId = l.id; x.cancelled = l.status === "cancelled";
  }
  for (const r of data.reg) if (r.student_id === sid) {
    const x = get(r.day); x.presence = r.presence; x.hwGiven = !!r.hw_given; x.hwChecked = !!r.hw_checked; if (withNotes) x.note = r.note || "";
    if (x.cancelled && r.presence) x.cancelled = false;   // marked anyway: it happened
  }
  const hw = data.hw.filter(h => h.student_id === sid), fb = data.fb.filter(f => f.student_id === sid);
  for (const h of hw) get(wDay(h.created)).autoGiven++;
  for (const f of fb) get(wDay(f.created)).autoChecked++;
  const list = [...days.values()].sort((a, b) => a.day < b.day ? -1 : 1);
  if (!withNotes) list.forEach(d => delete d.note);
  const c = { lessons: 0, present: 0, late: 0, absent: 0, excused: 0, unmarked: 0, cancelled: 0, hwGiven: 0, hwChecked: 0 };
  for (const d of list) {
    if (d.presence) { c[d.presence]++; c.lessons++; }
    else if (d.cancelled) c.cancelled++;
    else if (d.lessonId) { c.lessons++; if (d.day <= today) c.unmarked++; }
    if (d.hwGiven || d.autoGiven) c.hwGiven++;
    if (d.hwChecked || d.autoChecked) c.hwChecked++;
  }
  const marked = c.present + c.late + c.absent + c.excused;
  c.attendance = marked ? Math.round(100 * (c.present + c.late) / marked) : null;
  const scores = fb.map(f => f.score).filter(s => s !== null && s !== undefined);
  const handed = hw.filter(h => h.handed);
  return { month: data.month, days: list, counts: c,
    homework: { given: hw.length, handedIn: handed.length, onTime: handed.filter(h => !h.due_on || wDay(h.handed) <= h.due_on).length, marked: fb.length,
      averageScore: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null },
    classes: data.taught.filter(t => t.student_id === sid).map(t => ({ day: t.taught_on, title: t.title })) };
}

const reviewOut = (r, teacher) => r ? { month: r.month, ratings: JSON.parse(r.ratings || "{}"), wentWell: r.went_well || "", workOn: r.work_on || "",
  ...(teacher ? { privateNote: r.private_note || "" } : {}), shared: r.shared || null, updated: r.updated } : null;

export async function registerRoute(x) {
  const { p, m, env, who, json, Bad, url, text, now } = x;

  if (who.role === "student") {
    if (p !== "/my/reviews" || m !== "GET") return null;
    const sid = who.student.id;
    const rs = (await env.DB.prepare("SELECT * FROM cl_reviews WHERE student_id = ? AND shared IS NOT NULL ORDER BY month DESC LIMIT 24").bind(sid).all()).results;
    const out = [];
    for (const r of rs) out.push({ ...reviewOut(r, false), summary: summarize(await loadMonth(env, r.month, sid), sid, false) });
    return json({ reviews: out });
  }
  if (who.role !== "teacher") return null;
  if (!(p.startsWith("/register") || /^\/students\/[^/]+\/review\//.test(p))) return null;

  if (p === "/register" && m === "GET") {
    const day = url.searchParams.get("day") || warsawNow().day;
    if (!validDay(day)) throw new Bad("day: YYYY-MM-DD");
    const t0 = dayStart(day), t1 = dayStart(addDays(day, 1));
    const [lessons, reg, hw, fb, studs] = await env.DB.batch([
      env.DB.prepare(`SELECT l.id, l.student_id, l.time, l.minutes, l.mode, l.status FROM cl_lessons l JOIN cl_students s ON s.id = l.student_id
        WHERE l.day = ? AND s.status != 'archived' ORDER BY l.time`).bind(day),
      env.DB.prepare("SELECT * FROM cl_register WHERE day = ?").bind(day),
      env.DB.prepare("SELECT student_id, COUNT(*) n FROM cl_homework WHERE created >= ? AND created < ? GROUP BY student_id").bind(t0, t1),
      env.DB.prepare("SELECT student_id, COUNT(*) n FROM cl_feedback WHERE created >= ? AND created < ? GROUP BY student_id").bind(t0, t1),
      env.DB.prepare("SELECT id, name, level, status FROM cl_students WHERE status != 'archived' ORDER BY name COLLATE NOCASE")]);
    const S = new Map(studs.results.map(s => [s.id, s])), R = new Map(reg.results.map(r => [r.student_id, r]));
    const H = new Map(hw.results.map(r => [r.student_id, r.n])), F = new Map(fb.results.map(r => [r.student_id, r.n]));
    const rows = [], seen = new Set();
    const row = (sid, l) => { const s = S.get(sid), r = R.get(sid); if (!s) return;
      seen.add(sid);
      rows.push({ studentId: sid, name: s.name, level: s.level, lessonId: l ? l.id : r?.lesson_id || null, time: l ? l.time : null, minutes: l ? l.minutes : null, mode: l ? l.mode : null,
        cancelled: !!l && l.status === "cancelled", presence: r?.presence || null, hwGiven: !!r?.hw_given, hwChecked: !!r?.hw_checked, note: r?.note || "",
        autoGiven: H.get(sid) || 0, autoChecked: F.get(sid) || 0 }); };
    const byStudent = new Map();   // one row per student: their first scheduled lesson that day (or the cancelled one if that's all)
    for (const l of lessons.results) { const o = byStudent.get(l.student_id); if (!o || (o.status === "cancelled" && l.status !== "cancelled")) byStudent.set(l.student_id, l); }
    for (const [sid, l] of byStudent) row(sid, l);
    for (const r of reg.results) if (!seen.has(r.student_id)) row(r.student_id, null);
    rows.sort((a, b) => (a.time || "99") < (b.time || "99") ? -1 : (a.time || "99") > (b.time || "99") ? 1 : a.name.localeCompare(b.name));
    return json({ day, today: warsawNow().day, rows, students: studs.results.filter(s => s.status === "active" || seen.has(s.id)).map(s => ({ id: s.id, name: s.name, level: s.level })) });
  }

  let mm = p.match(new RegExp(`^/register/(${ID})/(\\d{4}-\\d{2}-\\d{2})$`));
  if (mm && m === "PUT") {
    const [, sid, day] = mm;
    if (!validDay(day)) throw new Bad("day: YYYY-MM-DD");
    if (day > addDays(warsawNow().day, 1)) throw new Bad("you can't mark a day that hasn't happened yet");
    const st = await env.DB.prepare("SELECT id FROM cl_students WHERE id = ?").bind(sid).first();
    if (!st) return json({ error: "no such student" }, 404);
    const b = await x.body();
    const old = await env.DB.prepare("SELECT * FROM cl_register WHERE student_id = ? AND day = ?").bind(sid, day).first();
    const presence = "presence" in b ? (b.presence === null || b.presence === "" ? null : String(b.presence)) : old?.presence ?? null;
    if (presence !== null && !PRESENCE.includes(presence)) throw new Bad("presence: present, late, absent or excused");
    const given = "hwGiven" in b ? (b.hwGiven ? 1 : 0) : old?.hw_given || 0;
    const checked = "hwChecked" in b ? (b.hwChecked ? 1 : 0) : old?.hw_checked || 0;
    const note = "note" in b ? text(b.note, 500, "note") : old?.note || null;
    let lessonId = old?.lesson_id || null;
    if (b.lessonId) {
      const l = await env.DB.prepare("SELECT id FROM cl_lessons WHERE id = ? AND student_id = ? AND day = ?").bind(String(b.lessonId), sid, day).first();
      if (!l) throw new Bad("that lesson isn't on this day");
      lessonId = l.id;
    }
    if (!presence && !given && !checked && !note && !b.keep) {   // nothing left: forget the row
      await env.DB.prepare("DELETE FROM cl_register WHERE student_id = ? AND day = ?").bind(sid, day).run();
      return json({ mark: null });
    }
    await env.DB.prepare(`INSERT INTO cl_register (student_id, day, lesson_id, presence, hw_given, hw_checked, note, updated) VALUES (?,?,?,?,?,?,?,?)
      ON CONFLICT(student_id, day) DO UPDATE SET lesson_id = excluded.lesson_id, presence = excluded.presence, hw_given = excluded.hw_given,
      hw_checked = excluded.hw_checked, note = excluded.note, updated = excluded.updated`).bind(sid, day, lessonId, presence, given, checked, note || null, now()).run();
    return json({ mark: { studentId: sid, day, lessonId, presence, hwGiven: !!given, hwChecked: !!checked, note: note || "" } });
  }

  mm = p.match(/^\/register\/(\d{4}-\d{2}-\d{2})\/all-present$/);
  if (mm && m === "POST") {
    const day = mm[1];
    if (!validDay(day)) throw new Bad("day: YYYY-MM-DD");
    if (day > warsawNow().day) throw new Bad("you can't mark a day that hasn't happened yet");
    const ls = (await env.DB.prepare(`SELECT l.id, l.student_id FROM cl_lessons l JOIN cl_students s ON s.id = l.student_id
      WHERE l.day = ? AND l.status = 'scheduled' AND s.status != 'archived'`).bind(day).all()).results;
    const t = now(), done = new Set();
    const stmts = [];
    for (const l of ls) { if (done.has(l.student_id)) continue; done.add(l.student_id);
      stmts.push(env.DB.prepare(`INSERT INTO cl_register (student_id, day, lesson_id, presence, hw_given, hw_checked, updated) VALUES (?,?,?,'present',0,0,?)
        ON CONFLICT(student_id, day) DO UPDATE SET presence = COALESCE(cl_register.presence, 'present'), lesson_id = COALESCE(cl_register.lesson_id, excluded.lesson_id), updated = excluded.updated`)
        .bind(l.student_id, day, l.id, t)); }
    if (stmts.length) await env.DB.batch(stmts);
    return json({ ok: true, students: done.size });
  }

  if (p === "/register/month" && m === "GET") {
    const month = url.searchParams.get("month") || warsawNow().day.slice(0, 7);
    if (!MONTH_RE.test(month)) throw new Bad("month: YYYY-MM");
    const data = await loadMonth(env, month, null);
    const [studs, revs] = await env.DB.batch([
      env.DB.prepare("SELECT id, name, level, status FROM cl_students WHERE status != 'archived' ORDER BY name COLLATE NOCASE"),
      env.DB.prepare("SELECT student_id, shared, updated FROM cl_reviews WHERE month = ?").bind(month)]);
    const R = new Map(revs.results.map(r => [r.student_id, r]));
    const busy = new Set([...data.lessons, ...data.reg, ...data.hw, ...data.fb, ...data.taught].map(r => r.student_id));
    const out = studs.results.filter(s => s.status === "active" || busy.has(s.id) || R.has(s.id)).map(s => {
      const sum = summarize(data, s.id, false), r = R.get(s.id);
      return { id: s.id, name: s.name, level: s.level, status: s.status, counts: sum.counts, homework: sum.homework,
        days: sum.days.map(d => ({ day: d.day, presence: d.presence, cancelled: d.cancelled, lesson: !!d.lessonId })),
        review: r ? (r.shared ? "shared" : "draft") : null };
    });
    return json({ month, today: warsawNow().day, students: out });
  }

  mm = p.match(new RegExp(`^/students/(${ID})/review/(\\d{4}-\\d{2})$`));
  if (mm) {
    const [, sid, month] = mm;
    if (!MONTH_RE.test(month)) throw new Bad("month: YYYY-MM");
    const st = await env.DB.prepare("SELECT id, name, level, status FROM cl_students WHERE id = ?").bind(sid).first();
    if (!st) return json({ error: "no such student" }, 404);
    if (m === "GET") {
      const r = await env.DB.prepare("SELECT * FROM cl_reviews WHERE student_id = ? AND month = ?").bind(sid, month).first();
      return json({ student: { id: st.id, name: st.name, level: st.level, status: st.status }, summary: summarize(await loadMonth(env, month, sid), sid, true), review: reviewOut(r, true), skills: SKILLS });
    }
    if (m === "PUT") {
      const b = await x.body();
      const ratings = {};
      if (b.ratings !== undefined && b.ratings !== null) {
        if (typeof b.ratings !== "object" || Array.isArray(b.ratings)) throw new Bad("ratings: not right");
        for (const k of SKILLS) { const v = b.ratings[k]; if (v === undefined || v === null || v === "") continue;
          const n = Number(v); if (!Number.isInteger(n) || n < 1 || n > 5) throw new Bad(k + ": 1–5"); ratings[k] = n; }
      }
      const old = await env.DB.prepare("SELECT shared, created FROM cl_reviews WHERE student_id = ? AND month = ?").bind(sid, month).first();
      const t = now(), shared = b.share === true ? (old?.shared || t) : b.share === false ? null : old?.shared || null;
      const f = { wentWell: text(b.wentWell, 2000, "what went well"), workOn: text(b.workOn, 2000, "what to work on"), privateNote: text(b.privateNote, 2000, "private note") };
      if (shared && !Object.keys(ratings).length && !f.wentWell && !f.workOn) throw new Bad("write something or give a rating before you share it");
      await env.DB.prepare(`INSERT INTO cl_reviews (student_id, month, ratings, went_well, work_on, private_note, shared, created, updated) VALUES (?,?,?,?,?,?,?,?,?)
        ON CONFLICT(student_id, month) DO UPDATE SET ratings = excluded.ratings, went_well = excluded.went_well, work_on = excluded.work_on,
        private_note = excluded.private_note, shared = excluded.shared, updated = excluded.updated`)
        .bind(sid, month, JSON.stringify(ratings), f.wentWell || null, f.workOn || null, f.privateNote || null, shared, old?.created || t, t).run();
      if (shared && !old?.shared) x.notify?.(sid, "review", { month });
      const r = await env.DB.prepare("SELECT * FROM cl_reviews WHERE student_id = ? AND month = ?").bind(sid, month).first();
      return json({ review: reviewOut(r, true) });
    }
  }
  return null;
}
