/* Psotek Classroom: exercises one question at a time (the quiz screen). The answer is saved before the key is shown,
   and an answered question can't be changed. Run after tests/classroom-library.mjs on the same local database. */
const B="http://localhost:8787/api/class";
let fails=0; const ok=(c,m)=>{ console.log((c?"PASS ":"FAIL ")+m); if(!c) fails++; };
async function call(path,{method="GET",body,ck}={}){
  const h={"content-type":"application/json","x-psotek":"1"}; if(ck) h.cookie=ck;
  const r=await fetch(B+path,{method,headers:h,body:body?JSON.stringify(body):undefined});
  const sc=r.headers.get("set-cookie"); let d={}; try{ d=await r.json(); }catch{}
  return {s:r.status,d,ck:sc?sc.split(";")[0]:null};
}
const tck=(await call("/login",{method:"POST",body:{credential:"fake:mikekahuhu@gmail.com:M"}})).ck;
const st=await call("/students",{method:"POST",ck:tck,body:{name:"Quiz Student",email:"quiz@example.com",level:"A2"}});
await call("/students",{method:"POST",ck:tck,body:{name:"Quiz Other",email:"quiz-other@example.com",level:"A2"}});
const sid=st.d.student.id, day=new Date().toISOString().slice(0,10);
const sck=(await call("/login",{method:"POST",body:{credential:"fake:quiz@example.com:Q"}})).ck;
const ock=(await call("/login",{method:"POST",body:{credential:"fake:quiz-other@example.com:O"}})).ck;
const tg=(await call("/students/"+sid+"/taught",{method:"POST",ck:tck,body:{classId:"lib-a2-t1",date:day}})).d.taught;
let c=(await call("/my/classes/"+tg.id,{ck:sck})).d.class;
const ex=c.slides.flatMap(s=>s.blocks).filter(b=>b.t==="ex")[0];   // 10 x [in/on/at]; answers in, at, on, ...
const A=(body,ck=sck)=>call("/my/classes/"+tg.id+"/answer",{method:"POST",ck,body:{ex:ex.id,...body}});

ok((await A({i:0,answer:""})).s===400,"an empty answer is refused (unless it's \"don't know\")");
ok((await A({i:10,answer:"in"})).s===400&&(await A({i:-1,answer:"in"})).s===400&&(await A({i:"0",answer:"in"})).s===400,"question number must be in range");
let r=await A({i:0,answer:"In"});
ok(r.s===201&&r.d.correct===true&&r.d.keyAnswer==="in"&&r.d.answered===1&&r.d.complete===false&&r.d.right===1&&r.d.results[1]===null&&r.d.key[1]===null&&r.d.answers[1]===null,"first answer: saved, right, only its key shown");
ok(!JSON.stringify(r.d).includes('"at"'),"keys of unanswered questions stay hidden");
r=await A({i:0,answer:"on"});
ok(r.s===409&&r.d.answer==="In","an answered question can't be changed");
r=await A({i:1,answer:"on"});
ok(r.s===201&&r.d.correct===false&&r.d.keyAnswer==="at","wrong answer: the right one comes back");
r=await A({i:2,dontKnow:true});
ok(r.s===201&&r.d.answer===""&&r.d.correct===false&&r.d.keyAnswer==="on","\"don't know\" counts as wrong and shows the answer");
c=(await call("/my/classes/"+tg.id,{ck:sck})).d.class;
const d=c.done[ex.id];
ok(d&&d.answered===3&&!d.complete&&d.key[3]===null&&d.answers[3]===null&&d.right===1,"reopening the class: progress is kept, the rest stays hidden");
ok((await A({i:3,answer:"in"},ock)).s===404,"another student can't answer in this class");
for(let i=3;i<10;i++) r=await A({i,answer:["in","on","at","on","at","at","on"][i-3]});
ok(r.d.complete===true&&r.d.answered===10&&r.d.total===10,"after the last question the exercise is complete");
ok((await call("/my/classes/"+tg.id+"/check",{method:"POST",ck:sck,body:{ex:ex.id,answers:["in"]}})).s===409,"the old whole-exercise check can't overwrite it");
// open question with a model answer
const t2=(await call("/students/"+sid+"/taught",{method:"POST",ck:tck,body:{classId:"lib-a2-t2",date:day}})).d.taught;
const c2=(await call("/my/classes/"+t2.id,{ck:sck})).d.class;
const rq=c2.slides.flatMap(s=>s.blocks).find(b=>b.t==="ex"&&b.items.some(it=>!it.opts&&!it.gap));
const o=await call("/my/classes/"+t2.id+"/answer",{method:"POST",ck:sck,body:{ex:rq.id,i:0,answer:"She will decorate the tree"}});
ok(o.s===201&&o.d.correct===null&&typeof o.d.keyAnswer==="string"&&o.d.keyAnswer.length>5,"open question: not marked, the model answer is shown");
ok((await call("/taught/"+tg.id,{method:"DELETE",ck:tck})).s===200,"undo taught still works with quiz answers");
console.log(fails?`\n${fails} FAILED`:"\nALL PASSED"); process.exit(fails?1:0);
