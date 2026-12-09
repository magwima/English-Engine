/* Psotek Classroom: a class as full-screen slides you click through (like Canva or PowerPoint).
   An exercise opens a quiz screen with one question at a time: tap an answer (or "Don't know"), see if it was right,
   then the next question. After the last one the class goes on with the next slide.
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

function blockView(b, ctx, slide) {
  if (b.t === "p") return `<p>${dfmt(b.text)}</p>`;
  if (b.t === "box") return `<div class="box">${dfmt(b.text)}</div>`;
  if (b.t === "list") {
    if (!b.numbered && !b.letters && b.items.length >= 3 && b.items.every(x => String(x).length < 90)) return `<ul class="cards">${b.items.map(x => `<li>${dfmt(x)}</li>`).join("")}</ul>`;
    const tag = b.numbered || b.letters ? "ol" : "ul";
    return `<${tag}${b.letters ? ' class="let"' : ""}>${b.items.map(x => `<li>${dfmt(x)}</li>`).join("")}</${tag}>`;
  }
  if (b.t === "words") return `<div class="chips">${b.items.map(x => `<span>${dfmt(x)}</span>`).join("")}</div>`;
  if (b.t === "video") return `<div class="vid">${b.title && b.title !== slide.title ? `<p><b>${dfmt(b.title)}</b></p>` : ""}<div class="vframe" data-vurl="${esc(b.url)}">${embedUrl(b.url)
    ? `<button type="button" data-play>▶ Play the video</button><span class="small">It plays here. Or <a href="${esc(b.url)}" target="_blank" rel="noopener noreferrer" style="color:inherit">open it on the video site</a>.</span>`
    : `<a class="btn" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">▶ Watch the video</a>`}</div></div>`;
  if (b.t === "table") return `<table class="stable">${b.head ? `<thead><tr>${b.head.map(h => `<th>${dfmt(h)}</th>`).join("")}</tr></thead>` : ""}<tbody>${b.rows.map(r => `<tr>${r.map((c, i) => `<td>${dfmt(c)}${b.say && c && (i === 0 || i === 2) ? sayBtn(c) : ""}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  if (b.t === "ex") {
    const st = ctx.done[b.id], n = b.items.length;
    const done = st && st.complete, started = st && st.answered;
    const info = done ? (st.total ? `<span class="score">${st.right} / ${st.total} correct</span>` : "Done") : started ? `${st.answered} of ${n} answered` : `${n} question${n === 1 ? "" : "s"}`;
    return `<div class="exc${done ? " done" : ""}"><span class="ic">${done ? "✓" : "✎"}</span><span class="grow"><b>${dfmt(b.instructions || "Exercise")}</b><span class="small">${info}</span></span>
      <button type="button" data-quiz="${esc(b.id)}">${done ? "See answers" : started ? "Continue" : ctx.mode === "teacher" ? "Start with the class" : "Start"}</button></div>`;
  }
  return "";
}

function deckShow(slides, ctx) {
  ctx.done = ctx.done || {};
  const store = "psotek-at-" + (ctx.key || "x");
  let at = Math.min(Number(sessionStorage.getItem(store)) || 0, slides.length - 1), quiz = null, grid = false;
  app.innerHTML = `<div class="show" role="region" aria-label="Class slides">
    <div class="showbar"><a href="${esc(ctx.back)}" class="tb" style="text-decoration:none">← ${esc(ctx.backLabel)}</a><span class="ttl">${esc(ctx.title)}</span>
      <button type="button" class="tb" id="sgrid" aria-pressed="false" title="All slides">▦ Slides</button>
      ${ctx.mode === "teacher" ? `<button type="button" class="tb" id="sppt">⤓ PowerPoint</button><a class="tb" href="${esc(ctx.edit)}" style="text-decoration:none">✎ Edit</a>` : ""}
      <button type="button" class="tb" id="sfull" title="Full screen">⛶</button></div>
    <div class="stagebox"><section class="stage" id="stage" aria-roledescription="slide"></section></div>
    <div class="shownav"><button type="button" class="arrow" id="sprev" aria-label="Previous slide">←</button>
      <span class="pbar" aria-hidden="true"><i id="sbar"></i></span><span class="count" id="scount"></span>
      <button type="button" class="arrow" id="snext" aria-label="Next slide">→</button></div></div>`;
  const stage = $("#stage");

  const size = () => {
    const box = stage.parentElement, w = box.clientWidth - 28, h = box.clientHeight - 12;
    const phone = window.innerWidth < 720 && window.innerHeight > window.innerWidth;
    stage.classList.toggle("phone", phone);
    if (phone) { stage.style.width = w + "px"; stage.style.height = h + "px"; stage.style.fontSize = "17px"; ctx.base = 17; }
    else { const sw = Math.max(280, Math.min(w, h * 16 / 9)); stage.style.width = sw + "px"; stage.style.height = sw * 9 / 16 + "px"; ctx.base = sw / 1280 * 34; stage.style.fontSize = ctx.base + "px"; }
    fit();
  };
  // Shrink the text a little until the slide fits, like PowerPoint's "shrink text on overflow". Long slides scroll in the end.
  const fit = () => {
    const sl = stage.querySelector(".sl"); stage.classList.remove("scroll");
    if (!sl || stage.classList.contains("phone") || quiz) { if (quiz) stage.style.fontSize = (stage.classList.contains("phone") ? 17 : Math.max(ctx.base * .7, 14)) + "px"; return; }
    let f = ctx.base; stage.style.fontSize = f + "px";
    while (sl.scrollHeight > sl.clientHeight + 2 && f > ctx.base * .58) { f *= .93; stage.style.fontSize = f + "px"; }
    if (sl.scrollHeight > sl.clientHeight + 2) stage.classList.add("scroll");
  };

  const draw = () => {
    const s = slides[at], [acc, accInk] = ACC[at % ACC.length];
    sessionStorage.setItem(store, at);
    stage.className = "stage" + (s.dark ? " dark" : "");
    stage.style.setProperty("--acc", `var(${acc})`); stage.style.setProperty("--acc-ink", `var(${accInk})`);
    stage.setAttribute("aria-label", `Slide ${at + 1} of ${slides.length}`);
    if (quiz) stage.innerHTML = quizView(); else
      stage.innerHTML = `<div class="sl"><span class="deco" aria-hidden="true"></span>${s.kicker ? `<span class="kick">${esc(s.kicker)}</span>` : ""}<h2>${dfmt(s.title)}</h2>${s.sub ? `<p class="sub">${dfmt(s.sub)}</p>` : ""}
        ${s.blocks.map(b => blockView(b, ctx, s)).join("")}</div>`;
    if (grid) stage.insertAdjacentHTML("beforeend", `<div class="grid"><ol>${slides.map((x, k) => `<li><button type="button" data-goto="${k}" class="${x.dark ? "dk" : ""}" aria-current="${k === at}"><small>${k + 1} · ${esc(x.kicker || "")}</small>${dfmt(x.title)}</button></li>`).join("")}</ol></div>`);
    $("#scount").textContent = `${at + 1} / ${slides.length}`;
    $("#sbar").style.width = ((at + 1) / slides.length * 100) + "%";
    $("#sprev").disabled = at === 0 && !quiz; $("#snext").disabled = at === slides.length - 1 && !quiz;
    wire(); size();
    const f = stage.querySelector("[data-autofocus]"); if (f) f.focus({ preventScroll: true });
    const nx = stage.querySelector("[data-qnext]"); if (nx) nx.scrollIntoView({ block: "nearest" });
  };
  const go = d => { if (grid) { grid = false; $("#sgrid").setAttribute("aria-pressed", "false"); }
    if (quiz) { quiz = null; return draw(); }
    const n = at + d; if (n < 0 || n >= slides.length) return; at = n; draw(); };

  /* ----- the quiz screen ----- */
  const exOf = id => slides[at].blocks.find(b => b.t === "ex" && b.id === id);
  const state = ex => ctx.done[ex.id] || (ctx.done[ex.id] = { answers: ex.items.map(() => null), key: ex.items.map(() => null), results: ex.items.map(() => null), answered: 0, complete: false });
  const openQuiz = id => { const ex = exOf(id), st = state(ex); const first = st.answers.findIndex(a => a === null);
    quiz = { id, i: first < 0 ? 0 : first, summary: first < 0, shown: first < 0 ? false : st.answers[first] !== null }; draw(); };
  function quizView() {
    const s = slides[at], ex = exOf(quiz.id), st = state(ex), n = ex.items.length, labels = optionLabels(s, ex);
    const ctxBlocks = s.blocks.filter(b => b.t === "p" || b.t === "box" || (b.t === "list" && !Object.keys(labels).length) || b.t === "table");
    const ctxText = ctxBlocks.map(b => b.t === "table" ? blockView(b, ctx, s) : blockView(b, ctx, s)).join("");
    const ctxLen = ctxBlocks.map(b => b.text || (b.items || []).join(" ")).join(" ").length;
    const head = `<div class="qhead"><span class="ins"><span aria-hidden="true">✎</span><span>${dfmt(ex.instructions || "Answer the questions")}</span></span>
      <span class="of">${quiz.summary ? "Finished" : `${quiz.i + 1} out of ${n}`}</span><span class="qline" style="width:${(quiz.summary ? n : quiz.i) / n * 100}%"></span></div>
      ${ctxText ? `<details class="ctx"${ctxLen < 220 ? " open" : ""}><summary>The text for this exercise</summary><div class="body">${ctxText}</div></details>` : ""}`;
    if (quiz.summary) {
      const rows = ex.items.map((it, k) => { const r = st.results[k], a = st.answers[k], key = ctx.mode === "teacher" ? it.a : st.key[k];
        return `<li><b>${k + 1}.</b> ${dfmt(String(it.q).replace("___", "…"))}<br>${ctx.mode === "teacher" ? "" : `Your answer: ${a ? esc(a) : "<i>don't know</i>"} ${r === true ? '<span class="ok">✓</span>' : r === false ? '<span class="no">✕</span>' : ""}`}
          ${key && r !== true ? `<br><span class="ok">${it.opts || it.gap ? "Answer" : "Model answer"}:</span> ${dfmt(key)}` : ""}</li>`; }).join("");
      const sc = ctx.mode === "teacher" ? "" : st.total ? `<p class="big">${st.right} / ${st.total}</p><p>${st.right === st.total ? "Perfect! 🎉" : st.right >= st.total * .7 ? "Well done!" : "Good try. Look at the answers below."}</p>` : `<p class="big">✓</p><p>Done. Compare your answers with the model answers.</p>`;
      return `<div class="quiz"><div class="qcard">${head}<div class="sum">${sc}</div></div><ol class="rev">${rows}</ol>
        <div class="qfoot"><button type="button" class="back" data-qback>Back to the slide</button>${at < slides.length - 1 ? `<button type="button" class="go" data-qcont data-autofocus>Continue the class →</button>` : ""}</div></div>`;
    }
    const it = ex.items[quiz.i], given = st.answers[quiz.i], answered = given !== null, r = st.results[quiz.i];
    const key = ctx.mode === "teacher" ? it.a : st.key[quiz.i];
    const q = String(it.q);
    let sent;
    if (it.gap && !answered) sent = dfmt(q).replace("___", `<input class="qin" id="qin" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Your answer" data-autofocus>`);
    else if (q.includes("___")) sent = dfmt(q).replace("___", `<span class="qgap${answered ? " filled" + (r === true ? " right" : r === false ? " wrong" : "") : ""}">${answered ? esc(given || "?") : "&nbsp;"}</span>`);
    else sent = dfmt(q);
    let body = "";
    if (it.opts) body = it.opts.map((o, k) => { const mine = answered && dnorm(given) === dnorm(o), ok = answered && key && isRight(key, o);
      return `<button type="button" class="qopt${ok ? " right" : mine ? " wrong" : ""}" data-pick="${esc(o)}" ${answered ? "disabled" : ""}><span class="c">${ok ? "✓" : mine ? "✕" : ""}</span><span>${labels[o.toLowerCase()] ? `<b>${esc(o)})</b> ${dfmt(labels[o.toLowerCase()])}` : esc(o)}</span><span class="k">${k < 9 ? k + 1 : ""}</span></button>`; }).join("");
    else if (it.gap) body = answered ? "" : `<p class="small" style="margin:0;font-size:.65em;color:#7A6B5F">Type your answer in the gap, then press Check.</p>`;
    else body = answered ? (given ? `<div class="feed model"><b>Your answer:</b> ${esc(given)}</div>` : "") : `<textarea id="qta" rows="3" aria-label="Your answer" data-autofocus placeholder="Write your answer…"></textarea>`;
    if (answered) body += r === true ? `<div class="feed ok">✓ Right!</div>`
      : key ? `<div class="feed ${r === false ? "no" : "model"}">${r === false ? (given ? "Not quite. " : "") + "The answer: " : "<b>Model answer:</b> "}${dfmt(key)}${labels[String(key).toLowerCase()] ? ") " + dfmt(labels[String(key).toLowerCase()]) : ""}</div>`
      : `<div class="feed model">Saved. Your teacher will talk about it with you.</div>`;
    const foot = answered ? `<button type="button" class="go" data-qnext data-autofocus>${quiz.i < n - 1 ? "Next →" : "See my score"}</button>`
      : `${it.opts ? "" : `<button type="button" class="go" data-qcheck>Check</button>`}<button type="button" class="dk" data-qdk>${ctx.mode === "teacher" ? "Show answer" : "Don't know"}</button>`;
    return `<div class="quiz"><div class="qcard">${head}<div class="qsent${q.length > 110 ? " long" : ""}">${sent}</div><div class="qbody">${body}</div></div>
      <div class="qfoot"><button type="button" class="back" data-qback>Back to the slide</button>${foot}</div></div>`;
  }
  async function answer(value, dontKnow) {
    const ex = exOf(quiz.id), st = state(ex), i = quiz.i;
    if (st.answers[i] !== null || quiz.busy) return;
    if (!dontKnow && !String(value).trim()) { const x = $("#qin") || $("#qta"); if (x) x.focus(); return; }
    quiz.busy = true;
    try {
      if (ctx.mode === "teacher") {   // practice with the class: nothing is saved
        const it = ex.items[i]; st.answers[i] = dontKnow ? "" : value; st.key[i] = it.a ?? null;
        st.results[i] = it.a === undefined || (!it.opts && !it.gap) ? null : isRight(it.a, st.answers[i]);
        st.answered = st.answers.filter(a => a !== null).length; st.complete = st.answered === ex.items.length;
        const m = st.results.filter(x => x !== null); st.right = m.filter(Boolean).length; st.total = ex.items.filter(x => x.a !== undefined && (x.opts || x.gap)).length;
      } else ctx.done[ex.id] = await ctx.onAnswer(ex.id, i, dontKnow ? "" : value, !!dontKnow);
    } catch (e) { quiz.busy = false; const f = stage.querySelector(".qbody"); if (f) f.insertAdjacentHTML("beforeend", `<div class="feed no">${esc(e.message)}</div>`); return; }
    quiz.busy = false; draw();
  }
  function wire() {
    stage.querySelectorAll("[data-quiz]").forEach(b => b.onclick = () => openQuiz(b.dataset.quiz));
    stage.querySelectorAll("[data-goto]").forEach(b => b.onclick = () => { at = Number(b.dataset.goto); grid = false; quiz = null; $("#sgrid").setAttribute("aria-pressed", "false"); draw(); });
    stage.querySelectorAll("[data-play]").forEach(b => b.onclick = () => { const f = b.closest(".vframe"), u = embedUrl(f.dataset.vurl);
      f.innerHTML = `<iframe src="${esc(u)}" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`; });
    stage.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => answer(b.dataset.pick));
    const qc = stage.querySelector("[data-qcheck]"); if (qc) qc.onclick = () => answer(($("#qin") || $("#qta") || {}).value || "");
    const dk = stage.querySelector("[data-qdk]"); if (dk) dk.onclick = () => answer("", true);
    const nx = stage.querySelector("[data-qnext]"); if (nx) nx.onclick = () => { const ex = exOf(quiz.id), st = state(ex);
      const nextOpen = st.answers.findIndex((a, k) => a === null && k > quiz.i), anyOpen = st.answers.findIndex(a => a === null);
      if (nextOpen >= 0) quiz.i = nextOpen; else if (anyOpen >= 0) quiz.i = anyOpen; else quiz.summary = true; draw(); };
    const bk = stage.querySelector("[data-qback]"); if (bk) bk.onclick = () => { quiz = null; draw(); };
    const ct = stage.querySelector("[data-qcont]"); if (ct) ct.onclick = () => { quiz = null; at = Math.min(at + 1, slides.length - 1); draw(); };
    const qin = $("#qin"); if (qin) qin.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); answer(qin.value); } };
  }

  $("#sprev").onclick = () => go(-1); $("#snext").onclick = () => go(1);
  $("#sgrid").onclick = () => { grid = !grid; $("#sgrid").setAttribute("aria-pressed", String(grid)); draw(); };
  $("#sfull").onclick = () => { const el = document.querySelector(".show"); document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen?.(); };
  if ($("#sppt")) $("#sppt").onclick = () => ctx.onPptx($("#sppt"));
  document.onkeydown = e => {
    if (!document.querySelector(".show")) { document.onkeydown = null; return; }
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) return;
    if (quiz && /^[1-9]$/.test(e.key)) { const b = stage.querySelectorAll("[data-pick]")[Number(e.key) - 1]; if (b && !b.disabled) b.click(); return; }
    if (e.key === "ArrowRight" || e.key === "PageDown" || (e.key === " " && !quiz)) { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(-1); }
    if (e.key === "Escape" && grid) { grid = false; draw(); }
  };
  stage.ontouchstart = e => { stage._x0 = e.touches[0].clientX; stage._y0 = e.touches[0].clientY; };
  stage.ontouchend = e => { if (stage._x0 == null || quiz || /INPUT|TEXTAREA|BUTTON/.test(e.target.tagName)) return;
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
      const r = await fetch("/api/class/my/classes/" + encodeURIComponent(id) + "/answer", { method: "POST", credentials: "same-origin",
        headers: { "x-psotek": "1", "content-type": "application/json" }, body: JSON.stringify({ ex, i, answer, dontKnow }) });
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
