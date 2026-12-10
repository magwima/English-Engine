/* Psotek Classroom: the lesson calendar (page side). Loaded before the main script; it uses the page's helpers
   ($, esc, api, app, nav, students, studentNav …) only when its functions run.
   Every date and time here is Polish time (Europe/Warsaw), like the teacher's bookings. */
"use strict";
const CAL_TZ="Europe/Warsaw";
const calToday=()=>new Intl.DateTimeFormat("en-CA",{timeZone:CAL_TZ}).format(new Date());
const calAdd=(day,n)=>{ const d=new Date(day+"T00:00:00Z"); d.setUTCDate(d.getUTCDate()+n); return d.toISOString().slice(0,10); };
const calMonday=day=>{ const d=new Date(day+"T00:00:00Z"); return calAdd(day,-((d.getUTCDay()+6)%7)); };
const calFmt=(day,o)=>new Date(day+"T12:00:00Z").toLocaleDateString("en-GB",{timeZone:"UTC",...o});
const calLong=day=>calFmt(day,{weekday:"long",day:"numeric",month:"long"});
const calShort=day=>calFmt(day,{weekday:"short",day:"numeric",month:"short"});
const calMonthName=ym=>calFmt(ym+"-01",{month:"long",year:"numeric"});
const calEnd=(t,min)=>{ const m=+t.slice(0,2)*60+ +t.slice(3)+min; return String(Math.floor(m/60)%24).padStart(2,"0")+":"+String(m%60).padStart(2,"0"); };
const MODE_TXT={online:"Online",in_person:"In person"};
/* When the phone is set to another time zone, also show the lesson in the phone's own time. */
function calYourTime(l){
  const mine=Intl.DateTimeFormat().resolvedOptions().timeZone; if(!mine||mine===CAL_TZ) return "";
  const f=z=>new Date(l.start).toLocaleTimeString("en-GB",{timeZone:z,hour:"2-digit",minute:"2-digit"});
  const a=f(CAL_TZ), b=f(mine); return a===b?"":` <span class="small">(${esc(b)} your time)</span>`;
}
const calIsLink=p=>/^https:\/\//i.test(p||"");
function calGoogleLink(l){   // opens Google Calendar with the lesson filled in, only when the student taps it
  const z=t=>new Date(t).toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");
  const q=new URLSearchParams({action:"TEMPLATE",text:"English lesson",dates:z(l.start)+"/"+z(l.start+l.minutes*6e4),
    details:(l.mode==="online"?"Online lesson":"In-person lesson")+(calIsLink(l.place)?"\nJoin: "+l.place:"")+"\nhttps://psotnyjez.com/classroom#calendar",location:l.place||""});
  return "https://calendar.google.com/calendar/render?"+q;
}

/* ---------- one lesson, as the student sees it ---------- */
const calSeen={};   // lessons on screen, by id (for "Ask to move")
function calRequestHtml(l){
  const q=l.request; if(!q) return "";
  if(q.status==="open") return `<div class="evreq"><b>You asked to move this lesson.</b> Waiting for your teacher.${q.wantDay?` You suggested ${esc(calShort(q.wantDay))}${q.wantTime?" "+esc(q.wantTime):""}.`:""}
    <button type="button" class="link" data-mvx="${esc(l.id)}">Take it back</button></div>`;
  if(q.status==="declined"&&l.status==="scheduled") return `<div class="evreq no">Your teacher can't move this lesson.${q.answer?` <span class="evnote">${esc(q.answer)}</span>`:""}</div>`;
  return "";
}
function calLessonHtml(l,full){
  const off=l.status==="cancelled"; calSeen[l.id]=l;
  const future=l.start>Date.now(), canAsk=full&&!off&&future&&!(l.request&&l.request.status==="open");
  return `<div class="ev lesson${off?" off":""}">
    <div class="evt"><b>${esc(l.time)}–${esc(calEnd(l.time,l.minutes))}</b>${calYourTime(l)} <span>English lesson · ${MODE_TXT[l.mode]||""}</span>${off?' <span class="pill paused">Cancelled</span>':""}</div>
    ${l.movedFrom&&!off?`<div class="small">Moved from ${esc(calShort(l.movedFrom.slice(0,10)))} ${esc(l.movedFrom.slice(11))}</div>`:""}
    ${l.note?`<div class="small evnote">${esc(l.note)}</div>`:""}
    ${!off&&l.place&&!calIsLink(l.place)?`<div class="small">📍 ${esc(l.place)}</div>`:""}
    ${calRequestHtml(l)}
    ${full&&!off?`<div class="row evact">${calIsLink(l.place)?`<a class="btn sm" href="${esc(l.place)}" target="_blank" rel="noopener">Join the lesson</a>`:""}
      <a class="btn ghostbtn sm" href="/api/class/my/lessons/${esc(l.id)}.ics" download>＋ Add to my calendar</a>
      <a class="small" href="${esc(calGoogleLink(l))}" target="_blank" rel="noopener">Google Calendar</a>
      ${canAsk?`<button type="button" class="link small" data-mv="${esc(l.id)}">Ask to move it</button>`:""}</div><div class="mvbox"></div>`:""}</div>`;
}
/* The "next lesson" box on the student's page and on top of the calendar. */
function calNextHtml(n){
  if(!n) return `<div class="sidecard nextl"><div class="sidehead"><b>Next lesson</b></div><p class="small" style="margin:0">No lesson booked yet. Your teacher will add it here.</p></div>`;
  return `<div class="sidecard nextl"><div class="sidehead"><b>Next lesson</b><a class="small" href="#calendar">Calendar →</a></div>
    <p class="nld">${esc(n.day===calToday()?"Today":n.day===calAdd(calToday(),1)?"Tomorrow":calLong(n.day))}</p>${calLessonHtml(n,true)}</div>`;
}
async function studentNextLesson(){
  const t=calToday(); let d; try{ d=await api(`/my/calendar?from=${t}&to=${t}`); }catch(e){ return; }
  const side=$("#side"); if(!side||$("#side .nextl")) return;
  side.insertAdjacentHTML("afterbegin",calNextHtml(d.next));
}

