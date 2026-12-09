/* Psotek Classroom access tests. Run against a local server:
   npx wrangler d1 execute psotek --local --file src/classroom-schema.sql   (on an empty local database)
   npx wrangler dev --local --var DEV_FAKE:1      then: node tests/classroom-access.mjs
   DEV_FAKE lets the test sign in as any Google email; it is never set on the live site. */
const B="http://localhost:8787/api/class";
let fails=0; const ok=(c,m)=>{ console.log((c?"PASS ":"FAIL ")+m); if(!c) fails++; };
async function call(path,{method="GET",body,ck,hdr=true}={}){
  const h={"content-type":"application/json"}; if(hdr) h["x-psotek"]="1"; if(ck) h.cookie=ck;
  const r=await fetch(B+path,{method,headers:h,body:body?JSON.stringify(body):undefined});
  const sc=r.headers.get("set-cookie"); let d={}; try{ d=await r.json(); }catch{}
  return {s:r.status,d,ck:sc?sc.split(";")[0]:null};
}
const T=(await call("/login",{method:"POST",body:{credential:"fake:MikeKahuhu@gmail.com:Michael"}}));
ok(T.s===200&&T.d.role==="teacher","teacher signs in with Google (email case-insensitive)");
const tck=T.ck;
// create students
const a=await call("/students",{method:"POST",ck:tck,body:{name:"Anna Nowak",email:"anna@example.com",level:"B1",job:"Accountant",payer:"company",company:"Bank X",notes:"SECRET-NOTE-A"}});
ok(a.s===201&&a.d.key===null&&a.d.student.level==="B1","add student with Google email + level");
const b=await call("/students",{method:"POST",ck:tck,body:{name:"Bogdan Pop",level:"b2",notes:"SECRET-NOTE-B"}});
ok(b.s===201&&/^[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}$/.test(b.d.key),"student without email gets a personal key: "+b.d.key);
ok((await call("/students",{method:"POST",ck:tck,body:{name:"Dup",email:"ANNA@example.com"}})).s===409,"duplicate email refused");
ok((await call("/students",{method:"POST",ck:tck,body:{name:"",email:"x@y.z"}})).s===400,"name required");
ok((await call("/students",{method:"POST",ck:tck,body:{name:"X",level:"D9"}})).s===400,"bad level refused");
ok((await call("/students",{method:"POST",ck:tck,body:{name:"X",notes:"x".repeat(5000)}})).s===400,"too long notes refused");
// student sign in
const sa=await call("/login",{method:"POST",body:{credential:"fake:anna@example.com:Anna"}});
ok(sa.s===200&&sa.d.role==="student","student A signs in with Google");
const sb=await call("/key-login",{method:"POST",body:{key:b.d.key.toLowerCase().replace(/-/g," ")}});
ok(sb.s===200&&sb.d.role==="student","student B signs in with key (any case/spacing)");
ok((await call("/login",{method:"POST",body:{credential:"fake:stranger@example.com:S"}})).s===403,"unknown Google account refused");
// isolation
const meA=await call("/me",{ck:sa.ck});
ok(meA.d.student.name==="Anna Nowak"&&!JSON.stringify(meA.d).includes("SECRET")&&!("company" in meA.d.student),"student A sees only own record, no private notes/payer");
const meB=await call("/me",{ck:sb.ck});
ok(meB.d.student.name==="Bogdan Pop"&&!JSON.stringify(meB.d).includes("Anna"),"student B sees only own record");
for(const [m,p,body] of [["GET","/students"],["GET","/students/"+b.d.student.id],["PATCH","/students/"+b.d.student.id,{level:"C2"}],["POST","/students/"+b.d.student.id+"/key",{}],["POST","/students",{name:"Hack"}],["GET","/levels"],["PATCH","/students/"+a.d.student.id,{status:"active"}]]){
  const r=await call(p,{method:m,ck:sa.ck,body});
  ok(r.s===403&&!JSON.stringify(r.d).includes("SECRET"),`student A blocked: ${m} ${p.replace(/[\w-]{16,}/,":id")} -> ${r.s}`);
}
ok((await call("/students",{})).s===401,"no cookie -> 401");
ok((await call("/students",{ck:"psotek_cl=forged"})).s===401,"forged cookie -> 401");
ok((await call("/students",{method:"POST",ck:tck,hdr:false,body:{name:"csrf"}})).s===400,"POST without x-psotek header refused (cross-site)");
// teacher list/edit
const list=await call("/students",{ck:tck});
ok(list.d.students.length===2&&list.d.students.some(s=>s.notes==="SECRET-NOTE-A"),"teacher sees all students with notes");
const e=await call("/students/"+a.d.student.id,{method:"PATCH",ck:tck,body:{level:"B2",goal:"Lead meetings",status:"paused"}});
ok(e.s===200&&e.d.student.level==="B2"&&e.d.student.status==="paused","teacher edits level, goal, pauses");
ok((await call("/me",{ck:sa.ck})).d.student.status==="paused","paused student can still sign in and sees 'paused'");
ok((await call("/students?status=paused",{ck:tck})).d.students.length===1,"filter by status");
// archive signs out
await call("/students/"+a.d.student.id,{method:"PATCH",ck:tck,body:{status:"archived"}});
ok((await call("/me",{ck:sa.ck})).s===401,"archived student is signed out at once");
ok((await call("/login",{method:"POST",body:{credential:"fake:anna@example.com:Anna"}})).s===403,"archived student cannot sign in");
ok((await call("/students/"+a.d.student.id+"/key",{method:"POST",ck:tck,body:{}})).s===400,"no key for archived student");
await call("/students/"+a.d.student.id,{method:"PATCH",ck:tck,body:{status:"active"}});
ok((await call("/login",{method:"POST",body:{credential:"fake:anna@example.com:Anna"}})).s===200,"brought back student can sign in again");
// new key invalidates old
const nk=await call("/students/"+b.d.student.id+"/key",{method:"POST",ck:tck,body:{}});
ok(nk.s===200&&nk.d.key!==b.d.key,"new key issued");
ok((await call("/me",{ck:sb.ck})).s===401,"new key signs the student out");
ok((await call("/key-login",{method:"POST",body:{key:b.d.key}})).s===401,"old key no longer works");
ok((await call("/key-login",{method:"POST",body:{key:nk.d.key}})).s===200,"new key works");
ok((await call("/students/"+b.d.student.id,{method:"PATCH",ck:tck,body:{email:""}})).s===200,"key student can have empty email");
ok((await call("/students/"+a.d.student.id,{method:"PATCH",ck:tck,body:{email:""}})).s===400,"can't remove email from a student without a key");
// old api still gone
const old=await fetch("http://localhost:8787/api/me"); ok(old.status===410,"old /api/* still 410");
// key brute-force limit
for(let i=0;i<8;i++) await call("/key-login",{method:"POST",body:{key:"AAAA-AAAA-AAA"+i}});
ok((await call("/key-login",{method:"POST",body:{key:nk.d.key}})).s===429,"after 8 wrong keys: 429");
// logout
const lo=await call("/logout",{method:"POST",ck:tck,body:{}}); ok(lo.s===200&&(await call("/students",{ck:tck})).s===401,"teacher logout ends session");
console.log(fails?`${fails} FAILED`:"ALL PASSED"); process.exit(fails?1:0);
