/* Psotek Classroom: "Previous classes" and "Previous homework" (page side).
   The teacher adds tiles for one student (title, date, note) and attaches files; the student sees the same tiles on their page.
   Uses the page's helpers ($, esc, api, apiForm, tint, shortDay) only when its functions run. */
"use strict";
const PAST_KINDS=[["class","Previous classes","Lessons from before Psotek Classroom: slides, notes and materials."],["homework","Previous homework","Homework you did before, with the files."]];
const pastIcon=t=>t.startsWith("image/")?"🖼":t.startsWith("audio/")?"🎧":t.startsWith("video/")?"🎬":t==="application/pdf"?"PDF":/presentation|powerpoint/.test(t)?"PPT":/sheet|excel/.test(t)?"XLS":/word|opendocument.text/.test(t)?"DOC":t==="text/plain"?"TXT":"FILE";
const pastSize=n=>n>=1048576?(Math.round(n/104857.6)/10)+" MB":Math.max(1,Math.round(n/1024))+" KB";
function pastFile(f,edit){
  const url="/api/class/files/p/"+encodeURIComponent(f.id), img=f.type.startsWith("image/")&&!/heic|heif/.test(f.type);
  return `<span class="pf"><a class="pft" href="${url}" target="_blank" rel="noopener" title="${esc(f.name)}">
      ${img?`<img src="${url}" alt="" loading="lazy" data-pimg>`:`<span class="pfi">${esc(pastIcon(f.type))}</span>`}
      <span class="pfn">${esc(f.name)}</span><span class="pfs">${esc(pastSize(f.size))}</span></a>
    ${edit?`<button type="button" class="pfx" data-pfx="${esc(f.id)}" aria-label="Remove ${esc(f.name)}">×</button>`:""}</span>`;
}
function pastTile(it,i,edit){
  return `<article class="ptile t-${tint(i)}" data-pid="${esc(it.id)}">
    <div class="ptop"><span class="ctag">${it.day?esc(shortDay(it.day)+" "+it.day.slice(0,4)):(it.kind==="class"?"Class":"Homework")}</span>
      ${edit?`<span class="pact"><button type="button" class="link" data-pedit="${esc(it.id)}">Edit</button><button type="button" class="link" data-pdel="${esc(it.id)}">Delete</button></span>`:""}</div>
    <h3 class="ptl">${esc(it.title)}</h3>${it.note?`<p class="pnote">${esc(it.note)}</p>`:""}
    ${(it.words||[]).length?`<details class="pwords"><summary>${it.words.length} word${it.words.length===1?"":"s"} and phrase${it.words.length===1?"":"s"}</summary><ul>${it.words.map(w=>`<li>${esc(w)}</li>`).join("")}</ul></details>`:""}
    <div class="pfiles">${it.files.map(f=>pastFile(f,edit)).join("")||(edit?"":'<span class="small">No files yet.</span>')}
      ${edit?`<label class="pf padd"><input type="file" multiple data-pup="${esc(it.id)}"><span class="pfi">＋</span><span class="pfn">Add files</span></label>`:""}</div>
    ${edit?`<p class="small pmsg" aria-live="polite"></p>`:""}</article>`;
}
/* a photo that can't be shown gets the photo icon instead of an empty box */
document.addEventListener("error",e=>{ const im=e.target; if(im&&im.matches&&im.matches("img[data-pimg]")){ const i=document.createElement("span"); i.className="pfi"; i.textContent="🖼"; im.replaceWith(i); } },true);
/* student: the two sections at the bottom of their page, folded like "Classes" and "Homework" (Part. 03 and 04) */
async function myPastSection(){
  const box=$("#past"); if(!box) return;
  let items; try{ items=(await api("/my/past")).items; }catch(e){ box.innerHTML=""; return; }
  if(!$("#past")) return;
  const files=its=>its.reduce((n,x)=>n+x.files.length,0);
  box.innerHTML=`<div class="parts past-parts">${PAST_KINDS.map(([k,title],i)=>{ const its=items.filter(x=>x.kind===k), n=its.length, f=files(its);
    const wn=its.reduce((x,i)=>x+(i.words||[]).length,0);
    const sub=n?`${n} ${k==="class"?(n===1?"class":"classes"):"piece"+(n===1?"":"s")}${f?` · ${f} file${f===1?"":"s"}`:""}${wn?` · ${wn} word${wn===1?"":"s"}`:""}`:(k==="class"?"Your earlier lessons":"Your earlier homework");
    return `<details class="part pp${i+3}" id="pp-${k}"><summary><span class="pno"><small>Part.</small>${String(i+3).padStart(2,"0")}</span>
      <span class="ptitle"><b>${title}</b><span>${esc(sub)}</span></span><span class="chev" aria-hidden="true">⌄</span></summary>
      <div class="pbody"><div class="inner">${n?`<div class="pgrid">${its.map((x,j)=>pastTile(x,j,false)).join("")}</div>`
        :`<p class="small" style="margin:0">${k==="class"?"Your teacher will add your earlier classes here, with the materials from each one.":"Your teacher will add your earlier homework here, with the files."}</p>`}</div></div></details>`; }).join("")}</div>`;
}
/* teacher: the same tiles on the student's page, with adding, editing and files */
async function studentPastPanel(s){
  const box=$("#spast"); if(!box) return;
  let items; try{ items=(await api("/students/"+s.id+"/past")).items; }catch(e){ box.innerHTML=`<p class="err">${esc(e.message)}</p>`; return; }
  if(!$("#spast")) return;
  const draw=()=>{
    box.innerHTML=`<h2 style="margin-top:0">Previous classes and homework</h2>
      <p class="small" style="margin-top:0">Older work you did with ${esc(s.name)}. Each tile can hold files (PDF, Word, PowerPoint, Excel, photos, recordings; up to 30 MB each, 30 per tile). ${esc(s.name)} sees these tiles at the bottom of their page.</p>
      ${PAST_KINDS.map(([k,title,hint])=>{ const its=items.filter(x=>x.kind===k);
        return `<h3>${title} <span class="small">(${its.length})</span></h3>${its.length?`<div class="pgrid">${its.map((x,i)=>pastTile(x,i,true)).join("")}</div>`:`<p class="small">${hint}</p>`}
          <div class="row"><button type="button" class="ghost sm" data-padd="${k}">+ Add ${k==="class"?"a previous class":"previous homework"}</button></div><div class="pform" data-pform="${k}"></div>`; }).join("")}`;
    box.querySelectorAll("[data-padd]").forEach(b=>b.onclick=()=>form(b.dataset.padd));
    box.querySelectorAll("[data-pedit]").forEach(b=>b.onclick=()=>{ const it=items.find(x=>x.id===b.dataset.pedit); form(it.kind,it); });
    box.querySelectorAll("[data-pdel]").forEach(b=>b.onclick=async()=>{ const it=items.find(x=>x.id===b.dataset.pdel);
      if(!confirm(`Delete "${it.title}"${it.files.length?` and its ${it.files.length} file${it.files.length>1?"s":""}`:""}? ${s.name} won't see it any more.`)) return;
      try{ await api("/past/"+it.id,{method:"DELETE"}); items=items.filter(x=>x!==it); draw(); }catch(e){ alert(e.message); } });
    box.querySelectorAll("[data-pfx]").forEach(b=>b.onclick=async()=>{ if(!confirm("Remove this file?")) return;
      try{ await api("/past/files/"+b.dataset.pfx,{method:"DELETE"}); items.forEach(x=>x.files=x.files.filter(f=>f.id!==b.dataset.pfx)); draw(); }catch(e){ alert(e.message); } });
    box.querySelectorAll("[data-pup]").forEach(inp=>inp.onchange=async()=>{ const it=items.find(x=>x.id===inp.dataset.pup), tile=inp.closest(".ptile"), msg=tile.querySelector(".pmsg");
      if(!inp.files.length) return; msg.textContent="Uploading…";
      try{ it.files.push(...await upload(it.id,[...inp.files])); draw(); }catch(e){ msg.textContent=e.message; } });
  };
  const upload=async(id,files)=>{ const fd=new FormData(); files.forEach(f=>fd.append("file",f,f.name)); return (await apiForm("/past/"+id+"/files",fd)).files; };
  const form=(kind,it)=>{
    box.querySelectorAll("[data-pform]").forEach(f=>f.innerHTML="");
    const el=box.querySelector(`[data-pform="${kind}"]`);
    el.innerHTML=`<form class="card pf-form"><h3 style="margin-top:0">${it?"Edit":"Add"} ${kind==="class"?"a previous class":"previous homework"}</h3>
      <label for="pt">Title</label><input id="pt" maxlength="200" required value="${esc(it?it.title:"")}" placeholder="${kind==="class"?"e.g. Past simple and travel stories":"e.g. Essay: my last holiday"}">
      <label for="pd">Date <span class="small">(optional)</span></label><input type="date" id="pd" value="${esc(it&&it.day||"")}" style="max-width:220px">
      <label for="pn">Note <span class="small">(optional; ${esc(s.name)} sees it)</span></label><textarea id="pn" rows="2" maxlength="2000">${esc(it?it.note:"")}</textarea>
      <label for="pw">Words and phrases <span class="small">(optional; one per line. They count as words ${esc(s.name)} has learned.)</span></label><textarea id="pw" rows="4" placeholder="e.g.&#10;to backfire&#10;a deliberate choice&#10;to see it through">${esc(it&&it.words?it.words.join("\n"):"")}</textarea>
      ${it?"":`<label for="pfl">Files <span class="small">(optional; you can add more later)</span></label><input type="file" id="pfl" multiple>`}
      <div class="row"><button type="submit" id="psv">${it?"Save":"Add"}</button><button type="button" class="ghost" id="pcx">Cancel</button></div><p class="err" id="perr" role="alert" hidden></p></form>`;
    $("#pt").focus();
    $("#pcx").onclick=()=>{ el.innerHTML=""; };
    el.querySelector("form").onsubmit=async e=>{ e.preventDefault(); const err=t=>{ $("#perr").textContent=t; $("#perr").hidden=!t; }; err("");
      const b={kind,title:$("#pt").value,day:$("#pd").value||null,note:$("#pn").value,words:$("#pw").value};
      if(!b.title.trim()) return err("Write a title.");
      $("#psv").disabled=true;
      let made=null;
      try{
        if(it){ await api("/past/"+it.id,{method:"PATCH",body:JSON.stringify(b)}); Object.assign(it,{title:b.title.trim(),day:b.day,note:b.note.trim(),words:b.words.split(/\r?\n|;/).map(w=>w.trim().replace(/\s+/g," ")).filter((w,i,a)=>w&&a.findIndex(x=>x.toLowerCase()===w.toLowerCase())===i)}); }
        else{ const fl=[...$("#pfl").files]; made=(await api("/students/"+s.id+"/past",{method:"POST",body:JSON.stringify(b)})).item; items.unshift(made);
          if(fl.length){ $("#psv").textContent="Uploading…"; made.files=await upload(made.id,fl); } }
        items.sort((a,c)=>(c.day||"0000").localeCompare(a.day||"0000")); draw();
      }catch(x){
        if(made){ items.sort((a,c)=>(c.day||"0000").localeCompare(a.day||"0000")); draw(); alert(`"${made.title}" was added, but the files didn't upload: ${x.message}. Use "Add files" on its tile to try again.`); return; }
        $("#psv").disabled=false; $("#psv").textContent=it?"Save":"Add"; err(x.message); } };
  };
  draw();
}