/* "Ask to move it": a short form under the lesson; the teacher gets a notification and answers from the calendar */
document.addEventListener("click",async e=>{
  const ask=e.target.closest("[data-mv]"), back=e.target.closest("[data-mvx]");
  if(!ask&&!back) return;
  if(back){ try{ await api("/my/lessons/"+back.dataset.mvx+"/move-request",{method:"DELETE"}); calData=null; studentRoute(); }catch(x){ alert(x.message); } return; }
  const l=calSeen[ask.dataset.mv]; if(!l) return;
  document.querySelectorAll(".mvbox").forEach(b=>b.innerHTML="");
  const ev=ask.closest(".ev"), box=ev&&ev.querySelector(".mvbox"); if(!box) return;
  box.innerHTML=`<form class="mvf"><label for="mvm">Message for your teacher</label><textarea id="mvm" rows="2" maxlength="500" placeholder="e.g. I have a business trip that day. Could we do Thursday instead?"></textarea>
    <div class="two"><div><label for="mvd">New day <span class="small">(optional)</span></label><input type="date" id="mvd" min="${calToday()}"></div>
      <div><label for="mvt">Time <span class="small">(Polish time)</span></label><input type="time" id="mvt" step="300" value="${esc(l.time)}"></div></div>
    <div class="row"><button type="submit" class="sm">Send</button><button type="button" class="ghost sm" id="mvc">Cancel</button></div><p class="err" id="mve" role="alert" hidden></p></form>`;
  $("#mvm").focus();
  $("#mvc").onclick=()=>{ box.innerHTML=""; };
  box.querySelector("form").onsubmit=async ev=>{ ev.preventDefault();
    const b={message:$("#mvm").value,day:$("#mvd").value||null,time:$("#mvd").value?$("#mvt").value:null};
    try{ await api("/my/lessons/"+l.id+"/move-request",{method:"POST",body:JSON.stringify(b)}); calData=null; studentRoute(); }
    catch(x){ $("#mve").textContent=x.message==="write a message or choose a new time"?"Write a message or choose a new day.":x.message; $("#mve").hidden=false; } };
});
/* the private calendar link: subscribe once, moved lessons update by themselves */
async function calFeedPanel(){
  const box=$("#calfeed"); if(!box) return;
  let f; try{ f=await api("/my/calendar/feed"); }catch(e){ return; }
  const draw=(link)=>{
    if(link){ const g="https://calendar.google.com/calendar/r?cid="+encodeURIComponent(link.webcal);
      box.innerHTML=`<h3 style="margin-top:0">Your calendar link</h3><p class="small">Add it once. When your teacher books, moves or cancels a lesson, your phone's calendar updates by itself (it can take a few hours).</p>
        <div class="dl"><a class="btn" href="${esc(link.webcal)}">＋ iPhone, iPad or Mac calendar</a><a class="btn ghostbtn" href="${esc(g)}" target="_blank" rel="noopener">＋ Google Calendar</a><button type="button" class="ghost" id="cfc">Copy link</button></div>
        <p class="small">Keep this link to yourself: anyone who has it can see your lesson times. You can make a new one at any time.</p><p class="small" id="cfm" aria-live="polite"></p>`;
      $("#cfc").onclick=async()=>{ try{ await navigator.clipboard.writeText(link.url); $("#cfm").textContent="Copied."; }catch(e){ $("#cfm").textContent=link.url; } };
      return; }
    box.innerHTML=f.on?`<h3 style="margin-top:0">Your calendar link is on</h3><p class="small">${f.lastUsed?`Your calendar app last checked it on ${esc(new Date(f.lastUsed).toLocaleDateString())}.`:"Your calendar app hasn't checked it yet."} If you've lost it or shared it by mistake, make a new one (the old one stops working).</p>
        <div class="row"><button type="button" class="ghost" id="cfn">Make a new link</button><button type="button" class="link" id="cfo">Turn it off</button></div>`
      :`<h3 style="margin-top:0">Keep your calendar up to date</h3><p class="small">Get a private link to add to your phone's calendar once. Lessons that are booked, moved or cancelled then update by themselves.</p>
        <div class="row"><button type="button" id="cfn">Get my calendar link</button></div>`;
    $("#cfn").onclick=async()=>{ if(f.on&&!confirm("Make a new link? The old one stops working, so remove it from your calendar app.")) return;
      try{ const r=await api("/my/calendar/feed",{method:"POST",body:"{}"}); f.on=true; draw(r); }catch(e){ alert(e.message); } };
    if($("#cfo")) $("#cfo").onclick=async()=>{ if(!confirm("Turn the link off? Your calendar app stops getting your lessons.")) return;
      try{ await api("/my/calendar/feed",{method:"DELETE"}); f.on=false; draw(); }catch(e){ alert(e.message); } };
  };
  draw();
}

/* ---------- student: month or week calendar ---------- */
/* ---------- student: the calendar, one day at a time ----------
   A strip of thin day numbers along the top (swipe it, or swipe the circle), a big red circle for the chosen day
   with the lesson time inside, and the country the phone is in underneath. The day's details follow below. */
const TZ_COUNTRY={"Europe/Warsaw":"Poland","Europe/Bucharest":"Romania","Europe/Chisinau":"Moldova","Europe/Kiev":"Ukraine","Europe/Kyiv":"Ukraine","Europe/London":"United Kingdom",
  "Europe/Dublin":"Ireland","Europe/Berlin":"Germany","Europe/Vienna":"Austria","Europe/Prague":"Czechia","Europe/Bratislava":"Slovakia","Europe/Budapest":"Hungary","Europe/Vilnius":"Lithuania",
  "Europe/Riga":"Latvia","Europe/Tallinn":"Estonia","Europe/Minsk":"Belarus","Europe/Paris":"France","Europe/Brussels":"Belgium","Europe/Amsterdam":"Netherlands","Europe/Luxembourg":"Luxembourg",
  "Europe/Madrid":"Spain","Europe/Lisbon":"Portugal","Europe/Rome":"Italy","Europe/Zurich":"Switzerland","Europe/Copenhagen":"Denmark","Europe/Stockholm":"Sweden","Europe/Oslo":"Norway",
  "Europe/Helsinki":"Finland","Europe/Athens":"Greece","Europe/Sofia":"Bulgaria","Europe/Belgrade":"Serbia","Europe/Zagreb":"Croatia","Europe/Ljubljana":"Slovenia","Europe/Istanbul":"Türkiye",
  "Asia/Tbilisi":"Georgia","Asia/Dubai":"United Arab Emirates","America/New_York":"United States","America/Chicago":"United States","America/Denver":"United States","America/Los_Angeles":"United States",
  "America/Toronto":"Canada","America/Vancouver":"Canada","Australia/Sydney":"Australia","Asia/Tokyo":"Japan","Africa/Nairobi":"Kenya"};
