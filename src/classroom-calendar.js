/* Psotek Classroom: the lesson calendar.
   The teacher books lessons for one student (date, time, length, online or in person, a meeting link or a place,
   repeat weekly), moves or cancels them with a note, and sees every student's lessons week by week.
   The student sees a month or week calendar with their lessons, homework due dates and the classes already taught,
   and can add lessons to their own calendar app (.ics file).

   All dates and times are Polish time (Europe/Warsaw), stored as the text the teacher typed: day 'YYYY-MM-DD', time 'HH:MM'.
   They are turned into exact moments only for the .ics files.

   Routes (under /api/class):
     student: GET /my/calendar?from&to, GET /my/calendar.ics, GET /my/lessons/:id.ics   (always the student's own, from the session)
              GET|POST|DELETE /my/calendar/feed     a private link to subscribe to in a calendar app
              POST|DELETE /my/lessons/:id/move-request   ask the teacher to move a lesson (or take the request back)
     teacher: GET /calendar?from&to, POST /students/:id/lessons, PATCH|DELETE /lessons/:id, POST /lessons/:id/cancel, POST /lessons/:id/restore,
              POST /lessons/:id/decline   (say no to a request to move it)
     anyone with the link: GET /feed/:secret.ics   (no sign-in: calendar apps can't sign in; the secret is 256 random bits, only its hash is stored)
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

const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const feedHash = async t => b64u(await crypto.subtle.digest("SHA-256", new TextEncoder().encode("psotek-cal-feed:" + t)));
const reqOut = r => r && r.rid ? { id: r.rid, status: r.rstatus, message: r.rmessage || "", wantDay: r.rday || null, wantTime: r.rtime || null, answer: r.ranswer || "", created: r.rcreated } : null;
/* the latest request to move each lesson, joined onto lesson rows */
const REQ_JOIN = `LEFT JOIN cl_lesson_requests q ON q.id = (SELECT id FROM cl_lesson_requests WHERE lesson_id = l.id ORDER BY created DESC LIMIT 1)`;
const REQ_COLS = `q.id rid, q.status rstatus, q.message rmessage, q.want_day rday, q.want_time rtime, q.answer ranswer, q.created rcreated`;
const lessonOut = (l, extra = {}) => ({ id: l.id, day: l.day, time: l.time, minutes: l.minutes, mode: l.mode, place: l.place || "", status: l.status,
  note: l.note || "", movedFrom: l.moved_from || null, series: !!l.series_id, start: warsawToUtc(l.day, l.time), request: reqOut(l), ...extra });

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
export function lessonsIcs(lessons, stamp = Date.now(), feed = false) {
  const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Psotek Classroom//Lessons//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:English lessons"];
  if (feed) L.push("REFRESH-INTERVAL;VALUE=DURATION:PT1H", "X-PUBLISHED-TTL:PT1H");   // calendar apps check for changes about once an hour
  for (const l of lessons) {
    const start = warsawToUtc(l.day, l.time), online = l.mode === "online";
    const link = online && /^https:\/\//.test(l.place || "") ? l.place : "";
    const desc = [online ? "Online lesson." : "In-person lesson.", link ? "Join: " + link : "", l.note || "", "Classroom: " + SITE + "/classroom#calendar"].filter(Boolean).join("\n");
    L.push("BEGIN:VEVENT", "UID:" + l.id + "@psotnyjez.com", "DTSTAMP:" + icsTime(stamp), "SEQUENCE:" + Math.floor((l.updated || 0) / 1000 % 2e9), "DTSTART:" + icsTime(start), "DTEND:" + icsTime(start + l.minutes * 6e4),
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

/* ---------- the subscribed calendar link (no sign-in) ---------- */
export async function feedRoute(env, p, m) {
  const mf = p.match(/^\/feed\/([A-Za-z0-9_-]{40,50})\.ics$/);
  if (!mf || m !== "GET") return null;
  const f = await env.DB.prepare("SELECT f.student_id, s.status FROM cl_cal_feeds f JOIN cl_students s ON s.id = f.student_id WHERE f.token_hash = ?").bind(await feedHash(mf[1])).first();
  if (!f || f.status === "archived") return new Response("Not found", { status: 404, headers: { "cache-control": "no-store" } });
  const t = warsawNow().day, now = Date.now();
  const r = (await env.DB.prepare("SELECT * FROM cl_lessons WHERE student_id = ? AND day BETWEEN ? AND ? ORDER BY day, time").bind(f.student_id, addDays(t, -31), addDays(t, 183)).all()).results;
  await env.DB.prepare("UPDATE cl_cal_feeds SET last_used = ? WHERE student_id = ?").bind(now, f.student_id).run();
  return new Response(lessonsIcs(r, now, true), { headers: { "content-type": "text/calendar; charset=utf-8", "cache-control": "private, max-age=900", "x-robots-tag": "noindex" } });
}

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
      const { from, to } = range(url, Bad, 370);   // up to a year, for the year view
      const [lessons, hw, taught, reg] = await env.DB.batch([
        env.DB.prepare(`SELECT l.*, ${REQ_COLS} FROM cl_lessons l ${REQ_JOIN} WHERE l.student_id = ? AND l.day BETWEEN ? AND ? ORDER BY l.day, l.time`).bind(sid, from, to),
        env.DB.prepare(`SELECT h.id, h.kind, h.due_on, h.status, c.title FROM cl_homework h LEFT JOIN cl_classes c ON c.id = h.class_id
          WHERE h.student_id = ? AND h.due_on BETWEEN ? AND ? ORDER BY h.due_on`).bind(sid, from, to),
        env.DB.prepare(`SELECT t.id, t.taught_on, c.title FROM cl_taught t JOIN cl_classes c ON c.id = t.class_id
          WHERE t.student_id = ? AND t.taught_on BETWEEN ? AND ? ORDER BY t.taught_on`).bind(sid, from, to),
        env.DB.prepare(`SELECT day FROM cl_register WHERE student_id = ? AND presence IN ('present','late') AND day BETWEEN ? AND ? ORDER BY day`).bind(sid, from, to)]);
      const nw = warsawNow();
      const next = await env.DB.prepare(`SELECT l.*, ${REQ_COLS} FROM cl_lessons l ${REQ_JOIN} WHERE l.student_id = ? AND l.status = 'scheduled' AND (l.day > ? OR (l.day = ? AND l.time >= ?))
        ORDER BY l.day, l.time LIMIT 1`).bind(sid, nw.day, nw.day, nw.time).first();
      return json({ today: nw.day, from, to, next: next ? lessonOut(next) : null,
        lessons: lessons.results.map(l => lessonOut(l)),
        homework: hw.results.map(h => ({ id: h.id, kind: h.kind, due: h.due_on, status: h.status, title: h.title })),
        taught: taught.results.map(t => ({ id: t.id, day: t.taught_on, title: t.title })),
        attended: reg.results.map(r => r.day) });
    }
    if (p === "/my/calendar.ics" && m === "GET") {   // every lesson from a month ago to six months ahead
      const t = warsawNow().day;
      const r = (await env.DB.prepare("SELECT * FROM cl_lessons WHERE student_id = ? AND day BETWEEN ? AND ? ORDER BY day, time").bind(sid, addDays(t, -31), addDays(t, 183)).all()).results;
      return icsResponse(lessonsIcs(r), "english-lessons.ics");
    }
    if (p === "/my/calendar/feed") {   // the private subscribe link: only its hash is kept, so a new one is made each time it's shown
      if (m === "GET") { const f = await env.DB.prepare("SELECT created, last_used FROM cl_cal_feeds WHERE student_id = ?").bind(sid).first();
        return json({ on: !!f, created: f?.created || null, lastUsed: f?.last_used || null }); }
      if (m === "POST") {
        const token = x.randomId(32);
        await env.DB.prepare("INSERT INTO cl_cal_feeds (student_id, token_hash, created) VALUES (?,?,?) ON CONFLICT(student_id) DO UPDATE SET token_hash = excluded.token_hash, created = excluded.created, last_used = NULL")
          .bind(sid, await feedHash(token), x.now()).run();
        const link = url.origin + "/api/class/feed/" + token + ".ics";
        return json({ on: true, url: link, webcal: link.replace(/^https?:/, "webcal:") }, 201);
      }
      if (m === "DELETE") { await env.DB.prepare("DELETE FROM cl_cal_feeds WHERE student_id = ?").bind(sid).run(); return json({ on: false }); }
    }
    const mr = p.match(new RegExp(`^/my/lessons/(${ID})/move-request$`));
    if (mr) {
      const l = await env.DB.prepare("SELECT * FROM cl_lessons WHERE id = ? AND student_id = ?").bind(mr[1], sid).first();
      if (!l) return json({ error: "not found" }, 404);
      if (m === "POST") {
        const b = await x.body();
        if (l.status !== "scheduled") throw new Bad("this lesson is cancelled");
        if (warsawToUtc(l.day, l.time) < Date.now()) throw new Bad("this lesson has already started");
        const message = text(b.message, 500, "message");
        const wantDay = b.day ? String(b.day) : null, wantTime = b.time ? String(b.time) : null;
        if (wantDay && !validDay(wantDay)) throw new Bad("date: YYYY-MM-DD");
        if (wantTime && !TIME_RE.test(wantTime)) throw new Bad("time: HH:MM");
        if (wantDay && wantDay < warsawNow().day) throw new Bad("that day has passed");
        if (!message && !wantDay) throw new Bad("write a message or choose a new time");
        const open = await env.DB.prepare("SELECT id FROM cl_lesson_requests WHERE lesson_id = ? AND status = 'open'").bind(l.id).first();
        if (open) throw new Bad("you've already asked to move this lesson", 409);
        const n = await env.DB.prepare("SELECT COUNT(*) n FROM cl_lesson_requests WHERE student_id = ? AND created > ?").bind(sid, x.now() - 864e5).first();
        if ((n?.n || 0) >= 10) throw new Bad("too many requests today", 429);
        await env.DB.prepare("INSERT INTO cl_lesson_requests (id, lesson_id, student_id, message, want_day, want_time, status, created) VALUES (?,?,?,?,?,?,'open',?)")
          .bind(x.randomId(12), l.id, sid, message, wantDay, wantTime, x.now()).run();
        x.notify?.("teacher", "moveRequest", { student: who.student.name, day: l.day, time: l.time, lessonId: l.id });
        const r = await env.DB.prepare(`SELECT l.*, ${REQ_COLS} FROM cl_lessons l ${REQ_JOIN} WHERE l.id = ?`).bind(l.id).first();
        return json({ lesson: lessonOut(r) }, 201);
      }
      if (m === "DELETE") {   // take the request back while it's still open
        await env.DB.prepare("DELETE FROM cl_lesson_requests WHERE lesson_id = ? AND student_id = ? AND status = 'open'").bind(l.id, sid).run();
        const r = await env.DB.prepare(`SELECT l.*, ${REQ_COLS} FROM cl_lessons l ${REQ_JOIN} WHERE l.id = ?`).bind(l.id).first();
        return json({ lesson: lessonOut(r) });
      }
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
    const { from, to } = range(url, Bad, 370);   // up to a year, for the year view
    const [lessons, taught, hw, reg] = await env.DB.batch([
      env.DB.prepare(`SELECT l.*, s.name, s.level, s.status student_status, ${REQ_COLS} FROM cl_lessons l JOIN cl_students s ON s.id = l.student_id ${REQ_JOIN}
        WHERE l.day BETWEEN ? AND ? AND s.status != 'archived' ORDER BY l.day, l.time`).bind(from, to),
      env.DB.prepare(`SELECT t.student_id, t.taught_on, c.title FROM cl_taught t JOIN cl_classes c ON c.id = t.class_id WHERE t.taught_on BETWEEN ? AND ?`).bind(from, to),
      env.DB.prepare(`SELECT h.due_on, COUNT(*) n FROM cl_homework h JOIN cl_students s ON s.id = h.student_id WHERE h.due_on BETWEEN ? AND ? AND s.status != 'archived' GROUP BY h.due_on`).bind(from, to),
      env.DB.prepare(`SELECT r.day, r.student_id, s.name, s.level FROM cl_register r JOIN cl_students s ON s.id = r.student_id
        WHERE r.presence IN ('present','late') AND r.day BETWEEN ? AND ? AND s.status != 'archived' ORDER BY r.day`).bind(from, to)]);
    const open = (await env.DB.prepare(`SELECT q.id, q.message, q.want_day, q.want_time, q.created, l.id lesson_id, l.day, l.time, s.name FROM cl_lesson_requests q
      JOIN cl_lessons l ON l.id = q.lesson_id JOIN cl_students s ON s.id = q.student_id WHERE q.status = 'open' AND s.status != 'archived' ORDER BY l.day, l.time LIMIT 50`).all()).results;
    return json({ today: warsawNow().day, from, to,
      requests: open.map(q => ({ id: q.id, lessonId: q.lesson_id, student: q.name, day: q.day, time: q.time, message: q.message || "", wantDay: q.want_day, wantTime: q.want_time, created: q.created })),
      lessons: lessons.results.map(l => lessonOut(l, { studentId: l.student_id, student: l.name, level: l.level, studentStatus: l.student_status })),
      taught: taught.results.map(t => ({ studentId: t.student_id, day: t.taught_on, title: t.title })),
      homeworkDue: Object.fromEntries(hw.results.map(h => [h.due_on, h.n])),
      attended: reg.results.map(r => ({ day: r.day, studentId: r.student_id, student: r.name, level: r.level })) });
  }

  let mm = p.match(new RegExp(`^/students/(${ID})/lessons$`));
  if (mm) {
    const st = await env.DB.prepare("SELECT id, name, status FROM cl_students WHERE id = ?").bind(mm[1]).first();
    if (!st) return json({ error: "no such student" }, 404);
    if (m === "GET") {   // this student's lessons, from 30 days ago on
      const r = (await env.DB.prepare(`SELECT l.*, ${REQ_COLS} FROM cl_lessons l ${REQ_JOIN} WHERE l.student_id = ? AND l.day >= ? ORDER BY l.day, l.time LIMIT 100`).bind(st.id, addDays(warsawNow().day, -30)).all()).results;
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

  mm = p.match(new RegExp(`^/lessons/(${ID})(/cancel|/restore|/decline)?$`));
  if (!mm) return null;
  const l = await env.DB.prepare(`SELECT l.*, s.status student_status, ${REQ_COLS} FROM cl_lessons l JOIN cl_students s ON s.id = l.student_id ${REQ_JOIN} WHERE l.id = ?`).bind(mm[1]).first();
  if (!l) return json({ error: "no such lesson" }, 404);
  const b = m === "GET" ? {} : m === "DELETE" ? Object.fromEntries(url.searchParams) : await x.body();
  const scope = b.scope === "following" && l.series_id ? "following" : "one";
  /* "this lesson" or "this and the following ones" of the same weekly series */
  const targets = scope === "one" ? [l] : (await env.DB.prepare(`SELECT * FROM cl_lessons WHERE series_id = ? AND (day > ? OR (day = ? AND time >= ?)) ORDER BY day, time`)
    .bind(l.series_id, l.day, l.day, l.time).all()).results;
  const ids = targets.map(r => r.id);
  const fresh = async () => (await env.DB.prepare(`SELECT l.*, ${REQ_COLS} FROM cl_lessons l ${REQ_JOIN} WHERE l.id IN (${ids.map(() => "?").join(",")}) ORDER BY l.day, l.time`).bind(...ids).all()).results.map(r => lessonOut(r));
  const closeRequests = list => list.length ? env.DB.batch(list.map(id => env.DB.prepare("UPDATE cl_lesson_requests SET status = 'done', answered = ? WHERE lesson_id = ? AND status = 'open'").bind(x.now(), id))) : null;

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
    if (moved(l)) await closeRequests(targets.filter(moved).map(r => r.id));
    if (moved(l) || "place" in f || f.mode) x.notify?.(l.student_id, "schedule", { change: moved(l) ? "moved" : "updated", day: changed[0].day, time: changed[0].time, mode: f.mode || l.mode, weeks: targets.length, note: f.note });
    return json({ lessons: await fresh(), clashes: warn });
  }
  if (mm[2] === "/cancel" && m === "POST") {   // the lesson stays on the student's calendar, crossed out, with the note
    const note = text(b.note, 500, "note"), live = targets.filter(r => r.status === "scheduled");
    if (live.length) await env.DB.batch(live.map(r => env.DB.prepare("UPDATE cl_lessons SET status = 'cancelled', note = ?, updated = ? WHERE id = ?").bind(note, x.now(), r.id)));
    await closeRequests(live.map(r => r.id));
    if (live.length) x.notify?.(l.student_id, "schedule", { change: "cancelled", day: live[0].day, time: live[0].time, weeks: live.length, note });
    return json({ lessons: await fresh() });
  }
  if (mm[2] === "/restore" && m === "POST") {   // undo a cancel
    if (l.status !== "cancelled") return json({ lessons: await fresh() });
    await env.DB.prepare("UPDATE cl_lessons SET status = 'scheduled', note = NULL, reminded = NULL, updated = ? WHERE id = ?").bind(x.now(), l.id).run();
    x.notify?.(l.student_id, "schedule", { change: "booked", day: l.day, time: l.time, mode: l.mode, weeks: 1 });
    return json({ lessons: (await fresh()) });
  }
  if (mm[2] === "/decline" && m === "POST") {   // say no to the student's request to move it, with a note
    const q = await env.DB.prepare("SELECT id FROM cl_lesson_requests WHERE lesson_id = ? AND status = 'open'").bind(l.id).first();
    if (!q) throw new Bad("there's no open request for this lesson", 404);
    const note = text(b.note, 500, "note");
    await env.DB.prepare("UPDATE cl_lesson_requests SET status = 'declined', answer = ?, answered = ? WHERE id = ?").bind(note, x.now(), q.id).run();
    x.notify?.(l.student_id, "schedule", { change: "declined", day: l.day, time: l.time, note });
    return json({ lessons: await fresh() });
  }
  if (!mm[2] && m === "DELETE") {   // booked by mistake: removed without telling the student
    await env.DB.batch(ids.flatMap(id => [env.DB.prepare("DELETE FROM cl_lesson_requests WHERE lesson_id = ?").bind(id), env.DB.prepare("DELETE FROM cl_lessons WHERE id = ?").bind(id)]));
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
