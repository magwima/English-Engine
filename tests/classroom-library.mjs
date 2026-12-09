/* Psotek Classroom: the B1/B2 course library (content/library/seed-b1-b2.sql).
   Run on a fresh local database, like the other classroom tests:
     npx wrangler d1 execute psotek --local --file src/classroom-schema.sql
     npx wrangler dev --local --var DEV_FAKE:1      then: node tests/classroom-library.mjs
   The test loads the seed itself (twice, to check it is safe to repeat), with wrangler d1 execute --local. */
import { execFileSync } from "node:child_process";
import * as b1 from "../content/library/b1.mjs";
import * as b2 from "../content/library/b2.mjs";
const B="http://localhost:8787/api/class";
let fails=0; const ok=(c,m)=>{ console.log((c?"PASS ":"FAIL ")+m); if(!c) fails++; };
async function call(path,{method="GET",body,ck}={}){
  const h={"content-type":"application/json","x-psotek":"1"}; if(ck) h.cookie=ck;
  const r=await fetch(B+path,{method,headers:h,body:body?JSON.stringify(body):undefined});
  const sc=r.headers.get("set-cookie"); let d={}; try{ d=await r.json(); }catch{}
  return {s:r.status,d,ck:sc?sc.split(";")[0]:null};
}
const seed=()=>execFileSync("npx",["wrangler","d1","execute","psotek","--local","--file","content/library/seed-b1-b2.sql"],{stdio:"pipe"});
const tck=(await call("/login",{method:"POST",body:{credential:"fake:mikekahuhu@gmail.com:M"}})).ck;

// the teacher already has one B1 class and a B1 student before the library is loaded
const own=await call("/classes",{method:"POST",ck:tck,body:{title:"My own first class",level:"B1"}});
const st=await call("/students",{method:"POST",ck:tck,body:{name:"Lib Student",email:"lib@example.com",level:"B1"}});
await call("/syllabus/B2",{method:"PUT",ck:tck,body:{intro:"Teacher's own B2 intro",topics:[{title:"Mine"}]}});
seed();

let lib=(await call("/classes?level=B1",{ck:tck})).d.classes;
ok(lib.length===15&&lib[0].id===own.d.class.id,"12 B1 classes + 2 slide classes added after the teacher's own class");
ok(lib.slice(1,13).map(c=>c.title).join("|")===b1.classes.map(c=>c.title).join("|")&&lib[13].id==="lib-b1-t1","B1 classes are in course order, slide classes last");
ok((await call("/classes?level=B2",{ck:tck})).d.classes.length===13,"13 B2 classes");
ok((await call("/classes?level=A2",{ck:tck})).d.classes.length===3,"3 A2 slide classes");

// every class reads back exactly as written
let same=true;
for (const L of [b1,b2]) for (const [i,c] of L.classes.entries()) {
  const id=`lib-${L.level.toLowerCase()}-${String(i+1).padStart(2,"0")}`;
  const r=(await call("/classes/"+id,{ck:tck})).d.class;
  if(!r||r.title!==c.title||r.level!==L.level||r.content.vocab.length!==c.vocab.length||r.content.reading.text!==c.reading.text.trim()||r.content.goals.length!==4||r.content.readingQuestions.length<2||!r.content.readingQuestions[0].answer||r.shortTask.answers.length!==c.shortTask.questions.length
    ||r.content.video.url!==c.video.url||r.content.video.title!==c.video.title||r.content.video.trueFalse[0].answer!==c.video.trueFalse[0][1]
    ||r.shortTask.questions.length!==c.shortTask.questions.length||r.longTask.minWords!==c.longTask.minWords||r.longTask.questions.length!==0||r.speakingTask.questions.length!==c.speakingTask.questions.length)
    { same=false; console.log("  mismatch:",id); }
}
ok(same,"all 24 classes read back complete (goals, reading questions, video title, homework with answer keys)");

// saving a class unchanged through the editor's API keeps it valid
const one=(await call("/classes/lib-b2-06",{ck:tck})).d.class;
const re=await call("/classes/lib-b2-06",{method:"PATCH",ck:tck,body:{content:one.content,shortTask:one.shortTask,longTask:one.longTask,speakingTask:one.speakingTask}});
ok(re.s===200&&JSON.stringify(re.d.class.content)===JSON.stringify(one.content),"a library class saves back unchanged through the API");

// syllabus: B1 written, the teacher's own B2 kept
const sy1=(await call("/syllabus/B1",{ck:tck})).d, sy2=(await call("/syllabus/B2",{ck:tck})).d;
ok(sy1.topics.length===12&&sy1.intro.startsWith("Welcome to the B1 course"),"B1 syllabus loaded");
ok(sy2.intro==="Teacher's own B2 intro","existing B2 syllabus not overwritten");

// the current B1 student got the classes, after what they already had
let co=(await call("/students/"+st.d.student.id+"/course",{ck:tck})).d.course;
ok(co.length===15&&co[0].id===own.d.class.id&&co[1].id==="lib-b1-01"&&co[12].id==="lib-b1-12"&&co[14].id==="lib-b1-t2","current B1 student's course gets the 14 classes in order");

// running the seed again changes nothing, and never overwrites the teacher's edits
await call("/classes/lib-b1-03",{method:"PATCH",ck:tck,body:{title:"Sleep (my version)"}});
seed();
ok((await call("/classes?level=B1",{ck:tck})).d.classes.length===15,"second run adds no duplicates");
ok((await call("/classes/lib-b1-03",{ck:tck})).d.class.title==="Sleep (my version)","second run keeps the teacher's edit");
ok((await call("/students/"+st.d.student.id+"/course",{ck:tck})).d.course.length===15,"second run doesn't add course entries twice");

// a new B1 student gets the whole course
const st2=await call("/students",{method:"POST",ck:tck,body:{name:"Later B1",email:"later-b1@example.com",level:"B1"}});
ok((await call("/students/"+st2.d.student.id+"/course",{ck:tck})).d.course.length===15,"a new B1 student gets the course");

// the student sees the video title (and never the true/false answers) on a taught class
const tg=await call("/students/"+st.d.student.id+"/taught",{method:"POST",ck:tck,body:{classId:"lib-b1-01",date:new Date().toISOString().slice(0,10)}});
const sck=(await call("/login",{method:"POST",body:{credential:"fake:lib@example.com:L"}})).ck;
const mine=await call("/my/classes/"+tg.d.taught.id,{ck:sck});
ok(mine.s===200&&mine.d.class.content.video.title.startsWith("Tim Urban")&&!("answer" in mine.d.class.content.video.trueFalse[0]),"student sees the taught class with its video title, without true/false answers");

console.log(fails?`\n${fails} FAILED`:"\nALL PASSED"); process.exit(fails?1:0);
