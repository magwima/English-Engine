/* Psotek Classroom stage 7: notifications by email (Resend) and on the phone (web push).
   - Nothing is sent unless the secrets are set: RESEND_API_KEY + MAIL_FROM (+ TEACHER_EMAIL for the teacher's own emails),
     VAPID_PUBLIC_KEY + VAPID_PRIVATE_KEY for phone notifications.
   - Emails to students are OFF until the teacher turns on "Email students" in Notifications.
   - Paused and archived students get nothing.
   - With DEV_FAKE=1 (local tests) no email ever leaves: it goes to an in-memory outbox instead.
   Every person chooses which notifications they get (table cl_notify_settings); phone notifications need them to tap
   "Turn on" on their own device (table cl_push_subs). */

const SITE = "https://psotnyjez.com/classroom";
import { lessonReminders } from "./classroom-calendar.js";
export const TYPES = {
  student: { assigned: "New homework", marked: "Homework marked", answer: "Answer to your question", reminder: "Homework due tomorrow",
    schedule: "Lesson booked, moved or cancelled", lesson: "Lesson tomorrow", review: "Monthly review from your teacher", retellChecked: "Corrections on a story you retold", practiceChecked: "Corrections on your practice" },
  teacher: { submitted: "Homework handed in", question: "New question from a student", lessons: "Tomorrow's lessons", moveRequest: "A student asks to move a lesson", retold: "A student retold a story", practised: "A student sent writing or speaking practice" },
};
/* Where phones may send push messages: the browsers' own push services only. */
const PUSH_HOSTS = [/^fcm\.googleapis\.com$/, /^updates\.push\.services\.mozilla\.com$/, /^[a-z0-9.-]+\.push\.services\.mozilla\.com$/,
  /^web\.push\.apple\.com$/, /^[a-z0-9.-]+\.push\.apple\.com$/, /^[a-z0-9.-]+\.notify\.windows\.com$/];
const devOutbox = [];   // DEV_FAKE only

/* ---------- settings ---------- */
const defaults = role => {
  const t = Object.keys(TYPES[role]);
  return { email: Object.fromEntries(t.map(k => [k, true])), push: Object.fromEntries(t.map(k => [k, true])), ...(role === "teacher" ? { emailStudents: false } : {}) };
};
async function getSettings(env, who, role) {
  const r = await env.DB.prepare("SELECT settings FROM cl_notify_settings WHERE who = ?").bind(who).first();
  const d = defaults(role); let s = {};
  try { s = JSON.parse(r?.settings || "{}"); } catch {}
  for (const ch of ["email", "push"]) for (const k of Object.keys(d[ch])) if (typeof s[ch]?.[k] === "boolean") d[ch][k] = s[ch][k];
  if (role === "teacher" && typeof s.emailStudents === "boolean") d.emailStudents = s.emailStudents;
  return d;
}

