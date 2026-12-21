/* Psotek Classroom: the teacher's data export and backup (teacher only).
     GET /export/students.csv[?notes=1]  one row per student, with their progress (private notes only when asked)
     GET /export/homework.csv            every homework task: given, due, handed in, mark
     GET /export/lessons.csv             every booked lesson
     GET /backup.json                    every Classroom table, to keep a copy (no sign-ins, no phone addresses)
   Spreadsheet-safe: cells that start with = + - @ get a ' in front, so a spreadsheet never runs them as formulas.
   Files and voice recordings stay in file storage; the backup lists how many there are. No AI is called. */
import { warsawNow } from "./classroom-calendar.js";

const BACKUP_TABLES = ["cl_levels", "cl_students", "cl_profiles", "cl_syllabus", "cl_classes", "cl_course", "cl_taught", "cl_homework",
  "cl_submissions", "cl_feedback", "cl_messages", "cl_notify_settings", "cl_class_answers", "cl_lessons", "cl_lesson_requests", "cl_register", "cl_reviews", "cl_past", "cl_past_files", "cl_practice", "cl_practice_tries"];   // not cl_sessions, cl_key_fails, cl_push_subs, cl_cal_feeds (secrets)

const cell = v => {
  if (v === null || v === undefined) return "";
  let s = String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
};
export const toCsv = (head, rows) => "﻿" + [head, ...rows].map(r => r.map(cell).join(",")).join("\r\n") + "\r\n";
const day = ms => ms ? new Date(ms).toISOString().slice(0, 10) : "";
const file = (body, name, type) => new Response(body, { headers: { "content-type": type, "content-disposition": `attachment; filename="${name}"`, "cache-control": "no-store" } });

