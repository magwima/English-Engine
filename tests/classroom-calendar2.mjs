/* Psotek Classroom: calendar part 2 — the private calendar link, asking to move a lesson, and "taught" from a lesson.
   Same server as tests/classroom-calendar.mjs (fresh local DB, --test-scheduled, DEV_FAKE and the RESEND/MAIL_FROM/TEACHER_EMAIL vars). */
const H="http://localhost:8787", B=H+"/api/class";
let fails=0; const ok=(c,m)=>{ console.log((c?"PASS ":"FAIL ")+m); if(!c) fails++; };
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function call(path,{method="GET",body,ck}={}){
  const h={"x-psotek":"1","content-type":"application/json"}; if(ck) h.cookie=ck;
  const r=await fetch(B+path,{method,headers:h,body:body?JSON.stringify(body):undefined});
  const sc=r.headers.get("set-cookie"); const t=await r.text(); let d={}; try{ d=JSON.parse(t); }catch{}
  return {s:r.status,d,t,h:r.headers,ck:sc?sc.split(";")[0]:null};
}
const wday=n=>{ const d=new Date(new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Warsaw"}).format(new Date())+"T00:00:00Z"); d.setUTCDate(d.getUTCDate()+n); return d.toISOString().slice(0,10); };
const tag=Date.now().toString(36);
const tck=(await call("/login",{method:"POST",body:{credential:"fake:mikekahuhu@gmail.com:M"}})).ck;
const A=(await call("/students",{method:"POST",ck:tck,body:{name:"Kasia",email:"kasia-"+tag+"@example.com",level:"B1"}})).d.student;
const Z=(await call("/students",{method:"POST",ck:tck,body:{name:"Zoltan",email:"zoltan-"+tag+"@example.com",level:"B1"}})).d.student;
const a=(await call("/login",{method:"POST",body:{credential:"fake:kasia-"+tag+"@example.com:K"}})).ck;
const z=(await call("/login",{method:"POST",body:{credential:"fake:zoltan-"+tag+"@example.com:Z"}})).ck;
await call("/notify",{method:"PUT",ck:tck,body:{email:{submitted:true,question:true,lessons:true,moveRequest:true},push:{},emailStudents:true}});
const outbox=async()=>(await call("/dev/outbox",{ck:tck})).d.outbox||[];
const book=(sid,b)=>call("/students/"+sid+"/lessons",{method:"POST",ck:tck,body:b});
const L=(await book(A.id,{day:wday(3),time:"17:00",repeatWeeks:3})).d.lessons;
const LZ=(await book(Z.id,{day:wday(4),time:"10:00"})).d.lessons[0];

// --- the private calendar link ---
let r=await call("/my/calendar/feed",{ck:a});
ok(r.s===200&&r.d.on===false,"no calendar link at first");
r=await call("/my/calendar/feed",{method:"POST",ck:a,body:{}});
ok(r.s===201&&/\/api\/class\/feed\/[A-Za-z0-9_-]{40,50}\.ics$/.test(r.d.url)&&r.d.webcal.startsWith("webcal://"),"a private link is made (https and webcal)");
const link1=r.d.url.replace(/^https?:\/\/[^/]+/,H);
let f=await fetch(link1); let t=await f.text();
ok(f.status===200&&f.headers.get("content-type").startsWith("text/calendar")&&(t.match(/BEGIN:VEVENT/g)||[]).length===3,"the link works without signing in: 3 lessons");
ok(t.includes("REFRESH-INTERVAL;VALUE=DURATION:PT1H")&&!t.includes("Zoltan")&&!t.includes(LZ.id),"it asks calendar apps to refresh, and has none of Zoltan's lessons");
ok((await call("/my/calendar/feed",{ck:a})).d.lastUsed>0,"the student sees when the calendar app last used it");
ok((await fetch(H+"/api/class/feed/"+"x".repeat(43)+".ics")).status===404,"a made-up link: 404");
await call("/lessons/"+L[0].id,{method:"PATCH",ck:tck,body:{time:"18:15"}});
t=await (await fetch(link1)).text();
ok(t.includes("UID:"+L[0].id+"@psotnyjez.com")&&/SEQUENCE:\d+/.test(t),"a moved lesson keeps its id (the calendar app updates it)");
await call("/lessons/"+L[2].id+"/cancel",{method:"POST",ck:tck,body:{}});
t=await (await fetch(link1)).text();
ok(t.includes("STATUS:CANCELLED"),"a cancelled lesson shows as cancelled in the subscribed calendar");
r=await call("/my/calendar/feed",{method:"POST",ck:a,body:{}});
ok((await fetch(link1)).status===404&&(await fetch(r.d.url.replace(/^https?:\/\/[^/]+/,H))).status===200,"a new link stops the old one");
const link2=r.d.url.replace(/^https?:\/\/[^/]+/,H);
await call("/students/"+A.id,{method:"PATCH",ck:tck,body:{status:"archived"}});
ok((await fetch(link2)).status===404,"archived student: the link stops");
await call("/students/"+A.id,{method:"PATCH",ck:tck,body:{status:"active"}});
const a2=(await call("/login",{method:"POST",body:{credential:"fake:kasia-"+tag+"@example.com:K"}})).ck;
ok((await call("/my/calendar/feed",{method:"DELETE",ck:a2})).d.on===false&&(await fetch(link2)).status===404,"turned off: the link stops");
ok((await call("/my/calendar/feed",{ck:tck})).s!==200,"the teacher has no student link");
r=await call("/backup.json",{ck:tck});
ok(!("cl_cal_feeds" in r.d.tables)&&"cl_lesson_requests" in r.d.tables,"the backup has requests but no calendar-link secrets");

// --- asking to move a lesson ---
const mv=(id,b,ck=a2)=>call("/my/lessons/"+id+"/move-request",{method:"POST",ck,body:b});
ok((await mv(L[1].id,{})).s===400,"empty request refused");
ok((await mv(L[1].id,{day:"2020-01-01"})).s===400,"a day in the past refused");
ok((await mv(L[1].id,{day:wday(11),time:"9:5"})).s===400,"bad time refused");
ok((await mv(LZ.id,{message:"hi"})).s===404,"can't ask to move someone else's lesson");
ok((await mv(L[2].id,{message:"hi"})).s===400,"can't ask to move a cancelled lesson");
const ob0=(await outbox()).length;
r=await mv(L[1].id,{message:"Business trip, sorry. Thursday?",day:wday(11),time:"18:00"});
ok(r.s===201&&r.d.lesson.request.status==="open"&&r.d.lesson.request.wantDay===wday(11),"Kasia asks to move next week's lesson to Thursday 18:00");
ok((await mv(L[1].id,{message:"again"})).s===409,"only one open request per lesson");
await sleep(400); let ob=await outbox();
ok(ob.length===ob0+1&&ob.at(-1).to==="teacher@example.com"&&ob.at(-1).subject==="Kasia asks to move a lesson"&&!ob.at(-1).text.includes("Business trip"),"the teacher is told (without the message text)");
ok((await call("/me",{ck:tck})).d.moves===1,"the Calendar tab shows 1 request");
r=await call(`/calendar?from=${wday(0)}&to=${wday(14)}`,{ck:tck});
ok(r.d.requests.length===1&&r.d.requests[0].student==="Kasia"&&r.d.requests[0].message.startsWith("Business"),"the teacher's calendar lists it");
ok(r.d.lessons.find(l=>l.id===L[1].id).request.status==="open","and marks the lesson");
r=await call(`/my/calendar?from=${wday(0)}&to=${wday(30)}`,{ck:z});
ok(r.d.lessons.every(l=>!l.request),"Zoltan sees nothing of it");
// decline
r=await call("/lessons/"+L[1].id+"/decline",{method:"POST",ck:tck,body:{note:"Thursday is full, sorry!"}});
ok(r.s===200&&r.d.lessons[0].request.status==="declined","the teacher says no");
await sleep(400); ob=await outbox();
ok(ob.at(-1).to===`kasia-${tag}@example.com`&&ob.at(-1).subject==="Your lesson stays as it is"&&ob.at(-1).text.includes("Thursday is full"),"Kasia is told, with the note");
ok((await call("/lessons/"+L[1].id+"/decline",{method:"POST",ck:tck,body:{}})).s===404,"nothing left to decline");
ok((await call("/lessons/"+L[1].id+"/decline",{method:"POST",ck:a2,body:{}})).s===403,"a student can't decline");
// ask again, then the teacher moves it: request closed
r=await mv(L[1].id,{message:"Friday then?",day:wday(12)});
ok(r.s===201,"she can ask again after a no");
r=await call("/my/lessons/"+L[1].id+"/move-request",{method:"DELETE",ck:a2});
ok(r.d.lesson.request&&r.d.lesson.request.status==="declined","taking it back removes the open request");
await mv(L[1].id,{message:"Friday then?",day:wday(12),time:"17:00"});
r=await call("/lessons/"+L[1].id,{method:"PATCH",ck:tck,body:{day:wday(12),time:"17:00"}});
ok(r.d.lessons[0].request.status==="done"&&(await call("/me",{ck:tck})).d.moves===0,"moving the lesson closes the request");
await call("/notify",{method:"PUT",ck:tck,body:{email:{submitted:true,question:true},push:{},emailStudents:false}});
console.log(fails?`${fails} FAILED`:"ALL PASSED");