/* ---------- routes: /notify (settings), /push (this device on/off), /dev/outbox (tests) ---------- */
export async function notifyRoute(x) {
  const { p, m, env, who, json, Bad } = x;
  const me = who.role === "teacher" ? "teacher" : who.student.id, role = who.role;
  if (p === "/notify" && m === "GET") {
    const subs = await env.DB.prepare("SELECT COUNT(*) n FROM cl_push_subs WHERE who = ?").bind(me).first();
    return json({ settings: await getSettings(env, me, role), types: TYPES[role], devices: subs.n,
      canEmail: !!(env.RESEND_API_KEY && env.MAIL_FROM) && (role === "teacher" ? !!env.TEACHER_EMAIL : !!who.student.email),
      canPush: !!(env.VAPID_PUBLIC_KEY && env.VAPID_PRIVATE_KEY), vapidKey: env.VAPID_PUBLIC_KEY || null });
  }
  if (p === "/notify" && m === "PUT") {
    const b = await x.body(), d = defaults(role), out = { email: {}, push: {} };
    for (const ch of ["email", "push"]) for (const k of Object.keys(d[ch])) {
      const v = b[ch]?.[k]; if (v !== undefined && typeof v !== "boolean") throw new Bad("on or off only");
      out[ch][k] = v === undefined ? d[ch][k] : v;
    }
    if (role === "teacher") out.emailStudents = b.emailStudents === true;
    await env.DB.prepare("INSERT INTO cl_notify_settings (who, settings, updated) VALUES (?,?,?) ON CONFLICT(who) DO UPDATE SET settings = excluded.settings, updated = excluded.updated")
      .bind(me, JSON.stringify(out), x.now()).run();
    return json({ settings: out });
  }
  if (p === "/push" && m === "POST") {   // this device: turn phone notifications on
    const b = await x.body();
    const endpoint = String(b.endpoint || ""), p256dh = String(b.keys?.p256dh || ""), auth = String(b.keys?.auth || "");
    if (!okEndpoint(endpoint, env)) throw new Bad("this browser's notification service isn't supported");
    if (!/^[A-Za-z0-9_-]{80,100}$/.test(p256dh) || !/^[A-Za-z0-9_-]{16,32}$/.test(auth)) throw new Bad("bad notification keys");
    await env.DB.prepare("DELETE FROM cl_push_subs WHERE endpoint = ?").bind(endpoint).run();   // a device belongs to whoever signed in last
    await env.DB.prepare("INSERT INTO cl_push_subs (id, who, endpoint, p256dh, auth, created) VALUES (?,?,?,?,?,?)").bind(x.randomId(12), me, endpoint, p256dh, auth, x.now()).run();
    await env.DB.prepare("DELETE FROM cl_push_subs WHERE who = ? AND id NOT IN (SELECT id FROM cl_push_subs WHERE who = ? ORDER BY created DESC LIMIT 10)").bind(me, me).run();
    return json({ ok: true }, 201);
  }
  if (p === "/push" && m === "DELETE") {   // this device: turn them off
    const b = await x.body();
    await env.DB.prepare("DELETE FROM cl_push_subs WHERE endpoint = ? AND who = ?").bind(String(b.endpoint || ""), me).run();
    return json({ ok: true });
  }
  if (p === "/push/test" && m === "POST") {   // "Send me a test" on the settings page
    const n = await sendPush(env, me, { title: "Psotek Classroom", body: "Notifications are on for this device. 👍", url: "/classroom" });
    return json({ sent: n });
  }
  if (p === "/dev/outbox" && m === "GET" && env.DEV_FAKE === "1" && role === "teacher") return json({ outbox: devOutbox });
  return null;
}
function okEndpoint(u, env) {
  let url; try { url = new URL(u); } catch { return false; }
  if (env.DEV_FAKE === "1" && url.protocol === "http:" && url.hostname === "localhost") return true;
  return url.protocol === "https:" && !url.port && PUSH_HOSTS.some(r => r.test(url.hostname)) && u.length < 1000;
}

