/* Psotek Classroom: the student's syllabus as a turning ring of classes (page side).
   Loaded before the main script; it uses the page's helpers ($, esc, api, app, me, syl, studentHome …) only when it runs.
   Shows only what the server sends for this student: their own course and the classes taught to them. */
"use strict";
const SYL_TINTS=[["#F5D3CC","#E79A8A"],["#F8DFC3","#E8B27A"],["#DED6F3","#A897DE"],["#D1EAD9","#86C29B"],["#D6E5F2","#8DB6DA"],["#F6E7B5","#E2BF4F"]];
/* a picture for each class, picked from words in its title and topic (falls back to a book) */
const SYL_PICS=[[/sleep|night|tired/,"😴"],[/money|sav|pension|price|shop|buy|pay|bank|financ|econom/,"💶"],[/phone|digital|tech|online|internet|app\b|screen|ai\b|robot/,"📱"],
  [/travel|abroad|holiday|trip|airport|hotel|journey/,"✈️"],[/health|sport|move|walk|exercis|fit|body|doctor/,"🏃"],[/habit|routine|daily|day\b|morning/,"🔁"],
  [/stress|pressure|calm|mind/,"🧘"],[/happy|happiness|emotion|feel/,"😊"],[/start-?up|airbnb|entrepreneur/,"🚀"],[/office|hybrid|remote|work|job|career|meeting|boss|manag|team/,"💼"],[/start-?up|business|idea|company|brand|market|sell/,"🚀"],
  [/language|learn|school|study|english|word/,"🗣️"],[/food|eat|cook|restaurant|coffee|cafe|kitchen|menu/,"🍝"],[/family|friend|people|relationship/,"👨‍👩‍👧"],
  [/home|house|flat|city|town|place|live/,"🏠"],[/weather|season|climate|green|nature|planet/,"🌦️"],[/time|deadline|minute|last|procrast|late/,"⏰"],
  [/happy|happiness|emotion|feel/,"😊"],[/film|movie|music|art|book|story|news/,"🎬"],[/hello|name|meet|introduc/,"👋"],[/clothes|fashion|wear/,"👗"],[/future|plan|goal|dream/,"🔭"],
  [/negotiat|deal|persua|argu|debate|opinion/,"🤝"],[/present|pitch|speech|talk/,"🎤"],[/ethic|law|rule|right/,"⚖️"],[/science|research|brain|data/,"🔬"]];
const sylPic=c=>{ const t=(c.title+" "+c.topic).toLowerCase(); const h=SYL_PICS.find(([re])=>re.test(t)); return h?h[1]:"📘"; };
const sylLong=d=>new Date(d+"T12:00:00Z").toLocaleDateString("en-GB",{timeZone:"UTC",day:"numeric",month:"long"});
const sylShort=d=>new Date(d+"T12:00:00Z").toLocaleDateString("en-GB",{timeZone:"UTC",day:"numeric",month:"short"});
const SYL_ARROW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
let sylAt=null, sylTab="overview";

