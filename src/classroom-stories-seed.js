/* Psotek Classroom: the ready-made Reading stories (content/stories/<level>.mjs) are put into the database by the
   site itself, the first time Reading is opened after an update. Each story is added only once, ever: its id is
   remembered in cl_seeded, so a story the teacher edits keeps the edits, and one the teacher deletes stays deleted. */
import * as A1 from "../content/stories/a1.mjs";
import * as A2 from "../content/stories/a2.mjs";
import * as B1 from "../content/stories/b1.mjs";
import * as B2 from "../content/stories/b2.mjs";
import * as C1 from "../content/stories/c1.mjs";
import * as C2 from "../content/stories/c2.mjs";

const LEVELS = [A1, A2, B1, B2, C1, C2];
let done = false;   // once per running copy of the worker

export async function seedStories(env) {
  if (done || !env.DB) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS cl_seeded (id TEXT PRIMARY KEY, at INTEGER NOT NULL)").run();
  const have = new Set((await env.DB.prepare("SELECT id FROM cl_seeded").all()).results.map(r => r.id));
  const t = Date.now(), stmts = [];
  for (const { level, stories } of LEVELS) stories.forEach((s, i) => {
    if (have.has(s.id)) return;
    stmts.push(env.DB.prepare(`INSERT OR IGNORE INTO cl_stories (id, level, student_id, sort, title, description, body, words, art, archived, created, updated)
      VALUES (?,?,NULL,?,?,?,?,?,?,0,?,?)`).bind(s.id, level, i + 1, s.title, s.description, s.body.trim(), JSON.stringify(s.words), s.art, t, t));
    stmts.push(env.DB.prepare("INSERT OR IGNORE INTO cl_seeded (id, at) VALUES (?,?)").bind(s.id, t));
  });
  for (let i = 0; i < stmts.length; i += 50) await env.DB.batch(stmts.slice(i, i + 50));
  done = true;
}
