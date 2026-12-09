/* Psotek Classroom: the student's profile (bio, goals, photo) and progress. Run after classroom-access.mjs on a local server:
   npx wrangler dev --local --var DEV_FAKE:1      then: node tests/classroom-profile.mjs */
const B="http://localhost:8787/api/class";
let fails=0; const ok=(c,m)=>{ console.log((c?"PASS ":"FAIL ")+m); if(!c) fails++; };
async function call(path,{method="GET",body,ck,form}={}){
  const h={"x-psotek":"1"}; if(ck) h.cookie=ck; if(!form) h["content-type"]="application/json";
  const r=await fetch(B+path,{method,headers:h,body:form||(body?JSON.stringify(body):undefined)});
  const sc=r.headers.get("set-cookie"); const ct=r.headers.get("content-type")||""; let d={};
  if(ct.includes("json")) { try{ d=await r.json(); }catch{} } else d={bytes:(await r.arrayBuffer()).byteLength,type:ct,cache:r.headers.get("cache-control")};
  return {s:r.status,d,ck:sc?sc.split(";")[0]:null};
}
const tck=(await call("/login",{method:"POST",body:{credential:"fake:mikekahuhu@gmail.com:T"}})).ck;
const u=Date.now().toString(36);
const A=(await call("/students",{method:"POST",ck:tck,body:{name:"Pia "+u,email:`pia${u}@example.com`,level:"B1"}})).d.student;
const Bs=(await call("/students",{method:"POST",ck:tck,body:{name:"Ola "+u,email:`ola${u}@example.com`,level:"B2"}})).d.student;
const a=(await call("/login",{method:"POST",body:{credential:`fake:pia${u}@example.com:P`}})).ck;
const b=(await call("/login",{method:"POST",body:{credential:`fake:ola${u}@example.com:O`}})).ck;

let r=await call("/my/profile",{ck:a});
ok(r.s===200&&r.d.profile.bio===""&&!r.d.profile.hasPhoto,"empty profile to start");
r=await call("/my/profile",{method:"PUT",ck:a,body:{bio:"I work in a bank.",goals:"Lead meetings"}});
ok(r.s===200&&r.d.profile.bio==="I work in a bank."&&r.d.profile.goals==="Lead meetings","student saves bio and goals");
ok((await call("/my/profile",{method:"PUT",ck:a,body:{bio:"x".repeat(601)}})).s===400,"too long bio refused");
ok((await call("/my/profile",{ck:b})).d.profile.bio==="","student B doesn't see A's bio");

const jpeg=new Uint8Array([0xFF,0xD8,0xFF,0xE0,0,16,74,70,73,70,0,1,1,0,0,1,0,1,0,0,0xFF,0xD9]);
let fd=new FormData(); fd.append("photo",new Blob([jpeg],{type:"image/jpeg"}),"p.jpg");
r=await call("/my/photo",{method:"POST",ck:a,form:fd});
ok(r.s===201&&r.d.profile.hasPhoto,"student uploads a photo");
fd=new FormData(); fd.append("photo",new Blob(["<svg onload=alert(1)>"],{type:"image/jpeg"}),"p.jpg");
ok((await call("/my/photo",{method:"POST",ck:a,form:fd})).s===400,"a non-image pretending to be JPEG is refused");
fd=new FormData(); fd.append("photo",new Blob([new Uint8Array(2*1024*1024+10)],{type:"image/jpeg"}),"p.jpg");
ok((await call("/my/photo",{method:"POST",ck:a,form:fd})).s===400,"a photo over 2 MB is refused");
r=await call("/my/photo",{ck:a});
ok(r.s===200&&r.d.bytes===jpeg.length&&r.d.type==="image/jpeg"&&r.d.cache.startsWith("private"),"student sees own photo (private cache)");
ok((await call("/my/photo",{ck:b})).s===404,"student B gets no photo (has none, and can't ask for A's)");
ok((await call(`/students/${A.id}/photo`,{ck:b})).s===403,"student B can't open A's photo by id");
ok((await call(`/students/${A.id}/profile`,{ck:b})).s===403,"student B can't read A's profile by id");
ok((await call("/my/photo")).s===401,"no sign-in, no photo");
r=await call(`/students/${A.id}/photo`,{ck:tck});
ok(r.s===200&&r.d.bytes===jpeg.length,"teacher sees the student's photo");
r=await call(`/students/${A.id}/profile`,{ck:tck});
ok(r.s===200&&r.d.profile.goals==="Lead meetings"&&r.d.profile.hasPhoto,"teacher sees the student's bio, goals and photo");
fd=new FormData(); fd.append("photo",new Blob([jpeg],{type:"image/jpeg"}),"p.jpg");
const v1=(await call("/my/profile",{ck:a})).d.profile.photoV;
await new Promise(r=>setTimeout(r,5));
r=await call("/my/photo",{method:"POST",ck:a,form:fd});
ok(r.s===201&&r.d.profile.photoV!==v1,"a new photo replaces the old one (new version)");
r=await call("/my/photo",{method:"DELETE",ck:a});
ok(r.s===200&&!r.d.profile.hasPhoto&&r.d.profile.bio==="I work in a bank.","student removes the photo, bio stays");
ok((await call("/my/photo",{ck:a})).s===404,"removed photo is gone");

r=await call("/my/progress",{ck:a});
ok(r.s===200&&r.d.progress.classes.taught===0&&r.d.progress.homework.given===0&&r.d.progress.homework.averageScore===null,"progress for a new student is all zero");
ok((await call("/my/progress",{ck:tck})).s!==200,"progress is a student route");

r=await call("/my/stats",{ck:a});
ok(r.s===200&&r.d.stats.classes===0&&r.d.stats.wordsLearned===0&&r.d.stats.weeks.length===8,"student stats: own numbers, 8 weeks");
ok((await call("/stats",{ck:a})).s===403,"student can't read the classroom stats");
r=await call("/stats",{ck:tck});
ok(r.s===200&&r.d.stats.students.active>=1&&r.d.stats.weeks.length===8,"teacher sees classroom stats");
ok((await call("/my/stats",{ck:tck})).s!==200,"teacher has no /my/stats");
await call(`/students/${A.id}`,{method:"PATCH",ck:tck,body:{status:"archived"}});
ok((await call("/my/profile",{ck:a})).s===401,"archived student is signed out of the profile");
console.log(fails?`\n${fails} FAILED`:"\nall passed"); process.exit(fails?1:0);
