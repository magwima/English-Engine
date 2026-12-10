/* Psotek Classroom: Reading (page side). Story cards, the story page with "retell it" recording, and for the teacher:
   the stories editor, the listening queue and corrections. Loaded before the main script; it uses the page's helpers
   ($, esc, api, apiForm, app, me, students, nav, recorder, voiceNoteBox, liveRec, sayBtn, fmtDate) only when it runs. */
"use strict";

/* ---------- drawings: engraved-looking line art, drawn in code (sepia lines, rust accents) ---------- */
const RD_RUST="#B4471C";
const rdHatch=(x1,y1,x2,y2,n,dx,dy)=>{ let d=""; for(let i=0;i<n;i++){ const t=n<2?0:i/(n-1); const x=x1+(x2-x1)*t, y=y1+(y2-y1)*t; d+=`M${x.toFixed(1)} ${y.toFixed(1)}l${dx} ${dy}`; } return `<path d="${d}" stroke-width=".8" opacity=".7"/>`; };
const rdLeaf=(x,y,a,l,w)=>{ let v=""; for(let i=1;i<5;i++){ const px=l*i/5; v+=`M${px.toFixed(1)} 0l${(l*.13).toFixed(1)} ${(-w*.72).toFixed(1)}M${px.toFixed(1)} 0l${(l*.13).toFixed(1)} ${(w*.72).toFixed(1)}`; }
  return `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0C${l*.25} ${-w} ${l*.7} ${-w} ${l} 0C${l*.7} ${w} ${l*.25} ${w} 0 0Z" fill="#FBF0C9"/><path d="M0 0L${l} 0"/><path d="${v}" stroke-width=".7" opacity=".75"/></g>`; };
