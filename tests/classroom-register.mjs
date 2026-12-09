/* Psotek Classroom: syllabus ring, register and monthly review tests (who may see what, marking, counts, sharing).
   Run on a fresh local database against:  npx wrangler dev --local --var DEV_FAKE:1 */
const B="http://localhost:8787/api/class";
let fails=0; const ok=(c,m)=>{ console.log((c?"PASS ":"FAIL ")+m); if(!c) fails++; };
async function call(path,{method="GET",body,ck}={}){
  const h={"x-psotek":"1","content-type":"application/json"}; if(ck) h.cookie=ck;
  const r=await fetch(B+path,{method,headers:h,body:body?JSON.stringify(body):undefined});
  const sc=r.headers.get("set-cookie"); let d={}; try{ d=await r.json(); }catch{}
  return {s:r.status,d,ck:sc?sc.split(";")[0]:null};
}
const wday=n=>{ const d=new Date(new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Warsaw"}).format(new Date())+"T00:00:00Z"); d.setUTCDate(d.getUTCDate()+n); return d.toISOString().slice(0,10); };
const today=wday(0), month=today.slice(0,7);
const tck=(await call("/login",{method:"POST",body:{credential:"fake:mikekahuhu@gmail.com:M"}})).ck;
const A=(await call("/students",{method:"POST",ck:tck,body:{name:"Ola Nowak",email:"ola@example.com",level:"B2"}})).d.student;
const Bs=(await call("/students",{method:"POST",ck:tck,body:{name:"Radu",email:"radu@example.com",level:"B2"}})).d.student;
const a=(await call("/login",{method:"POST",body:{credential:"fake:ola@example.com:O"}})).ck;
const b=(await call("/login",{method:"POST",body:{credential:"fake:radu@example.com:R"}})).ck;

// --- the syllabus ring: only the student's own course and taught classes ---
const c1=(await call("/classes",{method:"POST",ck:tck,body:{title:"Sleep and work",topic:"Health",level:"B2",content:{goals:["talk about sleep"],warmup:["Q?"],vocab:[{word:"nap",meaning:"short sleep",example:""}]},
  shortTask:{instructions:"Gaps",questions:["A ___ is short."],answers:["nap"]}}})).d.class;
const c2=(await call("/classes",{method:"POST",ck:tck,body:{title:"Money talks",level:"B2",content:{slidesText:"=== TODAY | Goals\n1) save money\n\n=== WARM-UP | Talk\n- Do you save?\n\n=== EXERCISE 1 | Gaps\n? Fill\n1. I ___ money. = save"}}})).d.class;
const ex=(await call("/classes",{method:"POST",ck:tck,body:{title:"Radu's private class",studentId:Bs.id}})).d.class;
let r=await call("/my/syllabus",{ck:a});
ok(r.s===200&&r.d.classes.length===2&&r.d.classes.map(c=>c.title).join()==="Sleep and work,Money talks","student sees their own course, in order");
ok(!r.d.classes.some(c=>c.title===ex.title),"another student's extra class is not shown");
ok(r.d.classes[0].status==="next"&&r.d.classes[1].status==="later","first untaught class is 'next'");
ok(r.d.classes[0].goals[0]==="talk about sleep"&&r.d.classes[1].goals[0]==="save money","goals from the form or from the Today slide");
ok(r.d.classes[1].units.some(u=>u.name==="Exercises"&&u.exercises===1),"units from the slides, with exercise counts");
ok(!JSON.stringify(r.d).includes('"nap"')||!JSON.stringify(r.d).includes("answers"),"no answer keys in the syllabus");
ok(!JSON.stringify(r.d).includes("= save")&&!JSON.stringify(r.d).includes("slidesText"),"no slide text or answers in the syllabus");
const rb=await call("/my/syllabus",{ck:b});
ok(rb.d.classes.some(c=>c.title===ex.title),"the extra class is in its own student's ring");
await call("/students/"+A.id+"/taught",{method:"POST",ck:tck,body:{classId:c1.id,date:wday(-1)}});
r=await call("/my/syllabus",{ck:a});
ok(r.d.classes[0].status==="done"&&r.d.classes[0].taughtId&&r.d.classes[0].date===wday(-1)&&r.d.classes[1].status==="next","taught class is done, with its link and date");

// --- the register: teacher only ---
ok((await call("/register?day="+today,{ck:a})).s===403,"a student can't open the register");
ok((await call(`/register/${A.id}/${today}`,{method:"PUT",ck:a,body:{presence:"present"}})).s===403,"a student can't mark themselves");
ok((await call(`/register/month?month=${month}`,{ck:a})).s===403,"a student can't see the month");
ok((await call(`/students/${Bs.id}/review/${month}`,{ck:a})).s===403,"a student can't open another student's review");
const L=(await call("/students/"+A.id+"/lessons",{method:"POST",ck:tck,body:{day:today,time:"06:00",minutes:60}})).d.lessons[0];
await call("/students/"+Bs.id+"/lessons",{method:"POST",ck:tck,body:{day:today,time:"07:00",minutes:60}});
r=await call("/register?day="+today,{ck:tck});
ok(r.s===200&&r.d.rows.length===2&&r.d.rows[0].name==="Ola Nowak"&&r.d.rows[0].lessonId===L.id&&r.d.rows[0].presence===null,"the day lists the booked lessons, unmarked");
ok((await call(`/register/${A.id}/${today}`,{method:"PUT",ck:tck,body:{presence:"asleep"}})).s===400,"unknown presence refused");
ok((await call(`/register/${A.id}/${wday(5)}`,{method:"PUT",ck:tck,body:{presence:"present"}})).s===400,"a future day can't be marked");
ok((await call(`/register/${A.id}/2026-02-30`,{method:"PUT",ck:tck,body:{presence:"present"}})).s===400,"bad date refused");
r=await call(`/register/${A.id}/${today}`,{method:"PUT",ck:tck,body:{presence:"late",hwGiven:true,note:"Tired today",lessonId:L.id}});
ok(r.s===200&&r.d.mark.presence==="late"&&r.d.mark.hwGiven&&r.d.mark.note==="Tired today","teacher marks late + homework given + note");
r=await call(`/register/${today}/all-present`,{method:"POST",ck:tck,body:{}});
r=await call("/register?day="+today,{ck:tck});
ok(r.d.rows.find(x=>x.studentId===A.id).presence==="late"&&r.d.rows.find(x=>x.studentId===Bs.id).presence==="present","'all present' fills only the unmarked ones");
await call(`/register/${Bs.id}/${today}`,{method:"PUT",ck:tck,body:{presence:null}});
r=await call("/register?day="+today,{ck:tck});
ok(r.d.rows.find(x=>x.studentId===Bs.id).presence===null,"a mark can be taken off");
// homework given in the Classroom counts by itself
await call("/students/"+A.id+"/homework",{method:"POST",ck:tck,body:{classId:c1.id,kinds:["short"],due:wday(3)}});
r=await call("/register?day="+today,{ck:tck});
ok(r.d.rows.find(x=>x.studentId===A.id).autoGiven===1,"homework given in the Classroom today is ticked by itself");

// --- the month ---
r=await call(`/register/month?month=${month}`,{ck:tck});
const mA=r.d.students.find(s=>s.id===A.id);
ok(r.s===200&&mA.counts.late===1&&mA.counts.lessons===1&&mA.counts.attendance===100&&mA.counts.hwGiven===1,"month: counts for each student");
ok(!JSON.stringify(r.d).includes("Tired today"),"month overview has no notes");

// --- the review ---
r=await call(`/students/${A.id}/review/${month}`,{ck:tck});
ok(r.s===200&&r.d.review===null&&r.d.summary.days.some(d=>d.note==="Tired today"),"teacher sees the month with notes, no review yet");
ok((await call(`/students/${A.id}/review/${month}`,{method:"PUT",ck:tck,body:{ratings:{speaking:9}}})).s===400,"rating outside 1–5 refused");
ok((await call(`/students/${A.id}/review/${month}`,{method:"PUT",ck:tck,body:{share:true}})).s===400,"an empty review can't be shared");
r=await call(`/students/${A.id}/review/${month}`,{method:"PUT",ck:tck,body:{ratings:{speaking:4,effort:5},wentWell:"Good stories",workOn:"Past simple",privateNote:"Company pays until June",share:false}});
ok(r.s===200&&r.d.review.shared===null&&r.d.review.privateNote==="Company pays until June","draft saved");
ok((await call("/my/reviews",{ck:a})).d.reviews.length===0,"a draft isn't shown to the student");
r=await call(`/students/${A.id}/review/${month}`,{method:"PUT",ck:tck,body:{ratings:{speaking:4,effort:5},wentWell:"Good stories",workOn:"Past simple",privateNote:"Company pays until June",share:true}});
ok(r.d.review.shared>0,"shared");
r=await call("/my/reviews",{ck:a});
const txt=JSON.stringify(r.d);
ok(r.d.reviews.length===1&&r.d.reviews[0].wentWell==="Good stories"&&r.d.reviews[0].ratings.speaking===4,"student sees the shared review");
ok(!txt.includes("Company pays")&&!txt.includes("privateNote")&&!txt.includes("Tired today"),"student never sees the private note or register notes");
ok((await call("/my/reviews",{ck:b})).d.reviews.length===0,"another student sees nothing");
await call(`/students/${A.id}/review/${month}`,{method:"PUT",ck:tck,body:{wentWell:"Good stories",share:false}});
ok((await call("/my/reviews",{ck:a})).d.reviews.length===0,"hiding it again works");
console.log(fails?`\n${fails} FAILED`:"\nALL PASSED"); process.exit(fails?1:0);
