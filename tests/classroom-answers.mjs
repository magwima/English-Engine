/* Psotek Classroom: answer keys (shown only after handing in) and the Word download.
   Run like tests/classroom-access.mjs (local server with DEV_FAKE=1), on a fresh local database. */
const B="http://localhost:8787/api/class";
let fails=0; const ok=(c,m)=>{ console.log((c?"PASS ":"FAIL ")+m); if(!c) fails++; };
async function call(path,{method="GET",body,ck,form,raw}={}){
  const h={"x-psotek":"1"}; if(!form) h["content-type"]="application/json"; if(ck) h.cookie=ck;
  const r=await fetch(B+path,{method,headers:h,body:form||(body?JSON.stringify(body):undefined)});
  const sc=r.headers.get("set-cookie"); let d={};
  if(raw) d={bytes:new Uint8Array(await r.arrayBuffer()),type:r.headers.get("content-type"),disp:r.headers.get("content-disposition")}; else { try{ d=await r.json(); }catch{} }
  return {s:r.status,d,ck:sc?sc.split(";")[0]:null};
}
const fd=o=>{ const f=new FormData(); f.append("answers",JSON.stringify(o)); return f; };
const tck=(await call("/login",{method:"POST",body:{credential:"fake:mikekahuhu@gmail.com:M"}})).ck;
const A=(await call("/students",{method:"POST",ck:tck,body:{name:"Zosia",email:"zosia@example.com",level:"B1"}})).d.student;
const Bs=(await call("/students",{method:"POST",ck:tck,body:{name:"Vlad",email:"vlad@example.com",level:"B1"}})).d.student;
let r=await call("/classes",{method:"POST",ck:tck,body:{title:"Habits",level:"B1",
  shortTask:{instructions:"Fill the gaps.",questions:["I ___ up running last year.","My morning ___ takes 40 minutes.","What is your best habit?","It’s hard to ___ to a plan."],answers:["took","routine","","stick / keep"]},
  longTask:{questions:["Why do habits matter?"],writing:"Write about a habit.",minWords:100}}});
ok(r.s===201&&r.d.class.shortTask.answers.length===4&&r.d.class.shortTask.answers[2]==="","teacher saves an answer key (with an open question left empty)");
const c=r.d.class;
ok((await call("/classes",{method:"POST",ck:tck,body:{title:"X",level:"B1",shortTask:{questions:["a ___"],answers:"took"}}})).s===400,"answer key must be a list");
const [hS,hL]=(await call("/students/"+A.id+"/homework",{method:"POST",ck:tck,body:{classId:c.id,kinds:["short","long"],due:"2026-12-20"}})).d.homework;
const hV=(await call("/students/"+Bs.id+"/homework",{method:"POST",ck:tck,body:{classId:c.id,kinds:["short"],due:"2026-12-20"}})).d.homework[0];
const a=await call("/login",{method:"POST",body:{credential:"fake:zosia@example.com:Z"}});
const v=await call("/login",{method:"POST",body:{credential:"fake:vlad@example.com:V"}});
r=await call("/my/homework/"+hS.id,{ck:a.ck});
ok(r.s===200&&r.d.homework.hasKey&&!("answers" in r.d.homework.task)&&!r.d.homework.check&&!JSON.stringify(r.d).includes("routine"),"before handing in, the answers are not sent at all");
ok(!JSON.stringify((await call("/my/homework",{ck:a.ck})).d).includes("routine"),"…nor in the homework list");
// hand in with a blank in the middle and a curly apostrophe/caps/full stop
r=await call("/my/homework/"+hS.id+"/submit",{method:"POST",ck:a.ck,form:fd({answers:["Took.","","I walk every day","KEEP"]})});
ok(r.s===201&&r.d.check&&r.d.check.right===2&&r.d.check.total===3,"after handing in: 2 of 3 right (open question not counted)");
ok(JSON.stringify(r.d.check.results)==="[true,false,null,true]","answer 2 left blank stays in place and is wrong; 'KEEP' matches 'stick / keep'");
ok(r.d.submission.answers[2]==="I walk every day","answers keep their positions");
r=await call("/my/homework/"+hS.id,{ck:a.ck});
ok(r.d.homework.check.key[1]==="routine"&&r.d.homework.locked,"now she sees the key, and the homework is locked");
ok((await call("/my/homework/"+hS.id+"/submit",{method:"POST",ck:a.ck,form:fd({answers:["took","routine","x","stick"]})})).s===400,"can't change answers after seeing them");
ok(!JSON.stringify((await call("/my/homework/"+hV.id,{ck:v.ck})).d).includes("routine"),"Vlad still can't see the answers to his copy");
ok((await call("/my/homework/"+hS.id,{ck:v.ck})).s===404,"Vlad can't open Zosia's homework");
// teacher
r=await call("/homework/"+hS.id,{ck:tck});
ok(r.d.homework.task.answers.length===4&&r.d.homework.submissions[0].check.right===2,"teacher sees the key and the auto-check");
await call("/homework/"+hS.id+"/mark",{method:"POST",ck:tck,body:{verdict:"try_again",comment:"Look at number 2 again."}});
ok(!(await call("/my/homework/"+hS.id,{ck:a.ck})).d.homework.locked,"'try again' opens it again");
ok((await call("/my/homework/"+hS.id+"/submit",{method:"POST",ck:a.ck,form:fd({answers:["took","routine","x","stick"]})})).d.check.right===3,"second try: 3 of 3");
// long homework without a key: can still change before marking
await call("/my/homework/"+hL.id+"/submit",{method:"POST",ck:a.ck,form:fd({writing:"First draft."})});
r=await call("/my/homework/"+hL.id,{ck:a.ck});
ok(!r.d.homework.locked&&!r.d.homework.check,"homework without a key: no check, still open to changes");
// Word file
r=await call("/my/homework/"+hS.id+"/doc",{ck:a.ck,raw:true});
const txt=new TextDecoder().decode(r.d.bytes);
ok(r.s===200&&r.d.type.includes("wordprocessingml")&&r.d.bytes[0]===0x50&&r.d.bytes[1]===0x4b,"Word download is a .docx (zip)");
ok(txt.includes("word/document.xml")&&txt.includes("Fill the gaps.")&&txt.includes("Zosia")&&txt.includes("I ____________ up running"),"it has the instructions, her name and the questions with gaps");
ok(!txt.includes("routine")&&!txt.includes("took"),"…and no answers");
ok(r.d.disp.includes("Habits.docx"),"file is named after the class");
ok((await call("/my/homework/"+hS.id+"/doc",{ck:v.ck})).s===404,"Vlad can't download Zosia's homework");
ok((await call("/my/homework/"+hS.id+"/doc",{})).s===401,"signed out can't download");
globalThis.__docx=r.d.bytes;
import("node:fs").then(fs=>fs.writeFileSync("/tmp/t/hw.docx",r.d.bytes));
console.log(fails?`${fails} FAILED`:"ALL PASSED");