const rdBerry=(x,y,r=5.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${RD_RUST}" stroke="#6E2A10" stroke-width=".8"/><circle cx="${x-r*.35}" cy="${y-r*.35}" r="${r*.28}" fill="#F3C9A8" stroke="none"/>`;
const RD_ART={
  branch:()=>`<path d="M30 196C60 160 82 120 104 86C120 60 140 36 168 14" stroke-width="2"/><path d="M104 86C92 70 86 54 88 34" stroke-width="1.4"/>`
    +rdLeaf(104,86,-150,62,16)+rdLeaf(88,40,-110,44,12)+rdLeaf(118,66,-20,58,15)+rdLeaf(140,40,-70,46,12)+rdLeaf(70,140,160,56,15)+rdLeaf(82,120,20,60,15)+rdLeaf(150,26,-10,40,10)
    +[[96,100],[104,108],[92,110],[100,118],[110,98],[60,160],[68,166],[56,170],[64,176],[130,56],[136,64],[126,66]].map(([x,y])=>rdBerry(x,y)).join("")
    +`<g stroke-width=".9"><path d="M60 52l4-6 4 6-4 6zM52 60l6-2-2 6zM72 26l3-5 3 5-3 4z"/><circle cx="64" cy="52" r="1.6" fill="currentColor"/></g>`,
  train:()=>`<path d="M14 166H190M14 172H190" stroke-width="1.6"/>`+rdHatch(20,166,184,166,18,-4,6)
    +`<rect x="38" y="92" width="86" height="44" rx="20" fill="#FBF0C9" stroke-width="1.8"/><rect x="112" y="68" width="50" height="70" rx="5" fill="#FBF0C9" stroke-width="1.8"/>`
    +`<rect x="122" y="78" width="30" height="22" rx="3"/><path d="M108 68H168"/><rect x="56" y="60" width="16" height="32" rx="2" fill="#FBF0C9"/><path d="M52 60H76"/>`
    +`<circle cx="62" cy="148" r="17" fill="#FBF0C9" stroke-width="1.6"/><circle cx="104" cy="148" r="17" fill="#FBF0C9" stroke-width="1.6"/><circle cx="146" cy="151" r="13" fill="#FBF0C9" stroke-width="1.6"/>`
    +`<circle cx="62" cy="148" r="4"/><circle cx="104" cy="148" r="4"/><circle cx="146" cy="151" r="3"/><path d="M62 148H146" stroke-width="2.2"/>`
    +rdHatch(44,100,44,128,6,74,0)+`<circle cx="34" cy="112" r="7" fill="${RD_RUST}"/>`
    +`<path d="M64 54c-8-8-2-20 8-18 2-12 20-12 22 0 12-4 20 8 12 16 8 8-2 20-12 14-6 8-20 6-22-2-10 4-16-4-8-10z" fill="#FBF0C9" stroke-width="1.2"/><path d="M98 30c-4-8 6-14 12-8 6-8 18-2 14 6 8 2 6 14-4 12-4 6-14 4-14-2-8 2-12-4-8-8z" stroke-width="1"/>`,
  envelope:()=>`<rect x="30" y="56" width="140" height="96" rx="4" fill="#FBF0C9" stroke-width="1.8"/><path d="M30 58L100 116L170 58" stroke-width="1.6"/><path d="M30 150L86 104M170 150L114 104" stroke-width="1.3"/>`
    +rdHatch(36,146,164,146,22,0,-10)+`<circle cx="100" cy="116" r="13" fill="${RD_RUST}" stroke="#6E2A10"/><path d="M94 112l6 8 6-8" stroke="#F3C9A8" stroke-width="1.4"/>`
    +`<rect x="140" y="64" width="22" height="26" stroke-dasharray="2 2"/><path d="M144 72h14M144 78h10"/>`,
  suitcase:()=>`<path d="M80 68V54q0-8 8-8h24q8 0 8 8v14" stroke-width="2"/><rect x="34" y="68" width="132" height="94" rx="12" fill="#FBF0C9" stroke-width="1.8"/>`
    +`<path d="M64 68v94M136 68v94" stroke-width="5" stroke-opacity=".25"/><path d="M60 68v94M68 68v94M132 68v94M140 68v94"/>`+rdHatch(150,74,150,156,14,10,0)
    +`<circle cx="98" cy="104" r="14" fill="${RD_RUST}"/><path d="M90 104h16M98 96v16" stroke="#FBF0C9" stroke-width="1.6"/><rect x="72" y="126" width="34" height="18" rx="3" transform="rotate(-8 89 135)"/><path d="M78 134h20" transform="rotate(-8 89 135)"/>`
    +`<circle cx="52" cy="168" r="6"/><circle cx="148" cy="168" r="6"/>`,
  cup:()=>`<ellipse cx="100" cy="152" rx="72" ry="15" fill="#FBF0C9" stroke-width="1.6"/><ellipse cx="100" cy="150" rx="46" ry="8"/>`
    +`<path d="M50 88H150L140 132Q100 158 60 132Z" fill="#FBF0C9" stroke-width="1.8"/><ellipse cx="100" cy="88" rx="50" ry="9" fill="#E9D7A4"/><path d="M148 98q30-2 24 22-4 14-28 10" stroke-width="1.8"/>`
    +rdHatch(120,96,136,128,8,-8,0)+`<path d="M82 76c-8-10 8-16 0-28M100 74c-8-12 8-18 0-32M118 76c-8-10 8-16 0-28" stroke-width="1.2"/>`
    +[[34,170,-20],[54,180,15],[164,174,30]].map(([x,y,a])=>`<g transform="rotate(${a} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="9" ry="6" fill="${RD_RUST}" stroke="#6E2A10"/><path d="M${x-7} ${y}q7-3 14 0" stroke="#F3C9A8"/></g>`).join(""),
  key:()=>`<circle cx="56" cy="100" r="30" fill="#FBF0C9" stroke-width="1.8"/><circle cx="56" cy="100" r="14" stroke-width="1.4"/>`+rdHatch(36,82,36,118,8,6,0)
    +`<path d="M86 96H170M86 104H160" stroke-width="1.6"/><path d="M150 104v18h8v-10h6v14h8V104" stroke-width="1.6"/><path d="M28 70q28-20 56 0M28 130q28 20 56 0" stroke-width="1"/>`
    +`<circle cx="56" cy="64" r="6" fill="${RD_RUST}"/><path d="M110 96v-8M124 96v-8M138 96v-8" />`,
  shoe:()=>`<path d="M26 146Q26 114 56 108L92 98Q108 94 116 80L132 78Q152 102 176 112Q192 120 186 146Z" fill="#FBF0C9" stroke-width="1.8"/><path d="M22 146H188v10H22z" fill="#E9D7A4" stroke-width="1.4"/>`
    +`<path d="M98 100l16 10M104 94l16 10M110 88l14 9M98 110l20-14M104 104l18-12" stroke-width="1.2"/>`+rdHatch(130,118,176,118,10,-6,22)
    +`<path d="M26 146q6-22 30-26" stroke-width="1"/><rect x="22" y="146" width="30" height="10" fill="${RD_RUST}"/><path d="M132 78q-12-18-34-16" stroke-width="1.2"/>`,
  umbrella:()=>`<path d="M26 104Q100 22 174 104Q156 90 137 104Q118 90 100 104Q82 90 63 104Q44 90 26 104Z" fill="#FBF0C9" stroke-width="1.8"/>`
    +`<path d="M100 40Q82 60 63 104M100 40Q118 60 137 104M100 40V104" stroke-width="1.2"/>`+rdHatch(110,52,160,98,10,-14,6)
    +`<path d="M100 104V162q0 12-11 11-8-1-8-10" stroke-width="2"/><circle cx="100" cy="38" r="4" fill="${RD_RUST}"/>`
    +`<path d="M36 128l-6 12M56 140l-6 12M150 132l-6 12M170 120l-6 12M130 150l-6 12M44 164l-6 12" stroke-width="1"/><circle cx="160" cy="170" r="4" fill="${RD_RUST}" opacity=".7"/>`,
  mountain:()=>`<path d="M8 164L68 70L98 112L130 56L192 164Z" fill="#FBF0C9" stroke-width="1.8"/><path d="M68 70L60 92L70 86L78 98L84 90M130 56L120 82L132 74L140 86L148 76" stroke-width="1.2"/>`
    +rdHatch(76,82,124,150,14,10,4)+rdHatch(136,66,184,156,16,10,2)+`<circle cx="160" cy="38" r="14" fill="${RD_RUST}"/>`
    +`<path d="M40 40q5-5 10 0q5-5 10 0M70 26q4-4 8 0q4-4 8 0" stroke-width="1.2"/><path d="M8 164H192" stroke-width="1.4"/>`,
  postcard:()=>`<g transform="rotate(-6 100 100)"><rect x="24" y="52" width="152" height="100" rx="4" fill="#FBF0C9" stroke-width="1.8"/><path d="M106 62V142" stroke-width="1.2"/>`
    +`<path d="M36 76q10-4 20 0t20 0 20 0M36 92q10-4 20 0t20 0 20 0M36 108q10-4 20 0t20 0M36 124q10-4 20 0t16 0" stroke-width="1.1"/>`
    +`<path d="M118 104h46M118 118h46M118 132h34" stroke-width="1"/><rect x="142" y="62" width="24" height="28" fill="${RD_RUST}" stroke="#6E2A10"/><path d="M146 70h16M146 76h12" stroke="#F3C9A8"/>`
    +`<circle cx="138" cy="82" r="13" stroke-dasharray="3 2"/><path d="M124 78q14-6 28 0M124 86q14-6 28 0" stroke-width=".8"/></g>`,
  plane:()=>`<path d="M18 108L184 46L96 150L84 116Z" fill="#FBF0C9" stroke-width="1.8" stroke-linejoin="round"/><path d="M84 116L184 46M84 116L96 150" stroke-width="1.2"/>`
    +rdHatch(92,122,150,80,10,-4,10)+`<path d="M78 128C52 150 40 160 14 168" stroke-dasharray="4 5" stroke-width="1.3"/><circle cx="184" cy="46" r="5" fill="${RD_RUST}"/>`,
  book:()=>`<path d="M100 66Q66 50 26 60V152Q66 142 100 158Z" fill="#FBF0C9" stroke-width="1.8"/><path d="M100 66Q134 50 174 60V152Q134 142 100 158Z" fill="#FBF0C9" stroke-width="1.8"/>`
    +`<path d="M100 66V158" stroke-width="1.4"/>`+rdHatch(36,76,36,136,9,54,-2)+rdHatch(110,74,110,134,9,54,2)
    +`<path d="M112 56V100l7-6 7 6V58" fill="${RD_RUST}" stroke="#6E2A10"/><path d="M22 162Q62 150 100 166Q138 150 178 162" stroke-width="1.2"/>`,
};
const rdArt=(k)=>`<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(RD_ART[k]||RD_ART.book)()}</svg>`;
const RD_BEANS=`<svg viewBox="0 0 160 110" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">${[[30,40,20],[64,30,-30],[96,50,40],[44,76,-10],[82,82,25],[120,80,-35],[20,96,60]].map(([x,y,a])=>`<g transform="rotate(${a} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="16" ry="11" fill="#FBF0C9"/><path d="M${x-13} ${y}q13-6 26 0"/>${rdHatch(x-10,y+4,x+8,y+4,5,2,4)}</g>`).join("")}</svg>`;
const RD_BOOKICO=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.5C10 5 7 4.6 4 5.2v13c3-.6 6-.2 8 1.3 2-1.5 5-1.9 8-1.3v-13c-3-.6-6-.2-8 1.3z"/><path d="M12 6.5v13"/></svg>`;
const RD_ARROW=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>`;
const RD_PAPER=`<svg viewBox="0 0 400 250" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width=".6" aria-hidden="true">${Array.from({length:26},(_,i)=>`<path d="M${-40+i*18} 250L${60+i*18} 0"/>`).join("")}</svg>`;
const rdInitial=w=>{ const p=String(w).trim().replace(/^(a|an|the|to|be)\s+/i,""); return (p.charAt(0)||"·").toUpperCase(); };
const rdParas=t=>String(t||"").split(/\n\s*\n/).map(p=>p.trim()).filter(Boolean);
const rdMins=t=>Math.max(1,Math.round(String(t||"").split(/\s+/).length/170));
const rdWhen=ms=>new Date(ms).toLocaleDateString(undefined,{day:"numeric",month:"short"})+", "+new Date(ms).toLocaleTimeString(undefined,{hour:"2-digit",minute:"2-digit"});

/* ---------- student: the shelf ---------- */
async function readingPage(){
  app.innerHTML=`<section class="rd" aria-labelledby="rdh"><div class="rd-head"><div><h1 id="rdh">My Reading</h1><p>Short stories to read on your own. Open one with the arrow — at the end, record yourself telling the story in your own words. Your teacher listens and sends corrections.</p></div><span class="rd-count" id="rdc"></span></div><div class="rd-shelf" id="rds"><p style="color:#FBF0C9">Loading…</p></div></section>`;
  let r; try{ r=(await api("/my/stories")).stories; }catch(e){ $("#rds").innerHTML=`<p class="err">${esc(e.message)}</p>`; return; }
  $("#rdc").textContent=r.length?`${r.length} ${r.length===1?"story":"stories"}`:"";
  if(!r.length){ $("#rds").innerHTML='<p style="color:#FBF0C9;font-weight:700">No stories yet — your teacher will add some soon.</p>'; return; }
  $("#rds").innerHTML=r.map((s,i)=>rdCard(s,i,r.length,"#story/"+s.id)).join("");
}
function rdCard(s,i,n,href){
  const state=s.checked?'<span class="ok">✓ Corrections</span>':s.retold?'<span>Retold · waiting</span>':'<span class="new">New</span>';
  return `<a class="rd-card" href="${href}" aria-label="${esc(s.title)}: open the story">
    <span class="rd-art">${rdArt(s.art)}</span><span class="rd-badge rd-br">${RD_BOOKICO}</span><span class="rd-n">${String(i+1).padStart(2,"0")} / ${String(n).padStart(2,"0")}<span class="rd-state">${state}</span></span>
    <span class="rd-beans">${RD_BEANS}</span>
    <h2>${esc(s.title)}</h2>${s.description?`<p class="rd-desc">${esc(s.description)}</p>`:""}
    <span class="rd-foot"><span></span><span class="rd-br"><span class="rd-go">${RD_ARROW}</span></span></span></a>`;
}

/* ---------- student: one story, and "retell it" ---------- */
async function storyPage(id){
  app.innerHTML='<section class="rd"><p style="color:#FBF0C9">Loading…</p></section>';
  let d; try{ d=await api("/my/stories/"+id); }catch(e){ app.innerHTML=`<p class="err">${esc(e.message)}</p><p><a href="#reading">← My Reading</a></p>`; return; }
  const s=d.story, words=s.words||[], waiting=d.retells.filter(r=>!r.feedback).length;
  app.innerHTML=`<section class="rd rd-page"><article class="rd-story" aria-labelledby="rdt">
    <div class="rd-top"><span class="rd-paper">${RD_PAPER}</span><span class="rd-art">${rdArt(s.art)}</span><span class="rd-x rd-br"><a href="#reading" aria-label="Close the story">✕</a></span></div>
    <div class="rd-body"><div class="rd-titlerow"><div><h1 id="rdt">${esc(s.title)}</h1><p class="rd-meta">About ${rdMins(s.body)} min read${s.description?" · "+esc(s.description):""}</p></div><span class="rd-lvl">${esc(s.level||"")}<small>LEVEL</small></span></div>
      ${words.length?`<ul class="rd-words" aria-label="Words to use when you retell">${words.map(w=>`<li><i aria-hidden="true">${esc(rdInitial(w))}</i>${esc(w)}</li>`).join("")}</ul>`:""}
      <h2>The story</h2><div class="rd-text">${rdParas(s.body).map(p=>`<p>${esc(p)}</p>`).join("")}</div>
      <p class="rd-say small">${sayBtn(s.body)?`Listen to the story: ${sayBtn(s.body)}`:""}</p></div>
    <div class="rd-dock"><span class="chev" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10l4-4 4 4"/></svg></span><h2>Retell it</h2>
      <p>Now close your eyes for a second and tell the story <b>in your own way</b> — one to three minutes. Try to use the words above. Don't read it!</p>
      <div id="rdrec"></div><button type="button" class="rd-send" id="rdsend" ${waiting>=3?"disabled":""}>Send to my teacher</button>
      <p class="err" id="rderr" hidden role="alert"></p><p class="okmsg" id="rdok" hidden role="status"></p>
      ${waiting>=3?'<p class="small" style="text-align:center">You have 3 recordings waiting: your teacher will listen first.</p>':""}
      ${d.retells.length?`<ul class="rd-past" aria-label="My retellings">${d.retells.map((r,i)=>`<li><div class="when">${i===0?"Latest · ":""}${esc(rdWhen(r.created))}</div>
        ${r.hasAudio?`<audio controls preload="none" src="/api/class/files/r/${esc(r.id)}"></audio>`:'<p class="wait">This recording is no longer kept.</p>'}
        ${r.feedback?`<div class="fb"><b>Your teacher's corrections</b>${r.feedback.comment?`<p>${esc(r.feedback.comment)}</p>`:""}${r.feedback.hasAudio?`<audio controls preload="none" src="/api/class/files/rf/${esc(r.id)}" style="margin-top:8px"></audio>`:""}</div>`:'<p class="wait">⏳ Waiting for your teacher to listen.</p>'}</li>`).join("")}</ul>`:""}
    </div></article></section>`;
  const rec=recorder($("#rdrec"),300);
  $("#rdsend").onclick=async()=>{ $("#rderr").hidden=true;
    if(liveRec){ liveRec(); await new Promise(r=>setTimeout(r,400)); }
    const b=rec.blob(); if(!b){ $("#rderr").textContent="Record your retelling first: press 🎙 Record."; $("#rderr").hidden=false; return; }
    $("#rdsend").disabled=true; $("#rdsend").textContent="Sending…";
    try{ const fd=new FormData(); fd.append("audio",b,b.name||"retelling"); await apiForm("/my/stories/"+id+"/retell",fd);
      $("#rdok").textContent="Sent! Your teacher will listen and send you corrections."; $("#rdok").hidden=false; setTimeout(()=>storyPage(id),1400); }
    catch(e){ $("#rdsend").disabled=false; $("#rdsend").textContent="Send to my teacher"; $("#rderr").textContent=e.message; $("#rderr").hidden=false; } };
}

/* ---------- teacher: Reading (listening queue + stories by level) ---------- */
const RD_LEVELS=["A1","A2","B1","B2","C1","C2"];
async function teacherReading(level){
  app.innerHTML=nav("Reading")+`<h2>Reading</h2>
    <div class="rd-tabs">${[["","To listen"],...RD_LEVELS.map(l=>[l,"Stories "+l])].map(([k,t])=>`<a href="#reading${k?"/"+k:""}" ${(level||"")===k?'aria-current="page"':""}>${t}</a>`).join("")}</div><div id="rdt"><p class="small">Loading…</p></div>`;
  if(!level){
    let d; try{ d=await api("/retells"); }catch(e){ $("#rdt").innerHTML=`<p class="err">${esc(e.message)}</p>`; return; }
    const row=r=>`<li><a href="#listen/${esc(r.id)}"><span class="grow"><span class="name">${esc(r.student)}</span><span class="small">"${esc(r.title)}" · recorded ${esc(rdWhen(r.created))}${r.feedback?" · answered "+esc(rdWhen(r.feedback.at)):""}</span></span></a></li>`;
    $("#rdt").innerHTML=`<div class="card"><h2 style="margin-top:0">Retellings to listen to</h2>${d.waiting.length?`<ul class="list">${d.waiting.map(row).join("")}</ul>`:'<p class="small">Nothing waiting. 🎧</p>'}</div>
      ${d.done.length?`<div class="card"><h2 style="margin-top:0">Answered</h2><ul class="list">${d.done.map(row).join("")}</ul></div>`:""}
      <p class="small">Stories for everyone at a level are under <b>Stories A1–C2</b>. A story for one student only: open the student and use their Reading panel.</p>`;
    return;
  }
  let r; try{ r=(await api("/stories?level="+level)).stories; }catch(e){ $("#rdt").innerHTML=`<p class="err">${esc(e.message)}</p>`; return; }
  $("#rdt").innerHTML=`<p><a class="btn" href="#storyedit/new/${level}">+ New ${level} story</a></p>
    ${r.length?`<ul class="list">${r.map(s=>`<li><a href="#storyedit/${esc(s.id)}"><span class="rd-mini grow"><span class="art">${rdArt(s.art)}</span><span><span class="name">${esc(s.title)}${s.archived?" (hidden)":""}</span><span class="small">${esc(s.description||"")}${s.retold?` · retold ${s.retold}×`:""}</span></span></span></a></li>`).join("")}</ul>`
      :`<p class="small">No ${level} stories yet. Every ${level} student sees the stories here.</p>`}`;
}

/* the editor: #storyedit/new/B1 (for a level), #storyedit/new/s/<studentId> (one student), #storyedit/<id> */
async function storyEdit(id,level,studentId){
  let s={title:"",description:"",body:"",words:[],art:"book",level,studentId};
  if(id){ try{ s=(await api("/stories/"+id)).story; }catch(e){ app.innerHTML=`<p class="err">${esc(e.message)}</p>`; return; } }
  const st=s.studentId?students.find(x=>x.id===s.studentId):null;
  const back=st?`#student/${st.id}`:`#reading/${s.level||"B1"}`;
  app.innerHTML=nav("Reading")+`<p><a href="${back}">← ${st?esc(st.name):"Stories "+esc(s.level||"")}</a></p>
    <h2>${id?"Edit the story":"New story"} <span class="small">${st?"just for "+esc(st.name):"for every "+esc(s.level||"")+" student"}</span></h2>
    <form class="card" id="sf"><label for="sft">Title</label><input id="sft" maxlength="120" value="${esc(s.title)}" required>
      <label for="sfd">Short description <span class="small">(on the card, one or two lines)</span></label><input id="sfd" maxlength="300" value="${esc(s.description||"")}">
      <label>Picture</label><div class="rd-artpick" role="radiogroup">${Object.keys(RD_ART).map(k=>`<label title="${k}"><input type="radio" name="art" value="${k}" ${s.art===k?"checked":""}>${rdArt(k)}</label>`).join("")}</div>
      <label for="sfb">The story <span class="small">(leave an empty line between paragraphs)</span></label><textarea id="sfb" rows="16">${esc(s.body)}</textarea>
      <p class="small" id="sfn"></p>
      <label for="sfw">Words to use when retelling <span class="small">(comma between them, up to 12)</span></label><input id="sfw" value="${esc((s.words||[]).join(", "))}">
      ${id?`<label class="radios"><input type="checkbox" id="sfh" ${s.archived?"checked":""}> Hidden from students</label>`:""}
      <div class="row"><button type="submit" id="sfs">${id?"Save":"Add the story"}</button>${id?'<button type="button" class="ghost" id="sfdel">Delete</button>':""}</div>
      <p class="err" id="sfe" hidden role="alert"></p></form>`;
  const count=()=>{ const n=$("#sfb").value.trim().split(/\s+/).filter(Boolean).length; $("#sfn").textContent=`${n} words · about ${Math.max(1,Math.round(n/170))} min read`; };
  $("#sfb").oninput=count; count();
  $("#sf").onsubmit=async e=>{ e.preventDefault(); $("#sfe").hidden=true; $("#sfs").disabled=true;
    const b={title:$("#sft").value,description:$("#sfd").value,body:$("#sfb").value,art:$("#sf").art.value,words:$("#sfw").value.split(",").map(w=>w.trim()).filter(Boolean)};
    if(id&&$("#sfh")) b.archived=$("#sfh").checked;
    try{ if(id) await api("/stories/"+id,{method:"PUT",body:JSON.stringify(b)});
      else await api("/stories",{method:"POST",body:JSON.stringify({...b,...(studentId?{studentId}:{level})})});
      location.hash=back.slice(1); }
    catch(err){ $("#sfs").disabled=false; $("#sfe").textContent=err.message; $("#sfe").hidden=false; } };
  if($("#sfdel")) $("#sfdel").onclick=async()=>{ if(!confirm("Delete this story? If a student already retold it, it is only hidden, so their recordings stay.")) return;
    try{ await api("/stories/"+id,{method:"DELETE"}); location.hash=back.slice(1); }catch(e){ alert(e.message); } };
}

