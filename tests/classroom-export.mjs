/* Psotek Classroom: the teacher's spreadsheets and backup, and the home-screen app files.
   Run on a local server: npx wrangler dev --local --var DEV_FAKE:1   (any database state is fine) */
const H="http://localhost:8787", B=H+"/api/class";
let fails=0; const ok=(c,m)=>{ console.log((c?"PASS ":"FAIL ")+m); if(!c) fails++; };
async function call(path,{method="GET",body,ck}={}){
  const h={"x-psotek":"1","content-type":"application/json"}; if(ck) h.cookie=ck;
  const r=await fetch(B+path,{method,headers:h,body:body?JSON.stringify(body):undefined});
  const sc=r.headers.get("set-cookie"); const t=new TextDecoder("utf-8",{ignoreBOM:true}).decode(await r.arrayBuffer()); let d={}; try{ d=JSON.parse(t); }catch{}
  return {s:r.status,d,t,h:r.headers,ck:sc?sc.split(";")[0]:null};
}
const tag=Date.now().toString(36);
const tck=(await call("/login",{method:"POST",body:{credential:"fake:mikekahuhu@gmail.com:M"}})).ck;
const A=(await call("/students",{method:"POST",ck:tck,body:{name:"=HYPERLINK(\"x\") Zażółć "+tag,email:"exp-"+tag+"@example.com",level:"B1",notes:"SECRET-NOTE-"+tag}})).d.student;
await call("/students/"+A.id+"/lessons",{method:"POST",ck:tck,body:{day:"2030-01-07",time:"17:00",place:"https://meet.google.com/x"}});
const sck=(await call("/login",{method:"POST",body:{credential:"fake:exp-"+tag+"@example.com:S"}})).ck;
await call("/push",{method:"POST",ck:sck,body:{endpoint:"https://fcm.googleapis.com/fcm/send/"+tag,keys:{p256dh:"B".repeat(87),auth:"a".repeat(22)}}});

for(const p of ["/export/students.csv","/export/homework.csv","/export/lessons.csv","/backup.json"])
  ok((await call(p,{ck:sck})).s===403,"a student can't download "+p);
ok((await call("/backup.json")).s===401,"signed out: no backup");

let r=await call("/export/students.csv",{ck:tck});
ok(r.s===200&&r.h.get("content-type").startsWith("text/csv")&&/attachment; filename="classroom-students-\d{4}-\d{2}-\d{2}\.csv"/.test(r.h.get("content-disposition")),"students.csv downloads");
ok(r.t.charCodeAt(0)===0xFEFF&&r.t.includes("\r\n"),"with a BOM (Excel keeps ż, ó) and CRLF lines");
ok(r.t.includes(`"'=HYPERLINK(""x"") Zażółć ${tag}"`),"a cell starting with = is made safe, quotes doubled");
ok(!r.t.includes("SECRET-NOTE-"+tag)&&!r.t.includes("Private notes"),"private notes left out by default");
ok(r.t.includes('"2030-01-07 17:00"'),"next lesson shown");
r=await call("/export/students.csv?notes=1",{ck:tck});
ok(r.t.includes("SECRET-NOTE-"+tag)&&r.t.includes("Private notes"),"notes included when asked");
r=await call("/export/lessons.csv",{ck:tck});
ok(r.s===200&&r.t.includes('"2030-01-07","17:00","60","Online","https://meet.google.com/x","scheduled"'),"lessons.csv");
r=await call("/export/homework.csv",{ck:tck});
ok(r.s===200&&r.t.split("\r\n")[0].includes("Due"),"homework.csv");
r=await call("/backup.json",{ck:tck});
ok(r.s===200&&r.d.app==="Psotek Classroom"&&r.d.tables.cl_students.some(s=>s.id===A.id)&&r.d.tables.cl_lessons.length>=1,"backup has students and lessons");
ok(!("cl_sessions" in r.d.tables)&&!("cl_push_subs" in r.d.tables)&&!r.t.includes("fcm.googleapis.com/fcm/send/"+tag),"no sign-ins or phone addresses in the backup");
ok(r.d.counts.cl_students===r.d.tables.cl_students.length,"counts match");
ok((await call("/export/nothing.csv",{ck:tck})).s===404,"unknown export: 404");

// home-screen app files
const man=await (await fetch(H+"/classroom.webmanifest")).json();
ok(man.start_url==="/classroom"&&man.display==="standalone"&&man.icons.some(i=>i.purpose==="maskable")&&man.icons.some(i=>i.sizes==="512x512"),"manifest: standalone, 512 icon, maskable icon");
for(const i of man.icons) ok((await fetch(H+i.src)).headers.get("content-type")==="image/png","icon "+i.src+" is served");
ok((await fetch(H+"/classroom-apple-touch-icon.png")).status===200,"iPhone icon is served");
const off=await fetch(H+"/classroom-offline",{redirect:"manual"}); ok(off.status===200&&(await off.text()).includes("You're offline"),"offline page is served");
const page=await (await fetch(H+"/classroom")).text();
ok(page.includes('rel="manifest" href="/classroom.webmanifest"')&&page.includes("classroom-apple-touch-icon.png"),"the page links the manifest and the iPhone icon");
console.log(fails?`${fails} FAILED`:"ALL PASSED");
