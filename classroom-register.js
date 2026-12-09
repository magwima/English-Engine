/* Psotek Classroom: the register and monthly reviews (page side).
   Teacher: #register (a day: tap present / late / absent / excused and "homework given / checked"; every tap saves),
            #register/m/YYYY-MM (the month: every student at a glance), #review/<student>/<YYYY-MM> (one student's month + the review).
   Student: #reviews (their own shared reviews).
   Loaded before the main script; it uses the page's helpers ($, esc, api, app, nav, students, calToday …) only when it runs. */
"use strict";
const RG_P={present:["✓","Present"],late:["⏱","Late"],absent:["✕","Absent"],excused:["✉","Excused"]};
const RG_SKILLS=[["speaking","Speaking"],["listening","Listening"],["reading","Reading"],["writing","Writing"],["vocabulary","Words & grammar"],["effort","Effort"]];
const rgMonth=ym=>new Date(ym+"-15T12:00:00Z").toLocaleDateString("en-GB",{timeZone:"UTC",month:"long",year:"numeric"});
const rgMonthAdd=(ym,n)=>{ const [y,m]=ym.split("-").map(Number); const d=new Date(Date.UTC(y,m-1+n,1)); return d.toISOString().slice(0,7); };
const rgDay=d=>new Date(d+"T12:00:00Z").toLocaleDateString("en-GB",{timeZone:"UTC",weekday:"long",day:"numeric",month:"long"});
const rgDayS=d=>new Date(d+"T12:00:00Z").toLocaleDateString("en-GB",{timeZone:"UTC",weekday:"short",day:"numeric"});
const rgInit=n=>String(n||"?").trim().split(/\s+/).map(w=>w[0]).slice(0,2).join("").toUpperCase();
const rgSwitch=(cur,day,month)=>`<div class="rg-switch" role="group" aria-label="Show"><a href="#register/${day}" ${cur==="day"?'aria-current="page"':""}>Day</a><a href="#register/m/${month}" ${cur==="month"?'aria-current="page"':""}>Month</a></div>`;