/* ---------- sending ---------- */
/* Returns notify(who, type, data): who is "teacher" or a student id. It never throws and never delays the answer. */
export function makeNotify(env, ctx) {
  return (who, type, data = {}) => {
    const job = send(env, who, type, data).catch(e => console.error("notify", type, e?.message));
    if (ctx?.waitUntil) ctx.waitUntil(job); else return job;
  };
}
async function send(env, who, type, data) {
  const role = who === "teacher" ? "teacher" : "student";
  if (!TYPES[role][type]) return;
  let st = null;
  if (role === "student") {
    st = await env.DB.prepare("SELECT id, name, email, status FROM cl_students WHERE id = ?").bind(who).first();
    if (!st || st.status !== "active") return;
  }
  const s = await getSettings(env, who, role);
  const msg = message(role, type, data);
  const jobs = [];
  if (s.push[type]) jobs.push(sendPush(env, who, { title: msg.subject, body: msg.short, url: msg.path }));
  if (s.email[type]) {
    const teacher = role === "student" ? await getSettings(env, "teacher", "teacher") : null;
    const to = role === "teacher" ? env.TEACHER_EMAIL : (teacher.emailStudents ? st.email : null);
    if (to) jobs.push(sendEmail(env, to, msg));
  }
  await Promise.all(jobs);
}
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = d => { try { return new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }); } catch { return d; } };
const monthName = m => { try { return new Date(m + "-15T12:00:00Z").toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }); } catch { return m; } };
/* Short, plain texts. Only the homework title, never answers, marks or private notes. */
function message(role, type, d) {
  const t = d.title ? `"${d.title}"` : "your homework";
  const m = {
    assigned: ["New homework", `${d.title ? `"${d.title}"` : "New homework"}${d.due ? `, due ${fmt(d.due)}` : ""}.`, "/classroom"],
    marked: ["Your homework has been marked", `Your teacher has marked ${t}. Open the Classroom to see the feedback.`, d.homeworkId ? `/classroom#hw/${d.homeworkId}` : "/classroom"],
    answer: ["Your teacher answered your question", "Open the Classroom to read the answer.", "/classroom#questions"],
    reminder: ["Homework due tomorrow", `${d.count > 1 ? `${d.count} homework tasks are` : `${t} is`} due tomorrow.`, "/classroom"],
    submitted: [`${d.student || "A student"} handed in homework`, `${d.student || "A student"} handed in ${d.title ? `"${d.title}"` : "homework"}.`, d.homeworkId ? `/classroom#mark/${d.homeworkId}` : "/classroom#marking"],
    question: [`${d.student || "A student"} asked a question`, "Open the Classroom to answer.", d.studentId ? `/classroom#questions/${d.studentId}` : "/classroom#questions"],
    schedule: scheduleMsg(d),
    lesson: ["Lesson tomorrow", `${d.count > 1 ? d.count + " lessons tomorrow, the first" : "Your English lesson is tomorrow"} at ${d.time} (Polish time)${d.mode === "in_person" ? ", in person" : ", online"}.`, "/classroom#calendar"],
    moveRequest: [`${d.student || "A student"} asks to move a lesson`, `${d.student || "A student"} asks to move the lesson on ${fmt(d.day)} at ${d.time}. Open the calendar to answer.`, d.lessonId ? `/classroom#lesson/${d.lessonId}` : "/classroom#calendar"],
    review: ["Your monthly review is ready", `Your teacher wrote your review for ${monthName(d.month)}. Open the Classroom to read it.`, "/classroom#reviews"],
    retold: [`${d.student || "A student"} retold a story`, `${d.student || "A student"} recorded a retelling of ${d.title ? `"${d.title}"` : "a story"}. Listen and send corrections.`, d.retellId ? `/classroom#listen/${d.retellId}` : "/classroom#reading"],
    retellChecked: ["Corrections on your retelling", `Your teacher listened to your retelling of ${d.title ? `"${d.title}"` : "a story"}. Open the Classroom to see the corrections.`, d.storyId ? `/classroom#story/${d.storyId}` : "/classroom#reading"],
    practised: [`${d.student || "A student"} sent ${d.kind === "speaking" ? "speaking" : "writing"} practice`, `${d.student || "A student"} sent ${d.kind === "speaking" ? "a recording" : "a piece of writing"} for ${d.title ? `"${d.title}"` : "a practice task"}. Open it to send corrections.`, d.tryId ? `/classroom#ptry/${d.tryId}` : "/classroom#practice"],
    practiceChecked: ["Corrections on your practice", `Your teacher sent corrections on ${d.title ? `"${d.title}"` : "your practice"}. Open the Classroom to see them.`, d.practiceId ? `/classroom#practice/${d.practiceId}` : "/classroom#practice"],
    lessons: [`Tomorrow: ${d.list?.length || 0} lesson${d.list?.length === 1 ? "" : "s"}`, (d.list || []).join(", ") + ".", "/classroom#calendar"],
  }[type];
  const url = SITE.replace(/\/classroom$/, "") + m[2];
  return { subject: m[0], short: m[1], path: m[2],
    text: `${m[1]}\n\n${url}\n\n—\nPsotek Classroom. To change which emails you get, open the Classroom and go to Notifications.`,
    html: `<div style="font-family:system-ui,sans-serif;font-size:16px;line-height:1.5;color:#1d2433;max-width:520px">
      <p>${esc(m[1])}</p><p><a href="${esc(url)}" style="display:inline-block;background:#1E5BE6;color:#fff;padding:10px 18px;border-radius:10px;text-decoration:none;font-weight:700">Open the Classroom</a></p>
      <p style="color:#6b7280;font-size:13px">Psotek Classroom. To change which emails you get, open the Classroom and go to Notifications.</p></div>` };
}

function scheduleMsg(d) {   // booked, moved, updated or cancelled; the note is the teacher's own words to the student
  const when = `${fmt(d.day)} at ${d.time} (Polish time)`, many = d.weeks > 1 ? ` and the next ${d.weeks - 1} week${d.weeks > 2 ? "s" : ""}` : "";
  const note = d.note ? ` Note: ${d.note}` : "";
  const m = {
    booked: [d.weeks > 1 ? "Weekly lessons booked" : "Lesson booked", `${d.weeks > 1 ? "Every week from" : "New lesson:"} ${when}${d.weeks > 1 ? `, ${d.weeks} lessons` : ""}${d.mode === "in_person" ? ", in person" : ", online"}.`],
    moved: ["Lesson moved", `Your lesson is now ${when}${many}.${note}`],
    updated: ["Lesson details changed", `Your lesson on ${when} has new details. Open the calendar to see them.${note}`],
    cancelled: ["Lesson cancelled", `Your lesson on ${when}${many} is cancelled.${note}`],
    declined: ["Your lesson stays as it is", `Your teacher can't move the lesson on ${when}.${note}`],
  }[d.change] || ["Your calendar changed", "Open the Classroom to see it."];
  return [m[0], m[1], "/classroom#calendar"];
}