export async function exportRoute(x) {
  const { p, m, env, who, json, url } = x;
  if (m !== "GET" || !(p.startsWith("/export/") || p === "/backup.json")) return null;
  if (who.role !== "teacher") return json({ error: "teacher only" }, 403);
  const today = warsawNow().day, stamp = today;

  if (p === "/export/students.csv") {
    const notes = url.searchParams.get("notes") === "1";
    const r = (await env.DB.prepare(`SELECT s.*,
        (SELECT COUNT(*) FROM cl_taught t WHERE t.student_id = s.id) taught,
        (SELECT MAX(taught_on) FROM cl_taught t WHERE t.student_id = s.id) last_class,
        (SELECT COUNT(*) FROM cl_homework h WHERE h.student_id = s.id) hw_given,
        (SELECT COUNT(*) FROM cl_homework h WHERE h.student_id = s.id AND h.status != 'todo') hw_in,
        (SELECT COUNT(*) FROM cl_homework h WHERE h.student_id = s.id AND h.status = 'marked') hw_marked,
        (SELECT COUNT(*) FROM cl_homework h WHERE h.student_id = s.id AND h.status = 'todo' AND h.due_on < ?1) hw_missed,
        (SELECT ROUND(AVG(score)) FROM (SELECT (SELECT f.score FROM cl_feedback f WHERE f.homework_id = h.id AND f.score IS NOT NULL ORDER BY f.created DESC LIMIT 1) score
           FROM cl_homework h WHERE h.student_id = s.id) WHERE score IS NOT NULL) avg_score,
        (SELECT COUNT(*) FROM cl_lessons l WHERE l.student_id = s.id AND l.status = 'scheduled' AND l.day >= ?1) lessons_ahead,
        (SELECT MIN(l.day || ' ' || l.time) FROM cl_lessons l WHERE l.student_id = s.id AND l.status = 'scheduled' AND l.day >= ?1) next_lesson
      FROM cl_students s ORDER BY s.status, s.name COLLATE NOCASE`).bind(today).all()).results;
    const head = ["Name", "Email", "Personal key", "Level", "Status", "Goal", "Job", "Interests", "Who pays", "Company", "Added", "Last seen",
      "Classes taught", "Last class", "Homework given", "Handed in", "Marked", "Missed", "Average score", "Lessons booked ahead", "Next lesson (Polish time)", ...(notes ? ["Private notes"] : [])];
    const rows = r.map(s => [s.name, s.email, s.key_hash ? "yes" : "no", s.level, s.status, s.goal, s.job, s.interests, s.payer, s.company, day(s.created), day(s.last_seen),
      s.taught, s.last_class, s.hw_given, s.hw_in, s.hw_marked, s.hw_missed, s.avg_score, s.lessons_ahead, s.next_lesson, ...(notes ? [s.notes] : [])]);
    return file(toCsv(head, rows), `classroom-students-${stamp}.csv`, "text/csv; charset=utf-8");
  }
  if (p === "/export/homework.csv") {
    const r = (await env.DB.prepare(`SELECT s.name, s.level, c.title, h.kind, h.created, h.due_on, h.status,
        (SELECT MIN(created) FROM cl_submissions x WHERE x.homework_id = h.id) first_in,
        (SELECT score FROM cl_feedback f WHERE f.homework_id = h.id AND f.score IS NOT NULL ORDER BY f.created DESC LIMIT 1) score,
        (SELECT verdict FROM cl_feedback f WHERE f.homework_id = h.id AND f.verdict IS NOT NULL ORDER BY f.created DESC LIMIT 1) verdict
      FROM cl_homework h JOIN cl_students s ON s.id = h.student_id LEFT JOIN cl_classes c ON c.id = h.class_id
      ORDER BY s.name COLLATE NOCASE, h.due_on`).all()).results;
    const head = ["Student", "Level", "Class", "Kind", "Given", "Due", "Status", "Handed in", "On time", "Score", "Verdict"];
    const rows = r.map(h => { const inDay = h.first_in ? warsawNow(h.first_in).day : "";
      return [h.name, h.level, h.title, h.kind, day(h.created), h.due_on, h.status, inDay, inDay ? (inDay <= h.due_on ? "yes" : "late") : (h.due_on < today ? "missed" : ""), h.score,
        h.verdict === "well_done" ? "Well done" : h.verdict === "try_again" ? "Try again" : ""]; });
    return file(toCsv(head, rows), `classroom-homework-${stamp}.csv`, "text/csv; charset=utf-8");
  }
  if (p === "/export/lessons.csv") {
    const r = (await env.DB.prepare(`SELECT s.name, l.day, l.time, l.minutes, l.mode, l.place, l.status, l.note, l.moved_from,
        EXISTS (SELECT 1 FROM cl_taught t WHERE t.student_id = l.student_id AND t.taught_on = l.day) taught
      FROM cl_lessons l JOIN cl_students s ON s.id = l.student_id ORDER BY l.day, l.time`).all()).results;
    const head = ["Student", "Date", "Time (Polish)", "Minutes", "Where", "Link or place", "Status", "Class marked taught that day", "Moved from", "Note"];
    const rows = r.map(l => [l.name, l.day, l.time, l.minutes, l.mode === "in_person" ? "In person" : "Online", l.place, l.status, l.taught ? "yes" : "", l.moved_from, l.note]);
    return file(toCsv(head, rows), `classroom-lessons-${stamp}.csv`, "text/csv; charset=utf-8");
  }
  if (p === "/backup.json") {
    const res = await env.DB.batch(BACKUP_TABLES.map(t => env.DB.prepare(`SELECT * FROM ${t}`)));
    const tables = Object.fromEntries(BACKUP_TABLES.map((t, i) => [t, res[i].results]));
    let files = null;
    if (env.FILES) { files = 0; let cursor; do { const l = await env.FILES.list({ cursor, limit: 1000 }); files += l.objects.length; cursor = l.truncated ? l.cursor : null; } while (cursor && files < 100000); }
    const body = JSON.stringify({ app: "Psotek Classroom", made: new Date().toISOString(), version: 1,
      note: "Every Classroom table except sign-in sessions and phone notification addresses. Uploaded files and voice recordings are not inside; they stay in file storage.",
      filesInStorage: files, counts: Object.fromEntries(BACKUP_TABLES.map(t => [t, tables[t].length])), tables });
    return file(body, `classroom-backup-${stamp}.json`, "application/json; charset=utf-8");
  }
  return json({ error: "not found" }, 404);
}
