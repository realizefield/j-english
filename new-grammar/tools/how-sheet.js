/* つけ方（s・ed・ing）と 不規則動詞の 印刷用の表を作る。中身は index.html の DATA（how）から取る。
   使い方：NODE_PATH=（npm root -g の場所） node tools/how-sheet.js → pdf/tsukekata_sheet.pdf（A4 3枚）、pdf/fukisoku_sheet.pdf（A4 2枚）
   環境：playwright、FONTS フォルダ（BIZ UDPゴシック・Andika） */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),FONTS=process.env.FONTS||'/home/user/fonts';
const D=JSON.parse(fs.readFileSync(root+'/index.html','utf8').split('\n').find(l=>l.startsWith('const DATA=')).slice(11).replace(/;$/,''));
const L={};for(const u of D.units)for(const h of u.how||[])L[h.id]={...h,lb:u.lb};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const fm=f=>esc(f[0].slice(0,f[0].length-f[1]))+`<em>${esc(f[2])}</em>`;
const css=`@font-face{font-family:An;src:url(file://${FONTS}/Andika-Regular.ttf);unicode-range:U+27,U+41-5A,U+61-7A}@font-face{font-family:An;src:url(file://${FONTS}/Andika-Bold.ttf);font-weight:700;unicode-range:U+27,U+41-5A,U+61-7A}
@font-face{font-family:BIZ;src:url(file://${FONTS}/BIZUDPGothic-Regular.ttf)}@font-face{font-family:BIZ;src:url(file://${FONTS}/BIZUDPGothic-Bold.ttf);font-weight:700}
@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font:10.5pt/1.5 An,BIZ;color:#222;-webkit-print-color-adjust:exact}
.pg{width:210mm;height:297mm;padding:10mm 13mm;overflow:hidden;page-break-after:always;position:relative}.pg:last-child{page-break-after:auto}
.hd{display:flex;align-items:center;gap:4mm;background:#1a56a0;color:#fff;border-radius:2.5mm;padding:2mm 5mm;margin-bottom:4mm}.hd b{font-size:15pt}.hd i{font-style:normal;margin-left:auto;white-space:nowrap}
table{width:100%;border-collapse:collapse;margin-bottom:4mm}th{background:#1a56a0;color:#fff;font-size:9.5pt;text-align:left;padding:1mm 2.5mm}td{border:1px solid #c9d3df;padding:1.3mm 2.5mm;vertical-align:middle}
em{font-style:normal;color:#e0263a;font-weight:700}.e{font-weight:700;font-size:11.5pt}.ws{display:grid;grid-template-columns:1fr 1fr;gap:.4mm 3mm}.ws span{line-height:1.35;font-size:10.5pt;letter-spacing:-.01em}.ws i{font:400 8pt BIZ;color:#555}small{color:#555;font-size:8.8pt;display:block}
.two{display:grid;grid-template-columns:1fr 1fr;gap:5mm}.box{border:1.6px solid #1a56a0;border-radius:2mm;padding:2mm 4mm}.box b{color:#1a56a0}.box ol{margin:0;padding-left:1.5em}
.ir{columns:2;column-gap:7mm}.ir table{margin:0 0 3mm}.ir td{padding:.4mm 2mm;line-height:1.4}.ir .h td{background:#e8f0fa;font-weight:700;color:#1a56a0}.ir.bk td{padding:.6mm 2mm}.st{color:#e0263a}.cp td{padding:.5mm 2.5mm}
.ft{position:absolute;bottom:4mm;right:13mm;font-size:8pt;color:#777}`;
const hd=(t,lb)=>`<div class="hd"><b>${esc(t)}</b><i>単元${lb}</i></div>`,ft='<div class="ft">江原予備校　中学英文法</div>';
const rule=h=>`<section class="pg">${hd(h.title,h.lb)}<table><tr><th style="width:19%">動詞の 終わり</th><th style="width:16%">つけ方</th><th>例</th></tr>${h.rows.map(r=>`<tr><td>${esc(r.when)}</td><td><b>${esc(r.how)}</b></td><td><div class="ws">${r.w.map(w=>`<span class="e">${esc(w.f[0])} → ${fm(w.f)} <i>${esc(w.jp)}</i></span>`).join('')}</div>${r.note?`<small>${esc(r.note)}</small>`:''}</td></tr>`).join('')}</table>
<div class="${h.sounds.length?'two':''}"><div class="box"><b>まよったら この順番</b><ol>${h.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div>${h.sounds.length?`<div class="box"><b>読み方は 3つ</b>${h.sounds.map(s=>`<div><b>${esc(s[0])}</b>　${esc(s[1])}<small>${esc(s[2])}</small></div>`).join('')}</div>`:''}</div>
${h.cmp?`<div style="font-weight:700;margin:2mm 0 1mm">s・ed・ing を くらべる（★は 不規則動詞）</div><table class="cp"><tr><th>もとの形</th><th>s（三単現）</th><th>過去形</th><th>ing</th></tr>${h.cmp.map(r=>`<tr>${r.map(c=>`<td class="e">${esc(c)}</td>`).join('')}</tr>`).join('')}</table>`:''}${ft}</section>`;
const irr=(h,blank)=>`<section class="pg">${hd(blank?'不規則動詞　書いて おぼえる':h.title,h.lb)}<div style="margin-bottom:2mm">${blank?'過去形を 書きましょう。':'<span class="st">★</span> は、まず 覚えたい 20こ です。'}</div><div class="ir ${blank?'bk':''}">${h.groups.map(g=>`<table><tr class="h"><td colspan="3">${esc(g.h)}</td></tr>${g.w.map(w=>`<tr><td class="e" style="width:32%">${esc(w[0])}</td><td class="e" style="width:32%">${blank?'':`<em>${esc(w[1])}</em>`}</td><td style="font-size:9pt">${w[3]?'<span class="st">★</span>':''}${esc(w[2])}</td></tr>`).join('')}</table>`).join('')}</div>${ft}</section>`;
(async()=>{const {chromium}=require('playwright');const br=await chromium.launch({args:['--no-sandbox','--allow-file-access-from-files']});const p=await br.newPage();
 for(const [n,t,b] of [['tsukekata_sheet','s・ed・ing の つけ方',[L.s,L.ed,L.ing].map(rule).join('')],['fukisoku_sheet','不規則動詞の 過去形',irr(L.irr)+irr(L.irr,1)]]){
  const f=`/tmp/${n}.html`;fs.writeFileSync(f,`<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><title>${t}</title><style>${css}</style></head><body>${b}</body></html>`);await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);
  console.log(n,await p.evaluate(()=>[...document.querySelectorAll('.pg')].map(e=>{const pb=e.getBoundingClientRect(),m=Math.max(...[...e.querySelectorAll('table,.box')].map(x=>x.getBoundingClientRect().bottom)),r=Math.max(...[...e.querySelectorAll('*')].map(x=>x.getBoundingClientRect().right));return `下の余白 ${Math.round((pb.bottom-m)/3.78)}mm 右 ${Math.round((pb.right-r)/3.78)}mm`})));
  await p.pdf({path:`${root}/pdf/${n}.pdf`,preferCSSPageSize:true,printBackground:true})}
 await br.close()})();