/* one retelling: listen, read the story, send corrections */
async function listenPage(id){
  app.innerHTML=nav("Reading")+'<p class="small">Loading…</p>';
  let r; try{ r=(await api("/retells/"+id)).retell; }catch(e){ app.innerHTML=nav("Reading")+`<p class="err">${esc(e.message)}</p>`; return; }
  app.innerHTML=nav("Reading")+`<p><a href="#reading">← To listen</a> · <a href="#student/${esc(r.studentId)}">${esc(r.student)}</a></p>
    <h2 style="margin-bottom:0">${esc(r.student)} retells "${esc(r.title)}"</h2><p class="small" style="margin-top:2px">Recorded ${esc(rdWhen(r.created))}</p>
    <div class="card">${r.hasAudio?`<audio controls src="/api/class/files/r/${esc(r.id)}" style="width:100%"></audio>`:'<p class="small">This recording is no longer kept.</p>'}
      ${r.story.words.length?`<p class="small" style="margin-bottom:0"><b>Words to use:</b> ${r.story.words.map(esc).join(" · ")}</p>`:""}</div>
    <details class="card"><summary><b>The story</b></summary><div class="rd-storytext">${rdParas(r.story.body).map(p=>`<p>${esc(p)}</p>`).join("")}</div></details>
    ${r.feedback?`<div class="card"><h2 style="margin-top:0">Your corrections</h2>${r.feedback.comment?`<p style="white-space:pre-wrap">${esc(r.feedback.comment)}</p>`:""}${r.feedback.hasAudio?`<audio controls src="/api/class/files/rf/${esc(r.id)}"></audio>`:""}<p class="small">Sent ${esc(rdWhen(r.feedback.at))}. Sending again replaces them.</p></div>`:""}
    <form class="card" id="lf"><h2 style="margin-top:0">${r.feedback?"Send new corrections":"Send corrections"}</h2>
      <label for="lfc">Corrections <span class="small">(what she said → the correct way; one per line works well)</span></label>
      <textarea id="lfc" rows="7" placeholder="I have went → I went&#10;She was about to leaving → She was about to leave&#10;Great: you used 'it dawned on me' perfectly!">${esc(r.feedback?.comment||"")}</textarea>
      <div id="lfv"></div><div class="row"><button type="submit" id="lfs">Send to ${esc(r.student.split(" ")[0])}</button></div><p class="err" id="lfe" hidden role="alert"></p></form>
    ${r.earlier.length?`<div class="card"><h2 style="margin-top:0">Earlier retellings of this story</h2><ul class="list">${r.earlier.map(e=>`<li><a href="#listen/${esc(e.id)}"><span class="grow"><span class="small">${esc(rdWhen(e.created))} · ${e.feedback?"answered":"waiting"}</span></span></a></li>`).join("")}</ul></div>`:""}`;
  const voice=voiceNoteBox($("#lfv"));
  $("#lf").onsubmit=async e=>{ e.preventDefault(); $("#lfe").hidden=true; $("#lfs").disabled=true;
    if(liveRec){ liveRec(); await new Promise(r=>setTimeout(r,400)); }
    try{ const fd=new FormData(); fd.append("comment",$("#lfc").value); if(voice.blob()) fd.append("audio",voice.blob(),voice.blob().name||"voice-note");
      await apiForm("/retells/"+id+"/feedback",fd); location.hash="reading"; }
    catch(err){ $("#lfs").disabled=false; $("#lfe").textContent=err.message; $("#lfe").hidden=false; } };
}

