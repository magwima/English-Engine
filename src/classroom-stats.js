/* Psotek Classroom: numbers for the side panels. Built only from what's stored (classes taught, homework, marks). No AI.
     student: GET /my/stats   (always the student's own, chosen by the session)
     teacher: GET /stats      (the whole classroom)
   "Words learned" = the key vocabulary of every different class the student has had. Weeks start on Monday (UTC). */

const WEEKS = 8;
function weekStarts(n = WEEKS) {   // Monday of this week and the n-1 before it, as YYYY-MM-DD
  const d = new Date(); d.setUTCHours(0, 0, 0, 0); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  const out = []; for (let i = n - 1; i >= 0; i--) out.push(new Date(d.getTime() - i * 7 * 864e5).toISOString().slice(0, 10));
  return out;
}
const weekOf = (day, starts) => { let k = -1; for (let i = 0; i < starts.length; i++) if (day >= starts[i]) k = i; return k; };
const dayOf = ms => new Date(ms).toISOString().slice(0, 10);
function buckets(starts, classDays, hwDays) {
  const w = starts.map(s => ({ week: s, classes: 0, homework: 0 }));
  for (const d of classDays) { const k = weekOf(d, starts); if (k >= 0) w[k].classes++; }
  for (const d of hwDays) { const k = weekOf(d, starts); if (k >= 0) w[k].homework++; }
  return w;
}
const vocabOf = content => { try { const v = JSON.parse(content || "{}").vocab; return Array.isArray(v) ? v.map(x => x && x.word).filter(Boolean) : []; } catch { return []; } };

export async function statsRoute(x) {
  const { p, m, env, who, json } = x;
  if (m !== "GET") return null;

  if (p === "/my/stats" && who.role === "student") {
    const sid = who.student.id, starts = weekStarts();
    const taught = (await env.DB.prepare(`SELECT t.taught_on, t.class_id, c.content FROM cl_taught t JOIN cl_classes c ON c.id = t.class_id
      WHERE t.student_id = ? ORDER BY t.taught_on DESC, t.created DESC`).bind(sid).all()).results;
    const seen = new Set(), words = [];
    for (const t of taught) { if (seen.has(t.class_id)) continue; seen.add(t.class_id); for (const w of vocabOf(t.content)) if (!words.includes(w)) words.push(w); }
    const hw = (await env.DB.prepare(`SELECT h.status, h.due_on,
        (SELECT MIN(created) FROM cl_submissions s WHERE s.homework_id = h.id) first_in,
        (SELECT score FROM cl_feedback f WHERE f.homework_id = h.id AND f.score IS NOT NULL ORDER BY f.created DESC LIMIT 1) score
      FROM cl_homework h WHERE h.student_id = ?`).bind(sid).all()).results;
    const handed = hw.filter(h => h.first_in), scored = hw.filter(h => h.score !== null && h.score !== undefined);
    const onTime = handed.filter(h => !h.due_on || dayOf(h.first_in) <= h.due_on).length;
    // Classes attended = days with a class marked taught or the student marked present/late in the register (a day counts once),
    // plus classes_before: classes held before they were recorded here, set by the teacher.
    const reg = (await env.DB.prepare("SELECT day FROM cl_register WHERE student_id = ? AND presence IN ('present','late')").bind(sid).all()).results;
    const before = (await env.DB.prepare("SELECT classes_before n FROM cl_students WHERE id = ?").bind(sid).first())?.n || 0;
    const classDays = [...new Set([...taught.map(t => t.taught_on), ...reg.map(r => r.day)])];
    // older work the teacher uploaded: each homework document counts as homework handed in; the words on previous tiles count as learned
    const earlierHw = (await env.DB.prepare("SELECT COUNT(*) n FROM cl_past_files f JOIN cl_past p ON p.id = f.item_id WHERE p.student_id = ? AND p.kind = 'homework'").bind(sid).first())?.n || 0;
    for (const r of (await env.DB.prepare("SELECT words FROM cl_past WHERE student_id = ? AND words IS NOT NULL ORDER BY COALESCE(day, '0000') DESC, created DESC").bind(sid).all()).results) {
      let list = []; try { list = JSON.parse(r.words) || []; } catch {}
      for (const w of list) if (w && !words.some(x => x.toLowerCase() === String(w).toLowerCase())) words.push(String(w));
    }
    return json({ stats: {
      classes: classDays.length + before,
      wordsLearned: words.length, recentWords: words.slice(0, 10),
      homework: { given: hw.length + earlierHw, handedIn: handed.length + earlierHw, earlier: earlierHw, onTime, averageScore: scored.length ? Math.round(scored.reduce((n, h) => n + h.score, 0) / scored.length) : null },
      weeks: buckets(starts, classDays, handed.map(h => dayOf(h.first_in)))
    } });
  }

  if (p === "/stats" && who.role === "teacher") {
    const starts = weekStarts(), from = starts[0];
    const c = await env.DB.prepare(`SELECT
        (SELECT COUNT(*) FROM cl_students WHERE status = 'active') active,
        (SELECT COUNT(*) FROM cl_students WHERE status = 'paused') paused,
        (SELECT COUNT(*) FROM cl_classes WHERE student_id IS NULL AND archived = 0) library,
        (SELECT COUNT(*) FROM cl_homework WHERE status = 'submitted') toMark,
        (SELECT COUNT(*) FROM cl_homework WHERE status = 'marked') marked,
        (SELECT COUNT(DISTINCT student_id) FROM cl_messages WHERE from_teacher = 0 AND read_at IS NULL) questions`).first();
    const byLevel = (await env.DB.prepare("SELECT level, COUNT(*) n FROM cl_classes WHERE student_id IS NULL AND archived = 0 GROUP BY level").all()).results;
    const taught = (await env.DB.prepare("SELECT taught_on FROM cl_taught WHERE taught_on >= ?").bind(from).all()).results;
    const subs = (await env.DB.prepare("SELECT MIN(created) c FROM cl_submissions GROUP BY homework_id HAVING c >= ?").bind(Date.parse(from + "T00:00:00Z")).all()).results;
    const avg = await env.DB.prepare(`SELECT ROUND(AVG(score)) a FROM (SELECT (SELECT f.score FROM cl_feedback f WHERE f.homework_id = h.id AND f.score IS NOT NULL ORDER BY f.created DESC LIMIT 1) score
      FROM cl_homework h WHERE h.status = 'marked') WHERE score IS NOT NULL`).first();
    return json({ stats: {
      students: { active: c?.active || 0, paused: c?.paused || 0 },
      library: c?.library || 0, byLevel: Object.fromEntries(byLevel.map(r => [r.level, r.n])),
      toMark: c?.toMark || 0, marked: c?.marked || 0, questions: c?.questions || 0, averageScore: avg?.a ?? null,
      weeks: buckets(starts, taught.map(t => t.taught_on), subs.map(s => dayOf(s.c)))
    } });
  }
  return null;
}