/* the title in two weights: the first half thin, the rest heavy (one word: all heavy) */
function sylTitle(t){
  const w=String(t).trim().split(/\s+/); const k=w.length<2?0:Math.floor(w.length/2);
  const L=t.length, size=L>44?"1.55rem":L>32?"1.8rem":L>22?"2.1rem":"2.5rem", big=L>44?"2.4rem":L>32?"2.8rem":L>22?"3.2rem":"3.8rem";
  return `<h1 class="syl-title syl-anim d2" style="--tsize:${size};--tsize-lg:${big}">${k?`<span class="thin">${esc(w.slice(0,k).join(" "))}</span>`:""}<span class="bold">${esc(w.slice(k).join(" "))}</span></h1>`;
}
function sylPlate(c,i){
  const [tint,dot]=SYL_TINTS[i%SYL_TINTS.length];
  return `<div class="syl-seat" style="--i:${i}"><div class="syl-spin"><button type="button" class="syl-plate" data-go="${i}" tabindex="-1" aria-hidden="true" style="--tint:${tint};--dot:${dot};--i:${i}">
    <span class="dish"><span class="dish-in"><b></b><b></b><b></b><b></b><i>${sylPic(c)}</i></span>${c.status==="done"?'<span class="dish-done">✓</span>':""}<span class="dish-num">#${String(c.n).padStart(2,"0")}</span></span></button></div></div>`;
}
function sylEyebrow(c){
  return c.status==="done"?`#${c.n} <span>· taught ${esc(sylShort(c.date))}</span>`:c.status==="next"?`#${c.n} <span>· your next class</span>`:`#${c.n} <span>· coming up</span>`;
}
function sylCard(c,total){
  const T=(cls,num,star,lbl)=>`<div class="syl-tile ${cls}"><span class="star">${star}</span></div><span class="num">${num}</span><span class="lbl">${lbl}</span>`;
  const tile=c.status==="done"&&c.score!==null?T("mint",`${c.score}<small>%</small>`,"★",`your homework mark${c.marked>1?" (average)":""}`)
    :c.status==="done"?T("peach","✓","★",c.marked?"marked":"done in class")
    :c.status==="next"?T("sun",c.n,"★","up next")
    :T("sand",c.n,"☆",`of ${total} classes`);
  const head=c.status==="done"?`Taught on ${esc(sylLong(c.date))}`:c.status==="next"?"Your next class":"Coming up";
  const sub=[c.level,c.topic].filter(Boolean).join(" · ");
  const overview=`<div class="syl-score">${tile}</div><h3>${head}</h3><p class="sub">${esc(sub)||"&nbsp;"}</p>
    ${c.goals.length?`<p class="small" style="margin:0 0 2px">By the end of this class you can…</p><ul class="syl-goals">${c.goals.slice(0,4).map(g=>`<li>${esc(g)}</li>`).join("")}</ul>`:""}`;
  const kinds={short:"short",long:"long",speaking:"speaking"};
  const units=c.units.length?`<ul class="syl-units">${c.units.map(u=>`<li><b>${esc(u.name)}</b><span>${u.exercises?`${u.exercises} exercise${u.exercises>1?"s":""}`:`${u.slides} slide${u.slides>1?"s":""}`}</span></li>`).join("")}</ul>`
    :'<p class="small">Your teacher will add the plan for this class.</p>';
  const chips=[c.words?`${c.words} new words`:"",c.video?"▶ a short video":"",c.homework.length?"Homework: "+c.homework.map(k=>kinds[k]).join(", "):""].filter(Boolean);
  const act=c.status==="done"&&c.taughtId?`<a class="btn" href="#c/${esc(c.taughtId)}">Open the class →</a>`
    :`<p class="small">${c.status==="next"?"It opens here after your lesson.":"It opens here after the lesson."}</p>`;
  return `<div class="syl-tabs" role="tablist" aria-label="About this class">
      <button type="button" role="tab" id="syt-o" aria-controls="syp" aria-selected="${sylTab==="overview"}" data-tab="overview">Overview</button>
      <button type="button" role="tab" id="syt-u" aria-controls="syp" aria-selected="${sylTab==="units"}" data-tab="units">Units</button></div>
    <div id="syp" role="tabpanel" aria-labelledby="${sylTab==="overview"?"syt-o":"syt-u"}" class="syl-anim">${sylTab==="overview"?overview:units+(chips.length?`<div class="syl-chips">${chips.map(t=>`<span>${esc(t)}</span>`).join("")}</div>`:"")}</div>
    <div class="syl-act">${act}</div>`;
}