/* ---------- teacher: one day ---------- */
async function registerDay(day){
  const t=calToday(); day=day||t;
  app.innerHTML=nav("Register")+`<div class="rg-top"><h1 class="bighead">Register</h1>${rgSwitch("day",day,day.slice(0,7))}</div>
    <div class="rg-daybar"><a class="rg-arr" href="#register/${calAdd(day,-1)}" aria-label="Previous day">‹</a>
      <div class="rg-dayt"><b>${esc(rgDay(day))}</b>${day===t?'<span>Today</span>':`<a href="#register">Back to today</a>`}</div>
      <a class="rg-arr" href="#register/${calAdd(day,1)}" aria-label="Next day">›</a></div>
    <div id="rgd"><p class="small">Loading…</p></div>`;
  let d; try{ d=await api("/register?day="+day); }catch(e){ $("#rgd").innerHTML=`<p class="err">${esc(e.message)}</p>`; return; }
  if(!$("#rgd")) return;
  const future=day>d.today;
  const draw=()=>{
    const open=d.rows.filter(r=>r.lessonId&&!r.cancelled&&!r.presence).length;
    const done=d.rows.filter(r=>r.presence).length;
    $("#rgd").innerHTML=`${d.rows.length?`<div class="rg-sum"><span><b>${d.rows.length}</b> lesson${d.rows.length>1?"s":""}</span><span><b>${done}</b> marked</span>
        ${!future&&open?`<button type="button" class="ghost sm" id="rgall">✓ Mark ${done?"the other ":"all "}${open} present</button>`:""}</div>`
        :`<div class="rg-empty"><b>No lessons on this day.</b><span class="small">Lessons you book in the Calendar appear here.</span></div>`}
      ${future?'<p class="small rg-fut">You can mark this day when it comes.</p>':""}
      <div class="rg-list">${d.rows.map((r,i)=>rgRow(r,i,future,day)).join("")}</div>
      ${future?"":`<details class="rg-add"><summary>+ Mark someone who isn't in the calendar this day</summary>
        <div class="row"><select id="rgnew"><option value="">Choose a student</option>${d.students.filter(s=>!d.rows.some(r=>r.studentId===s.id)).map(s=>`<option value="${esc(s.id)}">${esc(s.name)}${s.level?" · "+esc(s.level):""}</option>`).join("")}</select>
        <button type="button" id="rgadd">Add</button></div></details>`}
      <p class="small">Every tap saves at once. Homework you give or mark in the Classroom that day is ticked by itself. Notes are only for you.</p>`;
    wire();
  };
  const save=async(i,patch)=>{ const r=d.rows[i];
    const before={...r}; Object.assign(r,patch); draw();
    try{ await api(`/register/${r.studentId}/${day}`,{method:"PUT",body:JSON.stringify({presence:r.presence,hwGiven:r.hwGiven,hwChecked:r.hwChecked,note:r.note,lessonId:r.lessonId||undefined,keep:true})});
      const s=$(`#rg${i} .rg-saved`); if(s){ s.textContent="Saved ✓"; s.classList.add("on"); setTimeout(()=>s&&s.classList.remove("on"),1400); } }
    catch(e){ Object.assign(r,before); draw(); const s=$(`#rg${i} .rg-saved`); if(s){ s.textContent=e.message; s.classList.add("on","err"); } }
  };
  const wire=()=>{
    app.querySelectorAll("[data-pr]").forEach(b=>b.onclick=()=>{ const i=+b.closest(".rg-row").dataset.i, v=b.dataset.pr; save(i,{presence:d.rows[i].presence===v?null:v}); });
    app.querySelectorAll("[data-hw]").forEach(b=>b.onclick=()=>{ const i=+b.closest(".rg-row").dataset.i, k=b.dataset.hw; save(i,{[k]:!d.rows[i][k]}); });
    app.querySelectorAll(".rg-note textarea").forEach(ta=>ta.onchange=()=>{ const i=+ta.closest(".rg-row").dataset.i; save(i,{note:ta.value}); });
    if($("#rgall")) $("#rgall").onclick=async()=>{ $("#rgall").disabled=true; try{ await api(`/register/${day}/all-present`,{method:"POST",body:"{}"}); registerDay(day); }catch(e){ $("#rgall").textContent=e.message; } };
    if($("#rgadd")) $("#rgadd").onclick=()=>{ const id=$("#rgnew").value; if(!id) return; const s=d.students.find(x=>x.id===id);
      d.rows.push({studentId:id,name:s.name,level:s.level,lessonId:null,time:null,presence:null,hwGiven:false,hwChecked:false,note:"",autoGiven:0,autoChecked:0}); save(d.rows.length-1,{presence:"present"}); };
  };
  draw();
}
function rgRow(r,i,future,day){
  const dis=future?" disabled":"";
  const pill=(k,label,auto)=>{ const on=r[k]||auto>0;
    return `<button type="button" class="rg-hw${on?" on":""}" data-hw="${k}" aria-pressed="${on}"${dis||(auto?" disabled":"")}>${on?"✓ ":""}${label}${auto?` <small>in the Classroom</small>`:""}</button>`; };
  return `<article class="rg-row t-${tint(LEVELS_I(r.level))}${r.cancelled&&!r.presence?" off":""}${r.presence?" is-"+r.presence:""}" id="rg${i}" data-i="${i}">
    <div class="rg-who"><span class="rg-av" aria-hidden="true">${esc(rgInit(r.name))}</span>
      <span class="grow"><a class="rg-name" href="#review/${esc(r.studentId)}/${day.slice(0,7)}">${esc(r.name)}</a>
        <span class="small">${r.time?`${esc(r.time)} · ${r.minutes} min`:"Not in the calendar"}${r.level?" · "+esc(r.level):""}${r.cancelled?" · <b>cancelled</b>":""}</span></span>
      <span class="rg-saved small" aria-live="polite"></span></div>
    <div class="rg-pres" role="group" aria-label="Was ${esc(r.name)} there?">${Object.entries(RG_P).map(([k,[ic,t]])=>`<button type="button" class="p-${k}" data-pr="${k}" aria-pressed="${r.presence===k}"${dis}><i aria-hidden="true">${ic}</i>${t}</button>`).join("")}</div>
    <div class="rg-hws">${pill("hwGiven","Homework given",r.autoGiven)}${pill("hwChecked","Homework checked",r.autoChecked)}</div>
    <details class="rg-note"${r.note?" open":""}><summary>${r.note?"Note":"+ Note"}</summary><textarea rows="2" maxlength="500" placeholder="Only you see this. e.g. tired today, great questions about phrasal verbs"${dis}>${esc(r.note)}</textarea></details>
  </article>`;
}

