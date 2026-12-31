/* 入試類題（nyushi-data.js）の印刷用 PDF を作る。問題 → 最後に答えと解説。
   使い方：NODE_PATH=… FONTS=… node tools/print-nyushi.js → pdf/print/nyushi.pdf
   環境：playwright、google-chrome、FONTS フォルダ（BIZ UDPゴシック・Andika） */
const path=require('path'),root=path.join(__dirname,'..'),FONTS=process.env.FONTS||'/home/user/fonts';
const N=require(root+'/nyushi-data.js'),K='アイウエ';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
let sd=7;const rnd=()=>(sd=(sd*1103515245+12345)%2147483648)/2147483648;
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const tx=(s,o)=>esc(s).replace(/\( \)/g,'(　　　　)').replace(/\((\w)＿\)/g,'( $1　　　　)').replace(/\[(\w+)\]/g,'( $1 )').replace('{}',o||'');
const lines=(s,o)=>s.split('\n').map(l=>{const m=l.match(/^([AB]): (.*)$/);return `<div class="l">${m?`<i>${m[1]}</i>`:''}<span>${tx(m?m[2]:l,o)}</span></div>`}).join('');
/* 文の はじめに 来る答えは 大文字で 始める */
const C=(q,s)=>/(^|\n|[AB]: |[.?!] )(\{\}|\( \)|\(\w＿\)|\[\w+\])/.test(q.q)?s[0].toUpperCase()+s.slice(1):s;
let ans='';
function sec(g,no){let a='';const h=g.qs.map((q,i)=>{let b='',o='',k='';
  if(q.t==='s'){const c=shuf(q.c),lg=c.some(x=>x.length>13);b=`<div class="ch${lg?' lg':''}">${c.map((x,j)=>`<span>${K[j]}　${esc(x)}</span>`).join('')}</div>`;k=K[c.indexOf(q.c[0])]+'　'+C(q,q.c[0])}
  if(q.t==='w'){b=`<div class="aw">答え <u></u></div>`;k=C(q,q.sh||q.a[0])}
  if(q.t==='o'){const all=[...q.w,...(q.x?[q.x]:[])];let c;do c=shuf(all);while(c.join()===all.join());o=`<b class="or">( ${c.map(esc).join(' / ')} )</b>`;b=`<div class="aw">答え <u class="lg"></u></div>`;k=C(q,q.w.join(' '))+(q.x?`（使わない語：${q.x}）`:'')}
  const ins=q.n||(q.t==='w'&&/\[/.test(q.q)?'( ) の語を 正しい形に':q.t==='o'?'ならべかえ'+(q.x?'・使わない語が 1つ':''):'');
  a+=`<div class="ai"><b>${i+1}　${esc(k)}</b>　${esc(q.ja)}<br>${esc(q.why)}<small>（単元${q.u}）</small></div>`;
  return `<div class="q"><em>${i+1}</em><div>${ins?`<small class="ins">${esc(ins)}</small>`:''}${lines(q.q,o)}${b}</div></div>`}).join('');
  ans+=`<section class="as"><h3>${no}　${esc(g.t)}</h3>${a}</section>`;
  return `<section class="pg"><div class="hd"><span>${no}</span><b>${esc(g.t)}</b><i>${g.star?'出やすさ '+'★'.repeat(g.star):'実戦'}</i></div><div class="tip">${g.tip?'<b>コツ</b>　'+esc(g.tip):esc(g.d)}</div>${g.ps?`<div class="ps">${tx(g.ps)}</div>`:''}<div class="qs">${h}</div></section>`}
const body=N.cats.map((g,i)=>sec(g,'項目'+(i+1))).join('')+N.sets.map((g,i)=>sec(g,'実戦'+(i+1))).join('');
const css=`@font-face{font-family:An;src:url(file://${FONTS}/Andika-Regular.ttf);unicode-range:U+27,U+41-5A,U+61-7A}@font-face{font-family:An;src:url(file://${FONTS}/Andika-Bold.ttf);font-weight:700;unicode-range:U+27,U+41-5A,U+61-7A}
@font-face{font-family:BIZ;src:url(file://${FONTS}/BIZUDPGothic-Regular.ttf)}@font-face{font-family:BIZ;src:url(file://${FONTS}/BIZUDPGothic-Bold.ttf);font-weight:700}
@page{size:A4;margin:12mm 14mm 14mm}*{box-sizing:border-box}body{margin:0;font:11.5pt/1.6 An,BIZ;color:#222;-webkit-print-color-adjust:exact}
.pg{break-after:page}.hd{display:flex;align-items:center;gap:4mm;background:#1a56a0;color:#fff;border-radius:2.5mm;padding:2mm 5mm;font-size:10pt}.hd b{font-size:14pt;line-height:1.3}.hd i{font-style:normal;margin-left:auto;white-space:nowrap}.hd span{white-space:nowrap}
.tip{border:1.5px solid #1a56a0;border-radius:2mm;padding:1.5mm 4mm;margin:3mm 0;font-size:10.5pt}.tip b{color:#1a56a0}
.ps{background:#eef4fb;border-radius:2mm;padding:3mm 5mm;white-space:pre-line;line-height:1.9;margin-bottom:3mm}
.q{display:flex;gap:4mm;padding:2.6mm 0;border-bottom:1px dashed #bbb;break-inside:avoid}.q em{font-style:normal;font-weight:700;color:#1a56a0;font-size:13pt;width:7mm;flex:none}.q>div{flex:1}
.ins{color:#1a56a0;font-weight:700;font-size:9pt;display:block}.l{display:flex;gap:2mm}.l i{font-style:normal;color:#555;width:5mm;flex:none}.or{font-weight:400}
.ch{display:grid;grid-template-columns:repeat(4,1fr);gap:0 3mm;margin-top:1mm}.ch.lg{grid-template-columns:1fr 1fr}
.aw{margin-top:3mm;font-size:9pt;color:#555;display:flex;align-items:flex-end;gap:3mm}.aw u{display:block;border-bottom:1px solid #777;width:60mm;height:6mm}.aw u.lg{width:135mm}
.at{font-size:15pt;color:#1a56a0;margin:0 0 2mm;column-span:all}.ans{columns:2;column-gap:8mm;font-size:8.8pt;line-height:1.55}.as h3{font-size:10pt;color:#fff;background:#1a56a0;border-radius:1.5mm;padding:.6mm 3mm;margin:0 0 1.5mm;break-after:avoid}.as{margin-bottom:4mm}.ai{margin-bottom:1.8mm;break-inside:avoid}.ai small{color:#666}`;
const html=`<!DOCTYPE html><meta charset="utf-8"><title>高校入試 英文法 類題</title><style>${css}</style>${body}<div class="ans"><h2 class="at">答えと 解説</h2>${ans}</div>`;
(async()=>{const fs=require('fs'),t=path.join(require('os').tmpdir(),'nyushi-print.html');fs.writeFileSync(t,html);
 const {chromium}=require('playwright');const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await b.newPage();await p.goto('file://'+t);await p.evaluate(()=>document.fonts.ready);
 await p.pdf({path:root+'/pdf/print/nyushi.pdf',preferCSSPageSize:true,printBackground:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="font-size:7pt;color:#999;width:100%;text-align:right;padding-right:14mm">江原予備校　高校入試 英文法 類題　<span class="pageNumber"></span></div>',margin:{top:'12mm',bottom:'14mm',left:'14mm',right:'14mm'}});await b.close()})();
