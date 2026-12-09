/* Psotek Classroom stage 5 tests: speaking homework (recorded answers) and voice-note feedback.
   Run like tests/classroom-access.mjs (local server with DEV_FAKE=1), after the earlier stage tests. */
const B="http://localhost:8787/api/class";
let fails=0; const ok=(c,m)=>{ console.log((c?"PASS ":"FAIL ")+m); if(!c) fails++; };
async function call(path,{method="GET",body,ck,form}={}){
  const h={"x-psotek":"1"}; if(!form) h["content-type"]="application/json"; if(ck) h.cookie=ck;
  const r=await fetch(B+path,{method,headers:h,body:form||(body?JSON.stringify(body):undefined)});
  const sc=r.headers.get("set-cookie"); let d={}; const ct=r.headers.get("content-type")||"";
  if(ct.includes("json")) { try{ d=await r.json(); }catch{} } else d={raw:await r.arrayBuffer(),type:ct,disp:r.headers.get("content-disposition")};
  return {s:r.status,d,ck:sc?sc.split(";")[0]:null};
}
const audio=(n,type="audio/webm")=>new Blob([new Uint8Array(n).fill(7)],{type});
const tck=(await call("/login",{method:"POST",body:{credential:"fake:mikekahuhu@gmail.com:M"}})).ck;
const A=(await call("/students",{method:"POST",ck:tck,body:{name:"Zofia",email:"zofia@example.com",level:"B2"}})).d.student;
const Bs=(await call("/students",{method:"POST",ck:tck,body:{name:"Radu",email:"radu@example.com",level:"B2"}})).d.student;
const c=(await call("/classes",{method:"POST",ck:tck,body:{title:"Job interviews",level:"B2",
  shortTask:{questions:["I ___ here for two years."]},speakingTask:{questions:["Tell me about yourself.","Why do you want this job?","What's your biggest strength?"]}}})).d.class;
let r=await call("/students/"+A.id+"/homework",{method:"POST",ck:tck,body:{classId:c.id,kinds:["speaking","short"],due:"2026-12-20"}});
ok(r.s===201,"teacher gives speaking homework");
const hSp=r.d.homework.find(h=>h.kind==="speaking"), hSh=r.d.homework.find(h=>h.kind==="short");
const hB=(await call("/students/"+Bs.id+"/homework",{method:"POST",ck:tck,body:{classId:c.id,kinds:["speaking"],due:"2026-12-20"}})).d.homework[0];
const a=await call("/login",{method:"POST",body:{credential:"fake:zofia@example.com:Z"}});
const b=await call("/login",{method:"POST",body:{credential:"fake:radu@example.com:R"}});
r=await call("/my/homework/"+hSp.id,{ck:a.ck});
ok(r.d.homework.task.questions.length===3,"Zofia sees 3 speaking questions");
const form=(parts)=>{ const f=new FormData(); f.append("answers",JSON.stringify({})); for(const [k,v,n] of parts) f.append(k,v,n||"rec.webm"); return f; };
ok((await call("/my/homework/"+hSp.id+"/submit",{method:"POST",ck:a.ck,form:form([])})).s===400,"speaking hand-in with no recording refused");
ok((await call("/my/homework/"+hSp.id+"/submit",{method:"POST",ck:a.ck,form:form([["audio0",new Blob(["<html>"],{type:"text/html"}),"x.html"]])})).s===400,"non-audio recording refused");
ok((await call("/my/homework/"+hSp.id+"/submit",{method:"POST",ck:a.ck,form:form([["audio0",audio(8*1024*1024+1)]])})).s===400,"recording over 8 MB refused");
ok((await call("/my/homework/"+hSh.id+"/submit",{method:"POST",ck:a.ck,form:form([["audio0",audio(100)]])})).s===400,"recordings refused on non-speaking homework");
ok((await call("/my/homework/"+hB.id+"/submit",{method:"POST",ck:a.ck,form:form([["audio0",audio(100)]])})).s===404,"Zofia can't hand in Radu's speaking homework");
r=await call("/my/homework/"+hSp.id+"/submit",{method:"POST",ck:a.ck,form:form([["audio0",audio(1000,"audio/webm;codecs=opus")],["audio2",audio(2000,"audio/mp4"),"rec.m4a"],["audio7",audio(10)]])});
ok(r.s===201&&r.d.submission.audio.length===2,"Zofia hands in answers 1 and 3 (extra fields ignored)");
ok(r.d.submission.audio[0].type==="audio/webm"&&r.d.submission.audio[1].i===2&&r.d.submission.audio[1].type==="audio/mp4","types and question numbers kept");
const sub=r.d.submission.id;
r=await call("/files/s/"+sub+"/audio2",{ck:a.ck});
ok(r.s===200&&r.d.type==="audio/mp4"&&r.d.raw.byteLength===2000&&r.d.disp.startsWith("inline"),"Zofia plays back her answer 3");
ok((await call("/files/s/"+sub+"/audio1",{ck:a.ck})).s===404,"no file for the unanswered question");
ok((await call("/files/s/"+sub+"/audio0",{ck:b.ck})).s===404,"Radu can't play Zofia's recording");
ok((await call("/files/s/"+sub+"/audio0",{})).s===401,"signed out can't play it");
ok((await call("/files/s/"+sub+"/audio0",{ck:tck})).s===200,"teacher plays it");
r=await call("/homework/"+hSp.id,{ck:tck});
ok(r.d.homework.submissions[0].audio.length===2,"teacher sees the recordings on the marking page");
// voice-note feedback
const mk=(mark,note)=>{ const f=new FormData(); f.append("mark",JSON.stringify(mark)); if(note) f.append("audio",note,"voice-note.webm"); return f; };
ok((await call("/homework/"+hSp.id+"/mark",{method:"POST",ck:tck,form:mk({},new Blob(["x"],{type:"application/pdf"}))})).s===400,"non-audio voice note refused");

r=await call("/homework/"+hSp.id+"/mark",{method:"POST",ck:tck,form:mk({},audio(3000,"audio/ogg"))});
ok(r.s===201&&r.d.feedback.hasAudio,"teacher sends a voice note alone");
const fb=r.d.feedback.id;
r=await call("/files/f/"+fb,{ck:a.ck});
ok(r.s===200&&r.d.type==="audio/ogg"&&r.d.raw.byteLength===3000,"Zofia plays the voice note");
ok((await call("/files/f/"+fb,{ck:b.ck})).s===404,"Radu can't play Zofia's voice note");
r=await call("/my/inbox",{ck:a.ck});
ok(r.d.inbox.some(i=>i.id===fb&&i.hasAudio),"voice note shows in Zofia's inbox");
r=await call("/homework/"+hSp.id+"/mark",{method:"POST",ck:tck,form:mk({score:80,verdict:"well_done",comment:"Nice fluency."},audio(500))});
ok(r.s===201,"teacher marks with score, comment and voice note together");
console.log(fails?`${fails} FAILED`:"ALL PASSED");
