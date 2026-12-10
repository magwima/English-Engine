/* Psotek Classroom: previous classes and homework (tiles with files) and the year-long calendar. Run against: npx wrangler dev --local --var DEV_FAKE:1 */
const B="http://localhost:8787/api/class";
let fails=0; const ok=(c,m)=>{ console.log((c?"PASS ":"FAIL ")+m); if(!c) fails++; };
async function call(path,{method="GET",body,ck,form}={}){ const h={"x-psotek":"1"}; if(!form) h["content-type"]="application/json"; if(ck) h.cookie=ck;
  const r=await fetch(B+path,{method,headers:h,body:form||(body?JSON.stringify(body):undefined)}); const sc=r.headers.get("set-cookie"); let d={}, raw=null;
  const ct=r.headers.get("content-type")||""; if(ct.includes("json")) d=await r.json(); else raw=await r.text(); return {s:r.status,d,raw,ct,ck:sc?sc.split(";")[0]:null}; }
const t=(await call("/login",{method:"POST",body:{credential:"fake:mikekahuhu@gmail.com:M"}})).ck;
const A=(await call("/students",{method:"POST",ck:t,body:{name:"Alexandra Test",email:"al@example.com",level:"B2"}})).d.student;
const Bs=(await call("/students",{method:"POST",ck:t,body:{name:"Other",email:"ot@example.com",level:"B1"}})).d.student;
const a=(await call("/login",{method:"POST",body:{credential:"fake:al@example.com:A"}})).ck;
const b=(await call("/login",{method:"POST",body:{credential:"fake:ot@example.com:O"}})).ck;
// past items
let r=await call(`/students/${A.id}/past`,{method:"POST",ck:t,body:{kind:"class",title:"Travel stories",day:"2026-03-12",note:"Past simple"}});
ok(r.s===201&&r.d.item.id,"teacher adds a previous class");
const it=r.d.item;
ok((await call(`/students/${A.id}/past`,{method:"POST",ck:t,body:{kind:"x",title:"y"}})).s===400,"bad kind refused");
ok((await call(`/students/${A.id}/past`,{method:"POST",ck:a,body:{kind:"class",title:"y"}})).s===403,"student can't add");
const fd=new FormData(); fd.append("file",new Blob(["%PDF-1.4 test"],{type:"application/pdf"}),"lesson.pdf"); fd.append("file",new Blob(["hello"],{type:"text/plain"}),"notes.txt");
r=await call(`/past/${it.id}/files`,{method:"POST",ck:t,form:fd});
ok(r.s===201&&r.d.files.length===2,"teacher uploads two files");
const fid=r.d.files[0].id;
const bad=new FormData(); bad.append("file",new Blob(["MZ"],{type:"application/x-msdownload"}),"virus.exe");
ok((await call(`/past/${it.id}/files`,{method:"POST",ck:t,form:bad})).s===400,"exe refused");
await call(`/students/${A.id}/past`,{method:"POST",ck:t,body:{kind:"homework",title:"Essay",day:null}});
r=await call("/my/past",{ck:a});
ok(r.s===200&&r.d.items.length===2&&r.d.items.find(x=>x.kind==="class").files.length===2,"student sees their tiles and files");
ok((await call("/my/past",{ck:b})).d.items.length===0,"other student sees none");
r=await call("/files/p/"+fid,{ck:a}); ok(r.s===200&&r.ct.includes("pdf")&&r.raw.startsWith("%PDF"),"student opens own file");
ok((await call("/files/p/"+fid,{ck:b})).s===404,"other student gets not found");
ok((await call(`/past/${it.id}`,{method:"PATCH",ck:t,body:{title:"Travel stories 2"}})).s===200,"edit title");
ok((await call(`/past/files/${fid}`,{method:"DELETE",ck:t})).s===200,"remove a file");
ok((await call("/files/p/"+fid,{ck:a})).s===404,"removed file gone");
// calendar: register day shows as attended, year range accepted
await call(`/register/${A.id}/2026-11-05`,{method:"PUT",ck:t,body:{presence:"present"}});
r=await call("/my/calendar?from=2026-01-01&to=2026-12-31",{ck:a});
ok(r.s===200&&r.d.attended.includes("2026-11-05"),"student year calendar includes attended day");
r=await call("/calendar?from=2026-01-01&to=2026-12-31",{ck:t});
ok(r.s===200&&r.d.attended.some(x=>x.day==="2026-11-05"&&x.studentId===A.id),"teacher year calendar includes attended day");
ok((await call("/calendar?from=2026-01-01&to=2027-06-01",{ck:t})).s===400,"over a year refused");
ok((await call(`/past/${it.id}`,{method:"DELETE",ck:t})).s===200,"delete item");
ok((await call("/my/past",{ck:a})).d.items.length===1,"item gone for student");
// words on a tile count as words learned; files on a homework tile count as homework handed in
r=await call(`/students/${A.id}/past`,{method:"POST",ck:t,body:{kind:"homework",title:"Old essays",words:"to backfire\na deliberate choice\nTo backfire\n"}});
ok(r.s===201&&r.d.item.words.length===2,"words saved, duplicates dropped");
const hw2=new FormData(); hw2.append("file",new Blob(["%PDF-1.4"],{type:"application/pdf"}),"essay1.pdf"); hw2.append("file",new Blob(["%PDF-1.4"],{type:"application/pdf"}),"essay2.pdf");
await call(`/past/${r.d.item.id}/files`,{method:"POST",ck:t,form:hw2});
let st=(await call("/my/stats",{ck:a})).d.stats;
ok(st.wordsLearned===2&&st.homework.handedIn===2&&st.homework.given===2&&st.homework.earlier===2,"stats: 2 words learned, 2 homework documents handed in");
let pg=(await call("/my/progress",{ck:a})).d.progress;
ok(pg.homework.earlier===2&&pg.classes.attended===1,"progress: earlier homework and classes attended");
ok((await call(`/past/${r.d.item.id}`,{method:"PATCH",ck:t,body:{words:"one\ntwo\nthree"}})).s===200&&(await call("/my/stats",{ck:a})).d.stats.wordsLearned===3,"edit words");
const many=new FormData(); for(let i=0;i<28;i++) many.append("file",new Blob(["x"],{type:"text/plain"}),"n"+i+".txt");
ok((await call(`/past/${r.d.item.id}/files`,{method:"POST",ck:t,form:many})).s===201,"30 files on one tile allowed");
const one=new FormData(); one.append("file",new Blob(["x"],{type:"text/plain"}),"x.txt");
ok((await call(`/past/${r.d.item.id}/files`,{method:"POST",ck:t,form:one})).s===400,"31st file refused");
console.log(fails?fails+" FAILED":"ALL PASS"); console.log("IDS",A.id);
