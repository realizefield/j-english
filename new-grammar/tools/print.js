/* A4表裏プリント（1単元＝1枚。表＝テキスト、裏＝確認テスト、答えは下に上下逆さ）を作る。
   使い方：node tools/print.js 3 2-2 …（なしで全単元）→ pdf/print/uNN.pdf
          node tools/print.js --parts        → 部ごとにまとめた pdf/print/partN.pdf（全単元を作ったあとで）
   説明・例文は index.html の DATA から、テストの問題は prints/text.json から、ふりがなは prints/ruby.js から取る。
   環境：playwright-core（NODE_PATH）、google-chrome、FONTS フォルダ（BIZ UDPゴシック・Andika）、pdfunite */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),FONTS=process.env.FONTS||'/home/user/fonts';
const D=JSON.parse(fs.readFileSync(root+'/index.html','utf8').split('\n').find(l=>l.startsWith('const DATA=')).slice(11).replace(/;$/,''));
const TX=JSON.parse(fs.readFileSync(root+'/prints/text.json','utf8')),RB=require(root+'/prints/ruby.js');
const RK=new RegExp(Object.keys(RB).sort((a,b)=>b.length-a.length).join('|'),'g');
const LBL={s:'だれが',v:'する',o:'何を',b:'be動詞',n:'何',a:'どんな',p:'どこ',t:'否定',d:'do / does',m:'助動詞',q:'疑問詞',k:'くわしく',c:'接続詞',h:'have / has',y:'だれによって',f:'だれにとって',r:'だれに',w:'いつ'};
{const m=fs.readFileSync(root+'/index.html','utf8').match(/^const LBL=(\{.*?\});/m);if(m)Object.assign(LBL,eval('('+m[1]+')'))}
const css0=fs.readFileSync(root+'/index.html','utf8');const COL={};for(const m of css0.matchAll(/\.r-(\w) b\{background:(#\w+|var\(--(\w)\))/g))COL[m[1]]=m[3]?css0.match(new RegExp(`--${m[3]}:(#\\w+)`))[1]:m[2];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
let seen=new Set();
/* はじめの1回だけふりがな。「月・時」などの数字つきは対象にしない */
const ruby=s=>s.replace(RK,k=>seen.has(k)?k:(seen.add(k),(()=>{const r=RB[k],m=k.match(/^(.*?[一-龠々])([ぁ-ん]+)$/);return m&&r.endsWith(m[2])?`<ruby>${m[1]}<rt>${r.slice(0,-m[2].length)}</rt></ruby>${m[2]}`:`<ruby>${k}<rt>${r}</rt></ruby>`})()));
const J=s=>ruby(esc(s)).replace(/\{(.+?)\}/g,'<span class="rs">$1</span>');
const blk=t=>{const k=t.lastIndexOf(':'),w=t.slice(0,k),r=t.slice(k+1);if(r==='x')return `<span class="x">${esc(w)}</span>`;return `<span class="bk2"><b style="--c:${COL[r]||'#868e96'}">${esc(w)}</b><i>${LBL[r]||''}</i></span>`};
const row=s=>`<div class="row">${s.split('|').map(blk).join('')}</div>`;
const morph=s=>`<div class="row">${s.split('|').map(t=>{const [w,r]=t.split(':');return /^[.?!]$/.test(w)?`<span class="x">${w}</span>`:blk(w+':'+r)}).join('')}</div>`;
function pop(p){let h='';
  if(p.rows)h+=p.rows.map(r=>p.bad?`<div class="bad"><em>✕</em>${row(r)}</div>`:row(r)).join('');
  if(p.morph)h+=morph(p.morph[0])+'<div class="dn">↓</div>'+morph(p.morph[1]);
  if(p.table)h+=`<table>${p.table.map(r=>`<tr><td>${J(r[0])}</td><td>→</td><th>${esc(r[1])}</th></tr>`).join('')}</table>`;
  if(p.kinds)h+=row('何:n|どんな:a|どこ:p');
  if(p.prep)h+=`<table><tr><th>in</th><td>中</td><td>in Tokyo ／ in the kitchen</td></tr><tr><th>at</th><td>地点</td><td>at school ／ at home</td></tr><tr><th>from</th><td>出身</td><td>from Australia</td></tr></table>`;
  if(p.jp)h+=`<div class="jp">${J(p.jp)}</div>`;return h}
/* 音声用の言い回しを、読む文に直したもの（単元-画面の番号） */
const SAY={'1-2/1':'自分の ことは I、話している 相手の ことは you です。','1-2/2':'話に 出てきた 人や ものの かわりに 使います。','1-2/4':'「わたし」を 入れて 2人以上なら we、「わたし」が 入らない 2人以上なら they です。',
 '1/3':'「だれが → する → 何を」の 順なので、こうなります。','1/6':'ことばは 同じでも、順番で 意味が 変わります。上は「犬は ねこが 好き」、下は「ねこは 犬が 好き」。',
 '2/2':'be動詞は、「だれが」によって 形が 変わります。','2/3':'「わたしたち」「彼ら」のように、2人以上の ときは いつも are です。','2/4':'上は「わたしたちは 学生です。」2人以上なので student にも s が つきます。下は「彼らは いそがしいです。」','2/6':'「どんな」は、ようすや 年れいを 表します。','2/7':'this（これ）も 1つなので is です。',
 '3/8':"is not は isn't、are not は aren't と 短く できます。",
 '4/1':'動きや 気持ちを 表す ことばを、一般動詞と いいます。','4/3':'I am play のように、いっしょに 使うのは まちがいです。','4/4':'go は「行く」。どこへ 行くかは、to で 表します。','4/5':'have は「持っている」「飼っている」です。',
 '6/1':'「わたし」が する ときは play、「ケン」が する ときは plays。s が つきます。'};
function cards(u){return u.talk.map((t,i)=>{if(!i&&t.pop.big)return '';const k=u.lb+'/'+i;const j=SAY[k]||t.say.filter(x=>x.v==='ja'&&/[。？]/.test(x.t)).map(x=>x.t).join(' ');
  return `<div class="c">${t.pop.cap?`<h3>${J(t.pop.cap)}</h3>`:''}${pop(t.pop)}${j==='もとの文です。'?'':`<p>${J(j)}</p>`}</div>`}).join('')}
const css=`@font-face{font-family:An;src:url(file://${FONTS}/Andika-Regular.ttf);unicode-range:U+27,U+41-5A,U+61-7A}@font-face{font-family:An;src:url(file://${FONTS}/Andika-Bold.ttf);font-weight:700;unicode-range:U+27,U+41-5A,U+61-7A}
@font-face{font-family:BIZ;src:url(file://${FONTS}/BIZUDPGothic-Regular.ttf)}@font-face{font-family:BIZ;src:url(file://${FONTS}/BIZUDPGothic-Bold.ttf);font-weight:700}
@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:An,BIZ;color:#222;-webkit-print-color-adjust:exact}
.pg{width:210mm;height:297mm;padding:9mm 13mm;overflow:hidden;page-break-after:always;position:relative}.pg:last-child{page-break-after:auto}
.fit{line-height:1.65;height:279mm;display:flex;flex-direction:column;overflow:hidden}
.hd{display:flex;align-items:center;gap:4mm;background:#1a56a0;color:#fff;border-radius:2.5mm;padding:2mm 5mm;font-size:10pt;flex:none}.hd b{font-size:14.5pt;line-height:1.3}.hd i{font-style:normal;margin-left:auto;white-space:nowrap}.hd span{white-space:nowrap}
.rs{color:#e0263a;font-weight:700}rt{font-size:.5em;font-weight:400;color:#555}ruby{ruby-align:center}
.must{border:1.6px solid #e0263a;background:#fff5f5;border-radius:2mm;padding:.35em .9em .5em;margin:2.5mm 0;flex:none}.must>b{color:#e0263a}.must ol{margin:.1em 0 .3em;padding-left:1.5em;font-weight:700}
.cols{columns:2;column-gap:7mm;flex:1;column-fill:auto;min-height:0}.c{margin:0 0 .75em;break-inside:avoid}
h3{font-size:1.06em;color:#1a56a0;border-bottom:1.5px solid #1a56a0;margin:0 0 .45em;line-height:1.5}.c p{margin:.3em 0 0;line-height:1.7}
.row{display:flex;flex-wrap:wrap;gap:.3em .35em;align-items:flex-start;margin:.25em 0}.bk2{display:inline-flex;flex-direction:column;align-items:center;line-height:1.35}.bk2 b{border:1.6px solid var(--c);background:color-mix(in srgb,var(--c) 12%,#fff);color:color-mix(in srgb,var(--c) 85%,#000);border-radius:1.5mm;padding:.05em .5em;font-size:1.1em;white-space:nowrap}.bk2 i{font-style:normal;font-size:.68em;color:var(--sub,#555);font-weight:700}.x{padding:.12em 0;font-weight:700}
.bad{display:flex;gap:.6em;align-items:center}.bad em{font-style:normal;color:#e0263a;font-weight:700;font-size:1.5em}.dn{color:#1a56a0;font-weight:700;line-height:1;padding-left:1.5em}.jp{color:#444}
table{border-collapse:collapse;margin:.2em 0}td,th{border-bottom:1px solid #ddd;padding:.12em .7em;text-align:left}th{color:#1a56a0;font-size:1.08em}
.ex{background:#eef4fb;border-radius:2mm;padding:.4em .8em .6em}.ex h3{border:0;margin:0}.ex div{margin:.15em 0;line-height:1.5}.ex b{font-size:1.05em}.ex small{color:#1a56a0;display:block;font-size:.84em;padding-left:1em}
.pt,.ng{border-radius:1.5mm;padding:.3em .8em .45em}.pt{background:#e6f4ec;border-left:3.5px solid #2f7d5b}.pt::before{content:"ここが大事！";font-weight:700;color:#2f7d5b;font-size:.85em;display:block}.ng{background:#fbf1dc;border-left:3.5px solid #b07a12}.ng::before{content:"まちがえやすい！";font-weight:700;color:#8a6400;font-size:.85em;display:block}.pt b{display:block}
.nm{display:flex;gap:6mm;font-size:10pt;margin:2.5mm 0 0;justify-content:flex-end;flex:none}.nm span{border-bottom:1px solid #555;padding-right:36mm}.nm span+span{padding-right:20mm}
.g{margin:.6em 0 0;display:flex;flex-direction:column}.g h3{border:0;color:#222;margin:0 0 .15em}.g h3 em{font-style:normal;background:#1a56a0;color:#fff;border-radius:1mm;padding:0 .5em;margin-right:.5em}.g h3 small{font-weight:400;font-size:.82em;color:#555}
.it{display:grid;grid-template-columns:1fr 1fr;gap:0 7mm;flex:1}.it>div{padding:.3em 0 .25em;display:flex;flex-direction:column;justify-content:space-between}.ln{border-bottom:1px solid #999;height:1.75em}.e{font-size:1.06em}.wd{color:#1a56a0;font-weight:700}
.qq{display:flex;gap:.4em}.qq i{font-style:normal;flex:none}.qq>span{flex:1}.pr{display:inline-block;min-width:5.2em;white-space:nowrap}
.n{margin:0 0 .4em}.n .ch{display:grid;grid-template-columns:repeat(4,auto);justify-content:space-between;gap:0 4mm;padding:0 4mm 0 2.2em}.n .ch.lg{grid-template-columns:1fr 1fr;justify-content:stretch}
.an{margin-top:auto;flex:none;transform:rotate(180deg);border-top:1px dashed #999;font-size:7.9pt;line-height:1.7;color:#444;padding-top:1mm}.an>span{display:inline-block;margin-right:3.5mm}
.ft{position:absolute;bottom:3.5mm;right:13mm;font-size:7.5pt;color:#999}`;
const K='アイウエ',nz=s=>s.toLowerCase().replace(/[^a-z' ]/g,'').trim();
function pages(u,nd){const hd=t=>`<div class="hd"><span>単元${u.lb}</span><b>${esc(u.title)}</b><i>${t}</i></div>`,ft=`<div class="ft">江原予備校　中学英文法 単元${u.lb}</div>`;
  seen=new Set();const ngs=u.deep.filter(d=>d.ng).map(d=>d.ng);
  const front=`<section class="pg"><div class="fit" data-min="8.8" style="font-size:11.6pt">${hd('テキスト')}<div class="must"><b>この単元の ルール</b><ol>${u.rule.map(r=>`<li>${J(r)}</li>`).join('')}</ol>${row(u.sum)}</div><div class="cols">${cards(u)}
   <div class="c ex"><h3>例文（声に 出して 読もう）</h3>${u.ex.slice(0,6).map(e=>`<div><b>${esc(e.en)}</b>　${J(e.jp)}${e.note?`<small>${J(e.note)}</small>`:''}</div>`).join('')}</div>
   ${u.deep.slice(0,nd).map(d=>`<div class="c pt"><b>${J(d.h)}</b>${J(d.t)}${(d.rows||[]).map(row).join('')}</div>`).join('')}${ngs.length?`<div class="c ng">${ngs.map(x=>`<div>${J(x)}</div>`).join('')}</div>`:''}</div></div>${ft}</section>`;
  /* 裏 */
  seen=new Set();const T=TX[u.lb];let n=0,k=0;const ans=[];const no=a=>{ans.push(`(${++n}) ${esc(a)}`);return `<i>(${n})</i>`};
  const pr=s=>J(s).replace(/」 (?=.*[a-z(])/,'」<br>').replace('(　)','<span class="pr">(　　　　　　　)</span>');
  const H=(t,s)=>`<h3><em>${++k}</em>${J(t)}${s?`　<small>${J(s)}</small>`:''}</h3>`;
  const short=T.A.concat(T.B).some(x=>/n't/.test(x[1]+(x[3]||'')));
  let b=`<div class="g">${H('（　）に 合う 語を 書きなさい。')}<div class="it">${T.A.map(([q,a])=>`<div><span class="qq">${no(a)}<span>${pr(q)}</span></span></div>`).join('')}</div></div>`;
  b+=`<div class="g">${H('日本語に 合うように、（　）の 語を 並べかえて 書きなさい。','文の はじめは 大文字に します。')}<div class="it">${T.B.map(([q,w,e,a])=>`<div><span class="qq">${no(a)}<span>${J(q)}<br><span class="wd">（ ${esc(w)} ）${esc(e)}</span></span></span><div class="ln"></div></div>`).join('')}</div></div>`;
  b+=`<div class="g">${H('日本語に しなさい。')}<div class="it">${T.C.map(([q,a])=>`<div><span class="qq">${no(a)}<span class="e">${esc(q)}</span></span><div class="ln"></div></div>`).join('')}</div></div>`;
  b+=`<div class="g">${H('英語に しなさい。','（ ）は 使う 語の 数です。')}<div class="it">${T.D.map(([q,w,a])=>`<div><span class="qq">${no(a)}<span>${J(q)}<span style="white-space:nowrap">（${w}）</span></span></span><div class="ln"></div></div>`).join('')}</div></div>`;
  /* 4択：プリントの中に答えの文が出ているものは使わない */
  const has=(a,b)=>a===b||(a.length>14&&b.length>14&&(a.includes(b)||b.includes(a)));
  const all=[...T.A.map(([q,a])=>nz(q.replace(/「.*?」/g,'').replace('(　)',a))),...T.B.map(x=>nz(x[3])),...T.C.map(x=>nz(x[0])),...T.D.map(x=>nz(x[2]))];
  let qs=u.quiz.filter(q=>!all.some(x=>has(x,nz(q.en))));if(qs.length<2)qs=u.quiz;let s=Math.round(u.no*10)*97+13;const r=()=>(s=(s*1103515245+12345)%2147483648)/2147483648;
  b+=`<div class="g">${H('正しいものを ア〜エから 1つ 選びなさい。')}${qs.slice(0,T.A.length>6?2:3).map(q=>{const o=[0,1,2,3];for(let i=3;i>0;i--){const x=Math.floor(r()*(i+1));[o[i],o[x]]=[o[x],o[i]]}const lg=q.c.some(c=>c.length>(/[ぁ-ん]/.test(c)?9:14));
    return `<div class="n"><div class="qq">${no(K[o.indexOf(q.ans)])}<span>${J(q.q).replace('(　)','(　　　)')}</span></div><div class="ch ${lg?'lg':''}">${o.map((j,i)=>`<span>${K[i]}　${J(q.c[j])}</span>`).join('')}</div></div>`}).join('')}</div>`;
  return front+`<section class="pg"><div class="fit" data-min="9" style="font-size:12pt">${hd('確認テスト')}<div class="nm"><span>名前</span><span>／${n}問</span></div>${b}<div class="an"><b>答え</b>　${ans.map(a=>`<span>${a}</span>`).join('')}${short?"<span>※ is not・do not のように 短くしない形も 正解です。</span>":''}</div></div>${ft}</section>`}
const idOf=u=>'u'+u.lb.split('-').map((x,i)=>i?'-'+x:x.padStart(2,'0')).join('');
const PARTS=D.parts||[...new Set(D.units.map(u=>u.part))],out=root+'/pdf/print';
if(process.argv.includes('--parts')){PARTS.forEach((p,i)=>{require('child_process').execFileSync('pdfunite',[...D.units.filter(u=>u.part===p).map(u=>`${out}/${idOf(u)}.pdf`),`${out}/part${i+1}.pdf`]);console.log(p)})}
else (async()=>{const {chromium}=require('playwright-core');const want=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
  const br=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});const list=D.units.filter(u=>!want.length||want.includes(u.lb));
  await Promise.all([0,1,2,3].map(async w=>{const p=await br.newPage();
   for(const u of list.filter((x,i)=>i%4===w)){const f=`/tmp/print_${idOf(u)}.html`;let res,nd=Math.min(4,u.deep.length);
    for(;;nd--){fs.writeFileSync(f,`<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><title>中学英文法 単元${u.lb} ${u.title}</title><style>${css}</style></head><body>${pages(u,nd)}</body></html>`);
     await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);
     res=await p.evaluate(()=>[...document.querySelectorAll('.fit')].map(e=>{const c=e.querySelector('.cols');const over=()=>e.scrollHeight>e.clientHeight+1||(c&&(c.scrollWidth>c.clientWidth+1||c.scrollHeight>c.clientHeight+1));let z=parseFloat(getComputedStyle(e).fontSize)*.75;while(over()&&z>+e.dataset.min){z-=.1;e.style.fontSize=z+'pt'}
       const wide=[...e.querySelectorAll('.row,.ch,.qq')].some(x=>x.scrollWidth>x.clientWidth+1);return {z:+z.toFixed(1),over:over(),wide}}));
     if(nd<=0||(res[0].z>=(nd>1?10.2:9.8)&&!res[0].over))break}
    await p.pdf({path:`${out}/${idOf(u)}.pdf`,preferCSSPageSize:true,printBackground:true});console.log(idOf(u),'くわしく'+nd,res.map(x=>x.z+'pt'+(x.over?' はみ出し！':'')+(x.wide?' 横はみ出し':'')).join(' / '))}}));
  await br.close()})();
