/* Psotek Classroom stage 2 tests: class library, syllabus, courses, and who may see them.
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
const sid=x=>x.d.student.id;
// a student at B1 before any classes exist
const s1=await call("/students",{method:"POST",ck:tck,body:{name:"Early Bird",email:"early@example.com",level:"B1"}});
// classes
const c1=await call("/classes",{method:"POST",ck:tck,body:{title:"Coffee chains",topic:"Business case study",level:"B1",
  content:{warmup:["Do you drink coffee?"],vocab:[{word:"franchise",meaning:"licence to run a branch",example:"They opened a franchise."}],
    reading:{title:"The coffee war",text:"Long text…"},video:{url:"https://www.youtube.com/watch?v=abc",trueFalse:[{statement:"It started in 1971",answer:"T"}],discussion:["Would you?"]},
    speaking:["Argue the opposite"],phrases:[{phrase:"wake up and smell the coffee",meaning:"face reality",example:""}],wrapup:"One thing you learnt"},
  shortTask:{instructions:"Fill the gaps",questions:["A ___ is a licence."]},longTask:{writing:"Write an email",minWords:150},speakingTask:{questions:["Tell me about your favourite café"]}}});
ok(c1.s===201&&c1.d.class.sort===1&&c1.d.class.content.vocab[0].word==="franchise","teacher adds a full B1 class");
const c2=await call("/classes",{method:"POST",ck:tck,body:{title:"Remote work",level:"B1"}});
ok(c2.s===201&&c2.d.class.sort===2,"second class comes after the first");
ok((await call("/classes",{method:"POST",ck:tck,body:{title:"Bad",level:"B1",content:{video:{url:"javascript:alert(1)"}}}})).s===400,"non-https video link refused");
ok((await call("/classes",{method:"POST",ck:tck,body:{title:"",level:"B1"}})).s===400,"title required");
ok((await call("/classes",{method:"POST",ck:tck,body:{title:"x",level:"B1",longTask:{minWords:"lots"}}})).s===400,"bad word count refused");
ok((await call("/classes",{method:"POST",ck:tck,body:{title:"x"}})).s===400,"library class needs a level");
// existing B1 student got both classes in order
let co=await call("/students/"+sid(s1)+"/course",{ck:tck});
ok(co.d.course.map(c=>c.title).join()==="Coffee chains,Remote work","new classes are added to current B1 students' courses in order");
// new student at B1 gets the course
const s2=await call("/students",{method:"POST",ck:tck,body:{name:"Later",email:"later@example.com",level:"B1"}});
ok((await call("/students/"+sid(s2)+"/course",{ck:tck})).d.course.length===2,"a new B1 student gets the B1 course");
// extra class just for s1
const ex=await call("/classes",{method:"POST",ck:tck,body:{title:"Your bank's annual report",studentId:sid(s1)}});
ok(ex.s===201&&ex.d.class.studentId===sid(s1),"extra class for one student");
ok((await call("/students/"+sid(s2)+"/course",{ck:tck})).d.course.length===2,"extra class is NOT in other students' courses");
ok(!(await call("/classes?level=B1",{ck:tck})).d.classes.some(c=>c.id===ex.d.class.id),"extra class is not in the shared library");
// reorder + skip
co=await call("/students/"+sid(s1)+"/course",{ck:tck});
const ids=co.d.course.map(c=>c.id);
const re=await call("/students/"+sid(s1)+"/course",{method:"PUT",ck:tck,body:{items:[{id:ids[2]},{id:ids[0],skipped:true},{id:ids[1]}]}});
ok(re.s===200&&re.d.course[0].extra&&re.d.course[1].skipped,"reorder and skip");
ok((await call("/students/"+sid(s1)+"/course",{method:"PUT",ck:tck,body:{items:[{id:ids[0]}]}})).s===409,"reorder must keep every class");
ok((await call("/students/"+sid(s1)+"/course",{method:"PUT",ck:tck,body:{items:[{id:ids[0]},{id:ids[1]},{id:c2.d.class.id+"x"}]}})).s===409,"reorder can't add a stranger's class");
// edit + archive
const ed=await call("/classes/"+c2.d.class.id,{method:"PATCH",ck:tck,body:{title:"Remote work 2.0",archived:true}});
ok(ed.s===200&&ed.d.class.title==="Remote work 2.0"&&ed.d.class.archived,"edit and archive a class");
const s3=await call("/students",{method:"POST",ck:tck,body:{name:"Third",email:"third@example.com",level:"B1"}});
ok((await call("/students/"+sid(s3)+"/course",{ck:tck})).d.course.length===1,"archived class isn't given to new students");
// level change adds the new level's classes
await call("/classes",{method:"POST",ck:tck,body:{title:"B2 one",level:"B2"}});
await call("/students/"+sid(s3),{method:"PATCH",ck:tck,body:{level:"B2"}});
ok((await call("/students/"+sid(s3)+"/course",{ck:tck})).d.course.some(c=>c.title==="B2 one"),"changing level adds that level's classes");
// syllabus
ok((await call("/syllabus/B1",{method:"PUT",ck:tck,body:{intro:"Our B1 course",topics:[{title:"Coffee chains",summary:"Starbucks vs local cafés"},{title:"Remote work"}]}})).s===200,"teacher saves the B1 syllabus");
ok((await call("/syllabus/Z9",{method:"PUT",ck:tck,body:{}})).s===404,"unknown level -> 404");
// student side
const a=await call("/login",{method:"POST",body:{credential:"fake:early@example.com:E"}});
let my=await call("/my/syllabus",{ck:a.ck});
ok(my.s===200&&my.d.level.code==="B1"&&my.d.topics.length===2&&my.d.seen===false,"student sees own level's syllabus, not seen yet");
ok((await call("/my/syllabus/seen",{method:"POST",ck:a.ck,body:{}})).s===200&&(await call("/my/syllabus",{ck:a.ck})).d.seen===true,"Got it is remembered");
ok((await call("/me",{ck:a.ck})).d.student.syllabusSeen===true,"me shows syllabusSeen");
const c3=await call("/login",{method:"POST",body:{credential:"fake:third@example.com:T"}});
ok((await call("/my/syllabus",{ck:c3.ck})).d.level.code==="B2"&&(await call("/my/syllabus",{ck:c3.ck})).d.topics.length===0,"B2 student gets the B2 syllabus (empty), not B1");
for(const [m,p,body] of [["GET","/classes"],["GET","/classes?level=B1"],["GET","/classes/"+c1.d.class.id],["PATCH","/classes/"+c1.d.class.id,{title:"x"}],["POST","/classes",{title:"x",level:"B1"}],
  ["GET","/syllabus/B1"],["PUT","/syllabus/B1",{intro:"x"}],["GET","/students/"+sid(s1)+"/course"],["PUT","/students/"+sid(s1)+"/course",{items:[]}],["POST","/students/"+sid(s1)+"/course/sync",{}],["GET","/classes/"+ex.d.class.id]]){
  const r=await call(p,{method:m,ck:a.ck,body}); ok(r.s===403,`student blocked: ${m} ${p.replace(/[\w-]{16,}/g,":id")} -> ${r.s}`);
}
ok((await call("/my/syllabus",{ck:tck})).s===404,"/my/syllabus is student-only (teacher gets 404)");
ok((await call("/my/syllabus",{})).s===401,"signed out -> 401");
console.log(fails?`${fails} FAILED`:"ALL PASSED"); process.exit(fails?1:0);
