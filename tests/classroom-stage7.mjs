/* Psotek Classroom stage 7 tests: notification settings, phone notifications (web push) and emails.
   Needs extra vars on the local server (see tests/README or the PR): VAPID keys, RESEND_API_KEY, MAIL_FROM, TEACHER_EMAIL,
   and --test-scheduled. With DEV_FAKE=1 no email leaves the machine: they go to /dev/outbox.
   A tiny push service on localhost:8799 receives the phone notifications and decrypts them like a phone would. */
import http from "node:http";
import { webcrypto as wc } from "node:crypto";
const B="http://localhost:8787/api/class", PUSH="http://localhost:8799";
let fails=0; const ok=(c,m)=>{ console.log((c?"PASS ":"FAIL ")+m); if(!c) fails++; };
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function call(path,{method="GET",body,ck}={}){
  const h={"x-psotek":"1","content-type":"application/json"}; if(ck) h.cookie=ck;
  const r=await fetch(B+path,{method,headers:h,body:body?JSON.stringify(body):undefined});
  const sc=r.headers.get("set-cookie"); let d={}; try{ d=await r.json(); }catch{}
  return {s:r.status,d,ck:sc?sc.split(";")[0]:null};
}
const b64u=b=>Buffer.from(b).toString("base64url"), unb=s=>new Uint8Array(Buffer.from(s,"base64url"));
/* ---- a fake phone: its keys, and a push service that decrypts what arrives ---- */
async function phone(){
  const kp=await wc.subtle.generateKey({name:"ECDH",namedCurve:"P-256"},true,["deriveBits"]);
  const pub=new Uint8Array(await wc.subtle.exportKey("raw",kp.publicKey)), auth=wc.getRandomValues(new Uint8Array(16));
  return {kp,pub,auth,keys:{p256dh:b64u(pub),auth:b64u(auth)}};
}
async function hk(salt,ikm,info,n){ const k=await wc.subtle.importKey("raw",ikm,"HKDF",false,["deriveBits"]); return new Uint8Array(await wc.subtle.deriveBits({name:"HKDF",hash:"SHA-256",salt,info},k,n*8)); }
async function decrypt(ph,body){
  const salt=body.slice(0,16), idlen=body[20], as=body.slice(21,21+idlen), ct=body.slice(21+idlen), te=new TextEncoder();
  const asKey=await wc.subtle.importKey("raw",as,{name:"ECDH",namedCurve:"P-256"},false,[]);
  const shared=new Uint8Array(await wc.subtle.deriveBits({name:"ECDH",public:asKey},ph.kp.privateKey,256));
  const ikm=await hk(ph.auth,shared,new Uint8Array([...te.encode("WebPush: info\0"),...ph.pub,...as]),32);
  const cek=await hk(salt,ikm,te.encode("Content-Encoding: aes128gcm\0"),16), nonce=await hk(salt,ikm,te.encode("Content-Encoding: nonce\0"),12);
  const k=await wc.subtle.importKey("raw",cek,"AES-GCM",false,["decrypt"]);
  const pt=new Uint8Array(await wc.subtle.decrypt({name:"AES-GCM",iv:nonce},k,ct));
  return JSON.parse(new TextDecoder().decode(pt.slice(0,pt.lastIndexOf(2))));
}
const got=[]; let answer=201;
const srv=http.createServer((req,res)=>{ const ch=[]; req.on("data",c=>ch.push(c)); req.on("end",()=>{ got.push({path:req.url,h:req.headers,body:new Uint8Array(Buffer.concat(ch))}); res.statusCode=answer; res.end(); }); });
await new Promise(r=>srv.listen(8799,r));
async function verifyJwt(auth,vapid){
  const m=/^vapid t=([^,]+), k=(.+)$/.exec(auth||""); if(!m||m[2]!==vapid) return null;
  const [h,p,s]=m[1].split("."), pub=unb(vapid);
  const key=await wc.subtle.importKey("jwk",{kty:"EC",crv:"P-256",x:b64u(pub.slice(1,33)),y:b64u(pub.slice(33))},{name:"ECDSA",namedCurve:"P-256"},false,["verify"]);
  const okSig=await wc.subtle.verify({name:"ECDSA",hash:"SHA-256"},key,unb(s),new TextEncoder().encode(h+"."+p));
  return okSig?JSON.parse(Buffer.from(p,"base64url")):null;
}
const outbox=async()=>(await call("/dev/outbox",{ck:tck})).d.outbox;

