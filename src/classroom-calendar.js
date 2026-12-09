/* Psotek Classroom: the lesson calendar.
   The teacher books lessons for one student (date, time, length, online or in person, a meeting link or a place,
   repeat weekly), moves or cancels them with a note, and sees every student's lessons week by week.
   The student sees a month or week calendar with their lessons, homework due dates and the classes already taught,
   and can add lessons to their own calendar app (.ics file).

   All dates and times are Polish time (Europe/Warsaw), stored as the text the teacher typed: day 'YYYY-MM-DD', time 'HH:MM'.
   They are turned into exact moments only for the .ics files.

   Routes (under /api/class):
     student: GET /my/calendar?from&to, GET /my/calendar.ics, GET /my/lessons/:id.ics   (always the student's own, from the session)
     teacher: GET /calendar?from&to, POST /students/:id/lessons, PATCH|DELETE /lessons/:id, POST /lessons/:id/cancel, POST /lessons/:id/restore
   No AI is called. */

const ID = "[A-Za-z0-9_-]{8,40}";
const TZ = "Europe/Warsaw";
const MODES = ["online", "in_person"];
const SITE = "https://psotnyjez.com";
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/, TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
export const validDay = s => { if (!DATE_RE.test(s)) return false; const d = new Date(s + "T00:00:00Z"); return !isNaN(d) && d.toISOString().slice(0, 10) === s; };
export const addDays = (day, n) => { const d = new Date(day + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const dayDiff = (a, b) => Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 864e5);
const toMin = t => +t.slice(0, 2) * 60 + +t.slice(3, 5);

/* The exact moment of a Polish date and time (handles summer time). */
export function warsawToUtc(day, time) {
  const [y, mo, d] = day.split("-").map(Number), [h, mi] = time.split(":").map(Number);
  const guess = Date.UTC(y, mo - 1, d, h, mi);
  const off = t => {   // minutes Warsaw is ahead of UTC at moment t
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })
      .formatToParts(new Date(t)).map(x => [x.type, x.value]));
    return (Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute) - t) / 6e4;
  };
  let t = guess - off(guess) * 6e4;
  t = guess - off(t) * 6e4;   // second pass for the days the clocks change
  return t;
}
export function warsawNow(t = Date.now()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })
    .formatToParts(new Date(t)).map(x => [x.type, x.value]));
  return { day: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
}

const lessonOut = (l, extra = {}) => ({ id: l.id, day: l.day, time: l.time, minutes: l.minutes, mode: l.mode, place: l.place || "", status: l.status,
  note: l.note || "", movedFrom: l.moved_from || null, series: !!l.series_id, start: warsawToUtc(l.day, l.time), ...extra });

function range(url, Bad, maxDays = 120) {
  const from = url.searchParams.get("from") || "", to = url.searchParams.get("to") || "";
  if (!validDay(from) || !validDay(to)) throw new Bad("dates: YYYY-MM-DD");
  if (from > to) throw new Bad("the start date is after the end date");
  if (dayDiff(from, to) > maxDays) throw new Bad("at most " + maxDays + " days at a time");
  return { from, to };
}

