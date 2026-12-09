/* Psotek Classroom: classes shown as slides, with exercises the student fills in and checks.
   - A class either has its own slides (content.slidesText, written in the simple text format below), or slides are built
     automatically from the class form (goals, warm-up, vocabulary, reading, video, speaking, phrases, wrap-up, homework).
   - Only exercises take answers. Students never get the answers until they press "Check" and confirm; after that the
     exercise is locked and the answers are shown (the same rule as homework).
   - Nothing here calls an AI.

   Slide text format (one class = one text):
     === KICKER | Title          a new slide (the kicker, like "WARM-UP", is optional: "=== Title")
     sub: a subtitle
     style: dark                 a dark slide (good for the first one)
     Plain lines are paragraphs. **bold** works anywhere.
     - a bullet                  1) a numbered point
     > a highlighted box         (several > lines make one box)
     | cell | cell | cell        a table row; a line |---| under the first row makes it the header
     words: one · two · three    a row of word chips
     video: https://… | title    a video button
     ? Instructions              starts an exercise; each numbered line after it is one item (any other line ends it):
     1. The meeting starts ___ 9. = at          a gap (___), checked against the answer after " = "
     2. My birthday is [in/on/at] May. = in     a choice; the answer must be one of the options
     3. Why does she call him an investor? = He owned part of the theatre.   an open question; the answer is a model answer
     options: a b c d e          (inside an exercise) gives every item without its own [..] these options, e.g. for matching
     "a / b" after = means either answer is right. */

