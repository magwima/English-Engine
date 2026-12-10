/* Psotek Classroom: lesson calendar tests (booking, weekly repeat, moving, cancelling, .ics, privacy, reminders).
   Run on a fresh local database against:
   npx wrangler dev --local --test-scheduled --var DEV_FAKE:1 --var RESEND_API_KEY:x --var MAIL_FROM:x --var TEACHER_EMAIL:teacher@example.com
   With DEV_FAKE=1 no email leaves the machine: they go to /dev/outbox. */
const B="http://localhost:8787/api/class";
let fails=0; const ok=(c,m)=>{ console.log((c?"PASS ":"FAIL ")+m); if(!c) fails++; };
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function call(path,{method="GET",body,ck,raw}={}){
  const h={"x-psotek":"1","content-type":"application/json"}; if(ck) h.cookie=ck;
  const r=await fetch(B+path,{method,headers:h,body:body?JSON.stringify(body):undefined});
  const sc=r.headers.get("set-cookie"); let d={}, t="";
  if(raw) t=await r.text(); else { try{ d=await r.json(); }catch{} }
  return {s:r.status,d,t,h:r.headers,ck:sc?sc.split(";")[0]:null};
}
const wday=n=>{ const d=new Date(new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Warsaw"}).format(new Date())+"T00:00:00Z"); d.setUTCDate(d.getUTCDate()+n); return d.toISOString().slice(0,10); };
const tck=(await call("/login",{method:"POST",body:{credential:"fake:mikekahuhu@gmail.com:M"}})).ck;
const A=(await call("/students",{method:"POST",ck:tck,body:{name:"Ola",email:"ola@example.com",level:"B1"}})).d.student;
const Bs=(await call("/students",{method:"POST",ck:tck,body:{name:"Radu",email:"radu@example.com",level:"B2"}})).d.student;
const a=(await call("/login",{method:"POST",body:{credential:"fake:ola@example.com:O"}})).ck;
const b=(await call("/login",{method:"POST",body:{credential:"fake:radu@example.com:R"}})).ck;
await call("/notify",{method:"PUT",ck:tck,body:{email:{submitted:true,question:true,lessons:true},push:{},emailStudents:false}});
const outbox=async()=>(await call("/dev/outbox",{ck:tck})).d.outbox||[];

// --- booking: validation ---
const book=(sid,body,ck=tck)=>call("/students/"+sid+"/lessons",{method:"POST",ck,body});
ok((await book(A.id,{day:"2026-13-01",time:"17:00"})).s===400,"bad date refused");
ok((await book(A.id,{day:wday(3),time:"25:00"})).s===400,"bad time refused");
ok((await book(A.id,{day:wday(3),time:"17:00",minutes:5})).s===400,"5-minute lesson refused");
ok((await book(A.id,{day:wday(3),time:"17:00",mode:"phone"})).s===400,"unknown mode refused");
ok((await book(A.id,{day:wday(3),time:"17:00",place:"javascript:alert(1)"})).s===400,"javascript: link refused");
ok((await book(A.id,{day:wday(3),time:"17:00",place:"http://meet.example.com/x"})).s===400,"http (not https) link refused");
ok((await book(A.id,{day:wday(3),time:"17:00",repeatWeeks:60})).s===400,"more than 52 weeks refused");
ok((await book(A.id,{day:wday(3),time:"17:00"},a)).s===403,"a student can't book lessons");
ok((await book("nosuchstudent1",{day:wday(3),time:"17:00"})).s===404,"unknown student: 404");

// --- booking: one lesson and a weekly series ---
const ob0=(await outbox()).length;
let r=await book(A.id,{day:wday(1),time:"17:00",minutes:60,mode:"online",place:"https://meet.google.com/abc-defg-hij",note:"Bring your CV"});
ok(r.s===201&&r.d.lessons.length===1&&r.d.lessons[0].place.startsWith("https://meet")&&r.d.clashes.length===0,"one lesson booked for tomorrow");
const L1=r.d.lessons[0];
r=await book(Bs.id,{day:wday(2),time:"09:00",minutes:45,mode:"in_person",place:"Café Nero, ul. Długa 5",repeatWeeks:4});
ok(r.s===201&&r.d.lessons.length===4&&r.d.lessons.map(l=>l.day).join()===[2,9,16,23].map(wday).join()&&r.d.lessons.every(l=>l.series),"weekly: 4 lessons, a week apart");
const S=r.d.lessons;
r=await book(A.id,{day:wday(9),time:"09:30",minutes:60});
ok(r.s===201&&r.d.clashes.length===1&&r.d.clashes[0].student==="Radu","overlap with another student is warned about (still booked)");
const L2=r.d.lessons[0];
await sleep(400);
ok((await outbox()).length===ob0,"no email to students while 'Email students' is off");

// --- the student's calendar: only their own ---
r=await call(`/my/calendar?from=${wday(-3)}&to=${wday(30)}`,{ck:a});
ok(r.s===200&&r.d.lessons.length===2&&r.d.lessons.every(l=>l.id!==S[0].id),"Ola sees her 2 lessons and none of Radu's");
ok(r.d.next&&r.d.next.id===L1.id&&r.d.next.note==="Bring your CV","her next lesson is tomorrow, with the note");
ok(r.d.today===wday(0),"today is the Polish date");
ok((await call(`/my/calendar?from=${wday(0)}&to=${wday(400)}`,{ck:a})).s===400,"more than 120 days at once refused");
ok((await call(`/my/calendar?from=x&to=y`,{ck:a})).s===400,"bad range refused");
r=await call(`/my/calendar?from=${wday(-3)}&to=${wday(30)}`,{ck:b});
ok(r.d.lessons.length===4&&r.d.next.id===S[0].id,"Radu sees his 4");
ok((await call("/calendar?from="+wday(0)+"&to="+wday(6),{ck:a})).s===403,"a student can't open the teacher's calendar");
ok((await call("/students/"+Bs.id+"/lessons",{ck:a})).s===403,"a student can't list another student's lessons");
ok((await call("/lessons/"+L1.id,{ck:b})).s===403,"a student can't open a lesson by id");
ok((await call("/lessons/"+L1.id+"/cancel",{method:"POST",ck:a,body:{}})).s===403,"a student can't cancel");

// --- .ics ---
r=await call("/my/lessons/"+L1.id+".ics",{ck:a,raw:true});
ok(r.s===200&&r.h.get("content-type").startsWith("text/calendar")&&/attachment/.test(r.h.get("content-disposition")),".ics download for her own lesson");
ok(r.t.includes("BEGIN:VEVENT")&&r.t.includes("UID:"+L1.id+"@psotnyjez.com")&&r.t.includes("SUMMARY:English lesson (online)")&&r.t.includes("\r\n"),"it has the event, a stable id and CRLF lines");
const dt=r.t.match(/DTSTART:(\d{8}T\d{6}Z)/)[1], de=r.t.match(/DTEND:(\d{8}T\d{6}Z)/)[1];
const exp=new Date(L1.start).toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");
ok(dt===exp&&de.slice(9,11)-dt.slice(9,11)===1,"start in UTC, one hour long: "+dt);
const wHour=new Date(L1.start).toLocaleTimeString("en-GB",{timeZone:"Europe/Warsaw",hour:"2-digit",minute:"2-digit"});
ok(wHour==="17:00","17:00 Polish time is the same moment ("+wHour+")");
ok(!r.t.includes("Ola")&&!/teacher/i.test(r.t.replace("Classroom","")),"no names in the file");
ok((await call("/my/lessons/"+S[0].id+".ics",{ck:a,raw:true})).s===404,"Radu's lesson .ics: 404 for Ola");
r=await call("/my/calendar.ics",{ck:b,raw:true});
ok(r.s===200&&(r.t.match(/BEGIN:VEVENT/g)||[]).length===4&&r.t.includes("LOCATION:Café Nero\\, ul. Długa 5"),"all of Radu's lessons in one file, place escaped");
ok(r.t.split("\r\n").every(l=>new TextEncoder().encode(l).length<=75),"lines are folded to 75 bytes");

// --- summer time: 17:00 in July is 15:00 UTC ---
r=await book(A.id,{day:"2027-07-01",time:"17:00"});
ok(new Date(r.d.lessons[0].start).toISOString()==="2027-07-01T15:00:00.000Z","summer: 17:00 Polish time = 15:00 UTC");
r=await book(A.id,{day:"2027-03-28",time:"02:30"});   // the hour that doesn't exist when clocks go forward
ok(r.s===201,"a time in the clock-change gap doesn't break anything");
await call("/lessons/"+r.d.lessons[0].id,{method:"DELETE",ck:tck});

// --- moving ---
r=await call("/lessons/"+L1.id,{method:"PATCH",ck:tck,body:{day:wday(4),time:"18:30",note:"Moved because of a holiday"}});
ok(r.s===200&&r.d.lessons[0].day===wday(4)&&r.d.lessons[0].time==="18:30"&&r.d.lessons[0].movedFrom===wday(1)+" 17:00","one lesson moved, old time kept");
r=await call("/lessons/"+L1.id,{method:"PATCH",ck:tck,body:{time:"25:61"}});
ok(r.s===400,"bad new time refused");
r=await call("/lessons/"+S[1].id,{method:"PATCH",ck:tck,body:{day:wday(10),time:"10:00",scope:"following"}});
ok(r.s===200&&r.d.lessons.length===3&&r.d.lessons.map(l=>l.day).join()===[10,17,24].map(wday).join()&&r.d.lessons.every(l=>l.time==="10:00"),"this and following: 3 lessons moved a day later, to 10:00");
r=await call(`/my/calendar?from=${wday(-3)}&to=${wday(30)}`,{ck:b});
ok(r.d.lessons[0].day===wday(2)&&r.d.lessons[0].time==="09:00","the first week stays where it was");

// --- cancelling ---
r=await call("/lessons/"+S[2].id+"/cancel",{method:"POST",ck:tck,body:{note:"I'm away that week, sorry!"}});
ok(r.s===200&&r.d.lessons[0].status==="cancelled","one lesson cancelled");
r=await call(`/my/calendar?from=${wday(-3)}&to=${wday(30)}`,{ck:b});
const c2=r.d.lessons.find(l=>l.id===S[2].id);
ok(c2&&c2.status==="cancelled"&&c2.note==="I'm away that week, sorry!","Radu still sees it, crossed out, with the note");
r=await call("/my/lessons/"+S[2].id+".ics",{ck:b,raw:true});
ok(r.t.includes("STATUS:CANCELLED"),"its .ics says cancelled");
r=await call("/lessons/"+S[2].id+"/restore",{method:"POST",ck:tck,body:{}});
ok(r.d.lessons[0].status==="scheduled"&&!r.d.lessons[0].note,"undo cancel");
r=await call("/lessons/"+S[1].id+"/cancel",{method:"POST",ck:tck,body:{scope:"following",note:"Course paused"}});
ok(r.d.lessons.length===3&&r.d.lessons.every(l=>l.status==="cancelled"),"cancel this and the following");

// --- the teacher's week ---
r=await call(`/calendar?from=${wday(0)}&to=${wday(13)}`,{ck:tck});
ok(r.s===200&&r.d.lessons.some(l=>l.student==="Ola")&&r.d.lessons.some(l=>l.student==="Radu"),"the teacher sees every student's lessons");
ok((await call(`/calendar?from=${wday(0)}&to=${wday(400)}`,{ck:tck})).s===400,"teacher view: at most a year (370 days)");
ok((await call(`/calendar?from=${wday(0)}&to=${wday(360)}`,{ck:tck})).s===200,"teacher view: a whole year is fine");
r=await call("/students/"+A.id+"/lessons",{ck:tck});
ok(r.s===200&&r.d.lessons.length>=2,"a student's lessons on their page");

// --- removing a booking made by mistake ---
r=await call("/lessons/"+L2.id,{method:"DELETE",ck:tck});
ok(r.s===200&&r.d.removed===1&&(await call("/lessons/"+L2.id,{ck:tck})).s===404,"removed");

// --- archived students drop out of the teacher's calendar ---
await call("/students/"+Bs.id,{method:"PATCH",ck:tck,body:{status:"archived"}});
r=await call(`/calendar?from=${wday(0)}&to=${wday(13)}`,{ck:tck});
ok(!r.d.lessons.some(l=>l.student==="Radu"),"archived student's lessons are hidden");
ok((await book(Bs.id,{day:wday(5),time:"12:00"})).s===400,"no booking for an archived student");
await call("/students/"+Bs.id,{method:"PATCH",ck:tck,body:{status:"active"}});

// --- reminders: the evening before ---
await call("/notify",{method:"PUT",ck:tck,body:{email:{submitted:true,question:true,lessons:true},push:{},emailStudents:true}});
const n0=(await outbox()).length;
r=await book(A.id,{day:wday(1),time:"08:15",mode:"in_person"});
await sleep(400);
let ob=await outbox();
ok(ob.length===n0+1&&ob.at(-1).to==="ola@example.com"&&ob.at(-1).subject==="Lesson booked","booking with student emails on: 'Lesson booked' email");
await fetch("http://localhost:8787/__scheduled?cron="+encodeURIComponent("0 16 * * *"));
await sleep(900); ob=await outbox();
const toOla=ob.filter(e=>e.to==="ola@example.com"&&e.subject==="Lesson tomorrow");
ok(toOla.length===1&&toOla[0].text.includes("08:15")&&toOla[0].text.includes("in person"),"Ola gets 'Lesson tomorrow' at 08:15, in person");
const toT=ob.filter(e=>e.to==="teacher@example.com"&&/^Tomorrow: /.test(e.subject));
ok(toT.length===1&&toT[0].text.includes("Ola"),"the teacher gets tomorrow's list");
await fetch("http://localhost:8787/__scheduled?cron="+encodeURIComponent("0 16 * * *"));
await sleep(700);
ok((await outbox()).filter(e=>e.subject==="Lesson tomorrow").length===1,"no second reminder for the same lesson");
r=await call("/lessons/"+r.d.lessons[0].id+"/cancel",{method:"POST",ck:tck,body:{note:"Sorry, ill"}});
await sleep(400); ob=await outbox();
ok(ob.at(-1).subject==="Lesson cancelled"&&ob.at(-1).text.includes("Sorry, ill"),"cancel: the student is told, with the note");
await call("/notify",{method:"PUT",ck:tck,body:{email:{submitted:true,question:true},push:{},emailStudents:false}});
console.log(fails?`${fails} FAILED`:"ALL PASSED");
