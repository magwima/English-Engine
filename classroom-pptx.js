/* Psotek Classroom: a class as a PowerPoint file (.pptx), made in the browser from the class's slides.
   Plain JavaScript, no libraries: the file is a zip of XML parts (Office Open XML), stored without compression.
   Exercises become numbered questions; each exercise is followed by an "Answers" slide for the teacher.
   window.psotekPptx(slides, { title }) -> Blob */
(function () {
  const W = 12192000, H = 6858000, EMU = 12700;            // 16:9, 13.33 × 7.5 in; 1 pt = 12700 EMU
  const MX = 640000, TOP = 560000, BOT = 420000;
  const ACC = ["F8DFC3", "DED6F3", "D1EAD9", "F5D3CC", "D6E5F2"], ACC_INK = ["8A5420", "4E3F8F", "2F6644", "8A3B2E", "4E3F8F"];
  const INK = "2B211A", MUTED = "7A6B5F", CREAM = "FFFCF7", DARK = "2B211A";
  const FONT = "Segoe UI";

  /* ---------- zip (stored) ---------- */
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  function zip(files) {
    const enc = new TextEncoder(), parts = [], central = []; let off = 0;
    for (const [name, text] of files) {
      const nb = enc.encode(name), data = enc.encode(text), crc = crc32(data);
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
      h.setUint16(10, 0, true); h.setUint16(12, 0x21, true); h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true);
      h.setUint16(26, nb.length, true); h.setUint16(28, 0, true);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true);
      c.setUint16(12, 0, true); c.setUint16(14, 0x21, true); c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true);
      c.setUint16(28, nb.length, true); c.setUint32(42, off, true);
      parts.push(new Uint8Array(h.buffer), nb, data); central.push(new Uint8Array(c.buffer), nb);
      off += 30 + nb.length + data.length;
    }
    const csize = central.reduce((a, x) => a + x.length, 0), e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, csize, true); e.setUint32(16, off, true);
    return new Blob([...parts, ...central, new Uint8Array(e.buffer)], { type: "application/vnd.openxmlformats-officedocument.presentationml.presentation" });
  }

  /* ---------- text helpers ---------- */
  const x = s => String(s ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const plain = s => String(s ?? "").replace(/\*\*([^*]+)\*\*/g, "$1");
  // runs: "**bold** text" -> <a:r> elements
  function runs(text, o) {
    const out = []; let bold = false;
    for (const piece of String(text ?? "").split("**")) {
      if (piece) out.push(`<a:r><a:rPr lang="en-GB" sz="${Math.round(o.sz * 100)}" b="${bold || o.b ? 1 : 0}"${o.i ? ' i="1"' : ""} dirty="0"><a:solidFill><a:srgbClr val="${o.color || INK}"/></a:solidFill><a:latin typeface="${o.font || FONT}"/>${o.link ? `<a:hlinkClick r:id="${o.link}"/>` : ""}</a:rPr><a:t>${x(piece)}</a:t></a:r>`);
      bold = !bold;
    }
    return out.join("") || `<a:endParaRPr lang="en-GB" sz="${Math.round(o.sz * 100)}"/>`;
  }
  const para = (text, o, extra = "") => `<a:p><a:pPr${o.algn ? ` algn="${o.algn}"` : ""}${extra}><a:lnSpc><a:spcPct val="${o.ls || 110000}"/></a:lnSpc><a:spcBef><a:spcPts val="${Math.round((o.before ?? 4) * 100)}"/></a:spcBef>${o.bullet || ""}</a:pPr>${runs(text, o)}</a:p>`;
  const bulletChar = (ch, color) => `<a:buClr><a:srgbClr val="${color}"/></a:buClr><a:buFont typeface="Arial"/><a:buChar char="${x(ch)}"/>`;
  const bulletNum = (type, color) => `<a:buClr><a:srgbClr val="${color}"/></a:buClr><a:buFont typeface="${FONT}"/><a:buAutoNum type="${type}"/>`;

  // a rough height for a paragraph, in EMU, so the slide can be split before it overflows
  const usableW = W - 2 * MX;
  const lineCount = (text, sz, w) => { const perLine = Math.max(8, Math.floor((w / EMU) / (sz * 0.5))); return String(plain(text)).split("\n").reduce((a, l) => a + Math.max(1, Math.ceil(l.length / perLine)), 0); };
  const textH = (text, sz, w) => lineCount(text, sz, w) * sz * 1.32 * EMU + 5 * EMU;

  /* ---------- shapes ---------- */
  let sid = 10;
  const box = (xx, y, w, h, paras, o = {}) => `<p:sp><p:nvSpPr><p:cNvPr id="${++sid}" name="Text ${sid}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr>
    <p:spPr><a:xfrm><a:off x="${Math.round(xx)}" y="${Math.round(y)}"/><a:ext cx="${Math.round(w)}" cy="${Math.round(h)}"/></a:xfrm><a:prstGeom prst="${o.geom || "rect"}"><a:avLst/></a:prstGeom>${o.fill ? `<a:solidFill><a:srgbClr val="${o.fill}"/></a:solidFill>` : "<a:noFill/>"}<a:ln><a:noFill/></a:ln></p:spPr>
    <p:txBody><a:bodyPr wrap="square" lIns="${o.ins ?? 0}" tIns="${o.tins ?? o.ins ?? 0}" rIns="${o.ins ?? 0}" bIns="${o.tins ?? o.ins ?? 0}" anchor="${o.anchor || "t"}"><a:normAutofit/></a:bodyPr><a:lstStyle/>${paras}</p:txBody></p:sp>`;
  const shape = (xx, y, w, h, geom, fill, alpha) => `<p:sp><p:nvSpPr><p:cNvPr id="${++sid}" name="Shape ${sid}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
    <p:spPr><a:xfrm><a:off x="${Math.round(xx)}" y="${Math.round(y)}"/><a:ext cx="${Math.round(w)}" cy="${Math.round(h)}"/></a:xfrm><a:prstGeom prst="${geom}"><a:avLst/></a:prstGeom><a:solidFill><a:srgbClr val="${fill}">${alpha ? `<a:alpha val="${alpha}"/>` : ""}</a:srgbClr></a:solidFill><a:ln><a:noFill/></a:ln></p:spPr>
    <p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:endParaRPr lang="en-GB"/></a:p></p:txBody></p:sp>`;
  function table(xx, y, head, rows, sz, acc, accInk) {
    const cols = Math.max(head ? head.length : 0, ...rows.map(r => r.length));
    const weights = [...Array(cols)].map((_, c) => Math.max(8, Math.min(60, Math.max(...[head || [], ...rows].map(r => plain(r[c] || "").length)))));
    const tot = weights.reduce((a, b) => a + b, 0), widths = weights.map(w => Math.round(usableW * w / tot));
    const cell = (t, hd, c) => `<a:tc><a:txBody><a:bodyPr/><a:lstStyle/>${para(t, { sz, b: hd || c === 0, color: hd ? accInk : INK, before: 0, ls: 100000 })}</a:txBody>
      <a:tcPr marL="91440" marR="91440" marT="54864" marB="54864"><a:lnL w="0"><a:noFill/></a:lnL><a:lnR w="0"><a:noFill/></a:lnR><a:lnT w="9525"><a:solidFill><a:srgbClr val="EADFD1"/></a:solidFill></a:lnT><a:lnB w="9525"><a:solidFill><a:srgbClr val="EADFD1"/></a:solidFill></a:lnB>
      <a:solidFill><a:srgbClr val="${hd ? acc : "FFFFFF"}"/></a:solidFill></a:tcPr></a:tc>`;
    const rowH = r => Math.round(Math.max(...r.map((t, c) => textH(t, sz, widths[c] - 183000))) + 110000);
    const all = [...(head ? [[head, true]] : []), ...rows.map(r => [r, false])];
    const h = all.reduce((a, [r]) => a + rowH(r), 0);
    const xml = `<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="${++sid}" name="Table ${sid}"/><p:cNvGraphicFramePr><a:graphicFrameLocks noGrp="1"/></p:cNvGraphicFramePr><p:nvPr/></p:nvGraphicFramePr>
      <p:xfrm><a:off x="${xx}" y="${Math.round(y)}"/><a:ext cx="${usableW}" cy="${h}"/></p:xfrm><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/table"><a:tbl><a:tblPr firstRow="${head ? 1 : 0}"/>
      <a:tblGrid>${widths.map(w => `<a:gridCol w="${w}"/>`).join("")}</a:tblGrid>
      ${all.map(([r, hd]) => `<a:tr h="${rowH(r)}">${[...Array(cols)].map((_, c) => cell(r[c] || "", hd, c)).join("")}</a:tr>`).join("")}</a:tbl></a:graphicData></a:graphic></p:graphicFrame>`;
    return { xml, h };
  }

  /* ---------- a class slide -> one or more pptx slides ---------- */
  function exItems(b) {
    return b.items.map(it => {
      let q = String(it.q);
      if (it.opts && q.includes("___")) q = q.replace("___", "_______") + "   (" + it.opts.join(" / ") + ")";
      else if (it.opts) q += "   (" + it.opts.join(" / ") + ")";
      else q = q.replace("___", "_______");
      return q;
    });
  }
  // Blocks become "pieces" with a height, so a long slide can continue on the next one.
  function pieces(s, sz, links) {
    const P = [];
    for (const b of s.blocks) {
      if (b.t === "p") P.push({ kind: "text", paras: [{ t: b.text }], h: textH(b.text, sz, usableW) + 60000 });
      else if (b.t === "box") P.push({ kind: "box", t: b.text, h: textH(b.text, sz, usableW - 360000) + 300000 });
      else if (b.t === "list") b.items.forEach((t, k) => P.push({ kind: "li", t, num: b.numbered ? "arabicPeriod" : b.letters ? "alphaLcParenR" : null, first: k === 0, h: textH(t, sz, usableW - 400000) + 40000 }));
      else if (b.t === "words") P.push({ kind: "text", paras: [{ t: b.items.join("   ·   "), b: true }], h: textH(b.items.join("   ·   "), sz, usableW) + 60000 });
      else if (b.t === "video") { links.push(b.url); P.push({ kind: "video", title: b.title, url: b.url, rid: "rId" + (links.length + 1), h: textH((b.title || "") + " " + b.url, sz, usableW) * 2 + 120000 }); }
      else if (b.t === "table") { const per = 12; for (let k = 0; k < b.rows.length; k += per) P.push({ kind: "table", head: b.head, rows: b.rows.slice(k, k + per), h: 0 }); }
      else if (b.t === "ex") {
        if (b.instructions) P.push({ kind: "text", paras: [{ t: b.instructions, b: true, color: ACC_INK[0] }], h: textH(b.instructions, sz, usableW) + 60000 });
        exItems(b).forEach((t, k) => P.push({ kind: "li", t, num: "arabicPeriod", start: k + 1, h: textH(t, sz, usableW - 400000) + 40000 }));
      }
    }
    return P;
  }

  function render(s, n, part, P, sz, links) {
    sid = 10;
    const acc = ACC[n % ACC.length], accInk = ACC_INK[n % ACC.length], dark = !!s.dark;
    const ink = dark ? "FFF8EF" : INK;
    let y = TOP, xml = "";
    xml += shape(W * 0.74, -H * 0.18, W * 0.34, W * 0.34, "ellipse", dark ? "F2C36B" : acc, dark ? 16000 : 60000);
    if (s.kicker) { const k = plain(s.kicker).toUpperCase(), kw = Math.min(usableW, (k.length * 7.6 + 36) * EMU);
      xml += box(MX, y, kw, 340000, para(k, { sz: 11, b: true, color: dark ? "F2C36B" : accInk, before: 0, algn: "ctr" }), { geom: "roundRect", fill: dark ? "4A3B30" : acc, ins: 91440, tins: 45720, anchor: "ctr" }); y += 440000; }
    const tsz = dark ? 40 : 30, title = plain(s.title) + (part ? " (continued)" : "");
    const th = textH(title, tsz, usableW * 0.86);
    if (dark) y = Math.max(y, H * 0.32);
    xml += box(MX, y, usableW * 0.86, th, para(title, { sz: tsz, b: true, color: ink, before: 0, ls: 100000, font: "Segoe UI Semibold" })); y += th + 60000;
    if (s.sub && !part) { const h = textH(s.sub, 16, usableW); xml += box(MX, y, usableW, h, para(s.sub, { sz: 16, color: dark ? "E8D9C6" : MUTED, before: 0 })); y += h + 80000; }
    // body: text and list pieces go into one text box until a table, box or video breaks it
    let run = [], runH = 0;
    const flush = () => { if (!run.length) return; xml += box(MX, y, usableW, runH, run.join("")); y += runH + 40000; run = []; runH = 0; };
    for (const p of P) {
      if (p.kind === "text") { for (const q of p.paras) run.push(para(q.t, { sz, color: q.color || ink, b: q.b })); runH += p.h; }
      else if (p.kind === "li") { run.push(para(p.t, { sz, color: ink }, ` marL="400050" indent="-342900"`).replace("</a:spcBef>", "</a:spcBef>" + (p.num ? bulletNum(p.num, dark ? "F2C36B" : accInk).replace("/>", p.start ? ` startAt="${p.start}"/>` : "/>") : bulletChar("•", dark ? "F2C36B" : accInk)))); runH += p.h; }
      else if (p.kind === "video") { run.push(para("▶ " + (p.title || "Video"), { sz, b: true, color: ink })); run.push(para(p.url, { sz: Math.max(12, sz - 4), color: "2B5FA8", link: p.rid })); runH += p.h; }
      else if (p.kind === "box") { flush(); xml += box(MX, y, usableW, p.h, para(p.t, { sz, color: INK, before: 0 }), { geom: "roundRect", fill: dark ? "4A3B30" : acc, ins: 182880, tins: 137160 }); y += p.h + 80000; }
      else if (p.kind === "table") { flush(); const t = table(MX, y, p.head, p.rows, Math.max(11, sz - 3), acc, accInk); xml += t.xml; y += t.h + 80000; }
    }
    flush();
    const bg = `<p:bg><p:bgPr><a:solidFill><a:srgbClr val="${dark ? DARK : CREAM}"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>`;
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld>${bg}<p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>${xml}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>`;
  }

  // The space under the title, used to decide how much fits on one slide.
  function headH(s, part) { let y = TOP; if (s.kicker) y += 440000; const tsz = s.dark ? 40 : 30; y += textH(plain(s.title) + (part ? " (continued)" : ""), tsz, usableW * 0.86) + 60000; if (s.sub && !part) y += textH(s.sub, 16, usableW) + 80000; return y; }
  function tableH(p, sz) { const t = table(MX, 0, p.head, p.rows, Math.max(11, sz - 3), "FFFFFF", INK); return t.h + 80000; }

  function slideParts(s, n) {
    // try sizes from big to small; if even the smallest doesn't fit, split into several slides
    for (const sz of [22, 20, 18, 16, 15, 14]) {
      const links = [], P = pieces(s, sz, links);
      const total = P.reduce((a, p) => a + (p.kind === "table" ? tableH(p, sz) : p.h), 0);
      if (headH(s, 0) + total <= H - BOT) return [{ xml: render(s, n, 0, P, sz, links), links }];
    }
    const sz = 18, out = []; let links = [], P = pieces(s, sz, links), page = [], used = headH(s, 0), part = 0;
    for (const p of P) {
      const h = p.kind === "table" ? tableH(p, sz) : p.h;
      if (page.length && used + h > H - BOT) { out.push({ P: page, part }); part++; page = []; used = headH(s, part); }
      page.push(p); used += h;
    }
    if (page.length) out.push({ P: page, part });
    return out.map(o => { const ls = []; const fixed = o.P.map(p => p.kind === "video" ? (ls.push(p.url), { ...p, rid: "rId" + (ls.length + 1) }) : p);
      return { xml: render(s, n, o.part, fixed, sz, ls), links: ls }; });
  }

  function answersSlide(s, n) {
    const exs = s.blocks.filter(b => b.t === "ex" && b.items.some(it => it.a !== undefined && it.a !== ""));
    if (!exs.length) return null;
    const rows = []; for (const b of exs) b.items.forEach((it, k) => rows.push([String(k + 1), plain(String(it.q).replace("___", "…")), it.a === undefined || it.a === "" ? "(open)" : plain(it.a)]));
    return { kicker: (s.kicker ? plain(s.kicker) + " · " : "") + "ANSWERS", title: "Answers: " + plain(s.title), sub: "", blocks: [{ t: "table", head: ["#", "Question", "Answer"], rows }] };
  }

  /* ---------- the fixed parts of a .pptx ---------- */
  const NS = 'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"';
  const HEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
  const RELS = r => HEAD + `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${r}</Relationships>`;
  const theme = HEAD + `<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Psotek"><a:themeElements>
<a:clrScheme name="Psotek"><a:dk1><a:srgbClr val="2B211A"/></a:dk1><a:lt1><a:srgbClr val="FFFFFF"/></a:lt1><a:dk2><a:srgbClr val="4A3B30"/></a:dk2><a:lt2><a:srgbClr val="F6F0E7"/></a:lt2>
<a:accent1><a:srgbClr val="8A5420"/></a:accent1><a:accent2><a:srgbClr val="4E3F8F"/></a:accent2><a:accent3><a:srgbClr val="2F6644"/></a:accent3><a:accent4><a:srgbClr val="8A3B2E"/></a:accent4><a:accent5><a:srgbClr val="F2C36B"/></a:accent5><a:accent6><a:srgbClr val="D6E5F2"/></a:accent6>
<a:hlink><a:srgbClr val="2B5FA8"/></a:hlink><a:folHlink><a:srgbClr val="4E3F8F"/></a:folHlink></a:clrScheme>
<a:fontScheme name="Psotek"><a:majorFont><a:latin typeface="Segoe UI Semibold"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="Segoe UI"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme>
<a:fmtScheme name="Psotek"><a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst>
<a:lnStyleLst><a:ln w="6350"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="12700"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="19050"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst>
<a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst>
<a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst></a:fmtScheme>
</a:themeElements><a:objectDefaults/><a:extraClrSchemeLst/></a:theme>`;
  const emptyTree = '<p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr></p:spTree>';
  const master = HEAD + `<p:sldMaster ${NS}><p:cSld><p:bg><p:bgRef idx="1001"><a:schemeClr val="bg1"/></p:bgRef></p:bg>${emptyTree}</p:cSld>
<p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>
<p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst></p:sldMaster>`;
  const layout = HEAD + `<p:sldLayout ${NS} type="blank" preserve="1"><p:cSld name="Blank">${emptyTree}</p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>`;

  window.psotekPptx = function (slides, opt = {}) {
    const out = [];
    slides.forEach((s, n) => {
      for (const p of slideParts(s, n)) out.push(p);
      const a = answersSlide(s, n); if (a) for (const p of slideParts(a, n)) out.push(p);
    });
    const files = [];
    files.push(["[Content_Types].xml", HEAD + `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>
<Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>
<Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>
<Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>
<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
<Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
${out.map((_, i) => `<Override PartName="/ppt/slides/slide${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`).join("")}</Types>`]);
    files.push(["_rels/.rels", RELS(`<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>`)]);
    files.push(["docProps/core.xml", HEAD + `<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${x(opt.title || "Class")}</dc:title><dc:creator>Psotek Classroom</dc:creator></cp:coreProperties>`]);
    files.push(["docProps/app.xml", HEAD + `<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>Psotek Classroom</Application><Slides>${out.length}</Slides></Properties>`]);
    files.push(["ppt/presentation.xml", HEAD + `<p:presentation ${NS} saveSubsetFonts="1"><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst>
<p:sldIdLst>${out.map((_, i) => `<p:sldId id="${256 + i}" r:id="rId${i + 3}"/>`).join("")}</p:sldIdLst><p:sldSz cx="${W}" cy="${H}"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>`]);
    files.push(["ppt/_rels/presentation.xml.rels", RELS(`<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="theme/theme1.xml"/>${out.map((_, i) => `<Relationship Id="rId${i + 3}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide${i + 1}.xml"/>`).join("")}`)]);
    files.push(["ppt/theme/theme1.xml", theme]);
    files.push(["ppt/slideMasters/slideMaster1.xml", master]);
    files.push(["ppt/slideMasters/_rels/slideMaster1.xml.rels", RELS(`<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/>`)]);
    files.push(["ppt/slideLayouts/slideLayout1.xml", layout]);
    files.push(["ppt/slideLayouts/_rels/slideLayout1.xml.rels", RELS(`<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/>`)]);
    out.forEach((p, i) => {
      files.push([`ppt/slides/slide${i + 1}.xml`, p.xml]);
      files.push([`ppt/slides/_rels/slide${i + 1}.xml.rels`, RELS(`<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>${p.links.map((u, k) => `<Relationship Id="rId${k + 2}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="${x(u)}" TargetMode="External"/>`).join("")}`)]);
    });
    return zip(files);
  };
})();
