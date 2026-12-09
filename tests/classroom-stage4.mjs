/* Psotek Classroom stage 4 tests: homework, uploads, marking, inbox, files.
   Run like tests/classroom-access.mjs (local server with DEV_FAKE=1), after the earlier stage tests. */
const B="http://localhost:8787/api/class";
let fails=0; const ok=(c,m)=>{ console.log((c?"PASS ":"FAIL ")+m); if(!c) fails++; };
async function call(path,{method="GET",body,ck,form}={}){
  const h={"x-psotek":"1"}; if(!form) h["content-type"]="application/json"; if(ck) h.cookie=ck;
  const r=await fetch(B+path,{method,headers:h,body:form||(body?JSON.stringify(body):undefined)});
  const sc=r.headers.get("set-cookie"); let d={}; const ct=r.headers.get("content-type")||"";
  if(ct.includes("json")) { try{ d=await r.json(); }catch{} } else d={raw:await r.arrayBuffer(),type:ct,disp:r.headers.get("content-disposition"),csp:r.headers.get("content-security-policy")};
  return {s:r.status,d,ck:sc?sc.split(";")[0]:null};
}
const fd=(answers,file)=>{ const f=new FormData(); f.append("answers",JSON.stringify(answers)); if(file) f.append("file",file.blob,file.name); return f; };
const tck=(await call("/login",{method:"POST",body:{credential:"fake:mikekahuhu@gmail.com:M"}})).ck;
const A=(await call("/students",{method:"POST",ck:tck,body:{name:"Hania",email:"hania@example.com",level:"C1"}})).d.student;
const Bs=(await call("/students",{method:"POST",ck:tck,body:{name:"Ion",email:"ion@example.com",level:"C1"}})).d.student;
const c=(await call("/classes",{method:"POST",ck:tck,body:{title:"Inflation",level:"C1",shortTask:{instructions:"Fill the gaps",questions:["Prices ___ rose.","Central banks ___ rates."]},longTask:{writing:"Write an essay",minWords:100}}})).d.class;
const noHw=(await call("/classes",{method:"POST",ck:tck,body:{title:"Empty",level:"C1"}})).d.class;
let r=await call("/students/"+A.id+"/homework",{method:"POST",ck:tck,body:{classId:c.id,kinds:["short","long"],due:"2026-12-16"}});
ok(r.s===201&&r.d.homework.length===2,"teacher gives short + long homework in one step");
const [hS,hL]=r.d.homework;
ok((await call("/students/"+A.id+"/homework",{method:"POST",ck:tck,body:{classId:c.id,kinds:["speaking"],due:"2026-12-16"}})).s===400,"can't give a kind the class doesn't have");
ok((await call("/students/"+A.id+"/homework",{method:"POST",ck:tck,body:{classId:noHw.id,kinds:["short"],due:"2026-12-16"}})).s===400,"class with no homework refused");
ok((await call("/students/"+A.id+"/homework",{method:"POST",ck:tck,body:{classId:c.id,kinds:["short"],due:"2026-13-01"}})).s===400,"bad due date refused");
const hB=(await call("/students/"+Bs.id+"/homework",{method:"POST",ck:tck,body:{classId:c.id,kinds:["short"],due:"2026-12-16"}})).d.homework[0];
const a=await call("/login",{method:"POST",body:{credential:"fake:hania@example.com:H"}});
const b=await call("/login",{method:"POST",body:{credential:"fake:ion@example.com:I"}});
r=await call("/my/homework",{ck:a.ck});
ok(r.s===200&&r.d.homework.length===2&&r.d.homework.every(h=>h.status==="todo"),"Hania sees her 2 tasks as to do");
r=await call("/my/homework/"+hS.id,{ck:a.ck});
ok(r.d.homework.task.questions.length===2,"Hania opens the task with its questions");
ok((await call("/my/homework/"+hB.id,{ck:a.ck})).s===404,"Hania can't open Ion's homework");
ok((await call("/my/homework/"+hB.id+"/submit",{method:"POST",ck:a.ck,form:fd({answers:["x"]})})).s===404,"Hania can't hand in Ion's homework");
ok((await call("/my/homework/"+hS.id+"/submit",{method:"POST",ck:a.ck,form:fd({answers:["",""]})})).s===400,"empty hand-in refused");
r=await call("/my/homework/"+hS.id+"/submit",{method:"POST",ck:a.ck,form:fd({answers:["sharply","raised"]})});
ok(r.s===201,"Hania hands in online answers");
const pdf=new Blob(["%PDF-1.4 test"],{type:"application/pdf"});
r=await call("/my/homework/"+hL.id+"/submit",{method:"POST",ck:a.ck,form:fd({writing:"My essay is short."},{blob:pdf,name:"essay.pdf"})});
ok(r.s===201&&r.d.submission.file.name==="essay.pdf","Hania uploads a PDF with her writing");
const subL=r.d.submission.id;
ok((await call("/my/homework/"+hL.id+"/submit",{method:"POST",ck:a.ck,form:fd({},{blob:new Blob(["<script>alert(1)</script>"],{type:"text/html"}),name:"x.html"})})).s===400,"HTML upload refused");
ok((await call("/my/homework/"+hL.id+"/submit",{method:"POST",ck:a.ck,form:fd({},{blob:new Blob([new Uint8Array(10*1024*1024+1)],{type:"image/png"}),name:"big.png"})})).s===400,"file over 10 MB refused");
// files
r=await call("/files/s/"+subL+"/file",{ck:a.ck});
ok(r.s===200&&r.d.type==="application/pdf"&&new TextDecoder().decode(r.d.raw).startsWith("%PDF"),"Hania downloads her own file");
ok(r.d.csp.includes("sandbox"),"files are served sandboxed");
ok((await call("/files/s/"+subL+"/file",{ck:b.ck})).s===404,"Ion can't download Hania's file");
ok((await call("/files/s/"+subL+"/file",{})).s===401,"signed out can't download");
ok((await call("/files/s/"+subL+"/file",{ck:tck})).s===200,"teacher can download it");
// queue + marking
r=await call("/queue",{ck:tck});
ok(r.d.queue.length===2&&r.d.queue[0].student==="Hania","marking queue lists both hand-ins, oldest first");
for(const [m,p,body] of [["GET","/queue"],["GET","/homework/"+hS.id],["POST","/homework/"+hS.id+"/mark",{score:100}],["DELETE","/homework/"+hB.id],["POST","/students/"+A.id+"/homework",{classId:c.id,kinds:["short"],due:"2026-12-20"}],["GET","/students/"+A.id+"/homework"]]){
  const x=await call(p,{method:m,ck:a.ck,body}); ok(x.s===403||x.s===404,`student blocked: ${m} ${p.replace(/[\w-]{16,}/g,":id")} -> ${x.s}`);
}
ok((await call("/homework/"+hS.id+"/mark",{method:"POST",ck:tck,body:{score:101}})).s===400,"score over 100 refused");
ok((await call("/homework/"+hS.id+"/mark",{method:"POST",ck:tck,body:{}})).s===400,"empty marking refused");
r=await call("/homework/"+hS.id+"/mark",{method:"POST",ck:tck,body:{score:90,verdict:"well_done",comment:"Great gap-fills!"}});
ok(r.s===201,"teacher marks short homework");
r=await call("/homework/"+hL.id+"/mark",{method:"POST",ck:tck,body:{verdict:"try_again",comment:"Too short, aim for 100 words."}});
ok(r.s===201,"teacher asks to try again on the essay");
ok((await call("/queue",{ck:tck})).d.queue.length===0,"queue is empty after marking");
r=await call("/my/inbox",{ck:a.ck});
ok(r.d.inbox.length===2&&r.d.inbox.some(i=>i.comment==="Great gap-fills!"&&i.score===90),"feedback lands in Hania's inbox");
ok((await call("/my/inbox",{ck:b.ck})).d.inbox.length===0,"Ion's inbox has none of it");
ok((await call("/my/homework/"+hS.id+"/submit",{method:"POST",ck:a.ck,form:fd({answers:["a","b"]})})).s===400,"marked (well done) can't be handed in again");
ok((await call("/my/homework/"+hL.id+"/submit",{method:"POST",ck:a.ck,form:fd({writing:"A longer essay now."})})).s===201,"'try again' can be handed in again");
r=await call("/homework/"+hL.id,{ck:tck});
ok(r.d.homework.submissions.length===2&&r.d.homework.status==="submitted","teacher sees both versions; back in the queue");
// take back
ok((await call("/homework/"+hB.id,{method:"DELETE",ck:tck})).s===200,"teacher takes back homework not handed in yet");
ok((await call("/homework/"+hL.id,{method:"DELETE",ck:tck})).s===400,"can't take back homework already handed in");
// paused
await call("/students/"+Bs.id,{method:"PATCH",ck:tck,body:{status:"paused"}});
const hB2=(await call("/students/"+Bs.id+"/homework",{method:"POST",ck:tck,body:{classId:c.id,kinds:["short"],due:"2026-12-16"}})).d.homework[0];
ok((await call("/my/homework/"+hB2.id+"/submit",{method:"POST",ck:b.ck,form:fd({answers:["x"]})})).s===400,"paused student can't hand in");
console.log(fails?`${fails} FAILED`:"ALL PASSED"); process.exit(fails?1:0);