function syllabusPage(first){
  const list=(syl&&syl.classes)||[], s=me.student;
  const intro=syl.intro?`<details class="syl-about"><summary>About your ${esc(syl.level?syl.level.code:"")} course</summary><p style="white-space:pre-wrap">${esc(syl.intro)}</p>
      ${syl.topics.length?`<ol class="topics">${syl.topics.map(t=>`<li><b>${esc(t.title)}</b>${t.summary?`<br><span class="small">${esc(t.summary)}</span>`:""}</li>`).join("")}</ol>`:""}</details>`:"";
  const welcome=first?`<div class="syl-first"><h2>Welcome, ${esc(s.name)}!</h2><p style="margin:0 0 10px">This is your course, class by class. Turn the ring to see what's coming. You can always come back here from Syllabus.</p>
      <button type="button" id="got">Got it</button> <span class="err small" id="err" role="alert" hidden></span></div>`:"";
  if(!list.length){   // no classes in the course yet: the level's topics, as before
    app.innerHTML=`${welcome}<div class="card"><h2 style="margin-top:0">My syllabus${syl.level?` · ${esc(syl.level.code)} ${esc(syl.level.name)}`:""}</h2>
      ${syl.intro?`<p style="white-space:pre-wrap">${esc(syl.intro)}</p>`:""}${syl.topics.length?`<ol class="topics">${syl.topics.map(t=>`<li><b>${esc(t.title)}</b>${t.summary?`<br><span class="small">${esc(t.summary)}</span>`:""}</li>`).join("")}</ol>`:'<p class="small">Your teacher is preparing your course.</p>'}</div>`;
    return sylFirst(first);
  }
  if(sylAt===null||sylAt>=list.length){ const nx=list.findIndex(c=>c.status==="next"); sylAt=nx>=0?nx:list.length-1; }
  app.innerHTML=`${welcome}<section class="syl" id="syl" aria-roledescription="carousel" aria-label="My syllabus${syl.level?`, ${esc(syl.level.code)} ${esc(syl.level.name)}`:""}" style="--a:${sylAt}">
      <div class="syl-stage" id="sys"><div class="syl-band" aria-hidden="true"></div><div class="syl-wheel">${list.map(sylPlate).join("")}</div>
        <div class="syl-dots" role="group" aria-label="Classes">${list.map((c,i)=>`<button type="button" data-go="${i}" class="${c.status}" aria-label="Class ${c.n}: ${esc(c.title)}"></button>`).join("")}</div></div>
      <div class="syl-head" id="syh"></div>
      <div class="syl-nav"><button type="button" class="syl-arrow" id="syprev" aria-label="Previous class">${SYL_ARROW}</button>
        <span class="syl-count" id="syc"></span>
        <button type="button" class="syl-arrow" id="synext" aria-label="Next class" style="transform:scaleX(-1)">${SYL_ARROW}</button></div>
      <div class="syl-card" id="syk"></div>
      <p class="sr-only" aria-live="polite" id="sylive"></p>
    </section>${intro}`;
  const show=(i,anim)=>{
    sylAt=Math.max(0,Math.min(list.length-1,i)); const c=list[sylAt];
    $("#syl").style.setProperty("--a",sylAt);
    app.querySelectorAll(".syl-plate").forEach((p,k)=>{ const d=Math.abs(k-sylAt); p.classList.toggle("on",d===0); p.classList.toggle("near",d===1); });
    app.querySelectorAll(".syl-dots button").forEach((b,k)=>b.setAttribute("aria-current",k===sylAt?"true":"false"));
    $("#syh").innerHTML=`<p class="syl-eye syl-anim">${sylEyebrow(c)}</p>${sylTitle(c.title)}`;
    $("#syc").innerHTML=`<b>${String(sylAt+1).padStart(2,"0")}</b> / ${String(list.length).padStart(2,"0")}`;
    $("#syprev").disabled=sylAt===0; $("#synext").disabled=sylAt===list.length-1;
    $("#syk").innerHTML=sylCard(c,list.length);
    $("#syk").querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{ sylTab=b.dataset.tab; show(sylAt); $("#syk [aria-selected=true]").focus(); });
    $("#syk").querySelector("[role=tablist]").onkeydown=e=>{ if(e.key==="ArrowRight"||e.key==="ArrowLeft"){ e.preventDefault(); sylTab=sylTab==="overview"?"units":"overview"; show(sylAt); $("#syk [aria-selected=true]").focus(); } };
    if(anim) $("#sylive").textContent=`Class ${c.n} of ${list.length}: ${c.title}. ${c.status==="done"?"Taught on "+sylLong(c.date):c.status==="next"?"Your next class":"Coming up"}.`;
  };
  show(sylAt,false);
  $("#syprev").onclick=()=>show(sylAt-1,true);
  $("#synext").onclick=()=>show(sylAt+1,true);
  app.querySelectorAll("#syl [data-go]").forEach(b=>b.onclick=()=>show(+b.dataset.go,true));
  $("#syl").addEventListener("keydown",e=>{ if(e.target.closest("[role=tablist]")||/INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if(e.key==="ArrowRight"){ e.preventDefault(); show(sylAt+1,true); } if(e.key==="ArrowLeft"){ e.preventDefault(); show(sylAt-1,true); } });
  /* swipe: left = next class, right = previous (wide screens: up and down too) */
  let x0=null,y0=null;
  const st=$("#sys");
  st.addEventListener("pointerdown",e=>{ x0=e.clientX; y0=e.clientY; });
  st.addEventListener("pointerup",e=>{ if(x0===null) return; const dx=e.clientX-x0, dy=e.clientY-y0; x0=null;
    const wide=matchMedia("(min-width:860px)").matches, d=wide&&Math.abs(dy)>Math.abs(dx)?dy:dx;
    if(Math.abs(d)>40) show(sylAt+(d<0?1:-1),true); });
  st.addEventListener("pointercancel",()=>{ x0=null; });
  sylFirst(first);
}
function sylFirst(first){
  if(!first) return;
  $("#got").onclick=async()=>{ $("#got").disabled=true;
    try{ await api("/my/syllabus/seen",{method:"POST",body:"{}"}); syl.seen=true; me.student.syllabusSeen=true; history.replaceState(null,"","#"); studentHome(me); }
    catch(e){ $("#got").disabled=false; $("#err").textContent=e.message; $("#err").hidden=false; } };
}
