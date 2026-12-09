/* Psotek Classroom: classes as slides, in-class exercises (answers only after the student checks), and the seed's update rule.
   Run after tests/classroom-library.mjs on the same local database (it needs the library loaded). */
import { execFileSync } from "node:child_process";
const B="http://localhost:8787/api/class";
let fails=0; const ok=(c,m)=>{ console.log((c?"PASS ":"FAIL ")+m); if(!c) fails++; };
async function call(path,{method="GET",body,ck}={}){
  const h={"content-type":"application/json","x-psotek":"1"}; if(ck) h.cookie=ck;
  const r=await fetch(B+path,{method,headers:h,body:body?JSON.stringify(body):undefined});
  const sc=r.headers.get("set-cookie"); let d={}; try{ d=await r.json(); }catch{}
  return {s:r.status,d,ck:sc?sc.split(";")[0]:null};
}
const tck=(await call("/login",{method:"POST",body:{credential:"fake:mikekahuhu@gmail.com:M"}})).ck;
const st=await call("/students",{method:"POST",ck:tck,body:{name:"Slide Student",email:"slides@example.com",level:"A2"}});
const other=await call("/students",{method:"POST",ck:tck,body:{name:"Other",email:"other-slides@example.com",level:"A2"}});
const sid=st.d.student.id, day=new Date().toISOString().slice(0,10);
const sck=(await call("/login",{method:"POST",body:{credential:"fake:slides@example.com:S"}})).ck;
const ock=(await call("/login",{method:"POST",body:{credential:"fake:other-slides@example.com:O"}})).ck;

// teacher view: slides with answers, for presenting
const t=(await call("/classes/lib-a2-t1",{ck:tck})).d.class;
const exT=t.slides.flatMap(s=>s.blocks).filter(b=>b.t==="ex");
ok(t.slides.length>=8&&t.slides[0].dark&&exT.length===4&&exT[0].items[0].a==="in","teacher gets the slides with answers");

// student: only after the class is taught, and with no answers
ok((await call("/my/classes/whatever12345",{ck:sck})).s===404,"untaught class not visible");
const tg=(await call("/students/"+sid+"/taught",{method:"POST",ck:tck,body:{classId:"lib-a2-t1",date:day}})).d.taught;
let c=(await call("/my/classes/"+tg.id,{ck:sck})).d.class;
const exS=c.slides.flatMap(s=>s.blocks).filter(b=>b.t==="ex");
ok(exS.length===4&&exS.every(b=>b.items.every(it=>!("a" in it)))&&!JSON.stringify(c).includes('"a":"in"'),"student slides carry no answers");
ok(!("slidesText" in c.content),"student doesn't get the slide source (it holds the answers)");

// check: confirm -> results + key, saved, then locked
const ex1=exS[0];
const bad=await call("/my/classes/"+tg.id+"/check",{method:"POST",ck:sck,body:{ex:ex1.id,answers:[]}});
ok(bad.s===400,"empty answers refused");
const r=await call("/my/classes/"+tg.id+"/check",{method:"POST",ck:sck,body:{ex:ex1.id,answers:["in","on","on"]}});
ok(r.s===201&&r.d.results[0]===true&&r.d.results[1]===false&&r.d.results[2]===true&&r.d.results[3]===false&&r.d.key[1]==="at"&&r.d.total===10&&r.d.right===2,"checked: right/wrong and the key come back");
const again=await call("/my/classes/"+tg.id+"/check",{method:"POST",ck:sck,body:{ex:ex1.id,answers:["in","at","on"]}});
ok(again.s===409&&again.d.answers[1]==="on","second try refused: answers are locked");
c=(await call("/my/classes/"+tg.id,{ck:sck})).d.class;
ok(c.done[ex1.id]&&c.done[ex1.id].key[0]==="in"&&!c.done[exS[1].id],"reopening shows the checked exercise with its key, others still open");
ok((await call("/my/classes/"+tg.id+"/check",{method:"POST",ck:ock,body:{ex:ex1.id,answers:["in"]}})).s===404,"another student can't check in this class");
ok((await call("/my/classes/"+tg.id+"/check",{method:"POST",ck:sck,body:{ex:"nope",answers:["x"]}})).s===404,"unknown exercise -> 404");

// an auto-built class (from the form): T/F and matching become exercises
const tb=(await call("/students/"+sid+"/taught",{method:"POST",ck:tck,body:{classId:"lib-b1-02",date:day}})).d.taught;
const cb=(await call("/my/classes/"+tb.id,{ck:sck})).d.class;
const ids=cb.slides.flatMap(s=>s.blocks).filter(b=>b.t==="ex").map(b=>b.id);
ok(ids.includes("auto-tf")&&ids.includes("auto-match-1")&&ids.includes("auto-read")&&cb.slides.some(s=>s.kicker==="TODAY"),"form classes get goals, matching, reading check and true/false slides");
const tf=await call("/my/classes/"+tb.id+"/check",{method:"POST",ck:sck,body:{ex:"auto-tf",answers:["True","True"]}});
ok(tf.s===201&&tf.d.results[0]===true&&tf.d.results[1]===false&&tf.d.key[1]==="False","true/false checks");
const rd=await call("/my/classes/"+tb.id+"/check",{method:"POST",ck:sck,body:{ex:"auto-read",answers:["streaks"]}});
ok(rd.s===201&&rd.d.results.every(x=>x===null)&&rd.d.total===0&&rd.d.key[0].startsWith("Streaks"),"open questions aren't marked, model answers shown");

// undoing "taught" also removes the checked answers
ok((await call("/taught/"+tg.id,{method:"DELETE",ck:tck})).s===200,"undo taught with checked answers works");

// the teacher's own slides: mistakes are shown when saving
const bad2=await call("/classes",{method:"POST",ck:tck,body:{title:"Broken",level:"A2",content:{slidesText:"=== Test\n? Pick\n1. It is [a/b] thing. = c"}}});
ok(bad2.s===400&&/isn't one of the options/.test(bad2.d.error),"slide mistakes are reported");
const good=await call("/classes",{method:"POST",ck:tck,body:{title:"Mine",level:"A2",content:{slidesText:"=== Test\n? Pick\n1. It is [a/b] thing. = a"}}});
ok(good.s===201&&good.d.class.slides[0].blocks[0].items[0].a==="a","teacher saves own slides");

// seed update rule: unedited library classes take the new version, edited ones don't
execFileSync("npx",["wrangler","d1","execute","psotek","--local","--command","UPDATE cl_classes SET content = '{}', updated = created WHERE id = 'lib-b2-04'"],{stdio:"pipe"});
execFileSync("npx",["wrangler","d1","execute","psotek","--local","--file","content/library/seed-b1-b2.sql"],{stdio:"pipe"});
ok((await call("/classes/lib-b2-04",{ck:tck})).d.class.content.vocab?.length===12,"unedited library class is brought up to date by the seed");
ok((await call("/classes/lib-b1-03",{ck:tck})).d.class.title==="Sleep (my version)","edited class is left alone");

console.log(fails?`\n${fails} FAILED`:"\nALL PASSED"); process.exit(fails?1:0);
