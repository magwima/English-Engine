/* Psotek Classroom stage 3 tests: "taught today" and the student's Classes.
   Run like tests/classroom-access.mjs (local server with DEV_FAKE=1), on a fresh local database. */
const B="http://localhost:8787/api/class";
let fails=0; const ok=(c,m)=>{ console.log((c?"PASS ":"FAIL ")+m); if(!c) fails++; };
async function call(path,{method="GET",body,ck}={}){
  const h={"content-type":"application/json","x-psotek":"1"}; if(ck) h.cookie=ck;
  const r=await fetch(B+path,{method,headers:h,body:body?JSON.stringify(body):undefined});
  const sc=r.headers.get("set-cookie"); let d={}; try{ d=await r.json(); }catch{}
  return {s:r.status,d,ck:sc?sc.split(";")[0]:null};
}
const tck=(await call("/login",{method:"POST",body:{credential:"fake:mikekahuhu@gmail.com:M"}})).ck;
const A=(await call("/students",{method:"POST",ck:tck,body:{name:"Ania",email:"ania4@example.com",level:"B2"}})).d.student;
const Bs=(await call("/students",{method:"POST",ck:tck,body:{name:"Bogdan",email:"bogdan4@example.com",level:"B2"}})).d.student;
const c1=(await call("/classes",{method:"POST",ck:tck,body:{title:"Tesla",level:"B2",content:{vocab:[{word:"recall",meaning:"bring back a product",example:"They recalled the cars."}],video:{url:"https://youtu.be/x",trueFalse:[{statement:"Tesla was founded in 2003",answer:"T"}]}},shortTask:{instructions:"SECRET-HW"}}})).d.class;
const c2=(await call("/classes",{method:"POST",ck:tck,body:{title:"Netflix",level:"B2"}})).d.class;
const exB=(await call("/classes",{method:"POST",ck:tck,body:{title:"Bogdan only",studentId:Bs.id}})).d.class;
const t1=await call("/students/"+A.id+"/taught",{method:"POST",ck:tck,body:{classId:c1.id,date:"2026-12-01"}});
ok(t1.s===201,"teacher marks class 1 taught for Ania");
const t2=await call("/students/"+A.id+"/taught",{method:"POST",ck:tck,body:{classId:c2.id,date:"2026-12-08"}});
ok(t2.s===201,"and class 2 a week later");
ok((await call("/students/"+A.id+"/taught",{method:"POST",ck:tck,body:{classId:c2.id,date:"2026-12-08"}})).d.taught.id===t2.d.taught.id,"same class, same day: no duplicate");
ok((await call("/students/"+A.id+"/taught",{method:"POST",ck:tck,body:{classId:c1.id,date:"2026-02-30"}})).s===400,"impossible date refused");
ok((await call("/students/"+A.id+"/taught",{method:"POST",ck:tck,body:{classId:c1.id,date:"2030-01-01"}})).s===400,"future date refused");
ok((await call("/students/"+A.id+"/taught",{method:"POST",ck:tck,body:{classId:exB.id,date:"2026-12-08"}})).s===404,"Bogdan's extra class can't be marked for Ania");
const co=(await call("/students/"+A.id+"/course",{ck:tck})).d.course;
const f=id=>co.find(c=>c.id===id);
ok(f(c1.id).taught[0].date==="2026-12-01"&&f(c2.id).taught.length===1,"course shows taught dates");
// student A
const a=await call("/login",{method:"POST",body:{credential:"fake:ania4@example.com:A"}});
const my=await call("/my/classes",{ck:a.ck});
ok(my.s===200&&my.d.classes.map(c=>c.title).join()==="Netflix,Tesla","Ania sees her taught classes, newest first");
ok(my.d.classes[0].date==="2026-12-08","with the date taught");
const one=await call("/my/classes/"+t1.d.taught.id,{ck:a.ck});
ok(one.s===200&&one.d.class.content.vocab[0].word==="recall","Ania opens a class and gets its materials");
ok(!JSON.stringify(one.d).includes("SECRET-HW"),"homework isn't sent with the materials");
ok(one.d.class.content.video.trueFalse[0].answer===undefined,"true/false answers aren't sent to students");
// student B
const b=await call("/login",{method:"POST",body:{credential:"fake:bogdan4@example.com:B"}});
ok((await call("/my/classes",{ck:b.ck})).d.classes.length===0,"Bogdan sees none of Ania's classes");
ok((await call("/my/classes/"+t1.d.taught.id,{ck:b.ck})).s===404,"Bogdan can't open Ania's class by its id");
for(const [m,p,body] of [["POST","/students/"+Bs.id+"/taught",{classId:c1.id,date:"2026-12-08"}],["POST","/students/"+A.id+"/taught",{classId:c1.id,date:"2026-12-08"}],["DELETE","/taught/"+t1.d.taught.id]]){
  const r=await call(p,{method:m,ck:b.ck,body}); ok(r.s===403,`student blocked: ${m} ${p.replace(/[\w-]{16,}/g,":id")} -> ${r.s}`);
}
// undo
ok((await call("/taught/"+t2.d.taught.id,{method:"DELETE",ck:tck})).s===200,"teacher undoes a mistaken 'taught'");
ok((await call("/my/classes",{ck:a.ck})).d.classes.length===1,"it disappears from Ania's list");
ok((await call("/my/classes/"+t2.d.taught.id,{ck:a.ck})).s===404,"and can't be opened");
ok((await call("/classes/"+c2.id,{ck:tck})).s===200,"the class itself stays in the library");
// a class not yet in the course is added when taught
const c3=(await call("/classes",{method:"POST",ck:tck,body:{title:"C1 spare",level:"C1"}})).d.class;
await call("/students/"+A.id+"/taught",{method:"POST",ck:tck,body:{classId:c3.id,date:"2026-12-09"}});
ok((await call("/students/"+A.id+"/course",{ck:tck})).d.course.some(c=>c.id===c3.id),"a class from another level joins the course when taught");
// archived student
await call("/students/"+A.id,{method:"PATCH",ck:tck,body:{status:"archived"}});
ok((await call("/my/classes",{ck:a.ck})).s===401,"archived student can't see classes");
ok((await call("/students/"+A.id+"/taught",{method:"POST",ck:tck,body:{classId:c1.id,date:"2026-12-09"}})).s===400,"can't mark taught for an archived student");
console.log(fails?`${fails} FAILED`:"ALL PASSED"); process.exit(fails?1:0);
