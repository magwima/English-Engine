/* Psotek Classroom: a class as full-screen slides you click through (like Canva or PowerPoint).
   An exercise runs right on its slide, one question at a time: tap an answer and it turns green ("Good!") or red
   (with the right answer). After the last question you see the score, and the class goes on with the next slide.
   Students' answers are saved on the server before the answer is shown, and can't be changed afterwards.
   Uses helpers from the page's own script: $, esc, api, app, fmtDate, sayBtn, me. No libraries, no AI. */

const ACC = [["--peach", "--peach-ink"], ["--lilac", "--lilac-ink"], ["--mint", "--mint-ink"], ["--rose", "--rose-ink"], ["--sky", "--lilac-ink"]];
const dfmt = t => esc(t).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
const dnorm = x => String(x ?? "").toLowerCase().replace(/[‘’ʼ`]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim().replace(/[.,!?;:]+$/, "");
const isRight = (key, given) => String(key ?? "").split("/").map(dnorm).filter(Boolean).includes(dnorm(given));

/* A video link that plays on the slide. Nothing is loaded from the video site until someone presses play. */
function embedUrl(u) {
  let m = String(u).match(/(?:youtube\.com\/watch\?(?:.*&)?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{6,})/);
  if (m) return "https://www.youtube-nocookie.com/embed/" + m[1] + "?autoplay=1&rel=0";
  m = String(u).match(/ted\.com\/talks\/([\w-]+)/);
  if (m) return "https://embed.ted.com/talks/" + m[1];
  return null;
}

/* Labels for letter answers, so "d" shows as "d) the tree with my children." */
function optionLabels(slide, ex) {
  const labels = {};
  const opts = [...new Set(ex.items.flatMap(it => it.opts || []))];
  if (!opts.length || !opts.every(o => /^[a-z]$/i.test(o))) return labels;
  for (const b of slide.blocks) {
    if (b.t === "list") b.items.forEach((x, k) => {
      const m = String(x).match(/^([a-z])\)\s*(.*)$/i);
      if (m) labels[m[1].toLowerCase()] = m[2];
      else if (b.letters) labels[String.fromCharCode(97 + k)] = x;
    });
    if (b.t === "p" || b.t === "box") for (const m of String(b.text).matchAll(/\b([A-Z])\s*=\s*([^·.\n]+)/g)) labels[m[1].toLowerCase()] = m[2].trim().replace(/[.]$/, "");
  }
  return labels;
}

/* Simple line pictures for slides with little text, so a slide looks like a designed slide and not a page of text. */
const ART = {
  talk: '<path d="M14 22h40a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8H32l-12 10v-10h-6a8 8 0 0 1-8-8V30a8 8 0 0 1 8-8z"/><path d="M66 40h12a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8h-4v9l-11-9H52a8 8 0 0 1-7-4"/><circle cx="22" cy="40" r="2.5"/><circle cx="34" cy="40" r="2.5"/><circle cx="46" cy="40" r="2.5"/>',
  book: '<path d="M10 24c12-6 26-6 38 2v52c-12-8-26-8-38-2z"/><path d="M86 24c-12-6-26-6-38 2v52c12-8 26-8 38-2z"/><path d="M18 36c7-2 15-2 22 2M18 48c7-2 15-2 22 2M56 38c7-4 15-4 22-2M56 50c7-4 15-4 22-2"/>',
  listen: '<path d="M18 56V46a30 30 0 0 1 60 0v10"/><rect x="12" y="52" width="16" height="26" rx="6"/><rect x="68" y="52" width="16" height="26" rx="6"/><path d="M44 40l14 9-14 9z"/>',
  words: '<path d="M10 74l18-50h4l18 50M17 56h26"/><path d="M58 50c0-7 5-11 12-11s12 4 12 11v24M82 60c-14 0-24 2-24 9 0 4 3 6 8 6 8 0 16-5 16-15"/>',
  target: '<circle cx="48" cy="50" r="32"/><circle cx="48" cy="50" r="20"/><circle cx="48" cy="50" r="7"/><path d="M48 50l30-30M70 16l8 4 4 8"/>',
  clock: '<circle cx="48" cy="54" r="30"/><path d="M48 54V36M48 54l12 8M40 14h16M48 14v10M74 26l6-6"/>',
  home: '<path d="M14 46L48 18l34 28"/><path d="M22 40v38h52V40"/><path d="M40 78V58h16v20"/>',
  pencil: '<path d="M62 14l20 20-44 44H18V58z"/><path d="M54 22l20 20M18 78l10-10"/>',
  idea: '<path d="M48 12a26 26 0 0 0-14 48c3 3 4 6 4 10h20c0-4 1-7 4-10a26 26 0 0 0-14-48z"/><path d="M38 78h20M40 86h16M48 32v14M42 40h12"/>',
  play: '<rect x="10" y="20" width="76" height="56" rx="10"/><path d="M42 36l18 12-18 12z"/>'
};
function artKind(s) {
  const k = (s.kicker + " " + s.title).toUpperCase();
  return /WARM|SPEAK|DISCUSS|TALK|DEBATE|STORY|ROLE/.test(k) ? "talk" : /READ|CASE/.test(k) ? "book" : /LISTEN|VIDEO|WATCH/.test(k) ? "listen"
    : /VOCAB|WORD|LANGUAGE|PHRASE|IDIOM|GRAMMAR/.test(k) ? "words" : /TODAY|GOAL|AIM/.test(k) ? "target" : /WRAP|SECOND|MINUTE/.test(k) ? "clock"
    : /HOMEWORK/.test(k) ? "home" : /PRACTI|EXERC|QUIZ/.test(k) ? "pencil" : "idea";
}
const artSvg = kind => `<svg viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ART[kind]}</svg>`;
/* A slide gets a picture beside the text when the text is short (like the title slide in a Canva deck). */
function wantsArt(s) {
  if (s.blocks.some(b => b.t === "table" || b.t === "video" || b.t === "ex")) return false;
  const len = s.blocks.map(b => b.text || (b.items || []).join(" ")).join(" ").length;
  return len < 420;
}

function blockView(b, ctx, slide) {
  if (b.t === "p") return `<p>${dfmt(b.text)}</p>`;
  if (b.t === "box") return `<div class="box">${dfmt(b.text)}</div>`;
  if (b.t === "list") {
    if (!b.numbered && !b.letters && b.items.length >= 3 && b.items.every(x => String(x).length < 90) && !wantsArt(slide)) return `<ul class="cards">${b.items.map(x => `<li>${dfmt(x)}</li>`).join("")}</ul>`;
    const tag = b.numbered || b.letters ? "ol" : "ul";
    return `<${tag} class="${b.letters ? "let" : b.numbered ? "num" : "bul"}">${b.items.map(x => `<li>${dfmt(x)}</li>`).join("")}</${tag}>`;
  }
  if (b.t === "words") return `<div class="chips">${b.items.map(x => `<span>${dfmt(x)}</span>`).join("")}</div>`;
  if (b.t === "video") return `<div class="vid">${b.title && b.title !== slide.title ? `<p><b>${dfmt(b.title)}</b></p>` : ""}<div class="vframe" data-vurl="${esc(b.url)}">${embedUrl(b.url)
    ? `<button type="button" data-play>▶ Play the video</button><span class="small">It plays here. Or <a href="${esc(b.url)}" target="_blank" rel="noopener noreferrer" style="color:inherit">open it on the video site</a>.</span>`
    : `<a class="btn" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">▶ Watch the video</a>`}</div></div>`;
  if (b.t === "table") return `<table class="stable">${b.head ? `<thead><tr>${b.head.map(h => `<th>${dfmt(h)}</th>`).join("")}</tr></thead>` : ""}<tbody>${b.rows.map(r => `<tr>${r.map((c, i) => `<td>${dfmt(c)}${b.say && c && (i === 0 || i === 2) ? sayBtn(c) : ""}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  return "";
}

const ICON = {
  prev: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>', grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', down: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', edit: '<path d="M15 5l4 4L9 19H5v-4z"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>'
};
const ico = n => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n]}</svg>`;

function deckShow(slides, ctx) {
  ctx.done = ctx.done || {};
  const store = "psotek-at-" + (ctx.key || "x"), teacher = ctx.mode === "teacher";
  let at = Math.min(Number(sessionStorage.getItem(store)) || 0, slides.length - 1), grid = false, timer = 0;
  const qs = {};   // where each exercise slide is: { ex, i, summary }
  app.innerHTML = `<div class="show" role="region" aria-label="Class slides">
    <div class="stagebox"><section class="stage" id="stage" aria-roledescription="slide"></section></div>
    <div class="shownav"><span class="pbar" aria-hidden="true"><i id="sbar"></i></span>
      <a class="nb exit" href="${esc(ctx.back)}" title="Close the slides (back to ${esc(ctx.backLabel)})">${ico("close")}<span>Close</span></a>
      <button type="button" class="nb" id="sprev" aria-label="Previous slide">${ico("prev")}</button><span class="count" id="scount"></span>
      <button type="button" class="nb" id="snext" aria-label="Next slide">${ico("next")}</button>
      <span class="ttl">${esc(ctx.title)}</span>
      <button type="button" class="nb" id="sgrid" aria-pressed="false" title="All slides" aria-label="All slides">${ico("grid")}</button>
      ${teacher ? `<button type="button" class="nb" id="sppt" title="Download as PowerPoint" aria-label="Download as PowerPoint">${ico("down")}</button><a class="nb" href="${esc(ctx.edit)}" title="Edit the text of this class" aria-label="Edit the text of this class">${ico("edit")}</a>` : ""}
      <button type="button" class="nb" id="sfull" title="Full screen" aria-label="Full screen">${ico("full")}</button></div></div>`;
  const stage = $("#stage"), show = document.querySelector(".show");

  const exs = s => s.blocks.filter(b => b.t === "ex");
  const state = ex => ctx.done[ex.id] || (ctx.done[ex.id] = { answers: ex.items.map(() => null), key: ex.items.map(() => null), results: ex.items.map(() => null), answered: 0, complete: false });
  // where to start on an exercise slide: the first exercise that isn't finished, at its first question without an answer
  const qpos = k => {
    if (qs[k]) return qs[k];
    const list = exs(slides[k]); if (!list.length) return null;
    const ex = list.find(e => !state(e).complete) || list[list.length - 1], st = state(ex), first = st.answers.findIndex(a => a === null);
    return (qs[k] = { ex: ex.id, i: first < 0 ? 0 : first, summary: first < 0 });
  };

  const size = () => {
    const box = stage.parentElement, w = box.clientWidth, h = box.clientHeight;
    // phones held sideways are short too: a 16:9 slide there shrinks the text and the answer buttons below a usable size
    const phone = (window.innerWidth < 720 && window.innerHeight > window.innerWidth) || window.innerHeight < 500;
    stage.classList.toggle("phone", phone);
    if (phone) { stage.style.width = w + "px"; stage.style.height = h + "px"; ctx.base = 17; }
    else { const sw = Math.max(280, Math.min(w, h * 16 / 9)); stage.style.width = sw + "px"; stage.style.height = sw * 9 / 16 + "px"; ctx.base = sw / 1280 * 34; }
    fit();
  };
  // Shrink the text a little until the slide fits, like PowerPoint's "shrink text on overflow". Long slides scroll in the end.
  const fit = () => {
    const sl = stage.querySelector(".sl"); stage.classList.remove("scroll");
    if (stage.classList.contains("phone")) { stage.style.fontSize = "17px"; return; }
    const ex = stage.classList.contains("exs");
    let f = ctx.base * (ex ? .74 : 1); stage.style.fontSize = f + "px";
    if (!sl) return;
    while (sl.scrollHeight > sl.clientHeight + 2 && f > ctx.base * (ex ? .52 : .58)) { f *= .94; stage.style.fontSize = f + "px"; }
    if (sl.scrollHeight > sl.clientHeight + 2) stage.classList.add("scroll");
  };

  const draw = () => {
    clearTimeout(timer);
    const s = slides[at], [acc, accInk] = ACC[at % ACC.length], q = qpos(at), first = at === 0 && s.dark;
    const art = !q && (first || wantsArt(s));
    sessionStorage.setItem(store, at);
    stage.className = "stage" + (s.dark ? " dark" : "") + (q ? " exs" : "") + (art ? " art" : "") + (first ? " cover" : "");
    show.classList.toggle("dk", !!s.dark);
    stage.style.setProperty("--acc", `var(${acc})`); stage.style.setProperty("--acc-ink", `var(${accInk})`);
    stage.setAttribute("aria-label", `Slide ${at + 1} of ${slides.length}`);
    const text = `${s.kicker ? `<span class="kick">${esc(s.kicker)}</span>` : ""}<h2>${dfmt(s.title)}</h2>${s.sub ? `<p class="sub">${dfmt(s.sub)}</p>` : ""}`;
    if (q) stage.innerHTML = `<div class="sl">${text}${quizView(s, q)}</div>`;
    else if (art) stage.innerHTML = `<div class="sl"><div class="two"><div class="txt">${text}${s.blocks.map(b => blockView(b, ctx, s)).join("")}</div>
        <div class="pic${first ? " hog" : ""}">${first ? `<img src="/classroom-hedgehog.svg" alt="">` : artSvg(artKind(s))}<i class="b1"></i><i class="b2"></i></div></div></div>`;
    else stage.innerHTML = `<div class="sl">${text}${s.blocks.map(b => blockView(b, ctx, s)).join("")}</div>`;
    if (grid) stage.insertAdjacentHTML("beforeend", `<div class="grid"><ol>${slides.map((x, k) => `<li><button type="button" data-goto="${k}" class="${x.dark ? "dk" : ""}" aria-current="${k === at}"><small>${k + 1}${x.kicker ? " · " + esc(x.kicker) : ""}</small>${dfmt(x.title)}</button></li>`).join("")}</ol></div>`);
    $("#scount").textContent = `${at + 1} / ${slides.length}`;
    $("#sbar").style.width = ((at + 1) / slides.length * 100) + "%";
    $("#sprev").disabled = at === 0; $("#snext").disabled = at === slides.length - 1 && !(q && canStep(q));
    wire(); size();
    const f = stage.querySelector("[data-autofocus]"); if (f) f.focus({ preventScroll: true });
    const fb = stage.querySelector(".feed, .sum"); if (fb) fb.scrollIntoView({ block: "nearest" });
  };
  const exOf = id => slides[at].blocks.find(b => b.t === "ex" && b.id === id);
  // Is there a next question (or the score) to move to on this exercise slide?
  const canStep = q => { if (q.summary) return false; const st = state(exOf(q.ex)); return st.answers[q.i] !== null; };
  const step = () => {
    const q = qpos(at), st = state(exOf(q.ex));
    const nextOpen = st.answers.findIndex((a, k) => a === null && k > q.i), anyOpen = st.answers.findIndex(a => a === null);
    if (nextOpen >= 0) q.i = nextOpen; else if (anyOpen >= 0) q.i = anyOpen; else if (q.i < st.answers.length - 1) q.i++; else q.summary = true;
    draw();
  };
  const go = d => {
    if (grid) { grid = false; $("#sgrid").setAttribute("aria-pressed", "false"); }
    const q = qpos(at);
    if (d > 0 && q && canStep(q)) return step();
    const n = at + d; if (n < 0 || n >= slides.length) return draw(); at = n; draw();
  };
  const nextExOrSlide = () => {
    const list = exs(slides[at]), q = qpos(at), k = list.findIndex(e => e.id === q.ex);
    if (k < list.length - 1) { const ex = list[k + 1], st = state(ex), f = st.answers.findIndex(a => a === null); qs[at] = { ex: ex.id, i: f < 0 ? 0 : f, summary: f < 0 }; return draw(); }
    if (at < slides.length - 1) { at++; draw(); }
  };

  /* ----- an exercise, one question at a time, right on the slide ----- */
  function quizView(s, q) {
    const ex = exOf(q.ex), st = state(ex), n = ex.items.length, labels = optionLabels(s, ex), list = exs(s);
    const ctxBlocks = s.blocks.filter(b => b.t === "p" || b.t === "box" || (b.t === "list" && !Object.keys(labels).length) || b.t === "table" || b.t === "words");
    const ctxText = ctxBlocks.map(b => blockView(b, ctx, s)).join("");
    const ctxLen = ctxBlocks.map(b => b.text || (b.items || []).join(" ")).join(" ").length;
    const head = `<div class="qhead"><span class="ins"><span aria-hidden="true">✎</span><span>${dfmt(ex.instructions || "Answer the questions")}${list.length > 1 ? ` <span class="part">(${list.indexOf(ex) + 1} of ${list.length})</span>` : ""}</span></span>
      <span class="of">${q.summary ? "Finished" : `${q.i + 1} out of ${n}`}</span><span class="qline" style="width:${(q.summary ? n : st.answered) / n * 100}%"></span></div>
      ${ctxText ? `<details class="ctx"${ctxLen < 260 ? " open" : ""}><summary>The text for this exercise</summary><div class="body">${ctxText}</div></details>` : ""}`;
    if (q.summary) {
      const rows = ex.items.map((it, k) => { const r = st.results[k], a = st.answers[k], key = teacher ? it.a : st.key[k];
        return `<li><b>${k + 1}.</b> ${dfmt(String(it.q).replace("___", "…"))}<br>${teacher ? "" : `Your answer: ${a ? esc(a) : "<i>don't know</i>"} ${r === true ? '<span class="ok">✓</span>' : r === false ? '<span class="no">✕</span>' : ""}`}
          ${key && r !== true ? `<br><span class="ok">${it.opts || it.gap ? "Answer" : "Model answer"}:</span> ${dfmt(key)}` : ""}</li>`; }).join("");
      const sc = teacher ? `<p class="big">✓</p><p>All ${n} questions done.</p>` : st.total ? `<p class="big">${st.right} / ${st.total}</p><p>${st.right === st.total ? "Perfect! 🎉" : st.right >= st.total * .7 ? "Well done!" : "Good try. Look at the answers below."}</p>` : `<p class="big">✓</p><p>Done. Compare your answers with the model answers.</p>`;
      const more = list.indexOf(ex) < list.length - 1, last = at === slides.length - 1 && !more;
      return `<div class="quiz"><div class="qcard">${head}<div class="sum">${sc}</div><details class="revw"><summary>See all the answers</summary><ol class="rev">${rows}</ol></details>
        <div class="qfoot">${last ? "" : `<button type="button" class="go" data-qcont data-autofocus>${more ? "Next exercise →" : "Continue the class →"}</button>`}</div></div></div>`;
    }
    const it = ex.items[q.i], given = st.answers[q.i], answered = given !== null, r = st.results[q.i];
    const key = teacher ? it.a : st.key[q.i];
    const text = String(it.q);
    let sent;
    if (it.gap && !answered) sent = dfmt(text).replace("___", `<input class="qin" id="qin" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Your answer" data-autofocus>`);
    else if (text.includes("___")) sent = dfmt(text).replace("___", `<span class="qgap${answered ? " filled" + (r === true ? " right" : r === false ? " wrong" : "") : ""}">${answered ? esc(given || "?") : "&nbsp;"}</span>`);
    else sent = dfmt(text);
    if (it.gap && !text.includes("___") && !answered) sent += `<br><input class="qin wide" id="qin" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Your answer" data-autofocus>`;
    let body = "";
    if (it.opts) body = `<div class="opts${it.opts.length > 4 && it.opts.every(o => !labels[o.toLowerCase()] && o.length < 22) ? " cols" : ""}">` + it.opts.map((o, k) => { const mine = answered && dnorm(given) === dnorm(o), ok = answered && key && isRight(key, o);
      return `<button type="button" class="qopt${ok ? " right" : mine ? " wrong" : ""}${answered && !ok && !mine ? " dim" : ""}" data-pick="${esc(o)}" ${answered ? "disabled" : ""}><span class="c">${ok ? "✓" : mine ? "✕" : labels[o.toLowerCase()] ? esc(o) : ""}</span><span class="t">${labels[o.toLowerCase()] ? dfmt(labels[o.toLowerCase()]) : esc(o)}</span><span class="k">${k < 9 ? k + 1 : ""}</span></button>`; }).join("") + "</div>";
    else if (!it.gap) body = answered ? (given ? `<div class="feed model"><b>Your answer:</b> ${esc(given)}</div>` : "") : `<textarea id="qta" rows="3" aria-label="Your answer" data-autofocus placeholder="Write your answer…"></textarea>`;
    let feed = "";
    if (answered) {
      const lab = key && labels[String(key).toLowerCase()] ? `${esc(key)}) ${dfmt(labels[String(key).toLowerCase()])}` : dfmt(key || "");
      feed = r === true ? `<div class="feed ok" role="status"><span class="badge">✓</span><b>Good!</b> That's right.</div>`
        : r === false ? `<div class="feed no" role="status"><span class="badge">✕</span><span><b>${given ? "Not quite." : "Here's the answer."}</b> The right answer is: <b class="ans">${lab}</b></span></div>`
        : key ? `<div class="feed model" role="status"><b>Model answer:</b> ${dfmt(key)}</div>`
        : `<div class="feed model" role="status">Saved. Your teacher will talk about it with you.</div>`;
    }
    const foot = answered ? `<button type="button" class="go" data-qnext data-autofocus>${q.i < n - 1 || st.answers.some(a => a === null) ? "Next question →" : "See my score"}</button>`
      : `${it.opts ? "" : `<button type="button" class="go" data-qcheck>Check</button>`}<button type="button" class="dk" data-qdk>${teacher ? "Show answer" : "Don't know"}</button>`;
    return `<div class="quiz"><div class="qcard">${head}<div class="qsent${text.length > 110 ? " long" : ""}">${sent}</div>
      <div class="qbody">${body}${feed}</div><div class="qfoot">${foot}</div></div></div>`;
  }
  let busy = false;
  async function answer(value, dontKnow) {
    const q = qpos(at), ex = exOf(q.ex), st = state(ex), i = q.i;
    if (st.answers[i] !== null || busy) return;
    if (!dontKnow && !String(value).trim()) { const x = $("#qin") || $("#qta"); if (x) { x.focus(); x.classList.add("nudge"); } return; }
    busy = true;
    try {
      if (teacher) {   // practising with the class: nothing is saved
        const it = ex.items[i]; st.answers[i] = dontKnow ? "" : value; st.key[i] = it.a ?? null;
        st.results[i] = it.a === undefined || (!it.opts && !it.gap) ? null : isRight(it.a, st.answers[i]);
        st.answered = st.answers.filter(a => a !== null).length; st.complete = st.answered === ex.items.length;
        st.right = st.results.filter(x => x === true).length; st.total = ex.items.filter(x => x.a !== undefined && (x.opts || x.gap)).length;
      } else ctx.done[ex.id] = await ctx.onAnswer(ex.id, i, dontKnow ? "" : value, !!dontKnow);
    } catch (e) { busy = false; const f = stage.querySelector(".qbody"); if (f) f.insertAdjacentHTML("beforeend", `<div class="feed no">${esc(e.message)}</div>`); return; }
    busy = false; draw();
    // a right answer moves on by itself after a moment, like in a quiz app
    if (state(ex).results[i] === true) { const here = at; timer = setTimeout(() => { const p = qpos(here); if (at === here && p && p.ex === ex.id && p.i === i && !p.summary) step(); }, 1300); }
  }
  function wire() {
    stage.querySelectorAll("[data-goto]").forEach(b => b.onclick = () => { at = Number(b.dataset.goto); grid = false; $("#sgrid").setAttribute("aria-pressed", "false"); draw(); });
    stage.querySelectorAll("[data-play]").forEach(b => b.onclick = () => { const f = b.closest(".vframe"), u = embedUrl(f.dataset.vurl);
      f.innerHTML = `<iframe src="${esc(u)}" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`; });
    stage.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => answer(b.dataset.pick));
    const qc = stage.querySelector("[data-qcheck]"); if (qc) qc.onclick = () => answer(($("#qin") || $("#qta") || {}).value || "");
    const dk = stage.querySelector("[data-qdk]"); if (dk) dk.onclick = () => answer("", true);
    const nx = stage.querySelector("[data-qnext]"); if (nx) nx.onclick = step;
    const ct = stage.querySelector("[data-qcont]"); if (ct) ct.onclick = nextExOrSlide;
    const qin = $("#qin"); if (qin) qin.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); answer(qin.value); } };
  }

  $("#sprev").onclick = () => go(-1); $("#snext").onclick = () => go(1);
  $("#sgrid").onclick = () => { grid = !grid; $("#sgrid").setAttribute("aria-pressed", String(grid)); draw(); };
  $("#sfull").onclick = () => { document.fullscreenElement ? document.exitFullscreen() : show.requestFullscreen?.(); };
  /* full screen: the control bar slides down out of the way after a moment, and comes back when the mouse
     goes near the bottom (or the bottom of the screen is touched); it stays while the mouse or keyboard is on it */
  const bar = show.querySelector(".shownav"); let hideT = 0;
  const onBar = () => bar.matches(":hover") || bar.contains(document.activeElement) && document.activeElement !== document.body;
  const hideSoon = () => { clearTimeout(hideT); hideT = setTimeout(() => { if (show.classList.contains("fs") && !bar.matches(":hover")) show.classList.add("navhid"); }, 2200); };
  const peek = () => { show.classList.remove("navhid"); hideSoon(); };
  const onFs = () => {
    if (!document.body.contains(show)) { document.removeEventListener("fullscreenchange", onFs); return; }
    const fs = document.fullscreenElement === show; show.classList.toggle("fs", fs);
    if (fs) peek(); else { clearTimeout(hideT); show.classList.remove("navhid"); }
  };
  document.addEventListener("fullscreenchange", onFs);
  show.addEventListener("mousemove", e => { if (!show.classList.contains("fs")) return;
    if (e.clientY > innerHeight - 110) peek(); else if (!show.classList.contains("navhid") && !onBar()) hideSoon(); });
  show.addEventListener("touchstart", e => { if (show.classList.contains("fs") && e.touches[0].clientY > innerHeight * .8) peek(); }, { passive: true });
  bar.addEventListener("mouseleave", () => { if (show.classList.contains("fs")) hideSoon(); });
  bar.addEventListener("focusin", () => { if (show.classList.contains("fs")) { clearTimeout(hideT); show.classList.remove("navhid"); } });
  if ($("#sppt")) $("#sppt").onclick = () => ctx.onPptx($("#sppt"));
  document.onkeydown = e => {
    if (!document.querySelector(".show")) { document.onkeydown = null; return; }
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) return;
    if (qpos(at) && /^[1-9]$/.test(e.key)) { const b = stage.querySelectorAll("[data-pick]")[Number(e.key) - 1]; if (b && !b.disabled) b.click(); return; }
    if (e.key === "ArrowRight" || e.key === "PageDown" || (e.key === " " && !/BUTTON|A/.test(document.activeElement?.tagName || ""))) { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(-1); }
    if (e.key === "Escape" && grid) { grid = false; $("#sgrid").setAttribute("aria-pressed", "false"); draw(); }
  };
  stage.ontouchstart = e => { stage._x0 = e.touches[0].clientX; stage._y0 = e.touches[0].clientY; };
  stage.ontouchend = e => { if (stage._x0 == null || /INPUT|TEXTAREA|BUTTON/.test(e.target.tagName) || e.target.closest(".quiz")) { stage._x0 = null; return; }
    const dx = e.changedTouches[0].clientX - stage._x0, dy = e.changedTouches[0].clientY - stage._y0; stage._x0 = null;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1); };
  window.onresize = () => { if (document.querySelector(".show")) size(); };
  draw();
}

