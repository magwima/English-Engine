/* Psotek Classroom stage 8 tests: the progress report.
   Run like tests/classroom-access.mjs (local server with DEV_FAKE=1), after the earlier stage tests. */
const B="http://localhost:8787/api/class";
let fails=0; const ok=(c,m)=>{ console.log((c?"PASS ":"FAIL ")+m); if(!c) fails++; };
async function call(path,{method="GET",body,ck,form}={}){
  const h={"x-psotek":"1"}; if(!form) h["content-type"]="application/json"; if(ck) h.cookie=ck;
  const r=await fetch(B+path,{method,headers:h,body:form||(body?JSON.stringify(body):undefined)});
  const sc=r.headers.get("set-cookie"); let d={}; try{ d=await r.json(); }catch{}
  return {s:r.status,d,ck:sc?sc.split(";")[0]:null};
}
const iso=d=>d.toISOString().slice(0,10), day=n=>{ const d=new Date(); d.setUTCDate(d.getUTCDate()+n); return iso(d); };
const tck=(await call("/login",{method:"POST",body:{credential:"fake:mikekahuhu@gmail.com:M"}})).ck;
const A=(await call("/students",{method:"POST",ck:tck,body:{name:"Ewa",email:"ewa@example.com",level:"B2",goal:"Job interviews in English",payer:"company",company:"Acme Sp. z o.o.",notes:"PRIVATE NOTE"}})).d.student;
const Bs=(await call("/students",{method:"POST",ck:tck,body:{name:"Andrei",email:"andrei@example.com",level:"B2"}})).d.student;
const mk=async t=>(await call("/classes",{method:"POST",ck:tck,body:{title:t,level:"B2",shortTask:{questions:["a ___ b"]},speakingTask:{questions:["Talk."]}}})).d.class;
const c1=await mk("Small talk"), c2=await mk("Negotiating"), c3=await mk("Presentations");
await call("/students/"+A.id+"/taught",{method:"POST",ck:tck,body:{classId:c1.id,date:day(-20)}});
await call("/students/"+A.id+"/taught",{method:"POST",ck:tck,body:{classId:c2.id,date:day(-10)}});
await call("/students/"+A.id+"/taught",{method:"POST",ck:tck,body:{classId:c3.id,date:day(-200)}});   // outside the range
await call("/students/"+Bs.id+"/taught",{method:"POST",ck:tck,body:{classId:c1.id,date:day(-5)}});
const give=async(st,c,kinds,due)=>(await call("/students/"+st+"/homework",{method:"POST",ck:tck,body:{classId:c,kinds,due}})).d.homework;
const [h1,h2]=await give(A.id,c1.id,["short","speaking"],day(1));   // handed in on time
const [h3]=await give(A.id,c2.id,["short"],day(-3));                 // due 3 days ago, handed in now = late
const [h4]=await give(A.id,c2.id,["speaking"],day(-2));              // missed
await give(Bs.id,c1.id,["short"],day(1));
const a=await call("/login",{method:"POST",body:{credential:"fake:ewa@example.com:E"}});
const fd=(o,audio)=>{ const f=new FormData(); f.append("answers",JSON.stringify(o)); if(audio) f.append("audio0",new Blob([new Uint8Array(200)],{type:"audio/webm"}),"a.webm"); return f; };
await call("/my/homework/"+h1.id+"/submit",{method:"POST",ck:a.ck,form:fd({answers:["x"]})});
await call("/my/homework/"+h2.id+"/submit",{method:"POST",ck:a.ck,form:fd({},true)});
await call("/my/homework/"+h3.id+"/submit",{method:"POST",ck:a.ck,form:fd({answers:["y"]})});
await call("/homework/"+h1.id+"/mark",{method:"POST",ck:tck,body:{score:90,verdict:"well_done",comment:"Excellent!"}});
await call("/homework/"+h2.id+"/mark",{method:"POST",ck:tck,body:{score:70,comment:"Watch the 'th' sound."}});
await call("/homework/"+h3.id+"/mark",{method:"POST",ck:tck,body:{verdict:"try_again"}});
const from=day(-30), to=day(5);
let r=await call(`/students/${A.id}/report?from=${from}&to=${to}`,{ck:tck});
ok(r.s===200,"teacher gets Ewa's report");
const R=r.d.report||{};
ok(R.student?.name==="Ewa"&&R.student.level==="B2"&&R.student.company==="Acme Sp. z o.o."&&R.student.goal,"report header: name, level, goal, company");
ok(!JSON.stringify(R).includes("PRIVATE NOTE")&&!JSON.stringify(R).includes("ewa@example.com"),"private notes and email are not in the report");
ok(R.classes?.length===2&&R.classes[0].title==="Small talk"&&R.classes[1].title==="Negotiating","2 classes in range, oldest first (the 200-day-old one left out)");
ok(R.homework?.given===4&&R.homework.handedIn===3&&R.homework.onTime===2&&R.homework.missed===1,"homework: 4 given, 3 handed in, 2 on time, 1 missed");
ok(R.homework?.averageScore===80&&R.homework.scored===2,"average score 80 from the 2 scored tasks");
ok(R.speaking?.given===2&&R.speaking.handedIn===1&&R.written?.given===2&&R.written.handedIn===2,"speaking 1/2 done, written 2/2");
const late=R.items?.find(i=>i.title==="Negotiating"&&i.kind==="short");
ok(late&&late.late&&!late.onTime&&late.verdict==="try_again","late hand-in is marked late");
ok(R.items?.some(i=>i.comment==="Watch the 'th' sound."),"teacher's comments are included");
r=await call(`/students/${Bs.id}/report?from=${from}&to=${to}`,{ck:tck});
ok(r.d.report.classes.length===1&&r.d.report.homework.given===1&&r.d.report.homework.handedIn===0,"Andrei's report has only Andrei's things");
ok((await call(`/students/${A.id}/report?from=${day(-1)}&to=${day(-1)}`,{ck:tck})).d.report.classes.length===0,"empty range is fine");
ok((await call(`/students/${A.id}/report?from=${to}&to=${from}`,{ck:tck})).s===400,"start after end refused");
ok((await call(`/students/${A.id}/report?from=2026-02-30&to=${to}`,{ck:tck})).s===400,"bad date refused");
ok((await call(`/students/${A.id}/report?from=${from}&to=${to}`,{ck:a.ck})).s===403,"Ewa can't open a report (teacher only)");
ok((await call(`/students/${Bs.id}/report?from=${from}&to=${to}`,{ck:a.ck})).s===403,"Ewa can't open Andrei's report");
ok((await call(`/students/${A.id}/report?from=${from}&to=${to}`,{})).s===401,"signed out refused");
ok((await call(`/students/nosuchstudent00/report?from=${from}&to=${to}`,{ck:tck})).s===404,"unknown student 404");
console.log(fails?`${fails} FAILED`:"ALL PASSED");