function calCountry(){ const z=Intl.DateTimeFormat().resolvedOptions().timeZone||CAL_TZ; return TZ_COUNTRY[z]||z.split("/").pop().replace(/_/g," "); }
const calMonthOf=day=>day.slice(0,7);
const calShiftMonth=(ym,n)=>{ const x=new Date(ym+"-01T00:00:00Z"); x.setUTCMonth(x.getUTCMonth()+n); return x.toISOString().slice(0,7); };
let calData=null;   // {ym, d (from the API), by}
async function studentCalendar(h){
  studentNav(true); document.body.classList.add("is-cal");
  { const m=h.match(/^calendar\/m(?:\/(\d{4}-\d{2}))?$/); if(m) return studentCalMonth(m[1]||calMonthOf(calToday())); }
  { const y=h.match(/^calendar\/y(?:\/(\d{4}))?$/); if(y) return studentCalYear(y[1]||calToday().slice(0,4)); }
  const t=calToday();
  let day=t; const md=h.match(/^calendar\/(\d{4}-\d{2}-\d{2})$/), mm=h.match(/^calendar\/(\d{4}-\d{2})$/), mw=h.match(/^calendar\/week\/(\d{4}-\d{2}-\d{2})$/);
  if(md) day=md[1]; else if(mw) day=mw[1]; else if(mm) day=mm[1]===calMonthOf(t)?t:mm[1]+"-01";
  const ym=calMonthOf(day);
  if(!calData||calData.ym!==ym||!$("#dcal")){
    app.innerHTML=`<section class="dcal" id="dcal" aria-label="My calendar">${dcViews("day",ym)}
      <div class="dc-month"><a href="#calendar/${calShiftMonth(ym,-1)}-01" aria-label="Previous month">‹</a><span>${esc(calMonthName(ym))}</span><a href="#calendar/${calShiftMonth(ym,1)}-01" aria-label="Next month">›</a></div>
      <div class="dc-strip" id="dcs" role="tablist" aria-label="Days"></div>
      <div class="dc-stage" id="dcst"><span class="dc-line" aria-hidden="true"></span><div class="dc-sun" id="dcsun" aria-live="polite"></div></div>
      <p class="dc-country"><i aria-hidden="true"></i><span>${esc(calCountry())}</span></p>
      <button type="button" class="dc-more" id="dcmore" aria-label="Show this day's details">︿</button>
      <div class="dc-next" id="dcnext"></div>
    </section>
    <section class="dc-details" id="dcd" aria-live="polite"><p class="small">Loading…</p></section>
    <div class="dc-extra"><div class="card" id="calfeed"></div>
      <p class="small">All times are Polish time (Europe/Warsaw). Or <a href="/api/class/my/calendar.ics" download>download all your lessons once</a> (.ics file; moved lessons won't update).</p></div>`;
    calFeedPanel();
    $("#dcmore").onclick=()=>$("#dcd").scrollIntoView({behavior:"smooth",block:"start"});
    /* swipe the circle left or right for the next or previous day */
    let x0=null; const st=$("#dcst");
    st.addEventListener("touchstart",e=>{ x0=e.touches[0].clientX; },{passive:true});
    st.addEventListener("touchend",e=>{ if(x0===null) return; const dx=e.changedTouches[0].clientX-x0; x0=null; if(Math.abs(dx)>50) calGo(calAdd(calData.sel,dx<0?1:-1)); },{passive:true});
    const first=ym+"-01", last=calAdd(calShiftMonth(ym,1)+"-01",-1);
    let d; try{ d=await api(`/my/calendar?from=${first}&to=${last}`); }catch(e){ $("#dcd").innerHTML=`<p class="err">${esc(e.message)}</p>`; return; }
    if(!$("#dcal")) return;
    const by={}; const put=(k,f,v)=>{ (by[k]=by[k]||{lessons:[],hw:[],taught:[]})[f].push(v); };
    d.lessons.forEach(l=>put(l.day,"lessons",l)); d.homework.forEach(x=>put(x.due,"hw",x)); d.taught.forEach(x=>put(x.day,"taught",x));
    calData={ym,d,by,first,last,sel:null};
    const days=[]; for(let x=first; x<=last; x=calAdd(x,1)) days.push(x);
    $("#dcs").innerHTML=days.map(x=>{ const b=by[x], live=b&&b.lessons.some(l=>l.status==="scheduled");
      return `<button type="button" role="tab" class="dc-d${x===d.today?" today":""}${live?" has":""}" data-d="${x}" aria-label="${esc(calLong(x))}${live?", lesson":""}">${x.slice(8)}</button>`; }).join("");
    $("#dcs").querySelectorAll(".dc-d").forEach(b=>b.onclick=()=>calGo(b.dataset.d));
    const n=d.next; $("#dcnext").innerHTML=n?`<button type="button" class="link" data-go="${esc(n.day)}">Next lesson: ${esc(calShort(n.day))}, ${esc(n.time)} →</button>`:"";
    const ng=$("#dcnext [data-go]"); if(ng) ng.onclick=()=>calGo(ng.dataset.go);
  }
  calShow(day);
}
function calGo(day){ history.replaceState(null,"","#calendar/"+day); if(calData&&calMonthOf(day)===calData.ym) calShow(day); else studentCalendar("calendar/"+day); }
function calShow(day){
  if(!calData) return;
  const {by,d}=calData, b=by[day]||{lessons:[],hw:[],taught:[]}; calData.sel=day;
  $("#dcs").querySelectorAll(".dc-d").forEach(x=>{ const on=x.dataset.d===day; x.classList.toggle("on",on); x.setAttribute("aria-selected",on); if(on) x.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"}); });
  const live=b.lessons.filter(l=>l.status==="scheduled"), l=live[0]||b.lessons[0];
  const wd=calFmt(day,{weekday:"long"});
  let inner;
  if(l){ const off=l.status==="cancelled";
    inner=`<span class="dc-k">${off?"Cancelled":day===d.today?"Today":wd}</span><b class="${off?"off":""}">${esc(l.time)}</b><span class="dc-s">English lesson · ${esc((MODE_TXT[l.mode]||"").toLowerCase())}</span>${live.length>1?`<span class="dc-s">+ ${live.length-1} more</span>`:""}`; }
  else if(b.hw.length) inner=`<span class="dc-k">${esc(wd)}</span><b class="sm">Homework due</b><span class="dc-s">${esc(b.hw[0].title||"")}</span>`;
  else if(b.taught.length) inner=`<span class="dc-k">${esc(wd)}</span><b class="sm">✓ Class</b><span class="dc-s">${esc(b.taught[0].title)}</span>`;
  else inner=`<span class="dc-k">${day===d.today?"Today":""}</span><b class="sm">${esc(wd)}</b><span class="dc-s">No lesson</span>`;
  $("#dcsun").innerHTML=inner;
  const items=b.lessons.map(x=>calLessonHtml(x,true)).join("")
    +b.taught.map(x=>`<a class="ev taught" href="#c/${esc(x.id)}">✓ Class taught: <b>${esc(x.title)}</b></a>`).join("")
    +b.hw.map(x=>`<a class="ev hw" href="#hw/${esc(x.id)}">📝 Homework due: <b>${esc(x.title||"")}</b> <span class="small">${esc({todo:"to do",submitted:"handed in",marked:"marked"}[x.status]||"")}</span></a>`).join("");
  $("#dcd").innerHTML=`<h2>${esc(calLong(day))}</h2>${items||'<p class="small">Nothing on this day.</p>'}`;
}
window.addEventListener("hashchange",()=>{ if(!location.hash.startsWith("#calendar")) document.body.classList.remove("is-cal"); });

/* ---------- teacher: every student's lessons, week by week ---------- */
async function teacherCalendar(week){
  const t=calToday(), from=calMonday(week||t), to=calAdd(from,6);
  app.innerHTML=nav("Calendar")+`<h1 class="bighead">Calendar</h1>${tcViews("week",from)}
    <div class="calbar"><a class="btn ghostbtn sm" href="#calendar/${calAdd(from,-7)}" aria-label="Previous week">‹</a>
      <h2 class="calt">${esc(calFmt(from,{day:"numeric",month:"short"}))} – ${esc(calFmt(to,{day:"numeric",month:"short",year:"numeric"}))}</h2>
      <a class="btn ghostbtn sm" href="#calendar/${calAdd(from,7)}" aria-label="Next week">›</a>${from!==calMonday(t)?`<a class="small" href="#calendar">This week</a>`:""}
      <span class="grow"></span><a class="btn" href="#lesson/new">+ Book a lesson</a></div>
    <p class="small" id="wsum">Loading…</p><div id="wk"></div><p class="small">Polish time (Europe/Warsaw). Tap a lesson to move or cancel it.</p>`;
  let d; try{ d=await api(`/calendar?from=${from}&to=${to}`); }catch(e){ $("#wk").innerHTML=`<p class="err">${esc(e.message)}</p>`; return; }
  if(!$("#wk")) return;
  const live=d.lessons.filter(l=>l.status==="scheduled"), mins=live.reduce((n,l)=>n+l.minutes,0);
  $("#wsum").textContent=live.length?`${live.length} lesson${live.length>1?"s":""} this week · ${Math.round(mins/6)/10} hours · ${new Set(live.map(l=>l.studentId)).size} student${new Set(live.map(l=>l.studentId)).size>1?"s":""}`:"No lessons booked this week.";
  const taught=new Set(d.taught.map(x=>x.studentId+"|"+x.day));
  if(d.requests.length) $("#wsum").insertAdjacentHTML("beforebegin",`<div class="card reqs"><h2 style="margin-top:0">Asked to move <span class="badge">${d.requests.length}</span></h2><ul class="list">${d.requests.map(q=>`<li><a href="#lesson/${esc(q.lessonId)}"><span class="grow"><span class="name">${esc(q.student)} · ${esc(calShort(q.day))} ${esc(q.time)}</span>
    <span class="small">${q.wantDay?`Suggests ${esc(calShort(q.wantDay))}${q.wantTime?" "+esc(q.wantTime):""}. `:""}${esc(q.message)}</span></span></a></li>`).join("")}</ul></div>`);
  $("#wk").innerHTML=`<div class="week">${Array.from({length:7},(_,i)=>{ const day=calAdd(from,i), ls=d.lessons.filter(l=>l.day===day), hw=d.homeworkDue[day]||0;
    return `<section class="wday${day===d.today?" today":""}${ls.length?"":" empty"}"><h3><span>${esc(calFmt(day,{weekday:"short"}))}</span> <b>${+day.slice(8)}</b></h3>
      ${ls.map(l=>{ const done=taught.has(l.studentId+"|"+l.day), past=l.day<d.today;
        return `<a class="tl t-${tint(LEVELS_I(l.level))}${l.status==="cancelled"?" off":""}" href="#lesson/${esc(l.id)}">
          <b>${esc(l.time)}</b><span class="tln">${esc(l.student)}</span>
          <span class="small">${l.minutes} min · ${MODE_TXT[l.mode]}${l.status==="cancelled"?" · cancelled":""}${done?" · ✓ taught":past&&l.status==="scheduled"?" · not marked":""}</span>${l.request&&l.request.status==="open"?'<span class="tlq">↻ asks to move</span>':""}</a>`; }).join("")}
      ${hw?`<span class="small hwd">📝 ${hw} homework due</span>`:""}
      ${ls.length?"":'<span class="small none">—</span>'}</section>`; }).join("")}</div>`;
}

/* ---------- teacher: book, move or cancel a lesson ---------- */
async function lessonForm(id,sid){
  let l=null;
  if(id){ try{ l=(await api("/lessons/"+id)).lesson; }catch(e){ app.innerHTML=`<p class="err">${esc(e.message)}</p>`; return; } }
  const st=students.find(s=>s.id===(l?l.studentId:sid));
  const back=l?"#calendar/"+calMonday(l.day):st?"#student/"+st.id:"#calendar";
  const pick=students.filter(s=>s.status!=="archived");
  const lens=[30,45,60,75,90,120]; if(l&&!lens.includes(l.minutes)) lens.push(l.minutes);
  let last={}; try{ last=JSON.parse(localStorage.getItem("psotek-lesson-last")||"{}"); }catch(e){}
  const v={day:l?l.day:calAdd(calToday(),1),time:l?l.time:(last.time||"17:00"),minutes:l?l.minutes:(last.minutes||60),mode:l?l.mode:(last.mode||"online"),place:l?l.place:""};
  app.innerHTML=`<p><a href="${back}">← ${l?"Calendar":st?esc(st.name):"Calendar"}</a></p>
  <form class="card" id="lf" novalidate><h2 style="margin-top:0">${l?`Lesson with ${esc(st?st.name:"student")}`:"Book a lesson"}</h2>
    ${l&&l.status==="cancelled"?`<p class="pill paused" style="display:inline-block">Cancelled</p>${l.note?`<p class="small">Note: ${esc(l.note)}</p>`:""}`:""}
    ${l?"":`<label for="lst">Student</label><select id="lst" required><option value="">Choose…</option>${pick.map(s=>`<option value="${esc(s.id)}" ${st&&st.id===s.id?"selected":""}>${esc(s.name)}${s.level?" · "+esc(s.level):""}</option>`).join("")}</select>`}
    <div class="two"><div><label for="lday">Date</label><input type="date" id="lday" value="${esc(v.day)}" required></div>
      <div><label for="ltime">Time <span class="small">(Polish time)</span></label><input type="time" id="ltime" value="${esc(v.time)}" step="300" required></div></div>
    <label for="lmin">Length</label><select id="lmin">${lens.sort((a,b)=>a-b).map(n=>`<option value="${n}" ${n===v.minutes?"selected":""}>${n} minutes</option>`).join("")}</select>
    <label>Where</label><div class="radios"><label><input type="radio" name="lmode" value="online" ${v.mode==="online"?"checked":""}> Online</label><label><input type="radio" name="lmode" value="in_person" ${v.mode==="in_person"?"checked":""}> In person</label></div>
    <label for="lplace" id="lplacel">${v.mode==="online"?"Meeting link":"Place"} <span class="small">(optional)</span></label>
    <input id="lplace" maxlength="300" value="${esc(v.place)}" autocomplete="off" autocapitalize="none" placeholder="${v.mode==="online"?"https://meet.google.com/…":"e.g. Café Nero, ul. Długa 5"}">
    ${l?"":`<label class="chk"><input type="checkbox" id="lrep"> <span><b>Repeat every week</b><br><span class="small">Same day and time.</span></span></label>
      <div id="lrepw" hidden><label for="lweeks">For how many weeks?</label><input id="lweeks" type="number" inputmode="numeric" min="2" max="52" value="12" style="max-width:120px"></div>`}
    ${l&&l.series?`<fieldset><legend>Change</legend><div class="radios"><label><input type="radio" name="lscope" value="one" checked> Only this lesson</label><label><input type="radio" name="lscope" value="following"> This and the following weeks</label></div></fieldset>`:""}
    <label for="lnote">${l?"Note for the student":"Note for the student"} <span class="small">(optional${l?", e.g. why it moved":""}; the student sees it)</span></label><input id="lnote" maxlength="500" value="${esc(l&&l.status!=="cancelled"?l.note:"")}">
    <div class="row"><button type="submit" id="lsave">${l?"Save changes":"Book"}</button>
      ${l&&l.status==="scheduled"?'<button type="button" class="ghost" id="lcancel">Cancel lesson…</button>':""}
      ${l&&l.status==="cancelled"?'<button type="button" class="ghost" id="lrestore">Undo cancel</button>':""}
      ${l?'<button type="button" class="link" id="lrm">Remove (booked by mistake)</button>':""}</div>
    ${l&&st?`<p class="small"><a href="#student/${esc(st.id)}">Open ${esc(st.name)}'s page</a></p>`:""}
    <p class="err" id="lerr" role="alert" hidden></p><div id="lwarn"></div></form>`;
  if(l&&st) $("#lf").insertAdjacentHTML("beforebegin",'<div class="card" id="ltaught" hidden style="margin-bottom:12px"></div>');
  if(l&&l.request&&l.request.status==="open"){ const q=l.request;
    $("#lf h2").insertAdjacentHTML("afterend",`<div class="next warn" id="lreq"><b>${esc(st?st.name:"The student")} asks to move this lesson.</b>
      ${q.message?`<p style="margin:6px 0;white-space:pre-wrap">“${esc(q.message)}”</p>`:""}${q.wantDay?`<p class="small" style="margin:4px 0">Suggests: <b>${esc(calLong(q.wantDay))}${q.wantTime?" at "+esc(q.wantTime):""}</b></p>`:""}
      <div class="row">${q.wantDay?'<button type="button" class="sm" id="quse">Use this time</button>':""}<button type="button" class="ghost sm" id="qno">Say no…</button></div></div>`);
    if($("#quse")) $("#quse").onclick=()=>{ $("#lday").value=q.wantDay; if(q.wantTime) $("#ltime").value=q.wantTime; const one=document.querySelector("input[name=lscope][value=one]"); if(one) one.checked=true;
      $("#lnote").value=""; $("#lsave").textContent="Move the lesson"; $("#lsave").scrollIntoView({block:"center"}); $("#lsave").focus(); };
    $("#qno").onclick=async()=>{ const note=prompt("Say no to moving this lesson. A note for the student (optional):",""); if(note===null) return;
      try{ await api("/lessons/"+l.id+"/decline",{method:"POST",body:JSON.stringify({note})}); lessonForm(l.id); }catch(x){ $("#lerr").textContent=x.message; $("#lerr").hidden=false; } };
  }
  if(l&&st&&l.status==="scheduled"&&l.day<=calToday()) lessonTaught(l,st);
  const err=t=>{ $("#lerr").textContent=t; $("#lerr").hidden=!t; };
  const modeEl=()=>document.querySelector("input[name=lmode]:checked").value;
  document.querySelectorAll("input[name=lmode]").forEach(r=>r.onchange=()=>{ const on=modeEl()==="online";
    $("#lplacel").firstChild.textContent=on?"Meeting link ":"Place "; $("#lplace").placeholder=on?"https://meet.google.com/…":"e.g. Café Nero, ul. Długa 5"; });
  if($("#lrep")) $("#lrep").onchange=()=>{ $("#lrepw").hidden=!$("#lrep").checked; };
  const scope=()=>{ const r=document.querySelector("input[name=lscope]:checked"); return r?r.value:"one"; };
  const done=(r,day)=>{ const c=r.clashes||[];
    if(!c.length){ location.hash="calendar/"+calMonday(day); return; }
    $("#lwarn").innerHTML=`<div class="next warn"><b>Saved, but it overlaps with:</b><ul>${c.map(x=>`<li>${esc(calShort(x.day))} ${esc(x.time)} · ${esc(x.student)}</li>`).join("")}</ul>
      <div class="row"><a class="btn" href="#calendar/${calMonday(day)}">OK, go to the calendar</a></div></div>`; };
  $("#lf").onsubmit=async e=>{ e.preventDefault(); err("");
    const b={day:$("#lday").value,time:$("#ltime").value,minutes:+$("#lmin").value,mode:modeEl(),place:$("#lplace").value,note:$("#lnote").value};
    if(!l&&!$("#lst").value) return err("Choose a student.");
    if(!b.day||!b.time) return err("Choose a date and a time.");
    if(!l&&$("#lrep").checked) b.repeatWeeks=+$("#lweeks").value;
    $("#lsave").disabled=true;
    try{ try{ localStorage.setItem("psotek-lesson-last",JSON.stringify({time:b.time,minutes:b.minutes,mode:b.mode})); }catch(x){}
      const r=l?await api("/lessons/"+l.id,{method:"PATCH",body:JSON.stringify({...b,scope:scope()})})
        :await api("/students/"+$("#lst").value+"/lessons",{method:"POST",body:JSON.stringify(b)});
      done(r,b.day); }
    catch(x){ err(x.message); } $("#lsave").disabled=false; };
  if($("#lcancel")) $("#lcancel").onclick=async()=>{
    const many=scope()==="following";
    const note=prompt(`Cancel ${many?"this and the following lessons":"this lesson"}? Add a note for the student (optional), e.g. "I'm ill, sorry. We'll catch up next week."`,$("#lnote").value||"");
    if(note===null) return;
    try{ await api("/lessons/"+l.id+"/cancel",{method:"POST",body:JSON.stringify({note,scope:scope()})}); location.hash="calendar/"+calMonday(l.day); }catch(x){ err(x.message); } };
  if($("#lrestore")) $("#lrestore").onclick=async()=>{ try{ await api("/lessons/"+l.id+"/restore",{method:"POST",body:"{}"}); lessonForm(l.id); }catch(x){ err(x.message); } };
  if($("#lrm")) $("#lrm").onclick=async()=>{ const many=scope()==="following";
    if(!confirm(`Remove ${many?"this and the following lessons":"this lesson"} completely? Use this only for a booking made by mistake. To call off a real lesson, use "Cancel lesson" so the student sees it.`)) return;
    try{ await api("/lessons/"+l.id+"?scope="+scope(),{method:"DELETE"}); location.hash="calendar/"+calMonday(l.day); }catch(x){ err(x.message); } };
}
/* teacher: after a lesson, one tap marks the class taught (the next one in the course is chosen) and offers homework */
async function lessonTaught(l,st){
  const box=$("#ltaught"); if(!box) return;
  let items; try{ items=(await api("/students/"+st.id+"/course")).course; }catch(e){ return; }
  if(!$("#ltaught")) return;
  const done=items.filter(c=>c.taught.some(t=>t.date===l.day));
  box.hidden=false;
  if(done.length){ box.innerHTML=`<h2 style="margin-top:0">Taught</h2><p>✓ ${done.map(c=>`<a href="#present/${esc(c.id)}">${esc(c.title)}</a>`).join(", ")} on ${esc(calShort(l.day))}.</p>`; return; }
  const open=items.filter(c=>!c.skipped&&!c.taught.length), rest=items.filter(c=>!open.includes(c));
  if(!items.length){ box.innerHTML=`<h2 style="margin-top:0">Taught</h2><p class="small">${esc(st.name)} has no classes in their course yet.</p>`; return; }
  box.innerHTML=`<h2 style="margin-top:0">How did it go?</h2><p class="small" style="margin-top:0">Mark the class you taught in this lesson. ${esc(st.name)} sees it in their Classes, and you can give homework straight away.</p>
    <label for="ltc">Class</label><select id="ltc">${open.map(c=>`<option value="${esc(c.id)}">${esc(c.title)}</option>`).join("")}${rest.length?`<optgroup label="Already taught or skipped">${rest.map(c=>`<option value="${esc(c.id)}">${esc(c.title)}</option>`).join("")}</optgroup>`:""}</select>
    <div class="row"><button type="button" id="ltgo">Taught ✓</button></div><p class="small" id="ltm" aria-live="polite"></p>`;
  $("#ltgo").onclick=async()=>{ const id=$("#ltc").value, c=items.find(x=>x.id===id); $("#ltgo").disabled=true;
    try{ await api("/students/"+st.id+"/taught",{method:"POST",body:JSON.stringify({classId:id,date:l.day})});
      box.innerHTML=`<h2 style="margin-top:0">Taught</h2><p>✓ <b>${esc(c.title)}</b> on ${esc(calShort(l.day))}. ${esc(st.name)} can see it now.</p><p class="small" id="ltm" aria-live="polite"></p>`;
      hwPanel(box,st,id,c.title,extra=>{ if($("#ltm")) $("#ltm").textContent=extra||""; }); }
    catch(e){ $("#ltgo").disabled=false; $("#ltm").textContent=e.message; } };
}
/* teacher: the lessons box on a student's page */
async function studentLessonsPanel(s){
  const box=$("#slessons"); if(!box) return;
  let r; try{ r=(await api("/students/"+s.id+"/lessons")).lessons; }catch(e){ box.innerHTML=`<p class="err">${esc(e.message)}</p>`; return; }
  const t=calToday(), up=r.filter(l=>l.day>=t), past=r.filter(l=>l.day<t).reverse().slice(0,3);
  const li=l=>`<li><a href="#lesson/${esc(l.id)}"><span class="grow"><span class="name">${esc(calShort(l.day))} · ${esc(l.time)}</span>
    <span class="small">${l.minutes} min · ${MODE_TXT[l.mode]}${l.series?" · weekly":""}${l.status==="cancelled"?" · cancelled":""}${l.request&&l.request.status==="open"?" · ↻ asks to move":""}</span></span></a></li>`;
  box.innerHTML=`<h2 style="margin-top:0">Lessons</h2>
    ${up.length?`<ul class="list">${up.slice(0,6).map(li).join("")}</ul>${up.length>6?`<p class="small">and ${up.length-6} more in the <a href="#calendar">calendar</a></p>`:""}`:'<p class="small">No lessons booked.</p>'}
    ${past.length?`<details><summary class="small">Recent lessons</summary><ul class="list">${past.map(li).join("")}</ul></details>`:""}
    ${s.status!=="archived"?`<div class="row"><a class="btn" href="#lesson/new/${esc(s.id)}">+ Book a lesson</a></div>`:""}`;
}

/* ---------- month and year views (student: same quiet style as the day view; teacher: same cards as the week) ---------- */
const CAL_WD=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const calDays=ym=>{ const first=ym+"-01", last=calAdd(calShiftMonth(ym,1)+"-01",-1), lead=(new Date(first+"T00:00:00Z").getUTCDay()+6)%7, out=[];
  for(let i=0;i<lead;i++) out.push(null); for(let x=first;x<=last;x=calAdd(x,1)) out.push(x); return {first,last,cells:out}; };
const calMonthsOf=y=>Array.from({length:12},(_,i)=>y+"-"+String(i+1).padStart(2,"0"));
/* the Day / Month / Year switch */
function dcViews(cur,ym){
  const y=(ym||calToday()).slice(0,4), v=[["day","Day","#calendar"+(ym&&ym!==calMonthOf(calToday())?"/"+ym+"-01":"")],["month","Month","#calendar/m/"+(ym||calMonthOf(calToday()))],["year","Year","#calendar/y/"+y]];
  return `<nav class="dc-views" aria-label="Calendar view">${v.map(([k,l,href])=>`<a href="${href}"${k===cur?' aria-current="page"':""}>${l}</a>`).join("")}</nav>`;
}
function tcViews(cur,day){
  const d=day||calToday(), v=[["week","Week","#calendar/"+calMonday(d)],["month","Month","#calendar/m/"+calMonthOf(d)],["year","Year","#calendar/y/"+d.slice(0,4)]];
  return `<div class="tabs calviews" role="group" aria-label="Calendar view">${v.map(([k,l,href])=>`<a class="btn ${k===cur?"":"ghostbtn"} sm" href="${href}"${k===cur?' aria-current="page"':""}>${l}</a>`).join("")}</div>`;
}
/* student: one month */
async function studentCalMonth(ym){
  const t=calToday(), {first,last,cells}=calDays(ym);
  app.innerHTML=`<section class="dcal" aria-label="My calendar, ${esc(calMonthName(ym))}">${dcViews("month",ym)}
      <div class="dc-month"><a href="#calendar/m/${calShiftMonth(ym,-1)}" aria-label="Previous month">‹</a><span>${esc(calMonthName(ym))}</span><a href="#calendar/m/${calShiftMonth(ym,1)}" aria-label="Next month">›</a></div>
      <div class="dc-grid" id="dcg"><p class="small">Loading…</p></div>
      <p class="dc-key"><span><i class="k1"></i>Lesson</span><span><i class="k2"></i>Class you came to</span><span><i class="k3"></i>Homework due</span></p></section>
    <section class="dc-details" id="dcd" aria-live="polite"></section>`;
  let d; try{ d=await api(`/my/calendar?from=${first}&to=${last}`); }catch(e){ $("#dcg").innerHTML=`<p class="err">${esc(e.message)}</p>`; return; }
  if(!$("#dcg")) return;
  const les={}, att=new Set([...(d.attended||[]),...d.taught.map(x=>x.day)]), hw=new Set(d.homework.map(x=>x.due));
  d.lessons.forEach(l=>{ (les[l.day]=les[l.day]||[]).push(l); });
  $("#dcg").innerHTML=CAL_WD.map(w=>`<span class="dc-wd">${w.slice(0,1)}</span>`).join("")+cells.map(x=>{ if(!x) return "<span></span>";
    const live=(les[x]||[]).filter(l=>l.status==="scheduled"), cls=[x===t?"today":"",live.length?"has":"",att.has(x)?"att":"",hw.has(x)?"hw":""].filter(Boolean).join(" ");
    return `<a class="dc-c ${cls}" href="#calendar/${x}" aria-label="${esc(calLong(x))}${live.length?", lesson at "+esc(live[0].time):att.has(x)?", class":""}"><b>${+x.slice(8)}</b>${live.length?`<small>${esc(live[0].time)}</small>`:""}</a>`; }).join("");
  const n=d.lessons.filter(l=>l.status==="scheduled").length, a=att.size;
  $("#dcd").innerHTML=`<h2>${esc(calMonthName(ym))}</h2><p class="dc-sum">${n?`${n} lesson${n>1?"s":""} booked`:"No lessons booked"}${a?` · ${a} class${a>1?"es":""} you came to`:""}</p>`;
}
/* student: the whole year, twelve small months */
async function studentCalYear(y){
  const t=calToday();
  app.innerHTML=`<section class="dcal" aria-label="My calendar, ${esc(y)}">${dcViews("year",y+"-01")}
      <div class="dc-month"><a href="#calendar/y/${+y-1}" aria-label="Previous year">‹</a><span>${esc(y)}</span><a href="#calendar/y/${+y+1}" aria-label="Next year">›</a></div>
      <div class="dc-year" id="dcy"><p class="small">Loading…</p></div>
      <p class="dc-key"><span><i class="k1"></i>Lesson</span><span><i class="k2"></i>Class you came to</span></p></section>
    <section class="dc-details" id="dcd" aria-live="polite"></section>`;
  let d; try{ d=await api(`/my/calendar?from=${y}-01-01&to=${y}-12-31`); }catch(e){ $("#dcy").innerHTML=`<p class="err">${esc(e.message)}</p>`; return; }
  if(!$("#dcy")) return;
  const les=new Set(d.lessons.filter(l=>l.status==="scheduled").map(l=>l.day)), att=new Set([...(d.attended||[]),...d.taught.map(x=>x.day)]);
  $("#dcy").innerHTML=calMonthsOf(y).map(ym=>{ const {cells}=calDays(ym), n=cells.filter(x=>x&&(att.has(x)||les.has(x))).length;
    return `<a class="dc-ym" href="#calendar/m/${ym}"><span class="dc-ymn">${esc(calFmt(ym+"-01",{month:"long"}))}${n?` <small>${n}</small>`:""}</span><span class="dc-mini">${cells.map(x=>x?`<i class="${[x===t?"today":"",les.has(x)?"has":"",att.has(x)?"att":""].filter(Boolean).join(" ")}">${+x.slice(8)}</i>`:"<i></i>").join("")}</span></a>`; }).join("");
  const a=att.size, n=les.size;
  $("#dcd").innerHTML=`<h2>${esc(y)}</h2><p class="dc-sum">${a?`${a} class${a>1?"es":""} you came to`:"No classes recorded yet"}${n?` · ${n} lesson${n>1?"s":""} booked`:""}</p>`;
}
/* teacher: one month, every student */
async function teacherCalMonth(ym){
  const t=calToday(), {first,last,cells}=calDays(ym);
  app.innerHTML=nav("Calendar")+`<h1 class="bighead">Calendar</h1>${tcViews("month",ym+"-01")}
    <div class="calbar"><a class="btn ghostbtn sm" href="#calendar/m/${calShiftMonth(ym,-1)}" aria-label="Previous month">‹</a>
      <h2 class="calt">${esc(calMonthName(ym))}</h2>
      <a class="btn ghostbtn sm" href="#calendar/m/${calShiftMonth(ym,1)}" aria-label="Next month">›</a>${ym!==calMonthOf(t)?`<a class="small" href="#calendar/m">This month</a>`:""}
      <span class="grow"></span><a class="btn" href="#lesson/new">+ Book a lesson</a></div>
    <p class="small" id="wsum">Loading…</p><div id="mg"></div><p class="small">Polish time (Europe/Warsaw). Tap a lesson to move or cancel it, or a day number to open its week.</p>`;
  let d; try{ d=await api(`/calendar?from=${first}&to=${last}`); }catch(e){ $("#mg").innerHTML=`<p class="err">${esc(e.message)}</p>`; return; }
  if(!$("#mg")) return;
  const live=d.lessons.filter(l=>l.status==="scheduled"), mins=live.reduce((n,l)=>n+l.minutes,0);
  const lessonDay=new Set(d.lessons.map(l=>l.studentId+"|"+l.day)), extra=(d.attended||[]).filter(a=>!lessonDay.has(a.studentId+"|"+a.day));
  const came=new Set((d.attended||[]).map(a=>a.studentId+"|"+a.day));
  $("#wsum").textContent=(live.length?`${live.length} lesson${live.length>1?"s":""} · ${Math.round(mins/6)/10} hours`:"No lessons booked")+((d.attended||[]).length?` · ${(d.attended||[]).length} marked present in the register`:"");
  $("#mg").innerHTML=`<div class="tmonth">${CAL_WD.map(w=>`<span class="tmw">${w}</span>`).join("")}${cells.map(x=>{ if(!x) return '<span class="tmc out"></span>';
    const ls=d.lessons.filter(l=>l.day===x), ex=extra.filter(a=>a.day===x), hw=d.homeworkDue[x]||0;
    return `<section class="tmc${x===d.today?" today":""}"><a class="tmn" href="#calendar/${calMonday(x)}" aria-label="Week of ${esc(calLong(x))}">${+x.slice(8)}</a>
      ${ls.map(l=>`<a class="tl tm t-${tint(LEVELS_I(l.level))}${l.status==="cancelled"?" off":""}" href="#lesson/${esc(l.id)}" title="${esc(l.time+" · "+l.student+(came.has(l.studentId+"|"+l.day)?" · present":""))}"><b>${esc(l.time)}</b><span class="tln">${esc(l.student)}</span>${came.has(l.studentId+"|"+l.day)?'<span class="tmok" aria-label="present">✓</span>':""}</a>`).join("")}
      ${ex.map(a=>`<a class="tl tm att t-${tint(LEVELS_I(a.level))}" href="#student/${esc(a.studentId)}" title="${esc(a.student)} · present"><span class="tln">✓ ${esc(a.student)}</span></a>`).join("")}
      ${hw?`<span class="small hwd">📝 ${hw}</span>`:""}</section>`; }).join("")}</div>`;
}
/* teacher: the year at a glance; tap a month to open it */
async function teacherCalYear(y){
  const t=calToday();
  app.innerHTML=nav("Calendar")+`<h1 class="bighead">Calendar</h1>${tcViews("year",y+"-01-01")}
    <div class="calbar"><a class="btn ghostbtn sm" href="#calendar/y/${+y-1}" aria-label="Previous year">‹</a>
      <h2 class="calt">${esc(y)}</h2>
      <a class="btn ghostbtn sm" href="#calendar/y/${+y+1}" aria-label="Next year">›</a>${y!==t.slice(0,4)?`<a class="small" href="#calendar/y">This year</a>`:""}
      <span class="grow"></span><a class="btn" href="#lesson/new">+ Book a lesson</a></div>
    <p class="small" id="wsum">Loading…</p><div id="yg"></div>`;
  let d; try{ d=await api(`/calendar?from=${y}-01-01&to=${y}-12-31`); }catch(e){ $("#yg").innerHTML=`<p class="err">${esc(e.message)}</p>`; return; }
  if(!$("#yg")) return;
  const per={}; const add=(day,k)=>{ (per[day]=per[day]||{l:0,a:0})[k]++; };
  d.lessons.filter(l=>l.status==="scheduled").forEach(l=>add(l.day,"l"));
  const seen=new Set(); (d.attended||[]).forEach(a=>{ add(a.day,"a"); seen.add(a.studentId+"|"+a.day); });
  const live=d.lessons.filter(l=>l.status==="scheduled").length;
  $("#wsum").textContent=`${live} lesson${live===1?"":"s"} booked · ${seen.size} marked present in the register`;
  $("#yg").innerHTML=`<div class="tyear">${calMonthsOf(y).map((ym,i)=>{ const {cells}=calDays(ym);
    const n=cells.filter(Boolean).reduce((k,x)=>k+((per[x]||{}).l||0),0), a=cells.filter(Boolean).reduce((k,x)=>k+((per[x]||{}).a||0),0);
    return `<a class="tym t-${tint(i)}" href="#calendar/m/${ym}"><span class="tymh"><b>${esc(calFmt(ym+"-01",{month:"long"}))}</b><span class="small">${n?n+" lessons":""}${n&&a?" · ":""}${a?a+" present":""}</span></span>
      <span class="tymg">${CAL_WD.map(w=>`<i class="w">${w[0]}</i>`).join("")}${cells.map(x=>{ if(!x) return "<i></i>"; const p=per[x]||{};
        return `<i class="${[x===t?"today":"",p.l?"has":"",p.a?"att":""].filter(Boolean).join(" ")}" title="${esc(calShort(x))}${p.l?" · "+p.l+" lesson"+(p.l>1?"s":""):""}${p.a?" · "+p.a+" present":""}">${+x.slice(8)}</i>`; }).join("")}</span></a>`; }).join("")}</div>`;
}