export const SLIDE_LIMITS = { text: 60000, slides: 80, blocks: 20, items: 30, opts: 12 };
const hash = s => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); };
const norm = x => String(x ?? "").toLowerCase().replace(/[‘’ʼ`]/g, "'").replace(/[“”]/g, '"')
  .replace(/[–—]/g, "-").replace(/\s+/g, " ").trim().replace(/[.,!?;:]+$/, "").trim();

/* ---------- the text format -> slides ---------- */
export function parseSlides(src) {
  const errors = [], slides = [];
  const text = String(src ?? "").replace(/\r\n?/g, "\n");
  if (!text.trim()) return { slides, errors };
  if (text.length > SLIDE_LIMITS.text) return { slides, errors: ["the slides are too long (max " + SLIDE_LIMITS.text + " characters)"] };
  const lines = text.split("\n");
  let s = null, para = null, ex = null, exN = 0;
  const err = (i, m) => { if (errors.length < 20) errors.push("line " + (i + 1) + ": " + m); };
  const flush = () => { para = null; };
  const add = (i, b) => { if (!s) { s = { kicker: "", title: "", sub: "", dark: false, blocks: [] }; slides.push(s); }
    if (s.blocks.length >= SLIDE_LIMITS.blocks) { err(i, "too many parts on one slide (max " + SLIDE_LIMITS.blocks + ")"); return b; }
    s.blocks.push(b); return b; };
  const last = () => s && s.blocks[s.blocks.length - 1];
  lines.forEach((raw, i) => {
    const l = raw.trim();
    if (ex && !/^(\(?\d+[.)]\s|options:)/i.test(l)) ex = null;   // an exercise is its numbered lines; anything else ends it
    if (ex) {   // inside an exercise: one line = one item
      const om = l.match(/^options:\s*(.+)$/i);
      if (om) { ex.options = om[1].split(/[\s,/·]+/).filter(Boolean).slice(0, SLIDE_LIMITS.opts); return; }
      if (ex.items.length >= SLIDE_LIMITS.items) { err(i, "too many items in one exercise (max " + SLIDE_LIMITS.items + ")"); return; }
      let q = l.replace(/^\(?\d+[.)]\s*/, ""), a = "";
      const eq = q.lastIndexOf(" = ");
      if (eq >= 0) { a = q.slice(eq + 3).trim(); q = q.slice(0, eq).trim(); }
      const it = { q };
      const bm = q.match(/\[([^\]]+\/[^\]]+)\]/);
      if (bm) { it.opts = bm[1].split("/").map(x => x.trim()).filter(Boolean).slice(0, SLIDE_LIMITS.opts); it.q = q.replace(bm[0], "___"); it.gap = false; }
      else if (q.includes("___")) it.gap = true;
      if (a) it.a = a;
      if (q.length > 600 || a.length > 400) err(i, "this item is too long");
      ex.items.push(it);
      return;
    }
    if (!l) { flush(); return; }
    let m;
    if ((m = l.match(/^===\s*(.*)$/))) {
      if (slides.length >= SLIDE_LIMITS.slides) { err(i, "too many slides (max " + SLIDE_LIMITS.slides + ")"); return; }
      const p = m[1].split("|"); const title = (p.length > 1 ? p.slice(1).join("|") : p[0]).trim(), kicker = p.length > 1 ? p[0].trim() : "";
      if (!title) err(i, "a slide needs a title after ===");
      s = { kicker: kicker.slice(0, 60), title: title.slice(0, 150), sub: "", dark: false, blocks: [] }; slides.push(s); exN = 0; flush(); return;
    }
    if (s && (m = l.match(/^sub:\s*(.*)$/i))) { s.sub = m[1].slice(0, 300); return; }
    if (s && /^style:\s*dark$/i.test(l)) { s.dark = true; return; }
    if ((m = l.match(/^\?\s*(.*)$/))) {
      flush(); exN++;
      ex = add(i, { t: "ex", id: "x" + hash((s ? s.title : "") + "#" + exN), instructions: m[1].slice(0, 500), items: [] });
      return;
    }
    if ((m = l.match(/^words:\s*(.+)$/i))) { flush(); add(i, { t: "words", items: m[1].split(/\s*[·•]\s*/).filter(Boolean).slice(0, 30) }); return; }
    if ((m = l.match(/^video:\s*(\S+)\s*(?:\|\s*(.*))?$/i))) {
      flush(); let u = null; try { u = new URL(m[1]); } catch {}
      if (!u || u.protocol !== "https:") { err(i, "the video link must start with https://"); return; }
      add(i, { t: "video", url: u.href, title: (m[2] || "").slice(0, 200) }); return;
    }
    if (/^\|[\s:|-]*-[\s:|-]*\|?$/.test(l)) { const b = last(); if (b && b.t === "table" && b.rows.length === 1 && !b.head) b.head = b.rows.shift(); return; }
    if (l.startsWith("|")) {
      const cells = l.replace(/^\|/, "").replace(/\|$/, "").split("|").map(x => x.trim()).slice(0, 6);
      let b = last(); if (!b || b.t !== "table" || para !== b) { b = add(i, { t: "table", rows: [] }); para = b; }
      if (b.rows.length < 30) b.rows.push(cells); return;
    }
    if ((m = l.match(/^[-•]\s+(.*)$/)) || (m = l.match(/^(\d+)\)\s+(.*)$/))) {
      const numbered = !/^[-•]/.test(l), item = (numbered ? m[2] : m[1]).slice(0, 600);
      let b = last(); if (!b || b.t !== "list" || para !== b || !!b.numbered !== numbered) { b = add(i, { t: "list", numbered, items: [] }); para = b; }
      if (b.items.length < 30) b.items.push(item); return;
    }
    if ((m = l.match(/^>\s?(.*)$/))) {
      let b = last(); if (!b || b.t !== "box" || para !== b) { b = add(i, { t: "box", text: "" }); para = b; }
      b.text = (b.text ? b.text + "\n" : "") + m[1]; return;
    }
    let b = last(); if (!b || b.t !== "p" || para !== b) { b = add(i, { t: "p", text: "" }); para = b; }
    b.text = (b.text ? b.text + "\n" : "") + l;
  });
  slides.forEach((x, n) => x.blocks.forEach(b => {
    if (b.t !== "ex") return;
    if (!b.items.length) errors.push(`slide ${n + 1} (${x.title}): an exercise has no items`);
    b.items.forEach((it, k) => {
      if (!it.opts && !it.gap && b.options) { it.opts = b.options; it.q = it.q; it.gap = false; }
      if (it.opts && it.a && !String(it.a).split("/").map(norm).some(a => it.opts.map(norm).includes(a)))
        errors.push(`slide ${n + 1} (${x.title}), item ${k + 1}: the answer "${it.a}" isn't one of the options`);
    });
    delete b.options;
  }));
  return { slides, errors };
}

