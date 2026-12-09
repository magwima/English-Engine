/* Psotek Classroom stage 8: a progress report for one student over a date range (teacher only).
   Built only from what's stored: classes taught, homework, marks and the teacher's comments. No AI. */
import { warsawDate } from "./classroom-notify.js";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const validDate = s => { if (!DATE_RE.test(s)) return false; const d = new Date(s + "T00:00:00Z"); return !isNaN(d) && d.toISOString().slice(0, 10) === s; };

export async function reportRoute(x) {
  const { p, m, env, who, json, Bad, url } = x;
  const mm = p.match(/^\/students\/([A-Za-z0-9_-]{8,40})\/report$/);
  if (!mm || m !== "GET") return null;
  if (who.role !== "teacher") return json({ error: "teacher only" }, 403);
  const st = await env.DB.prepare("SELECT s.*, l.name level_name FROM cl_students s LEFT JOIN cl_levels l ON l.code = s.level WHERE s.id = ?").bind(mm[1]).first();
  if (!st) return json({ error: "no such student" }, 404);
  const from = url.searchParams.get("from") || "", to = url.searchParams.get("to") || "";
  if (!validDate(from) || !validDate(to)) throw new Bad("dates: YYYY-MM-DD");
  if (from > to) throw new Bad("the start date is after the end date");

  const classes = (await env.DB.prepare(`SELECT t.taught_on, c.title, c.topic FROM cl_taught t JOIN cl_classes c ON c.id = t.class_id
    WHERE t.student_id = ? AND t.taught_on BETWEEN ? AND ? ORDER BY t.taught_on`).bind(st.id, from, to).all()).results;
  /* Homework due in the range, with its first hand-in and its latest marking. */
  const hw = (await env.DB.prepare(`SELECT h.id, h.kind, h.due_on, h.status, c.title,
      (SELECT MIN(created) FROM cl_submissions s WHERE s.homework_id = h.id) first_in,
      (SELECT score FROM cl_feedback f WHERE f.homework_id = h.id AND f.score IS NOT NULL ORDER BY f.created DESC LIMIT 1) score,
      (SELECT verdict FROM cl_feedback f WHERE f.homework_id = h.id AND f.verdict IS NOT NULL ORDER BY f.created DESC LIMIT 1) verdict,
      (SELECT comment FROM cl_feedback f WHERE f.homework_id = h.id AND f.comment IS NOT NULL ORDER BY f.created DESC LIMIT 1) comment
    FROM cl_homework h LEFT JOIN cl_classes c ON c.id = h.class_id
    WHERE h.student_id = ? AND h.due_on BETWEEN ? AND ? ORDER BY h.due_on, h.created`).bind(st.id, from, to).all()).results;
  const today = warsawDate();
  const items = hw.map(h => {
    const handed = !!h.first_in, onTime = handed && warsawDate(h.first_in) <= h.due_on;
    return { kind: h.kind, title: h.title, due: h.due_on, handedIn: handed, onTime, late: handed && !onTime,
      missed: !handed && h.due_on < today, score: h.score, verdict: h.verdict, comment: h.comment };
  });
  const kinds = k => items.filter(i => i.kind === k);
  const scored = items.filter(i => i.score !== null && i.score !== undefined);
  const sum = list => ({ given: list.length, handedIn: list.filter(i => i.handedIn).length, onTime: list.filter(i => i.onTime).length });
  return json({ report: {
    student: { name: st.name, level: st.level, levelName: st.level_name, goal: st.goal, company: st.payer === "company" ? st.company : null },
    from, to, made: today,
    classes: classes.map(c => ({ date: c.taught_on, title: c.title, topic: c.topic })),
    homework: { ...sum(items), missed: items.filter(i => i.missed).length,
      averageScore: scored.length ? Math.round(scored.reduce((n, i) => n + i.score, 0) / scored.length) : null, scored: scored.length },
    speaking: sum(kinds("speaking")),
    written: sum([...kinds("short"), ...kinds("long")]),
    items } });
}
