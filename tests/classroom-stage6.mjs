/* Psotek Classroom stage 6 tests: students' questions and the teacher's answers.
   Run like tests/classroom-access.mjs (local server with DEV_FAKE=1), after the earlier stage tests. */
const B="http://localhost:8787/api/class";
let fails=0; const ok=(c,m)=>{ console.log((c?"PASS ":"FAIL ")+m); if(!c) fails++; };
async function call(path,{method="GET",body,ck}={}){
  const h={"x-psotek":"1","content-type":"application/json"}; if(ck) h.cookie=ck;
  const r=await fetch(B+path,{method,headers:h,body:body?JSON.stringify(body):undefined});
  const sc=r.headers.get("set-cookie"); let d={}; try{ d=await r.json(); }catch{}
  return {s:r.status,d,ck:sc?sc.split(";")[0]:null};
}
const tck=(await call("/login",{method:"POST",body:{credential:"fake:mikekahuhu@gmail.com:M"}})).ck;
const A=(await call("/students",{method:"POST",ck:tck,body:{name:"Ola",email:"ola@example.com",level:"B1"}})).d.student;
const Bs=(await call("/students",{method:"POST",ck:tck,body:{name:"Mihai",email:"mihai@example.com",level:"B1"}})).d.student;
const a=await call("/login",{method:"POST",body:{credential:"fake:ola@example.com:O"}});
const b=await call("/login",{method:"POST",body:{credential:"fake:mihai@example.com:M"}});
ok((await call("/my/questions",{method:"POST",ck:a.ck,body:{body:"   "}})).s===400,"empty question refused");
ok((await call("/my/questions",{method:"POST",ck:a.ck,body:{body:"x".repeat(2001)}})).s===400,"question over 2000 characters refused");
let r=await call("/my/questions",{method:"POST",ck:a.ck,body:{body:"What's the difference between 'make' and 'do'?"}});
ok(r.s===201,"Ola asks a question");
const qA=r.d.message.id;
const qB=(await call("/my/questions",{method:"POST",ck:b.ck,body:{body:"Can we move Friday's lesson?"}})).d.message.id;
r=await call("/my/questions",{ck:a.ck});
ok(r.d.messages.length===1&&r.d.messages[0].id===qA,"Ola sees only her own question");
r=await call("/me",{ck:tck});
ok(r.d.questions===2,"teacher's tab shows 2 students waiting");
r=await call("/questions",{ck:tck});
ok(r.d.conversations.length>=2&&r.d.conversations.slice(0,2).every(c=>c.unread===1),"teacher's list has both, unread first");
for(const [m,p,body] of [["GET","/questions"],["GET","/students/"+Bs.id+"/questions"],["POST","/students/"+Bs.id+"/questions",{body:"hi"}],["POST","/students/"+A.id+"/questions",{body:"fake answer"}]]){
  const x=await call(p,{method:m,ck:a.ck,body}); ok(x.s===403||x.s===404,`student blocked: ${m} ${p.replace(/[\w-]{16,}/g,":id")} -> ${x.s}`);
}
ok((await call("/my/questions",{})).s===401,"signed out can't read questions");
ok((await call("/students/"+A.id+"/questions",{method:"POST",ck:tck,body:{body:"Answer",replyTo:qB}})).s===400,"teacher can't reply to Mihai's question in Ola's conversation");
r=await call("/students/"+A.id+"/questions",{method:"POST",ck:tck,body:{body:"'Make' is for creating, 'do' for activities. Make a cake, do homework.",replyTo:qA}});
ok(r.s===201&&r.d.message.replyTo===qA,"teacher answers Ola");
r=await call("/me",{ck:tck});
ok(r.d.questions===1,"answering clears Ola from the waiting count");
r=await call("/my/inbox",{ck:a.ck});
const ans=r.d.inbox.find(i=>i.type==="answer");
ok(ans&&ans.question.startsWith("What's the difference")&&ans.unread,"answer is in Ola's inbox with her question, as new");
ok(!(await call("/my/inbox",{ck:b.ck})).d.inbox.some(i=>i.type==="answer"),"nothing of Ola's in Mihai's inbox");
ok((await call("/my/questions",{ck:b.ck})).d.messages.length===1,"Mihai's conversation still holds only his question");
ok((await call("/my/questions/seen",{method:"POST",ck:a.ck,body:{}})).s===200,"Ola marks answers read");
ok(!(await call("/my/inbox",{ck:a.ck})).d.inbox.find(i=>i.type==="answer").unread,"answer no longer new");
ok((await call("/students/"+Bs.id+"/questions/seen",{method:"POST",ck:tck,body:{}})).s===200,"teacher marks Mihai's question read");
ok((await call("/me",{ck:tck})).d.questions===0,"nothing waiting now");
r=await call("/students/"+Bs.id+"/questions",{method:"POST",ck:tck,body:{body:"Reminder: bring your CV on Friday."}});
ok(r.s===201&&r.d.message.replyTo===null,"teacher can start a message without a question");
ok((await call("/students/nosuchstudent00/questions",{ck:tck})).s===404,"unknown student 404");
console.log(fails?`${fails} FAILED`:"ALL PASSED");
