/* Psotek Classroom: the student's syllabus as a ring of classes (GET /api/class/my/syllabus, "classes").
   Only the classes in this student's own course (not skipped) and the classes already taught to them: never another
   student's extra class, never the rest of the library. For each class: its place, what it covers (the "units", from the
   class's slides), its goals, whether it was taught, and the student's average mark for its homework.
   No answers and no class materials are sent here: those open only after the class is taught (GET /my/classes/:id). */
import { classSlides } from "./classroom-slides.js";

const parse = s => { try { return JSON.parse(s || "null"); } catch { return null; } };
const UNIT_NAMES = [   // a slide's kicker -> a unit name for the "Units" tab
  [/^warm/i, "Warm-up"], [/^(new words|key vocabulary|vocabulary|words)/i, "New words"], [/^practice/i, "Practice"],
  [/^reading/i, "Reading"], [/^(listening|video)/i, "Video"], [/^(speaking|challenge)/i, "Speaking"],
  [/^(useful|phrases)/i, "Useful phrases"], [/^(exercise|grammar|practice)/i, "Exercises"], [/^wrap/i, "Wrap-up"], [/^homework/i, "Homework"]];

/* What a class covers, in order: [{ name, slides, exercises }], plus its goals (the "Today" slide, or the form's goals). */
export function classOutline(c) {
  const content = parse(c.content) || {};
  const tasks = { shortTask: parse(c.short_task), longTask: parse(c.long_task), speakingTask: parse(c.speaking_task) };
  let slides = [];
  try { slides = classSlides(content, c.title, c.topic, tasks); } catch { slides = []; }
  const units = [];
  for (const s of slides) {
    const k = String(s.kicker || "").trim(); if (!k || /^today/i.test(k)) continue;
    const hit = UNIT_NAMES.find(([re]) => re.test(k));
    const name = hit ? hit[1] : k.split("·")[0].trim().toLowerCase().replace(/^./, ch => ch.toUpperCase());
    let u = units.find(x => x.name === name); if (!u) { u = { name, slides: 0, exercises: 0 }; units.push(u); }
    u.slides++; u.exercises += s.blocks.filter(b => b.t === "ex").length;
  }
  let goals = Array.isArray(content.goals) ? content.goals.slice(0, 6) : [];
  if (!goals.length) { const t = slides.find(s => /^today/i.test(s.kicker || "")); const l = t?.blocks.find(b => b.t === "list"); if (l) goals = l.items.slice(0, 6); }
  const words = (content.vocab || []).length || slides.filter(s => /words|vocab/i.test(s.kicker || "")).reduce((n, s) => n + s.blocks.reduce((m, b) => m + (b.t === "table" ? b.rows.length : 0), 0), 0);
  const homework = ["short", "long", "speaking"].filter(k => tasks[k + "Task"] && (k !== "speaking" || tasks.speakingTask.questions?.length));
  return { units, goals: goals.map(g => String(g).replace(/\*\*/g, "")), words, homework, video: !!(content.video?.url || slides.some(s => s.blocks.some(b => b.t === "video"))) };
}

export async function myCourse(env, sid) {
  const [course, taught, scores] = await env.DB.batch([
    env.DB.prepare(`SELECT k.position, c.id, c.title, c.topic, c.level, c.archived, c.content, c.short_task, c.long_task, c.speaking_task
      FROM cl_course k JOIN cl_classes c ON c.id = k.class_id WHERE k.student_id = ? AND k.skipped = 0 ORDER BY k.position`).bind(sid),
    env.DB.prepare(`SELECT t.id, t.class_id, t.taught_on, c.title, c.topic, c.level, c.content, c.short_task, c.long_task, c.speaking_task
      FROM cl_taught t JOIN cl_classes c ON c.id = t.class_id WHERE t.student_id = ? ORDER BY t.taught_on, t.created`).bind(sid),
    /* the latest mark of each homework from this class, given to this student */
    env.DB.prepare(`SELECT h.class_id, f.score, f.verdict FROM cl_homework h JOIN cl_feedback f ON f.id = (SELECT id FROM cl_feedback WHERE homework_id = h.id ORDER BY created DESC LIMIT 1)
      WHERE h.student_id = ? AND h.class_id IS NOT NULL`).bind(sid)]);
  const T = new Map(); for (const t of taught.results) if (!T.has(t.class_id)) T.set(t.class_id, t);   // first time taught
  const S = new Map();
  for (const r of scores.results) { const a = S.get(r.class_id) || { sum: 0, n: 0, marked: 0 }; a.marked++; if (r.score !== null && r.score !== undefined) { a.sum += r.score; a.n++; } S.set(r.class_id, a); }
  const rows = course.results.filter(c => !c.archived || T.has(c.id));
  const inCourse = new Set(rows.map(c => c.id));
  for (const t of taught.results) if (!inCourse.has(t.class_id)) { rows.push({ ...t, id: t.class_id, extra: true }); inCourse.add(t.class_id); }   // taught outside the course
  /* order: everything already taught (by date), then the rest of the course in the teacher's order */
  const done = rows.filter(c => T.has(c.id)).sort((a, b) => T.get(a.id).taught_on < T.get(b.id).taught_on ? -1 : 1);
  const todo = rows.filter(c => !T.has(c.id));
  let nextSet = false;
  return [...done, ...todo].map((c, i) => {
    const t = T.get(c.id), s = S.get(c.id);
    let status = t ? "done" : "later";
    if (!t && !nextSet) { status = "next"; nextSet = true; }
    return { n: i + 1, title: c.title, topic: c.topic || "", level: c.level, status, taughtId: t ? t.id : null, date: t ? t.taught_on : null,
      score: s && s.n ? Math.round(s.sum / s.n) : null, marked: s ? s.marked : 0, ...classOutline(c) };
  });
}