/* ---------- .ics files ---------- */
const icsText = s => String(s ?? "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
const icsTime = t => new Date(t).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
function fold(line) {   // lines longer than 75 bytes are split, as the format asks
  const out = []; let cur = "", n = 0;
  for (const ch of line) { const b = new TextEncoder().encode(ch).length; if (n + b > 74) { out.push(cur); cur = " "; n = 1; } cur += ch; n += b; }
  out.push(cur); return out.join("\r\n");
}
export function lessonsIcs(lessons, stamp = Date.now()) {
  const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Psotek Classroom//Lessons//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:English lessons"];
  for (const l of lessons) {
    const start = warsawToUtc(l.day, l.time), online = l.mode === "online";
    const link = online && /^https:\/\//.test(l.place || "") ? l.place : "";
    const desc = [online ? "Online lesson." : "In-person lesson.", link ? "Join: " + link : "", l.note || "", "Classroom: " + SITE + "/classroom#calendar"].filter(Boolean).join("\n");
    L.push("BEGIN:VEVENT", "UID:" + l.id + "@psotnyjez.com", "DTSTAMP:" + icsTime(stamp), "DTSTART:" + icsTime(start), "DTEND:" + icsTime(start + l.minutes * 6e4),
      "SUMMARY:" + icsText("English lesson" + (online ? " (online)" : "")), "DESCRIPTION:" + icsText(desc));
    if (l.place) L.push("LOCATION:" + icsText(l.place));
    if (link) L.push("URL:" + icsText(link));
    if (l.status === "cancelled") L.push("STATUS:CANCELLED");
    L.push("BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:English lesson", "TRIGGER:-PT30M", "END:VALARM", "END:VEVENT");
  }
  L.push("END:VCALENDAR");
  return L.map(fold).join("\r\n") + "\r\n";
}
const icsResponse = (body, name) => new Response(body, { headers: { "content-type": "text/calendar; charset=utf-8", "content-disposition": `attachment; filename="${name}"`, "cache-control": "no-store" } });

/* ---------- the teacher's form ---------- */
function lessonFields(b, Bad, text, create) {
  const f = {};
  if (create || "day" in b) { f.day = String(b.day || ""); if (!validDay(f.day)) throw new Bad("date: YYYY-MM-DD"); }
  if (create || "time" in b) { f.time = String(b.time || ""); if (!TIME_RE.test(f.time)) throw new Bad("time: HH:MM"); }
  if (create || "minutes" in b) { const n = Number(b.minutes ?? 60); if (!Number.isInteger(n) || n < 15 || n > 240) throw new Bad("length: 15–240 minutes"); f.minutes = n; }
  if (create || "mode" in b) { f.mode = b.mode || "online"; if (!MODES.includes(f.mode)) throw new Bad("online or in person"); }
  if (create || "place" in b) {
    f.place = text(b.place, 300, "link or place");
    if (f.place && /^[a-z][a-z0-9+.-]*:/i.test(f.place)) {   // a link must be a normal https link (no javascript: and the like)
      let u; try { u = new URL(f.place); } catch { throw new Bad("the link doesn't look right"); }
      if (u.protocol !== "https:") throw new Bad("the link must start with https://");
    }
  }
  if ("note" in b) f.note = text(b.note, 500, "note");
  return f;
}
/* Other lessons that overlap (any student): only a warning, the teacher decides. */
async function clashes(env, list, skipIds = []) {
  const out = [];
  for (const l of list) {
    const r = (await env.DB.prepare(`SELECT l.id, l.day, l.time, l.minutes, s.name FROM cl_lessons l JOIN cl_students s ON s.id = l.student_id
      WHERE l.day = ? AND l.status = 'scheduled' AND s.status != 'archived'`).bind(l.day).all()).results;
    for (const o of r) {
      if (skipIds.includes(o.id)) continue;
      const a = toMin(l.time), b = toMin(o.time);
      if (a < b + o.minutes && b < a + l.minutes) out.push({ day: o.day, time: o.time, student: o.name });
    }
    if (out.length >= 10) break;
  }
  return out;
}

/* ---------- routes ---------- */
export async function calendarRoute(x) {
  const { p, m, env, who, json, Bad, url, text } = x;

  if (who.role === "student") {
    const sid = who.student.id;
    if (p === "/my/calendar" && m === "GET") {
      const { from, to } = range(url, Bad);
      const [lessons, hw, taught] = await env.DB.batch([
        env.DB.prepare("SELECT * FROM cl_lessons WHERE student_id = ? AND day BETWEEN ? AND ? ORDER BY day, time").bind(sid, from, to),
        env.DB.prepare(`SELECT h.id, h.kind, h.due_on, h.status, c.title FROM cl_homework h LEFT JOIN cl_classes c ON c.id = h.class_id
          WHERE h.student_id = ? AND h.due_on BETWEEN ? AND ? ORDER BY h.due_on`).bind(sid, from, to),
        env.DB.prepare(`SELECT t.id, t.taught_on, c.title FROM cl_taught t JOIN cl_classes c ON c.id = t.class_id
          WHERE t.student_id = ? AND t.taught_on BETWEEN ? AND ? ORDER BY t.taught_on`).bind(sid, from, to)]);
      const nw = warsawNow();
      const next = await env.DB.prepare(`SELECT * FROM cl_lessons WHERE student_id = ? AND status = 'scheduled' AND (day > ? OR (day = ? AND time >= ?))
        ORDER BY day, time LIMIT 1`).bind(sid, nw.day, nw.day, nw.time).first();
      return json({ today: nw.day, from, to, next: next ? lessonOut(next) : null,
        lessons: lessons.results.map(l => lessonOut(l)),
        homework: hw.results.map(h => ({ id: h.id, kind: h.kind, due: h.due_on, status: h.status, title: h.title })),
        taught: taught.results.map(t => ({ id: t.id, day: t.taught_on, title: t.title })) });
    }
    if (p === "/my/calendar.ics" && m === "GET") {   // every lesson from a month ago to six months ahead
      const t = warsawNow().day;
      const r = (await env.DB.prepare("SELECT * FROM cl_lessons WHERE student_id = ? AND day BETWEEN ? AND ? ORDER BY day, time").bind(sid, addDays(t, -31), addDays(t, 183)).all()).results;
      return icsResponse(lessonsIcs(r), "english-lessons.ics");
    }
    const mi = p.match(new RegExp(`^/my/lessons/(${ID})\\.ics$`));
    if (mi && m === "GET") {
      const l = await env.DB.prepare("SELECT * FROM cl_lessons WHERE id = ? AND student_id = ?").bind(mi[1], sid).first();
      if (!l) return json({ error: "not found" }, 404);   // someone else's lesson gets the same answer as no lesson
      return icsResponse(lessonsIcs([l]), "english-lesson-" + l.day + ".ics");
    }
    return null;
  }

  if (who.role !== "teacher") return null;

  if (p === "/calendar" && m === "GET") {
    const { from, to } = range(url, Bad, 62);
    const [lessons, taught, hw] = await env.DB.batch([
      env.DB.prepare(`SELECT l.*, s.name, s.level, s.status student_status FROM cl_lessons l JOIN cl_students s ON s.id = l.student_id
        WHERE l.day BETWEEN ? AND ? AND s.status != 'archived' ORDER BY l.day, l.time`).bind(from, to),
      env.DB.prepare(`SELECT t.student_id, t.taught_on, c.title FROM cl_taught t JOIN cl_classes c ON c.id = t.class_id WHERE t.taught_on BETWEEN ? AND ?`).bind(from, to),
      env.DB.prepare(`SELECT h.due_on, COUNT(*) n FROM cl_homework h JOIN cl_students s ON s.id = h.student_id WHERE h.due_on BETWEEN ? AND ? AND s.status != 'archived' GROUP BY h.due_on`).bind(from, to)]);
    return json({ today: warsawNow().day, from, to,
      lessons: lessons.results.map(l => lessonOut(l, { studentId: l.student_id, student: l.name, level: l.level, studentStatus: l.student_status })),
      taught: taught.results.map(t => ({ studentId: t.student_id, day: t.taught_on, title: t.title })),
      homeworkDue: Object.fromEntries(hw.results.map(h => [h.due_on, h.n])) });
  }

  let mm = p.match(new RegExp(`^/students/(${ID})/lessons$`));
  if (mm) {
    const st = await env.DB.prepare("SELECT id, name, status FROM cl_students WHERE id = ?").bind(mm[1]).first();
    if (!st) return json({ error: "no such student" }, 404);
    if (m === "GET") {   // this student's lessons, from 30 days ago on
      const r = (await env.DB.prepare("SELECT * FROM cl_lessons WHERE student_id = ? AND day >= ? ORDER BY day, time LIMIT 100").bind(st.id, addDays(warsawNow().day, -30)).all()).results;
      return json({ lessons: r.map(l => lessonOut(l)) });
    }
    if (m === "POST") {   // book one lesson, or the same time every week
      if (st.status === "archived") throw new Bad("bring the student back first");
      const b = await x.body(), f = lessonFields(b, Bad, text, true);
      const weeks = b.repeatWeeks === undefined || b.repeatWeeks === null || b.repeatWeeks === "" ? 1 : Number(b.repeatWeeks);
      if (!Number.isInteger(weeks) || weeks < 1 || weeks > 52) throw new Bad("repeat: 1–52 weeks");
      const series = weeks > 1 ? x.randomId(9) : null, t = x.now();
      const rows = Array.from({ length: weeks }, (_, i) => ({ id: x.randomId(12), day: addDays(f.day, 7 * i), time: f.time, minutes: f.minutes }));
      const warn = await clashes(env, rows);
      await env.DB.batch(rows.map(r => env.DB.prepare(`INSERT INTO cl_lessons (id, student_id, series_id, day, time, minutes, mode, place, status, note, created, updated)
        VALUES (?,?,?,?,?,?,?,?,'scheduled',?,?,?)`).bind(r.id, st.id, series, r.day, f.time, f.minutes, f.mode, f.place, f.note ?? null, t, t)));
      x.notify?.(st.id, "schedule", { change: "booked", day: f.day, time: f.time, mode: f.mode, weeks });
      const out = (await env.DB.prepare(`SELECT * FROM cl_lessons WHERE id IN (${rows.map(() => "?").join(",")}) ORDER BY day`).bind(...rows.map(r => r.id)).all()).results;
      return json({ lessons: out.map(l => lessonOut(l)), clashes: warn }, 201);
    }
  }

  mm = p.match(new RegExp(`^/lessons/(${ID})(/cancel|/restore)?$`));
  if (!mm) return null;
  const l = await env.DB.prepare("SELECT l.*, s.status student_status FROM cl_lessons l JOIN cl_students s ON s.id = l.student_id WHERE l.id = ?").bind(mm[1]).first();
  if (!l) return json({ error: "no such lesson" }, 404);
  const b = m === "GET" ? {} : m === "DELETE" ? Object.fromEntries(url.searchParams) : await x.body();
  const scope = b.scope === "following" && l.series_id ? "following" : "one";
  /* "this lesson" or "this and the following ones" of the same weekly series */
  const targets = scope === "one" ? [l] : (await env.DB.prepare(`SELECT * FROM cl_lessons WHERE series_id = ? AND (day > ? OR (day = ? AND time >= ?)) ORDER BY day, time`)
    .bind(l.series_id, l.day, l.day, l.time).all()).results;
  const ids = targets.map(r => r.id);
  const fresh = async () => (await env.DB.prepare(`SELECT * FROM cl_lessons WHERE id IN (${ids.map(() => "?").join(",")}) ORDER BY day, time`).bind(...ids).all()).results.map(r => lessonOut(r));

  if (!mm[2] && m === "GET") return json({ lesson: lessonOut(l, { studentId: l.student_id }) });

  if (!mm[2] && m === "PATCH") {   // move, or change the link, place or length
    const f = lessonFields(b, Bad, text, false);
    if (!Object.keys(f).length) return json({ lessons: await fresh() });
    const shift = f.day ? dayDiff(l.day, f.day) : 0, t = x.now();
    const moved = r => (shift || (f.time && f.time !== r.time));
    const changed = targets.map(r => ({ ...r, day: addDays(r.day, shift), time: f.time || r.time, minutes: f.minutes || r.minutes }));
    const warn = await clashes(env, changed.filter(r => r.status === "scheduled"), ids);
    await env.DB.batch(targets.map((r, i) => {
      const c = changed[i];
      return env.DB.prepare(`UPDATE cl_lessons SET day = ?, time = ?, minutes = ?, mode = ?, place = ?, note = ?, moved_from = ?, reminded = NULL, updated = ? WHERE id = ?`)
        .bind(c.day, c.time, c.minutes, f.mode || r.mode, "place" in f ? f.place : r.place, "note" in f ? f.note : r.note,
          moved(r) ? (r.moved_from || r.day + " " + r.time) : r.moved_from, t, r.id);
    }));
    if (moved(l) || "place" in f || f.mode) x.notify?.(l.student_id, "schedule", { change: moved(l) ? "moved" : "updated", day: changed[0].day, time: changed[0].time, mode: f.mode || l.mode, weeks: targets.length, note: f.note });
    return json({ lessons: await fresh(), clashes: warn });
  }
  if (mm[2] === "/cancel" && m === "POST") {   // the lesson stays on the student's calendar, crossed out, with the note
    const note = text(b.note, 500, "note"), live = targets.filter(r => r.status === "scheduled");
    if (live.length) await env.DB.batch(live.map(r => env.DB.prepare("UPDATE cl_lessons SET status = 'cancelled', note = ?, updated = ? WHERE id = ?").bind(note, x.now(), r.id)));
    if (live.length) x.notify?.(l.student_id, "schedule", { change: "cancelled", day: live[0].day, time: live[0].time, weeks: live.length, note });
    return json({ lessons: await fresh() });
  }
  if (mm[2] === "/restore" && m === "POST") {   // undo a cancel
    if (l.status !== "cancelled") return json({ lessons: await fresh() });
    await env.DB.prepare("UPDATE cl_lessons SET status = 'scheduled', note = NULL, reminded = NULL, updated = ? WHERE id = ?").bind(x.now(), l.id).run();
    x.notify?.(l.student_id, "schedule", { change: "booked", day: l.day, time: l.time, mode: l.mode, weeks: 1 });
    return json({ lessons: (await fresh()) });
  }
  if (!mm[2] && m === "DELETE") {   // booked by mistake: removed without telling the student
    await env.DB.batch(ids.map(id => env.DB.prepare("DELETE FROM cl_lessons WHERE id = ?").bind(id)));
    return json({ removed: ids.length });
  }
  return null;
}

/* ---------- daily reminders: lessons tomorrow (one message per student, one summary for the teacher) ---------- */
export async function lessonReminders(env, send, t = Date.now()) {
  const tomorrow = addDays(warsawNow(t).day, 1);
  const r = (await env.DB.prepare(`SELECT l.id, l.student_id, l.time, l.mode, s.name FROM cl_lessons l JOIN cl_students s ON s.id = l.student_id
    WHERE l.day = ? AND l.status = 'scheduled' AND s.status = 'active' AND l.reminded IS NULL ORDER BY l.time`).bind(tomorrow).all()).results;
  if (!r.length) return 0;
  const byStudent = new Map();
  for (const l of r) { if (!byStudent.has(l.student_id)) byStudent.set(l.student_id, []); byStudent.get(l.student_id).push(l); }
  for (const [sid, ls] of byStudent) await send(sid, "lesson", { day: tomorrow, time: ls[0].time, mode: ls[0].mode, count: ls.length }).catch(e => console.error("lesson reminder", e?.message));
  await send("teacher", "lessons", { day: tomorrow, list: r.map(l => l.time + " " + l.name) }).catch(e => console.error("lesson summary", e?.message));
  await env.DB.batch(r.map(l => env.DB.prepare("UPDATE cl_lessons SET reminded = ? WHERE id = ?").bind(t, l.id)));
  return r.length;
}