async function sendEmail(env, to, msg) {
  if (env.DEV_FAKE === "1") { devOutbox.push({ to, subject: msg.subject, text: msg.text }); if (devOutbox.length > 200) devOutbox.shift(); return; }
  if (!env.RESEND_API_KEY || !env.MAIL_FROM) return;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST", headers: { authorization: "Bearer " + env.RESEND_API_KEY, "content-type": "application/json" },
    body: JSON.stringify({ from: env.MAIL_FROM, to: [to], subject: msg.subject, text: msg.text, html: msg.html }) });
  if (!r.ok) console.error("resend", r.status, (await r.text()).slice(0, 200));
}

/* ---------- web push (RFC 8291 aes128gcm + RFC 8292 VAPID), with WebCrypto only ---------- */
const enc = new TextEncoder();
const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), c => c.charCodeAt(0));
const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
async function hkdf(salt, ikm, info, len) {
  const k = await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info }, k, len * 8));
}
async function vapidKey(env) {
  const pub = unb64u(env.VAPID_PUBLIC_KEY);
  return crypto.subtle.importKey("jwk", { kty: "EC", crv: "P-256", x: b64u(pub.slice(1, 33)), y: b64u(pub.slice(33, 65)), d: env.VAPID_PRIVATE_KEY, ext: true },
    { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
}
async function vapidJwt(env, endpoint) {
  const u = new URL(endpoint);
  const head = b64u(enc.encode(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const body = b64u(enc.encode(JSON.stringify({ aud: u.origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: env.VAPID_SUBJECT || "https://psotnyjez.com/classroom" })));
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, await vapidKey(env), enc.encode(head + "." + body));
  return head + "." + body + "." + b64u(sig);
}
export async function encryptPush(payload, p256dh, auth) {
  const ua = unb64u(p256dh), authSecret = unb64u(auth);
  const eph = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const as = new Uint8Array(await crypto.subtle.exportKey("raw", eph.publicKey));
  const uaKey = await crypto.subtle.importKey("raw", ua, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, eph.privateKey, 256));
  const ikm = await hkdf(authSecret, shared, cat(enc.encode("WebPush: info\0"), ua, as), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, enc.encode("Content-Encoding: aes128gcm\0"), 16);
  const nonce = await hkdf(salt, ikm, enc.encode("Content-Encoding: nonce\0"), 12);
  const key = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, key, cat(enc.encode(payload), new Uint8Array([2]))));
  return cat(salt, new Uint8Array([0, 0, 16, 0]), new Uint8Array([as.length]), as, ct);   // record size 4096
}
async function sendPush(env, who, note) {
  if (!env.VAPID_PUBLIC_KEY || !env.VAPID_PRIVATE_KEY) return 0;
  const subs = (await env.DB.prepare("SELECT * FROM cl_push_subs WHERE who = ?").bind(who).all()).results;
  let sent = 0;
  for (const s of subs) {
    try {
      if (!okEndpoint(s.endpoint, env)) continue;
      const r = await fetch(s.endpoint, { method: "POST", body: await encryptPush(JSON.stringify(note), s.p256dh, s.auth), headers: {
        "content-encoding": "aes128gcm", "content-type": "application/octet-stream", ttl: "86400", urgency: "normal",
        authorization: `vapid t=${await vapidJwt(env, s.endpoint)}, k=${env.VAPID_PUBLIC_KEY}` } });
      if (r.status === 404 || r.status === 410) await env.DB.prepare("DELETE FROM cl_push_subs WHERE id = ?").bind(s.id).run();   // the phone turned them off
      else if (r.ok) sent++;
      else console.error("push", r.status);
    } catch (e) { console.error("push", e?.message); }
  }
  return sent;
}

/* ---------- daily reminder: homework due tomorrow (Polish date), one message per student ---------- */
export function warsawDate(t = Date.now(), plusDays = 0) {
  const d = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Warsaw", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(t));
  const u = new Date(d + "T00:00:00Z"); u.setUTCDate(u.getUTCDate() + plusDays); return u.toISOString().slice(0, 10);
}
export async function sendReminders(env, ctx, t = Date.now()) {
  const tomorrow = warsawDate(t, 1);
  const r = (await env.DB.prepare(`SELECT h.student_id, COUNT(*) n, MIN(c.title) title FROM cl_homework h JOIN cl_students s ON s.id = h.student_id
    LEFT JOIN cl_classes c ON c.id = h.class_id WHERE h.status = 'todo' AND h.due_on = ? AND s.status = 'active' GROUP BY h.student_id`).bind(tomorrow).all()).results;
  for (const x of r) await send(env, x.student_id, "reminder", { count: x.n, title: x.title }).catch(e => console.error("reminder", e?.message));
  let lessons = 0;
  try { lessons = await lessonReminders(env, (who, type, data) => send(env, who, type, data), t); } catch (e) { console.error("lesson reminders", e?.message); }
  return r.length + lessons;
}
