/* Psotek Classroom: Practice (page side).
   Student: #practice (three fold-out parts: Grammar, Writing, Speaking) and #practice/<id> (one exercise).
   Teacher: #practice (writing and speaking waiting for corrections), #ptry/<id> (send corrections), and the Practice fold on a student's page.
   Uses the page's helpers ($, esc, api, apiForm, recorder, voiceNoteBox, liveRec, nav, tint) only when its functions run. */
"use strict";
const PX_KINDS=[["grammar","Grammar","Quizzes that check themselves, with an explanation for every answer."],["writing","Writing","Write, send, and get your teacher's corrections."],["speaking","Speaking","Talk on your own, record it, and get corrections."]];
const pxWhen=t=>new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});
const pxWords=t=>(String(t||"").trim().match(/\S+/g)||[]).length;
const pxSecs=s=>s>=60?`${Math.floor(s/60)} min${s%60?` ${s%60} s`:""}`:`${s} s`;
function pxStatus(p){
  if(p.kind==="grammar") return p.tries?`<span class="px-st ok">Best ${p.best??0}%</span>`:`<span class="px-st new">New · ${p.count} questions</span>`;
  if(p.waiting) return '<span class="px-st wait">Waiting for your teacher</span>';
  if(p.checked) return '<span class="px-st ok">Corrections ready</span>';
  return p.tries?'<span class="px-st">Sent</span>':'<span class="px-st new">New</span>';
}

/* ---------- student: the list ---------- */
async function practicePage(){
  app.innerHTML='<p class="small">Loading…</p>';
  let d; try{ d=await api("/my/practice"); }catch(e){ app.innerHTML=`<p class="err">${esc(e.message)}</p>`; return; }
  const all=d.practice;
  app.innerHTML=`<section class="px-head"><h1>My Practice</h1><p>Exercises made for you by your teacher: grammar that checks itself, and writing and speaking your teacher corrects. Do them at your own pace, as often as you like.</p><span class="px-count">${all.length} exercise${all.length===1?"":"s"}</span></section>
    ${all.length?`<div class="parts px-parts">${PX_KINDS.map(([k,title,hint],i)=>{ const its=all.filter(x=>x.kind===k); if(!its.length) return "";
      const done=its.filter(x=>x.tries).length;
      return `<details class="part px-${k}" id="px-${k}" ${i===0||its.some(x=>x.checked&&!x.waiting&&k!=="grammar")?"open":""}><summary><span class="pno"><small>Part.</small>${String(i+1).padStart(2,"0")}</span>
        <span class="ptitle"><b>${title}</b><span>${done} of ${its.length} tried · ${esc(hint)}</span></span><span class="chev" aria-hidden="true">⌄</span></summary>
        <div class="pbody"><div class="inner"><div class="px-grid">${its.map(p=>`<a class="px-tile" href="#practice/${esc(p.id)}">
          <span class="px-top">${pxStatus(p)}</span><b class="px-title">${esc(p.title)}</b>${p.intro?`<span class="px-intro">${esc(p.intro)}</span>`:""}
          <span class="px-go" aria-hidden="true">›</span></a>`).join("")}</div></div></div></details>`; }).join("")}</div>`
      :'<p class="card small">Your teacher hasn\'t added any practice for you yet.</p>'}`;
}

