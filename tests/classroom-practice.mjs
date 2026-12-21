/* Psotek Classroom: Practice (personal grammar, writing and speaking). Run against: npx wrangler dev --local --var DEV_FAKE:1
   Needs the six students from content/practice/*.mjs to exist with their ids (see the INSERT in the test notes). */
const B="http://localhost:8787/api/class";
let fails=0; const ok=(c,m)=>{ console.log((c?"PASS ":"FAIL ")+m); if(!c) fails++; };
async function call(path,{method="GET",body,ck,form}={}){ const h={"x-psotek":"1"}; if(!form) h["content-type"]="application/json"; if(ck) h.cookie=ck;
  const r=await fetch(B+path,{method,headers:h,body:form||(body?JSON.stringify(body):undefined)}); const sc=r.headers.get("set-cookie"); let d={}, raw=null;
  const ct=r.headers.get("content-type")||""; if(ct.includes("json")) d=await r.json(); else raw=await r.text(); return {s:r.status,d,raw,ck:sc?sc.split(";")[0]:null}; }
const login=async c=>(await call("/login",{method:"POST",body:{credential:c}})).ck;
const t=await login("fake:mikekahuhu@gmail.com:M"), al=await login("fake:al@example.com:A"), ju=await login("fake:ju@example.com:J"), dor=await login("fake:do@example.com:D");
let r=await call("/my/practice",{ck:al});
ok(r.s===200&&r.d.practice.length===9,"Alexandra sees her 9 exercises");
ok(["grammar","writing","speaking"].every(k=>r.d.practice.filter(p=>p.kind===k).length===3),"3 of each kind");
ok((await call("/my/practice",{ck:dor})).d.practice.every(p=>p.id.startsWith("pr-dorota")),"Dorota sees only her own");
r=await call("/my/practice/pr-alexandra-g1",{ck:al});
ok(r.s===200&&r.d.practice.items.length===8&&r.d.practice.items.every(q=>!("answer" in q)&&!("why" in q)),"grammar questions arrive without answers");
ok((await call("/my/practice/pr-justyna-g1",{ck:al})).s===404,"another student's exercise: not found");
// grammar: all right / some wrong
const right=[1,1,"were walking","Had already closed.",1,0,1,"spent"];
r=await call("/my/practice/pr-alexandra-g1/try",{method:"POST",ck:al,body:{answers:right}});
ok(r.s===201&&r.d.score===8&&r.d.total===8,"grammar: 8/8 (typed answers: case and full stop ignored)");
r=await call("/my/practice/pr-alexandra-g1/try",{method:"POST",ck:al,body:{answers:[0,1,"walked",null,1,0,1,"spent"]}});
ok(r.d.score===5&&r.d.results[0].ok===false&&r.d.results[0].answer==="had left"&&r.d.results[0].why,"grammar: 5/8 with the right answers and explanations");
r=await call("/my/practice",{ck:al}); ok(r.d.practice.find(p=>p.id==="pr-alexandra-g1").best===100,"best score kept");
// writing
ok((await call("/my/practice/pr-alexandra-w1/try",{method:"POST",ck:al,body:{text:"too short"}})).s===400,"writing: too short refused");
const essay="Dear Mr Kowalski, I'm writing regarding invoice 2041 for 3,200 euros, which was due on 1 December. According to our records it hasn't been paid yet. It may be that it went to the wrong person.";
r=await call("/my/practice/pr-alexandra-w1/try",{method:"POST",ck:al,body:{text:essay}}); ok(r.s===201,"writing sent");
const wid=r.d.tryId;
// speaking
const fd=new FormData(); fd.append("audio",new Blob([new Uint8Array(2000)],{type:"audio/webm"}),"rec.webm");
r=await call("/my/practice/pr-alexandra-s1/try",{method:"POST",ck:al,form:fd}); ok(r.s===201,"recording sent");
const sid=r.d.tryId;
ok((await call("/files/pt/"+sid,{ck:al})).s===200,"student plays her recording");
ok((await call("/files/pt/"+sid,{ck:ju})).s===404,"another student can't");
// teacher
r=await call("/me",{ck:t}); ok(r.d.toPractice===2,"teacher badge: 2 waiting");
r=await call("/practice/waiting",{ck:t}); ok(r.d.waiting.length===2,"teacher queue lists both");
r=await call("/practice/tries/"+wid,{ck:t}); ok(r.d.try.text===essay&&r.d.try.task.prompt,"teacher sees the writing and the task");
const fb=new FormData(); fb.append("comment","Great opening! It may be that it went → It may be that it was sent");
ok((await call(`/practice/tries/${wid}/feedback`,{method:"POST",ck:t,form:fb})).s===200,"teacher sends corrections");
r=await call("/my/practice/pr-alexandra-w1",{ck:al}); ok(r.d.tries[0].feedback?.comment.includes("Great opening"),"student sees the corrections");
ok((await call("/me",{ck:t})).d.toPractice===1,"badge down to 1");
r=await call("/students/fyAFjNC6Ntjy_q0b/practice",{ck:t}); ok(r.d.practice.length===9&&r.d.practice.find(p=>p.id==="pr-alexandra-g1").tries.length===2,"teacher panel shows exercises and tries");
ok((await call("/practice/pr-alexandra-s3",{method:"PATCH",ck:t,body:{archived:true}})).s===200&&(await call("/my/practice",{ck:al})).d.practice.length===8,"hide an exercise");
ok((await call("/students/fyAFjNC6Ntjy_q0b/practice",{ck:al})).s===403||(await call("/students/fyAFjNC6Ntjy_q0b/practice",{ck:al})).s===404,"student can't use teacher routes");
console.log(fails?fails+" FAILED":"ALL PASS");