/* the panel on a student's page: their own stories and what they retold */
async function studentReadingPanel(s){
  const box=$("#srd"); if(!box) return;
  let st, rt; try{ [st,rt]=await Promise.all([api("/stories?student="+s.id).then(r=>r.stories),api("/students/"+s.id+"/stories").then(r=>r.retells)]); }
  catch(e){ box.innerHTML=`<p class="err">${esc(e.message)}</p>`; return; }
  const own=st.filter(x=>x.studentId&&!x.archived), shared=st.filter(x=>!x.studentId&&!x.archived);
  box.innerHTML=`<div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">Reading</h2><a class="btn ghost sm" href="#storyedit/new/s/${esc(s.id)}">+ Story for ${esc(s.name.split(" ")[0])}</a></div>
    <p class="small">${esc(s.name.split(" ")[0])} sees ${own.length+shared.length} ${own.length+shared.length===1?"story":"stories"}: ${own.length} just for ${esc(s.name.split(" ")[0])}${shared.length?`, ${shared.length} for every ${esc(s.level||"")} student`:""}.</p>
    ${own.length?`<ul class="list">${own.map(x=>`<li><a href="#storyedit/${esc(x.id)}"><span class="rd-mini grow"><span class="art">${rdArt(x.art)}</span><span><span class="name">${esc(x.title)}</span><span class="small">${x.retold?`retold ${x.retold}×`:"not retold yet"}</span></span></span></a></li>`).join("")}</ul>`:""}
    ${rt.length?`<h3 style="margin:14px 0 4px;font-size:1rem">Retellings</h3><ul class="list">${rt.slice(0,8).map(r=>`<li><a href="#listen/${esc(r.id)}"><span class="grow"><span class="name">${esc(r.title)}</span><span class="small">${esc(rdWhen(r.created))} · ${r.feedback?"answered":"<b>waiting</b>"}</span></span></a></li>`).join("")}</ul>`:""}`;
}