/* ---------- student: one exercise ---------- */
async function practiceItem(id){
  app.innerHTML='<p class="small">Loading…</p>';
  let d; try{ d=await api("/my/practice/"+id); }catch(e){ app.innerHTML=`<p class="err">${esc(e.message)}</p><p><a href="#practice">← My Practice</a></p>`; return; }
  const p=d.practice, kind=PX_KINDS.find(k=>k[0]===p.kind)[1];
  const head=`<p><a href="#practice">← My Practice</a></p><section class="px-ex px-${p.kind}"><span class="px-kind">${kind}</span><h1>${esc(p.title)}</h1>${p.intro?`<p class="px-lead">${esc(p.intro)}</p>`:""}`;
  if(p.kind==="grammar") return pxGrammar(p,d.tries,head);
  const t=p.task, waiting=d.tries.filter(x=>!x.feedback).length;
  app.innerHTML=head+`<div class="px-task"><p class="px-prompt">${esc(t.prompt)}</p>
      ${t.points.length?`<h2>Include</h2><ul class="px-points">${t.points.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
      ${t.phrases.length?`<h2>Useful phrases</h2><ul class="px-phrases">${t.phrases.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
      <p class="small">${p.kind==="writing"?(t.min?`About ${t.min}–${t.max} words.`:""):(t.seconds?`Speak for about ${pxSecs(t.seconds)}. Don't read from notes — just the points above.`:"")}</p></div>
    <div class="px-do">${p.kind==="writing"
      ?`<label for="pxt"><b>Your answer</b></label><textarea id="pxt" rows="12" placeholder="Start writing here…"></textarea><p class="small px-wc" id="pxwc">0 words</p>`
      :`<div id="pxrec"></div>`}
      <button type="button" class="px-send" id="pxs" ${waiting>=3?"disabled":""}>Send to my teacher</button>
      <p class="err" id="pxe" hidden role="alert"></p><p class="okmsg" id="pxok" hidden role="status"></p>
      ${waiting>=3?'<p class="small">You have 3 answers waiting: your teacher will check them first.</p>':""}</div>
    ${d.tries.length?`<h2>My answers</h2><ul class="px-tries">${d.tries.map(r=>`<li><div class="when">${esc(pxWhen(r.created))}</div>
      ${p.kind==="writing"?`<p class="px-mytext">${esc(r.text||"")}</p>`:(r.hasAudio?`<audio controls preload="none" src="/api/class/files/pt/${esc(r.id)}"></audio>`:'<p class="small">This recording is no longer kept.</p>')}
      ${r.feedback?`<div class="fb"><b>Your teacher's corrections</b>${r.feedback.comment?`<p>${esc(r.feedback.comment)}</p>`:""}${r.feedback.hasAudio?`<audio controls preload="none" src="/api/class/files/ptf/${esc(r.id)}"></audio>`:""}</div>`:'<p class="wait">⏳ Waiting for your teacher.</p>'}</li>`).join("")}</ul>`:""}
    </section>`;
  const DRAFT="psotek-px-"+id;
  if(p.kind==="writing"){
    const ta=$("#pxt"), wc=()=>{ const n=pxWords(ta.value); $("#pxwc").textContent=`${n} word${n===1?"":"s"}${t.min?` · aim for ${t.min}–${t.max}`:""}`; $("#pxwc").classList.toggle("ok",!!t.min&&n>=t.min&&n<=t.max); };
    try{ ta.value=localStorage.getItem(DRAFT)||""; }catch(e){}
    ta.oninput=()=>{ wc(); try{ localStorage.setItem(DRAFT,ta.value); }catch(e){} }; wc();
  }
  const rec=p.kind==="speaking"?recorder($("#pxrec"),Math.max(120,(t.seconds||120)+90)):null;
  $("#pxs").onclick=async()=>{ $("#pxe").hidden=true;
    try{
      if(p.kind==="writing"){ const v=$("#pxt").value.trim(); if(pxWords(v)<20) throw new Error("Write a little more first (at least 20 words).");
        $("#pxs").disabled=true; $("#pxs").textContent="Sending…"; await api("/my/practice/"+id+"/try",{method:"POST",body:JSON.stringify({text:v})}); try{ localStorage.removeItem(DRAFT); }catch(e){} }
      else{ if(liveRec){ liveRec(); await new Promise(r=>setTimeout(r,400)); }
        const b=rec.blob(); if(!b) throw new Error("Record yourself first: press 🎙 Record.");
        $("#pxs").disabled=true; $("#pxs").textContent="Sending…"; const fd=new FormData(); fd.append("audio",b,b.name||"practice"); await apiForm("/my/practice/"+id+"/try",fd); }
      $("#pxok").textContent="Sent! Your teacher will check it and send corrections."; $("#pxok").hidden=false; setTimeout(()=>practiceItem(id),1400);
    }catch(e){ $("#pxs").disabled=false; $("#pxs").textContent="Send to my teacher"; $("#pxe").textContent=e.message; $("#pxe").hidden=false; } };
}
function pxGrammar(p,tries,head){
  const last=tries[0];
  app.innerHTML=head+`${last?`<p class="small">Last time: ${last.score} of ${last.total} · ${esc(pxWhen(last.created))}${tries.length>1?` · best ${Math.max(...tries.map(t=>Math.round(100*t.score/Math.max(1,t.total))))}%`:""}</p>`:""}
    <form id="pxg" class="px-quiz">${p.items.map((q,i)=>`<fieldset class="px-q" data-i="${i}"><legend><span class="px-n">${i+1}</span>${esc(q.q)}</legend>
      ${q.options?`<div class="px-opts">${q.options.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"><span>${esc(o)}</span></label>`).join("")}</div>`
        :`<input class="px-gap" name="q${i}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type your answer">`}
      <div class="px-why" hidden></div></fieldset>`).join("")}
      <div class="px-bar"><button type="submit" class="px-send" id="pxc">Check my answers</button><p class="err" id="pxe" hidden role="alert"></p></div></form></section>`;
  $("#pxg").onsubmit=async e=>{ e.preventDefault(); $("#pxe").hidden=true;
    const f=$("#pxg"), answers=p.items.map((q,i)=>q.options?(f.querySelector(`input[name=q${i}]:checked`)?.value??null):(f.elements["q"+i].value.trim()||null));
    const empty=answers.filter(a=>a===null).length;
    if(empty&&!confirm(`${empty} question${empty>1?"s are":" is"} still empty. Check anyway?`)) return;
    $("#pxc").disabled=true;
    let r; try{ r=await api("/my/practice/"+p.id+"/try",{method:"POST",body:JSON.stringify({answers})}); }catch(x){ $("#pxc").disabled=false; $("#pxe").textContent=x.message; $("#pxe").hidden=false; return; }
    r.results.forEach((res,i)=>{ const fs=f.querySelector(`[data-i="${i}"]`), w=fs.querySelector(".px-why");
      fs.classList.add(res.ok?"right":"wrong"); fs.querySelectorAll("input").forEach(x=>x.disabled=true);
      w.innerHTML=`<b>${res.ok?"✓ Correct.":"✗ The answer: "+esc(res.answer)}</b> ${esc(res.why)}`; w.hidden=false; });
    const pct=Math.round(100*r.score/Math.max(1,r.total));
    $(".px-bar").innerHTML=`<div class="px-score"><b>${r.score} / ${r.total}</b><span>${pct===100?"Perfect! 🎉":pct>=75?"Great work!":pct>=50?"Good — read the explanations, then try again.":"Read the explanations, then try again."}</span></div>
      <button type="button" class="px-send" id="pxa">Try again</button>`;
    $("#pxa").onclick=()=>practiceItem(p.id); $(".px-score").scrollIntoView({behavior:"smooth",block:"center"}); };
}

/* ---------- teacher: what's waiting ---------- */
async function practiceQueue(){
  app.innerHTML=nav("Practice")+'<h1 class="bighead">Practice</h1><p class="small">Loading…</p>';
  let d; try{ d=await api("/practice/waiting"); }catch(e){ app.innerHTML=nav("Practice")+`<p class="err">${esc(e.message)}</p>`; return; }
  app.innerHTML=nav("Practice")+`<h1 class="bighead">Practice</h1>
    <p class="small">Writing and speaking your students sent from their personal Practice. Grammar quizzes check themselves; you'll see the scores on each student's page.</p>
    <div class="card">${d.waiting.length?`<h2 style="margin-top:0">Waiting for corrections (${d.waiting.length})</h2><ul class="list">${d.waiting.map(w=>`<li><a href="#ptry/${esc(w.id)}"><span class="grow"><b>${esc(w.student)}</b> · ${esc(w.title)}<br><span class="small">${w.kind==="speaking"?"🎙 Speaking":"✍ Writing"} · ${esc(pxWhen(w.created))}</span></span><span aria-hidden="true">›</span></a></li>`).join("")}</ul>`
      :'<p style="margin:0">Nothing waiting. 🎉</p>'}</div>`;
}
async function practiceTry(id){
  app.innerHTML=nav("Practice")+'<p class="small">Loading…</p>';
  let t; try{ t=(await api("/practice/tries/"+id)).try; }catch(e){ app.innerHTML=nav("Practice")+`<p class="err">${esc(e.message)}</p>`; return; }
  const k=t.task;
  app.innerHTML=nav("Practice")+`<p><a href="#practice">← Practice</a> · <a href="#student/${esc(t.studentId)}">${esc(t.student)}</a></p>
    <h2 style="margin-bottom:0">${esc(t.student)}: ${esc(t.title)}</h2><p class="small" style="margin-top:2px">${t.kind==="speaking"?"Speaking":"Writing"} · sent ${esc(pxWhen(t.created))}</p>
    <details class="card"><summary><b>The task</b></summary><p>${esc(k.prompt)}</p>${k.points.length?`<ul>${k.points.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}${k.phrases.length?`<p class="small"><b>Phrases:</b> ${k.phrases.map(esc).join(" · ")}</p>`:""}</details>
    <div class="card">${t.kind==="writing"?`<p class="small" style="margin-top:0">${pxWords(t.text)} words${k.min?` (task: ${k.min}–${k.max})`:""}</p><div class="px-mytext">${esc(t.text||"")}</div>`
      :(t.hasAudio?`<audio controls src="/api/class/files/pt/${esc(t.id)}" style="width:100%"></audio>`:'<p class="small">This recording is no longer kept.</p>')}</div>
    ${t.feedback?`<div class="card"><h2 style="margin-top:0">Your corrections</h2>${t.feedback.comment?`<p style="white-space:pre-wrap">${esc(t.feedback.comment)}</p>`:""}${t.feedback.hasAudio?`<audio controls src="/api/class/files/ptf/${esc(t.id)}"></audio>`:""}<p class="small">Sent ${esc(pxWhen(t.feedback.at))}</p></div>`:""}
    <form class="card" id="pf"><h2 style="margin-top:0">${t.feedback?"Send new corrections":"Send corrections"}</h2>
      <label for="pfc">Corrections <span class="small">(what they wrote or said → the correct way; one per line works well)</span></label>
      <textarea id="pfc" rows="8" placeholder="I am working here since 2019 → I have been working here since 2019&#10;Great use of 'should you have any questions'!">${esc(t.feedback?.comment||"")}</textarea>
      <div id="pfv"></div><div class="row"><button type="submit" id="pfs">Send to ${esc(t.student.split(" ")[0])}</button></div><p class="err" id="pfe" hidden role="alert"></p></form>`;
  if(t.kind==="writing"&&!t.feedback) $("#pfc").value=t.text||"";
  const voice=voiceNoteBox($("#pfv"));
  $("#pf").onsubmit=async e=>{ e.preventDefault(); $("#pfe").hidden=true; $("#pfs").disabled=true;
    if(liveRec){ liveRec(); await new Promise(r=>setTimeout(r,400)); }
    try{ const fd=new FormData(); fd.append("comment",$("#pfc").value); if(voice.blob()) fd.append("audio",voice.blob(),voice.blob().name||"voice-note");
      await apiForm("/practice/tries/"+id+"/feedback",fd); location.hash="practice"; }
    catch(err){ $("#pfs").disabled=false; $("#pfe").textContent=err.message; $("#pfe").hidden=false; } };
}
/* the Practice fold on a student's page */
async function studentPracticePanel(s){
  const box=$("#sprac"); if(!box) return;
  let d; try{ d=await api("/students/"+s.id+"/practice"); }catch(e){ box.innerHTML=`<p class="err">${esc(e.message)}</p>`; return; }
  if(!$("#sprac")) return;
  const draw=()=>{ const live=d.practice.filter(p=>!p.archived), hid=d.practice.filter(p=>p.archived);
    box.innerHTML=`<h2>Practice</h2>${live.length?PX_KINDS.map(([k,title])=>{ const its=live.filter(p=>p.kind===k); if(!its.length) return "";
      return `<h3>${title}</h3><ul class="list px-tl">${its.map(p=>{ const tr=p.tries, w=tr.filter(x=>x.total===null&&!x.feedback);
        const info=k==="grammar"?(tr.length?`${tr.length} tr${tr.length===1?"y":"ies"} · last ${tr[0].score}/${tr[0].total} · best ${Math.max(...tr.map(x=>Math.round(100*x.score/Math.max(1,x.total))))}%`:"not tried yet")
          :(tr.length?`${tr.length} sent${w.length?` · <b>${w.length} waiting</b>`:" · all corrected"}`:"not tried yet");
        return `<li><span class="grow"><b>${esc(p.title)}</b><br><span class="small">${info}</span>
          ${k!=="grammar"&&tr.length?`<br>${tr.map(x=>`<a class="small" href="#ptry/${esc(x.id)}">${esc(pxWhen(x.created))}${x.feedback?" ✓":" ⏳"}</a>`).join(" · ")}`:""}</span>
          <button type="button" class="link small" data-pxh="${esc(p.id)}">Hide</button></li>`; }).join("")}</ul>`; }).join("")
      :`<p class="small">No practice for ${esc(s.name)} yet.</p>`}
      ${hid.length?`<details><summary class="small">Hidden from ${esc(s.name.split(" ")[0])} (${hid.length})</summary><ul class="list">${hid.map(p=>`<li><span class="grow">${esc(p.title)}</span><button type="button" class="link small" data-pxs="${esc(p.id)}">Show again</button></li>`).join("")}</ul></details>`:""}`;
    const flip=async(id,a)=>{ try{ await api("/practice/"+id,{method:"PATCH",body:JSON.stringify({archived:a})}); d.practice.find(p=>p.id===id).archived=a; draw(); }catch(e){ alert(e.message); } };
    box.querySelectorAll("[data-pxh]").forEach(b=>b.onclick=()=>flip(b.dataset.pxh,true));
    box.querySelectorAll("[data-pxs]").forEach(b=>b.onclick=()=>flip(b.dataset.pxs,false)); };
  draw();
}