async function studentClass(id) {
  app.innerHTML = '<p class="small">Loading…</p>';
  let c; try { c = (await api("/my/classes/" + id)).class; } catch (e) { app.innerHTML = `<p><a href="#">← My page</a></p><p class="err">This class isn't available.</p>`; return; }
  deckShow(c.slides, { mode: "student", key: id, done: c.done || {}, title: c.title, back: "#", backLabel: "My page",
    onAnswer: async (ex, i, answer, dontKnow) => {
      let r; try { r = await fetch("/api/class/my/classes/" + encodeURIComponent(id) + "/answer", { method: "POST", credentials: "same-origin",
        headers: { "x-psotek": "1", "content-type": "application/json" }, body: JSON.stringify({ ex, i, answer, dontKnow }) }); } catch (e) { throw netErr(e); }
      const d = await r.json().catch(() => ({})); if (r.ok || r.status === 409) return d;
      throw new Error(d.error || "Something went wrong. Please try again."); } });
}

async function presentClass(id) {
  let c; try { c = (await api("/classes/" + id)).class; } catch (e) { app.innerHTML = `<p class="err">${esc(e.message)}</p>`; return; }
  const st = c.studentId && typeof students !== "undefined" ? students.find(x => x.id === c.studentId) : null;
  deckShow(c.slides, { mode: "teacher", key: "t-" + id, title: c.title, back: st ? "#student/" + st.id : "#library/" + c.level, backLabel: st ? st.name : "Library",
    edit: "#class/" + c.id, onPptx: btn => downloadPptx(c, btn) });
}

/* The class as a PowerPoint file, made in the browser (classroom-pptx.js is loaded only when needed). */
async function downloadPptx(c, btn) {
  const old = btn.textContent; btn.disabled = true; btn.textContent = "Making the file…";
  try {
    if (!window.psotekPptx) await new Promise((ok, no) => { const s = document.createElement("script"); s.src = "/classroom-pptx.js?v=1"; s.onload = ok; s.onerror = () => no(new Error("Couldn't load. Check your connection.")); document.head.append(s); });
    const blob = window.psotekPptx(c.slides, { title: c.title });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = ((c.title || "").replace(/[^\p{L}\p{N} _-]+/gu, " ").replace(/\s+/g, " ").trim() || "class").slice(0, 80) + ".pptx"; document.body.append(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    btn.textContent = "✓ Downloaded";
  } catch (e) { btn.textContent = "Couldn't make the file"; console.error(e); }
  setTimeout(() => { btn.textContent = old; btn.disabled = false; }, 2500);
}