/* ---------- slides built from the class form ---------- */
function shuffled(arr, seed) {   // the same order every time for the same class
  const a = arr.map((x, i) => [x, i]); let h = parseInt(hash(seed), 36) || 1;
  for (let i = a.length - 1; i > 0; i--) { h = (Math.imul(h, 1103515245) + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a.map(x => x[1]);
}
const LET = "abcdefghijklmnopqrstuvwxyz";
function pages(text, max) {   // split a long reading into slides at paragraph ends
  const ps = String(text || "").split(/\n\s*\n/).map(x => x.trim()).filter(Boolean), out = [];
  let cur = "";
  for (const p of ps) { if (cur && cur.length + p.length > max) { out.push(cur); cur = p; } else cur = cur ? cur + "\n\n" + p : p; }
  if (cur) out.push(cur);
  return out;
}
const SPEAK_KINDS = [[/^debate:/i, "SPEAKING · DEBATE"], [/^argue the opposite:/i, "CHALLENGE · ARGUE THE OTHER SIDE"], [/^tell your own story:/i, "SPEAKING · YOUR STORY"],
  [/^role-?play:/i, "SPEAKING · ROLE-PLAY"], [/^(pitch|negotiation|interview|survey|workshop|design task|strategy meeting|pre-mortem|ethics committee|consultancy task|redesign task|advice circle|pair task|plan together|rank and discuss|practise feedback|guide for a foreigner|mini-presentation|rewrite the story|final project pitch|design task)/i, "SPEAKING · TASK"]];

export function autoSlides(c, title, topic, tasks = {}) {
  const S = [], ct = c || {};
  const chips = ["Warm-up", ct.vocab?.length && "Vocabulary", ct.reading?.text && "Reading", ct.video?.url && "Video", ct.speaking?.length && "Speaking"].filter(Boolean);
  S.push({ kicker: "", title: title || "Class", sub: topic || "", dark: true, blocks: chips.length ? [{ t: "words", items: chips }] : [] });
  if (ct.goals?.length) S.push({ kicker: "TODAY", title: "By the end of this class, you can…", sub: "", blocks: [{ t: "list", numbered: true, items: ct.goals }] });
  if (ct.warmup?.length) S.push({ kicker: "WARM-UP", title: "Let's talk", sub: "", blocks: [{ t: "list", numbered: true, items: ct.warmup }] });
  const vocab = ct.vocab || [];
  for (let i = 0, n = Math.ceil(vocab.length / 6); i < n; i++) {
    const part = vocab.slice(i * 6, i * 6 + 6);
    S.push({ kicker: "KEY VOCABULARY" + (n > 1 ? ` · ${i + 1} OF ${n}` : ""), title: "Words for today", sub: "", blocks: [{ t: "table", say: true, head: ["Word", "Meaning", "Example"], rows: part.map(v => [v.word, v.meaning || "", v.example || ""]) }] });
  }
  for (let i = 0, n = Math.ceil(vocab.length / 6); i < n; i++) {   // matching, 6 at a time
    const part = vocab.slice(i * 6, i * 6 + 6).filter(v => v.word && v.meaning); if (part.length < 3) continue;
    const order = shuffled(part, (title || "") + "#match" + i), letters = LET.slice(0, part.length).split("");
    S.push({ kicker: "PRACTICE · MATCHING" + (n > 1 ? ` · ${i + 1} OF ${n}` : ""), title: "Match the words with the meanings", sub: "", blocks: [
      { t: "list", letters: true, items: order.map(k => part[k].meaning) },
      { t: "ex", id: "auto-match-" + (i + 1), instructions: "Choose the letter of the right meaning.", items: part.map((v, k) => ({ q: v.word, opts: letters, a: letters[order.indexOf(k)] })) }] });
  }
  if (ct.reading?.text) {
    const ps = pages(ct.reading.text, 1300);
    ps.forEach((p, i) => S.push({ kicker: "READING" + (ps.length > 1 ? ` · PART ${i + 1}` : ""), title: ct.reading.title || "Reading", sub: "", blocks: [{ t: "p", text: p }] }));
  }
  if (ct.readingQuestions?.length) S.push({ kicker: "READING · CHECK", title: "Check your understanding", sub: "", blocks: [
    { t: "ex", id: "auto-read", instructions: "Answer in your own words. Then check: you'll see a model answer.", items: ct.readingQuestions.map(r => ({ q: r.question, ...(r.answer ? { a: r.answer } : {}) })) }] });
  if (ct.video?.url) {
    S.push({ kicker: "LISTENING", title: ct.video.title || "Watch the video", sub: "", blocks: [{ t: "video", url: ct.video.url, title: ct.video.title || "" }] });
    if (ct.video.trueFalse?.length) S.push({ kicker: "LISTENING · AFTER YOU WATCH", title: "True or false?", sub: "", blocks: [
      { t: "ex", id: "auto-tf", instructions: "Choose True or False for each sentence.", items: ct.video.trueFalse.map(x => {
        const a = /^t/i.test(x.answer || "") ? "True" : /^f/i.test(x.answer || "") ? "False" : "";
        return { q: x.statement, opts: ["True", "False"], ...(a ? { a } : {}) }; }) }] });
    if (ct.video.discussion?.length) S.push({ kicker: "LISTENING · DISCUSS", title: "Talk about it", sub: "", blocks: [{ t: "list", numbered: true, items: ct.video.discussion }] });
  }
  const others = [];
  for (const sp of ct.speaking || []) {
    const k = SPEAK_KINDS.find(([re]) => re.test(sp));
    if (!k) { others.push(sp); continue; }
    const [, kick] = k, colon = sp.indexOf(":");
    const head = sp.slice(0, colon).trim(), rest = sp.slice(colon + 1).trim();
    S.push({ kicker: kick, title: /^debate$/i.test(head) ? "Debate" : /argue the opposite/i.test(head) ? "Argue the side you don't agree with" : /tell your own story/i.test(head) ? "Tell your own story" : head.charAt(0).toUpperCase() + head.slice(1), sub: "", blocks: [{ t: "p", text: rest }] });
  }
  if (others.length) S.push({ kicker: "SPEAKING", title: "Over to you", sub: "", blocks: [{ t: "list", numbered: true, items: others }] });
  if (ct.phrases?.length) S.push({ kicker: "USEFUL LANGUAGE", title: "Phrases and idioms", sub: "", blocks: [{ t: "table", say: true, head: ["Phrase", "Meaning", "Example"], rows: ct.phrases.map(v => [v.phrase, v.meaning || "", v.example || ""]) }] });
  if (ct.wrapup) S.push({ kicker: "WRAP-UP", title: "Your 60-second answer", sub: "", blocks: [{ t: "box", text: ct.wrapup }] });
  // Only what kind of homework there is: the tasks themselves reach the student when the teacher gives the homework.
  const hw = [tasks.shortTask && "Short homework (10–15 min): practise today's words.",
    tasks.longTask && "Long homework (30–45 min)" + (tasks.longTask.writing ? ": a piece of writing." : "."),
    tasks.speakingTask?.questions?.length && "Speaking homework: record your answers to " + tasks.speakingTask.questions.length + " questions."].filter(Boolean);
  if (hw.length) S.push({ kicker: "HOMEWORK", title: "Before next class", sub: "Your teacher gives you the homework in the Classroom.", blocks: [{ t: "list", items: hw }] });
  return S;
}

/* The slides for a class: its own slides if it has them, otherwise built from the form. */
export function classSlides(content, title, topic, tasks) {
  if (content?.slidesText) { const { slides } = parseSlides(content.slidesText); if (slides.length) return slides; }
  return autoSlides(content, title, topic, tasks);
}

/* What a student may see before checking: no answers. */
export function withoutAnswers(slides) {
  return slides.map(s => ({ ...s, blocks: s.blocks.map(b => b.t !== "ex" ? b : { ...b, items: b.items.map(({ a, ...it }) => ({ ...it, checked: a !== undefined })) }) }));
}
export function findExercise(slides, id) {
  for (const s of slides) for (const b of s.blocks) if (b.t === "ex" && b.id === id) return b;
  return null;
}
/* -> results [true|false|null] (null = open, or no fixed answer) and the key */
export function checkExercise(ex, given) {
  const key = ex.items.map(it => it.a ?? "");
  const results = ex.items.map((it, i) => {
    if (it.a === undefined || (!it.opts && !it.gap)) return null;
    return String(it.a).split("/").map(norm).filter(Boolean).includes(norm((given || [])[i]));
  });
  const marked = results.filter(r => r !== null);
  return { key, results, right: marked.filter(Boolean).length, total: marked.length };
}
/* One question at a time: answers[i] is null until the student answers question i (or says "don't know", saved as "").
   Only answered questions get their result and key. complete = every question answered. */
export function exerciseProgress(ex, answers) {
  const a = ex.items.map((_, i) => (answers || [])[i] ?? null);
  const full = checkExercise(ex, a.map(x => x ?? ""));
  const results = full.results.map((r, i) => a[i] === null ? null : r);
  const marked = results.filter(r => r !== null);
  return { answers: a, key: full.key.map((k, i) => a[i] === null ? null : k), results,
    right: marked.filter(Boolean).length, total: ex.items.filter((it, i) => full.results[i] !== null).length,
    answered: a.filter(x => x !== null).length, complete: a.every(x => x !== null) };
}