const tck=(await call("/login",{method:"POST",body:{credential:"fake:mikekahuhu@gmail.com:M"}})).ck;
const A=(await call("/students",{method:"POST",ck:tck,body:{name:"Basia",email:"basia@example.com",level:"A2"}})).d.student;
const P=(await call("/students",{method:"POST",ck:tck,body:{name:"Pawel",email:"pawel@example.com",level:"A2"}})).d.student;
const c=(await call("/classes",{method:"POST",ck:tck,body:{title:"At the shop",level:"A2",shortTask:{questions:["How ___ is it?"]}}})).d.class;
const a=await call("/login",{method:"POST",body:{credential:"fake:basia@example.com:B"}});
const pa=await call("/login",{method:"POST",body:{credential:"fake:pawel@example.com:P"}});
let r=await call("/notify",{ck:a.ck});
ok(r.s===200&&r.d.canPush&&r.d.vapidKey&&Object.keys(r.d.types).join()==="assigned,marked,answer,reminder,schedule,lesson,review"&&r.d.settings.emailStudents===undefined,"student sees her notification settings");
const VAPID=r.d.vapidKey;
r=await call("/notify",{ck:tck});
ok(r.d.settings.emailStudents===false&&Object.keys(r.d.types).join()==="submitted,question,lessons,moveRequest","teacher: 'Email students' is off by default");
const ph=await phone();
ok((await call("/push",{method:"POST",ck:a.ck,body:{endpoint:"https://evil.example.com/x",keys:ph.keys}})).s===400,"push to an unknown server refused");
ok((await call("/push",{method:"POST",ck:a.ck,body:{endpoint:PUSH+"/basia",keys:{p256dh:"x",auth:"y"}}})).s===400,"bad push keys refused");
ok((await call("/push",{method:"POST",ck:a.ck,body:{endpoint:PUSH+"/basia",keys:ph.keys}})).s===201,"Basia turns on phone notifications");
const ph2=await phone(); await call("/push",{method:"POST",ck:pa.ck,body:{endpoint:PUSH+"/pawel",keys:ph2.keys}});
// assign -> push to Basia, no email (teacher hasn't allowed student emails)
const before=(await outbox()).length;
r=await call("/students/"+A.id+"/homework",{method:"POST",ck:tck,body:{classId:c.id,kinds:["short"],due:"2026-12-20"}}); const h1=r.d.homework[0];
await sleep(700);
const toBasia=got.filter(g=>g.path==="/basia");
ok(toBasia.length===1,"Basia's phone gets one notification");
const note=toBasia[0]&&await decrypt(ph,toBasia[0].body);
ok(note&&note.title==="New homework"&&note.body.includes("At the shop")&&note.url==="/classroom","it decrypts on the phone: 'New homework', with the class title");
ok(toBasia[0]&&toBasia[0].h["content-encoding"]==="aes128gcm"&&toBasia[0].h.ttl,"sent as aes128gcm with a TTL");
const jwt=toBasia[0]&&await verifyJwt(toBasia[0].h.authorization,VAPID);
ok(jwt&&jwt.aud===PUSH&&jwt.exp>Date.now()/1000,"signed with the VAPID key for that push service");
ok(!got.some(g=>g.path==="/pawel"),"Pawel's phone gets nothing");
ok((await outbox()).length===before,"no email to the student while 'Email students' is off");
// teacher allows student emails
await call("/notify",{method:"PUT",ck:tck,body:{email:{submitted:true,question:true},push:{submitted:true,question:true},emailStudents:true}});
r=await call("/students/"+A.id+"/homework",{method:"POST",ck:tck,body:{classId:c.id,kinds:["short"],due:"2026-12-21"}});
await sleep(700);
let ob=await outbox();
ok(ob.some(e=>e.to==="basia@example.com"&&e.subject==="New homework"),"with 'Email students' on, Basia gets an email");
ok(!ob.some(e=>e.to==="pawel@example.com"),"Pawel gets no email");
// student settings: can't sneak in emailStudents, can turn things off
r=await call("/notify",{method:"PUT",ck:a.ck,body:{email:{marked:false},push:{},emailStudents:true}});
ok(r.s===200&&r.d.settings.email.marked===false&&r.d.settings.emailStudents===undefined,"Basia turns off 'marked' emails (and can't touch teacher switches)");
ok((await call("/notify",{method:"PUT",ck:a.ck,body:{email:{marked:"yes"}}})).s===400,"settings take on/off only");
// student hands in -> teacher email
const f=new FormData(); f.append("answers",JSON.stringify({answers:["much"]}));
await fetch(B+"/my/homework/"+h1.id+"/submit",{method:"POST",headers:{"x-psotek":"1",cookie:a.ck},body:f});
await sleep(700); ob=await outbox();
ok(ob.some(e=>e.to==="teacher@example.com"&&e.subject==="Basia handed in homework"&&e.text.includes("At the shop")),"teacher gets an email when Basia hands in");
ok(!ob.some(e=>/much/.test(e.text)),"emails never include the answers");
const n0=ob.length, p0=got.filter(g=>g.path==="/basia").length;
await call("/homework/"+h1.id+"/mark",{method:"POST",ck:tck,body:{score:90}});
await sleep(700); ob=await outbox();
ok(!ob.slice(n0).some(e=>e.to==="basia@example.com"),"no 'marked' email: Basia turned it off");
const pushes=got.filter(g=>g.path==="/basia");
ok(pushes.length===p0+1&&(await decrypt(ph,pushes.at(-1).body)).title==="Your homework has been marked","but her phone still gets 'marked'");
// questions
await call("/my/questions",{method:"POST",ck:a.ck,body:{body:"Is 'shop' the same as 'store'?"}});
await sleep(600); ob=await outbox();
ok(ob.at(-1).to==="teacher@example.com"&&ob.at(-1).subject==="Basia asked a question"&&!ob.at(-1).text.includes("store"),"teacher is told about the question, without its text");
// paused students get nothing
await call("/students/"+A.id,{method:"PATCH",ck:tck,body:{status:"paused"}});
const n1=(await outbox()).length, p1=got.filter(g=>g.path==="/basia").length;
await call("/students/"+A.id+"/questions",{method:"POST",ck:tck,body:{body:"Yes, mostly!"}});
await sleep(600);
ok((await outbox()).length===n1&&got.filter(g=>g.path==="/basia").length===p1,"paused student gets no notifications");
await call("/students/"+A.id,{method:"PATCH",ck:tck,body:{status:"active"}});
// a phone that turned notifications off: push service answers 410 -> forgotten
answer=410; await call("/push/test",{method:"POST",ck:a.ck,body:{}}); answer=201;
ok((await call("/notify",{ck:a.ck})).d.devices===0,"a phone that's gone (410) is forgotten");
ok((await call("/dev/outbox",{ck:a.ck})).s===403,"students can't see the test outbox");
// reminders: homework due tomorrow (Polish date)
const tomorrow=new Date(new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Warsaw"}).format(new Date())+"T00:00:00Z"); tomorrow.setUTCDate(tomorrow.getUTCDate()+1);
const due=tomorrow.toISOString().slice(0,10);
await call("/students/"+P.id+"/homework",{method:"POST",ck:tck,body:{classId:c.id,kinds:["short"],due}});
await sleep(500);
const p2=got.filter(g=>g.path==="/pawel").length;
await fetch("http://localhost:8787/__scheduled?cron="+encodeURIComponent("0 16 * * *"));
await sleep(800);
const pw=got.filter(g=>g.path==="/pawel");
ok(pw.length===p2+1&&(await decrypt(ph2,pw.at(-1).body)).title==="Homework due tomorrow","evening reminder: Pawel's homework is due tomorrow");
ok((await outbox()).at(-1).to==="pawel@example.com"&&(await outbox()).at(-1).subject==="Homework due tomorrow","and an email (student emails are on)");
srv.close();
console.log(fails?`${fails} FAILED`:"ALL PASSED");