/* ---------- teacher: the month, every student ---------- */
async function registerMonth(month){
  const t=calToday(); month=month||t.slice(0,7);
  app.innerHTML=nav("Register")+`<div class="rg-top"><h1 class="bighead">Register</h1>${rgSwitch("month",month===t.slice(0,7)?t:month+"-01",month)}</div>
    <div class="rg-daybar"><a class="rg-arr" href="#register/m/${rgMonthAdd(month,-1)}" aria-label="Previous month">‹</a>
      <div class="rg-dayt"><b>${esc(rgMonth(month))}</b>${month===t.slice(0,7)?"<span>This month</span>":`<a href="#register/m/${t.slice(0,7)}">Back to this month</a>`}</div>
      <a class="rg-arr" href="#register/m/${rgMonthAdd(month,1)}" aria-label="Next month">›</a></div>
    <div id="rgm"><p class="small">Loading…</p></div>`;
  let d; try{ d=await api("/register/month?month="+month); }catch(e){ $("#rgm").innerHTML=`<p class="err">${esc(e.message)}</p>`; return; }
  if(!$("#rgm")) return;
  const S=d.students, sum=k=>S.reduce((n,s)=>n+s.counts[k],0);
  const marked=sum("present")+sum("late")+sum("absent")+sum("excused"), att=marked?Math.round(100*(sum("present")+sum("late"))/marked):null;
  const reviews=S.filter(s=>s.review).length;
  $("#rgm").innerHTML=`<div class="rg-tiles">
      <div class="tile t-mint"><b>${att===null?"–":att+"%"}</b><span>attendance</span></div>
      <div class="tile t-rose"><b>${sum("absent")}</b><span>absent${sum("excused")?` · ${sum("excused")} excused`:""}</span></div>
      <div class="tile t-lilac"><b>${sum("hwGiven")}<small> / ${sum("hwChecked")}</small></b><span>homework given / checked</span></div>
      <div class="tile t-peach"><b>${reviews}<small> / ${S.length}</small></b><span>reviews written</span></div></div>
    ${sum("unmarked")?`<p class="rg-warn">${sum("unmarked")} lesson${sum("unmarked")>1?"s":""} not marked yet. Tap a student's day to mark it.</p>`:""}
    <div class="rg-mlist">${S.length?S.map((s,i)=>rgStudentMonth(s,i,d)).join(""):'<p class="small">No students this month.</p>'}</div>
    <p class="small rg-legend">${Object.entries(RG_P).map(([k,[ic,t]])=>`<span><i class="rg-dot p-${k}">${ic}</i>${t}</span>`).join("")}<span><i class="rg-dot open"></i>Not marked</span><span><i class="rg-dot later"></i>Coming</span></p>`;
}
function rgDots(days,today,link){
  return `<div class="rg-dots">${days.filter(x=>x.lesson||x.presence).map(x=>{ const cls=x.presence?"p-"+x.presence:x.cancelled?"cx":x.day>today?"later":"open";
    const lbl=`${rgDayS(x.day)}: ${x.presence?RG_P[x.presence][1]:x.cancelled?"cancelled":x.day>today?"coming":"not marked"}`;
    return `<a class="rg-dot ${cls}" href="${link(x.day)}" title="${esc(lbl)}" aria-label="${esc(lbl)}">${+x.day.slice(8)}</a>`; }).join("")||'<span class="small">No lessons</span>'}</div>`;
}
function rgStudentMonth(s,i,d){
  const c=s.counts, rv=s.review==="shared"?'<span class="rg-rv shared">✓ Review shared</span>':s.review==="draft"?'<span class="rg-rv draft">Review: draft</span>':'<span class="rg-rv">Write the review →</span>';
  return `<article class="rg-ms t-${tint(LEVELS_I(s.level))}">
    <div class="rg-who"><span class="ring" style="--p:${c.attendance??0}"><b>${c.attendance===null?"–":c.attendance+"%"}</b></span>
      <span class="grow"><span class="rg-name">${esc(s.name)}</span><span class="small">${s.level?esc(s.level)+" · ":""}${c.lessons} lesson${c.lessons===1?"":"s"}${c.absent?` · ${c.absent} absent`:""}${c.late?` · ${c.late} late`:""}${c.unmarked?` · <b>${c.unmarked} to mark</b>`:""}</span></span></div>
    ${rgDots(s.days,d.today,day=>"#register/"+day)}
    <div class="rg-mfoot"><span class="small">Homework: ${c.hwGiven} given · ${c.hwChecked} checked${s.homework.averageScore!==null?` · average ${s.homework.averageScore}%`:""}</span>
      <a href="#review/${esc(s.id)}/${d.month}">${rv}</a></div></article>`;
}

/* ---------- teacher: one student's month and the review ---------- */
async function reviewPage(sid,month){
  app.innerHTML=nav("Register")+'<p class="small">Loading…</p>';
  let d; try{ d=await api(`/students/${sid}/review/${month}`); }catch(e){ app.innerHTML=nav("Register")+`<p class="err">${esc(e.message)}</p>`; return; }
  const s=d.student, m=d.summary, c=m.counts, h=m.homework, r=d.review||{ratings:{},wentWell:"",workOn:"",privateNote:"",shared:null};
  const t=calToday(), first=s.name.split(" ")[0];
  app.innerHTML=nav("Register")+`<div class="row" style="margin-top:0;justify-content:space-between"><a href="#register/m/${month}">← ${esc(rgMonth(month))}</a><a href="#student/${esc(s.id)}">${esc(s.name)}'s page</a></div>
    <section class="rv">
      <div class="rv-head"><p class="eyebrow">Monthly review</p><h1 class="bighead">${esc(s.name)}</h1>
        <div class="rg-daybar sm"><a class="rg-arr" href="#review/${esc(s.id)}/${rgMonthAdd(month,-1)}" aria-label="Previous month">‹</a><div class="rg-dayt"><b>${esc(rgMonth(month))}</b></div>
          <a class="rg-arr" href="#review/${esc(s.id)}/${rgMonthAdd(month,1)}" aria-label="Next month">›</a></div></div>
      <div class="rg-tiles">
        <div class="tile t-mint"><b>${c.attendance===null?"–":c.attendance+"%"}</b><span>attendance</span></div>
        <div class="tile t-sky"><b>${c.present+c.late}<small> / ${c.lessons}</small></b><span>lessons attended${c.late?` · ${c.late} late`:""}</span></div>
        <div class="tile t-rose"><b>${c.absent}</b><span>absent${c.excused?` · ${c.excused} excused`:""}</span></div>
        <div class="tile t-lilac"><b>${c.hwGiven}<small> / ${c.hwChecked}</small></b><span>homework given / checked</span></div>
        <div class="tile t-peach"><b>${h.averageScore===null?"–":h.averageScore+"%"}</b><span>average mark${h.marked?` · ${h.marked} marked`:""}</span></div></div>
      ${c.unmarked?`<p class="rg-warn">${c.unmarked} lesson${c.unmarked>1?"s are":" is"} not marked yet.</p>`:""}
      <div class="rv-grid">
        <div class="card rv-days"><h2>The month</h2>
          ${m.days.length?`<ul class="rv-list">${m.days.map(x=>`<li><a class="rg-dot ${x.presence?"p-"+x.presence:x.cancelled?"cx":x.day>t?"later":"open"}" href="#register/${x.day}" aria-label="Mark ${esc(rgDayS(x.day))}">${+x.day.slice(8)}</a>
            <span class="grow"><b>${esc(rgDayS(x.day))}${x.time?` · ${esc(x.time)}`:""}</b><span class="small">${x.presence?RG_P[x.presence][1]:x.cancelled?"Cancelled":x.day>t?"Coming":x.lessonId?"Not marked":"No lesson"}
              ${x.hwGiven||x.autoGiven?" · homework given":""}${x.hwChecked||x.autoChecked?" · homework checked":""}</span>${x.note?`<span class="rv-note">${esc(x.note)}</span>`:""}</span></li>`).join("")}</ul>`:'<p class="small">No lessons this month.</p>'}
          ${m.classes.length?`<h3>Classes</h3><ul class="rv-cls">${m.classes.map(k=>`<li><span class="small">${esc(rgDayS(k.day))}</span> ${esc(k.title)}</li>`).join("")}</ul>`:""}
          ${h.given?`<p class="small">Homework in the Classroom: ${h.given} given, ${h.handedIn} handed in${h.onTime?` (${h.onTime} on time)`:""}.</p>`:""}</div>
        <form class="card rv-form" id="rvf"><h2>Your review</h2>
          <p class="small rv-state">${r.shared?`✓ ${esc(first)} can see this (shared ${esc(new Date(r.shared).toLocaleDateString("en-GB",{day:"numeric",month:"short"}))}). Changes show at once.`:"Draft: only you can see it until you share it."}</p>
          <div class="rv-rates">${RG_SKILLS.map(([k,l])=>`<div class="rv-rate" role="radiogroup" aria-label="${l}"><span>${l}</span><span class="rv-stars">${[1,2,3,4,5].map(n=>`<button type="button" role="radio" data-k="${k}" data-n="${n}" aria-checked="${r.ratings[k]===n}" aria-label="${l}: ${n} of 5" class="${(r.ratings[k]||0)>=n?"on":""}"></button>`).join("")}</span></div>`).join("")}</div>
          <p class="small" style="margin:4px 0 0">1 = needs a lot of work · 3 = on track · 5 = excellent</p>
          <label for="rvw">What went well</label><textarea id="rvw" rows="3" maxlength="2000" placeholder="e.g. You speak more freely and you used the new phrases well.">${esc(r.wentWell)}</textarea>
          <label for="rvn">What to work on next month</label><textarea id="rvn" rows="3" maxlength="2000" placeholder="e.g. Past tenses in stories. Write 5 sentences about your week every Sunday.">${esc(r.workOn)}</textarea>
          <label for="rvp">Private note <span class="small">(only you see this)</span></label><textarea id="rvp" rows="2" maxlength="2000">${esc(r.privateNote)}</textarea>
          <div class="row">${r.shared?`<button type="submit" data-share="1">Save</button><button type="button" class="ghost" id="rvhide">Hide from ${esc(first)}</button>`
            :`<button type="submit" data-share="1">Save and share with ${esc(first)}</button><button type="button" class="ghost" id="rvdraft">Save draft</button>`}
            <button type="button" class="link" onclick="print()">Print</button></div>
          <p class="small" id="rvmsg" aria-live="polite"></p></form>
      </div></section>`;
  const R={...r.ratings};
  app.querySelectorAll(".rv-stars button").forEach(b=>b.onclick=()=>{ const k=b.dataset.k, n=+b.dataset.n; R[k]=R[k]===n?undefined:n;
    b.parentNode.querySelectorAll("button").forEach(x=>{ x.classList.toggle("on",(R[k]||0)>=+x.dataset.n); x.setAttribute("aria-checked",String(R[k]===+x.dataset.n)); }); });
  const send=async share=>{ $("#rvmsg").className="small"; $("#rvmsg").textContent="Saving…";
    try{ await api(`/students/${sid}/review/${month}`,{method:"PUT",body:JSON.stringify({ratings:R,wentWell:$("#rvw").value,workOn:$("#rvn").value,privateNote:$("#rvp").value,share})});
      reviewPage(sid,month); }
    catch(e){ $("#rvmsg").className="small err"; $("#rvmsg").textContent=e.message; } };
  $("#rvf").onsubmit=e=>{ e.preventDefault(); send(true); };
  if($("#rvdraft")) $("#rvdraft").onclick=()=>send(false);
  if($("#rvhide")) $("#rvhide").onclick=()=>send(false);
}

/* ---------- teacher: this month on the student's page ---------- */
async function studentRegisterPanel(s){
  const box=$("#sreg"); if(!box) return;
  const month=calToday().slice(0,7);
  let d; try{ d=await api(`/students/${s.id}/review/${month}`); }catch(e){ box.remove(); return; }
  if(!$("#sreg")) return;
  const c=d.summary.counts;
  box.innerHTML=`<div class="row" style="margin:0;justify-content:space-between"><h2 style="margin:0">Register · ${esc(rgMonth(month))}</h2><a href="#review/${esc(s.id)}/${month}">${d.review?(d.review.shared?"Review shared ✓":"Review: draft"):"Write the monthly review →"}</a></div>
    <p class="small" style="margin:6px 0 0">${c.lessons} lesson${c.lessons===1?"":"s"} · ${c.present+c.late} attended${c.absent?` · ${c.absent} absent`:""}${c.unmarked?` · ${c.unmarked} to mark`:""} · homework ${c.hwGiven} given, ${c.hwChecked} checked</p>
    ${rgDots(d.summary.days,calToday(),day=>"#register/"+day)}`;
}

/* ---------- student: my monthly reviews ---------- */
function rgStars(n){ return `<span class="rv-show" aria-label="${n?n+" of 5":"not rated"}">${[1,2,3,4,5].map(k=>`<i class="${k<=(n||0)?"on":""}"></i>`).join("")}</span>`; }
async function myReviews(){
  app.innerHTML=`<p><a href="#">← My page</a></p><h1 class="bighead">Monthly reviews</h1><div id="rvs"><p class="small">Loading…</p></div>`;
  let d; try{ d=await api("/my/reviews"); }catch(e){ $("#rvs").innerHTML=`<p class="err">${esc(e.message)}</p>`; return; }
  if(!$("#rvs")) return;
  $("#rvs").innerHTML=d.reviews.length?d.reviews.map(r=>{ const c=r.summary.counts;
    return `<article class="card rv-mine"><p class="eyebrow">${esc(rgMonth(r.month))}</p>
      <div class="rg-tiles sm">${c.attendance===null?"":`<div class="tile t-mint"><b>${c.attendance}%</b><span>attendance</span></div>
        <div class="tile t-sky"><b>${c.present+c.late}</b><span>lessons attended</span></div>`}
        <div class="tile t-lilac"><b>${c.hwGiven}</b><span>homework given</span></div>
        <div class="tile t-peach"><b>${r.summary.homework.averageScore===null?"–":r.summary.homework.averageScore+"%"}</b><span>average mark</span></div></div>
      ${Object.keys(r.ratings).length?`<div class="rv-rates ro">${RG_SKILLS.filter(([k])=>r.ratings[k]).map(([k,l])=>`<div class="rv-rate"><span>${l}</span>${rgStars(r.ratings[k])}</div>`).join("")}</div>`:""}
      ${r.wentWell?`<h3>What went well</h3><p class="rv-txt">${esc(r.wentWell)}</p>`:""}
      ${r.workOn?`<h3>What to work on</h3><p class="rv-txt">${esc(r.workOn)}</p>`:""}</article>`; }).join("")
    :'<p class="small">Your teacher writes a short review at the end of each month. It will appear here.</p>';
}
async function myReviewTeaser(){
  let d; try{ d=await api("/my/reviews"); }catch(e){ return; }
  const box=$("#rvt"); if(!box||!d.reviews.length) return;
  const r=d.reviews[0], c=r.summary.counts;
  box.innerHTML=`<a class="rv-teaser" href="#reviews"><span class="eyebrow">Monthly review · ${esc(rgMonth(r.month))}</span>
    <b>${c.attendance===null?"":c.attendance+"% attendance · "}${esc((r.wentWell||r.workOn||"Your teacher's review").split(/(?<=[.!?])\s/)[0])}</b><span class="small">Read it →</span></a>`;
}
