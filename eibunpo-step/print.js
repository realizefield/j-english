const $=s=>document.querySelector(s),M=$('#main');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LBL={s:'だれが',v:'する',o:'何を',b:'です（＝）',n:'何・どんな',p:'どこ',t:'打ち消し',d:'お手伝い役',w:'いつ',q:'何を？',x:''};
const KEY='eibunpo-step:1';let SV={};try{SV=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(SV))}catch(e){}};
const done=k=>!!SV[k],finish=k=>{SV[k]=Date.now();save()};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* 音声（端末の 読み上げ） */
const canSay='speechSynthesis'in window;
function say(t){if(!canSay)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/（.*?）/g,''));u.lang='en-US';u.rate=.85;speechSynthesis.speak(u)}catch(e){}}
const spk=t=>canSay?`<button class="spk" data-say="${esc(t)}">聞く</button>`:'';
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b)say(b.dataset.say)});
/* 語のブロック */
const blocks=s=>'<div class="row">'+s.split('|').map(x=>{const i=x.lastIndexOf(':'),r=x.slice(i+1);return `<span class="blk"><b style="background:var(--${r})">${esc(x.slice(0,i))}</b><i>${LBL[r]}</i></span>`}).join('')+'</div>';
/* 答え合わせ */
const norm=s=>(' '+String(s).normalize('NFKC').toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.,!?。、？！]/g,' ')+' ').replace(/n't\b/g,' not').replace(/\bi'm\b/g,'i am').replace(/\b(you|we|they)'re\b/g,'$1 are').replace(/\s+/g,' ').trim();
const NAMES=new Set('I TV Aya Bob Ken Fukuoka Aomori Australia Japan Emi'.split(' '));
const endOf=s=>/\?$/.test(s)?'?':'.';
function toks(a){const w=a.replace(/[.?]$/,'').split(' ');if(!NAMES.has(w[0]))w[0]=w[0][0].toLowerCase()+w[0].slice(1);return w}
const full=i=>i.t==='S'?i.ex:i.t==='O'||i.t==='W'?[].concat(i.a)[0]:i.t==='C'?i.q.replace('＿',i.a[0]).replace(/×（.*?） ?/,'').replace(/ +/g,' '):(()=>{const w=i.a[0].split(' ');let k=0;return i.q.replace(/＿/g,()=>w[k++])})();
const cap=s=>s[0].toUpperCase()+s.slice(1);

/* ---- 一覧 ---- */
function home(){const start=[[1,'「です」の文から','I am ～ から 順番に'],[8,'「する」の文から','I play ～ から。be動詞が まだでも 始められます']];
M.innerHTML=`<h1>中1の 英文法を、小さな 段で</h1><p>1つの 段は 5分ほど。読んで、まねして、自分で 書く ところまで 進みます。まちがえても 大丈夫。同じ所を もう一度 練習できます。</p>
<div class="start"><b>どこから 始めますか</b><div class="acts">${start.map(s=>`<button class="btn go" data-u="${s[0]}">${s[1]}</button>`).join('')}</div></div>
${MAP.map(p=>`<h2>${p.p}</h2><ul class="list">${p.u.map(([n,t])=>{const U=UNITS[n],d=U&&parts(n).every(x=>done(x.k));
return `<li class="${U?'on':'soon'} ${d?'done':''}">${U?`<button class="rowb" data-u="${n}">`:'<div class="rowb">'}<span class="no">${n||'・'}</span><span class="tt"><b>${esc(t)}</b>${U?`<span>${esc(U.goal)}</span>`:''}</span><span class="st">${U?(d?'できた':parts(n).filter(x=>done(x.k)).length+' / '+parts(n).length):'準備中'}</span>${U?'</button>':'</div>'}</li>`}).join('')}
<li class="soon"><div class="rowb"><span class="no">T</span><span class="tt"><b>${p.test}</b></span><span class="st">準備中</span></div></li></ul>`).join('')}`;
M.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>go('u'+b.dataset.u))}
const parts=n=>{const U=UNITS[n];return [...U.steps.map((s,i)=>({k:`${n}-${i+1}`,h:`u${n}-${i+1}`,no:i+1,t:s.t,d:'わかる → まねる'})),
{k:`${n}-mix`,h:`u${n}-mix`,no:'混',t:'まぜて とく',d:'どの 形を 使うか 自分で 決める'},{k:`${n}-write`,h:`u${n}-write`,no:'書',t:'自分で 書く',d:'日本語から 英文を 作る・自分のことを 書く'}]};
function unit(n){const U=UNITS[n],P=parts(n),nx=P.find(p=>!done(p.k));
M.innerHTML=`<p class="sub">単元${n}</p><h1>${esc(U.t)}</h1><p>${esc(U.goal)}。</p>
<div class="acts">${nx?`<button class="btn go" data-h="${nx.h}">${P.some(p=>done(p.k))?'つづきから':'はじめる'}（${esc(nx.t)}）</button>`:'<b>この単元は 全部 できました。</b>'}</div>
<h2>学ぶ 順番</h2><ul class="list">${P.map(p=>`<li class="on ${done(p.k)?'done':''}"><button class="rowb" data-h="${p.h}"><span class="no">${p.no}</span><span class="tt"><b>${esc(p.t)}</b><span>${p.d}</span></span><span class="st">${done(p.k)?'できた':'ひらく'}</span></button></li>`).join('')}</ul>
<h2>この単元の ことば</h2><p class="sub">先に 目を 通しておくと 楽です。${canSay?'押すと 音が 出ます。':''}</p><div class="words">${U.words.map(w=>`<button data-say="${w[0]}"><b>${w[0]}</b><span>${w[1]}</span><em>${w[2]}</em></button>`).join('')}</div>`;
M.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>go(b.dataset.h))}

/* ---- わかる ---- */
function cardHTML(c){return `<h3>${esc(c.h)}</h3>${c.bad?`<div class="bad">✕ <s>${esc(c.bad)}</s></div>`:''}${blocks(c.b)}${c.b2?blocks(c.b2):''}${c.ja?`<p class="ja">${esc(c.ja)}</p>`:''}<p class="x">${c.x}</p>`}
function learn(n,i,at){const S=UNITS[n].steps[i];let k=at||0;const N=S.cards.length;
const draw=()=>{M.innerHTML=`<p class="sub">単元${n}　段${i+1}　わかる</p><h1>${esc(S.t)}</h1><div class="key"><span>${esc(S.key)}</span>${spk(S.key.replace(/（.*/,'').replace('/','.'))}</div>
<div class="card" style="margin-top:14px">${cardHTML(S.cards[k])}</div>
<div class="nav"><button class="btn" id="pv" ${k?'':'disabled'}>もどる</button><span>${k+1} / ${N}</span><button class="btn go" id="nx">${k<N-1?'つぎへ':'問題へ'}</button></div>`;
$('#pv').onclick=()=>{k--;draw()};$('#nx').onclick=()=>{if(k<N-1){k++;draw();$('#nx').focus()}else practice(n,i)}};draw()}

/* ---- 練習：まちがえた問題は 後で もう一度。さらに 予備の 1問が 加わる ---- */
function practice(n,which,extra){const U=UNITS[n],isStep=typeof which==='number',set=isStep?U.steps[which]:which==='mix'?U.mix:{core:U.write,more:[]};
const key=isStep?`${n}-${which+1}`:`${n}-${which}`,name=isStep?`段${which+1}　まねる`:which==='mix'?'まぜて とく':'自分で 書く';
let q=(extra?set.more:set.core).map(x=>({i:x})),spare=extra?[]:set.more.slice(0,2),ok=0,first=0,total=q.length,miss=0,tries=0;
if(which==='mix')q=shuffle(q);const quick=isStep?UNITS[n].steps[which].t:U.t;
const next=()=>{if(!q.length)return end();const it=q.shift(),i=it.i;
M.innerHTML=`<p class="sub">単元${n}　${name}</p><h1 style="font-size:22px">${esc(quick)}</h1><div class="bar"><i style="width:${ok/total*100}%"></i></div><div class="meta"><span>${it.re?'もう一度 ちょうせん':it.sp?'追加の 1問':''}</span><span>のこり ${q.length+1}問</span></div><div id="q"></div><div id="fb" aria-live="polite"></div>`;
ask(i,good=>{tries++;if(good){ok++;if(!it.re)first++}else{miss++;q.push({i,re:1});if(!it.re&&spare.length){q.push({i:spare.shift(),sp:1});total++}}
const s=full(i);$('#fb').innerHTML=`<div class="fb ${good?'':'ng'}"><h3>${good?'正解':'おしい。ここを 確かめよう'}</h3>${i.t==='S'?'':`<div class="key" style="padding:8px 12px"><span>${esc(cap(s))}</span>${/[ぁ-ん]/.test(s)?'':spk(s)}</div>`}<p>${esc(i.why||'')}</p>${good.note?`<p class="sub">${esc(good.note)}</p>`:''}<div class="acts"><button class="btn go" id="nx">つぎへ</button>${!good&&miss>=2&&isStep?'<button class="btn" id="bk">説明を もう一度 見る</button>':''}</div></div>`;
$('#nx').onclick=next;const b=$('#bk');if(b)b.onclick=()=>learn(n,which);$('#nx').focus({preventScroll:true});$('#fb').scrollIntoView({block:'nearest'})})};
const end=()=>{finish(key);const P=parts(n),at=P.findIndex(p=>p.k===key),nx=P[at+1];
M.innerHTML=`<p class="sub">単元${n}　${name}</p><h1>${nx?'この段は できました':'単元'+n+'は ここまで できました'}</h1><p>${tries}回 答えて、1回目で 正解したのは ${first}問。${miss?'まちがえた 問題も、最後は 自分で 正解できました。':'まちがいは ありませんでした。'}</p>
<div class="acts">${nx?`<button class="btn go" data-h="${nx.h}">つぎへ（${esc(nx.t)}）</button>`:`<button class="btn go" data-h="home">一覧へ</button>`}${!extra&&set.more.length?`<button class="btn" id="mr">もっと 練習する（${set.more.length}問）</button>`:''}<button class="btn" data-h="u${n}">単元の 目次へ</button></div>`;
M.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>go(b.dataset.h));const m=$('#mr');if(m)m.onclick=()=>practice(n,which,1);scrollTo(0,0)};
next()}
const gaps=s=>esc(s).replace(/＿/g,'<span class="gap">&nbsp;</span>');
function ask(i,cb){const Q=$('#q');let over=false;const fin=g=>{if(over)return;over=true;Q.querySelectorAll('button,input,textarea').forEach(e=>e.disabled=true);cb(g)};
const jaH=`<div class="qj">${esc(i.ja)}</div>`;
if(i.t==='C'){const whole=i.q==='＿';Q.innerHTML=jaH+(whole?'':`<div class="qe en">${gaps(i.q)}</div>`)+shuffle(i.a).map(a=>`<button class="ch en">${esc(a)}</button>`).join('');
Q.querySelectorAll('.ch').forEach(b=>b.onclick=()=>{const g=b.textContent===i.a[0];Q.querySelectorAll('.ch').forEach(x=>{if(x.textContent===i.a[0])x.classList.add('ok')});if(!g)b.classList.add('ng');fin(g&&new Boolean(true))})}
else if(i.t==='F'||i.t==='W'){const cnt=(i.q||'').split('＿').length-1;
Q.innerHTML=jaH+(i.t==='F'?`<div class="qe en">${gaps(i.q)}</div>`:'<p class="sub">英文を 全部 書きます。最初は 大文字、最後に「.」か「?」を。</p>')+`<form><input class="in" id="ans" aria-label="答え" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${i.t==='F'?(cnt>1?cnt+'つの ことばを 間を あけて 書く':'ここに 書く'):'ここに 英文を 書く'}"><div class="acts"><button class="btn go">答え合わせ</button></div></form>`;
const inp=$('#ans');Q.querySelector('form').onsubmit=e=>{e.preventDefault();const v=inp.value.trim();if(!v)return inp.focus();
let g=i.a.some(a=>norm(a)===norm(v))||i.t==='F'&&norm(full(i))===norm(v);if(g){g=new Boolean(true);const model=i.a[0],nt=[];
if(i.t==='W'){if(!/^[A-Z]/.test(v))nt.push('文の 最初は 大文字にします');if(!v.endsWith(endOf(model)))nt.push(`最後に「${endOf(model)}」を つけます`);if(/\bi\b/.test(v))nt.push('I（わたし）は いつも 大文字です')}
else if(/^[A-Z]/.test(model)&&!/^[A-Z]/.test(v))nt.push('ここは 大文字で 始めます');if(nt.length)g.note='意味は 合っています。'+nt.join('。')+'。'}fin(g)};
if(matchMedia('(hover:hover)').matches)inp.focus()}
else if(i.t==='O'){const T=shuffle([...toks(i.a),...i.x]);let use=[];const end=endOf(i.a),need=toks(i.a).length;
Q.innerHTML=jaH+(i.x.length?'<p class="sub">使わない ことばが 1つ まざっています。</p>':'')+`<div class="slot" id="sl"></div><div class="bank" id="bk0"></div><div class="acts"><button class="btn go" id="ck" disabled>答え合わせ</button></div>`;
const draw=()=>{$('#sl').innerHTML=use.map((k,p)=>`<button class="w" data-p="${p}">${esc(p?T[k]:cap(T[k]))}</button>`).join('')+`<b class="en" style="font-size:24px">${end}</b>`;
$('#bk0').innerHTML=T.map((t,k)=>`<button class="w" data-k="${k}" ${use.includes(k)?'disabled':''}>${esc(t)}</button>`).join('');$('#ck').disabled=use.length!==need;
$('#sl').querySelectorAll('.w').forEach(b=>b.onclick=()=>{use.splice(+b.dataset.p,1);draw()});$('#bk0').querySelectorAll('.w').forEach(b=>b.onclick=()=>{if(use.length<need)use.push(+b.dataset.k);draw()})};draw();
$('#ck').onclick=()=>{const v=norm(use.map(k=>T[k]).join(' ')),a=norm(i.a);const alt=/ every day$/.test(a)&&!/^(do|what)/.test(a)?'every day '+a.replace(/ every day$/,''):a;fin((v===a||v===alt)&&new Boolean(true))}}
else{Q.innerHTML=`<div class="qe">${/[ぁ-ん]/.test(i.q)?esc(i.q):`<span class="en">${esc(i.q)}</span>`}</div><p class="sub">${esc(i.ja)}</p><textarea class="in" rows="2" id="ans" aria-label="答え" autocapitalize="off" spellcheck="false"></textarea><div class="acts"><button class="btn go" id="sh">例と くらべる</button></div><div id="self"></div>`;
$('#sh').onclick=()=>{if(!$('#ans').value.trim())return $('#ans').focus();$('#sh').remove();$('#self').innerHTML=`<p>例：<b class="en">${esc(i.ex)}</b></p><p>答えは 人によって ちがいます。ならび方が 例と 同じか、声に 出して 確かめましょう。</p><div class="acts"><button class="btn go" id="y">同じ ならびで 書けた</button><button class="btn" id="n0">書き直したい</button></div>`;
$('#y').onclick=()=>fin(new Boolean(true));$('#n0').onclick=()=>{ask(i,cb)}}}}

/* ---- 印刷用 ---- */
function printV(n){const U=UNITS[n];let no=0;const key=[];const line='<span class="ln"></span>';
const q=(i)=>{no++;key.push(`<div><b>${no}</b>　<span class="en">${esc(i.t==='F'?i.a[0]:i.t==='C'?i.a[0]:i.t==='S'?'例 '+i.ex:full(i))}</span>${i.why?`<br>${esc(i.why)}`:''}</div>`);
const h=`<b>${no}</b>　`;let e='';if(i.t==='C')e=(i.q==='＿'?'':`<div class="en">${esc(i.q).replace('＿','（　　）')}</div>`)+`<div class="en">${[...i.a].sort().map((a,k)=>`<span style="display:inline-block;margin-right:1.8em">${'アイウ'[k]} ${esc(a)}</span>`).join('')}</div>`;
else if(i.t==='F')e=`<div class="en">${esc(i.q).replace(/＿/g,'<span class="ul"></span>')}</div>`;else if(i.t==='O')e=`<div class="en">( ${[...toks(i.a),...i.x].map((t,k)=>[(k*7+3)%11,t]).sort((a,b)=>a[0]-b[0]).map(t=>esc(t[1])).join(' / ')} )${endOf(i.a)}</div>${i.x.length?'<span style="font-size:12px">（使わない ことばが 1つ あります）</span>':''}${line}`;else e=line;
return `<div class="q">${h}${i.t==='S'?`<span class="en">${esc(i.q)}</span>　（${esc(i.ja)}）`:esc(i.ja)}${e}</div>`};
const hd=t=>`<div class="hd"><h1 style="margin:0">単元${n}　${esc(t)}</h1><span>　　月　　日　名前 ＿＿＿＿＿＿＿＿＿＿</span></div>`;
M.className='pr';document.title=`英文法ステップ 単元${n}`;
M.innerHTML=U.steps.map((s,i)=>`<section class="${i?'pg':''}">${hd(U.t)}<h2>段${i+1}　${esc(s.t)}　<span class="en">${esc(s.key)}</span></h2><div class="two" style="margin-bottom:12px">${s.cards.map(c=>`<div class="bx">${cardHTML(c)}</div>`).join('')}</div><h2>まねる</h2>${s.core.map(q).join('')}<h2 style="margin-top:14px">声に 出しながら、上の 基本文を 3回 書こう</h2>${line.repeat(3)}</section>`).join('')+
`<section class="pg">${hd('まぜて とく')}<p>どの 形を 使うか、自分で 決めます。${n<8?'まず「だれが」を 見つけてから、am か are かを 考えます。':'まず 日本語に「する」の ことばが あるか、「＝」の 文かを 考えます。'}</p>${U.mix.core.map(q).join('')}</section><section class="pg">${hd('自分で 書く')}${U.write.map(q).join('')}</section>
<section class="pg">${hd('もっと 練習')}<p>まちがいが 多かった 段の 問題や、もっと 力を つけたい ときに。</p><div class="two">${[...U.steps.flatMap(s=>s.more),...U.mix.more].map(q).join('')}</div></section>
<section class="pg"><h1>単元${n}　解答と 考え方</h1><div class="ans">${key.join('')}</div></section>`}

/* ---- 行き先 ---- */
function go(h){if(location.hash==='#'+h)route();else location.hash=h}
function route(){const pr=new URLSearchParams(location.search).get('print');if(pr&&UNITS[pr])return printV(pr);
const m=location.hash.match(/^#u(\d+)(?:-(\d+|mix|write))?$/);scrollTo(0,0);if(canSay)try{speechSynthesis.cancel()}catch(e){}
$('#where').textContent=m&&UNITS[m[1]]?UNITS[m[1]].t:'';
if(!m||!UNITS[m[1]])return home();const n=+m[1];if(!m[2])return unit(n);if(m[2]==='mix'||m[2]==='write')return practice(n,m[2]);const i=m[2]-1;UNITS[n].steps[i]?learn(n,i):unit(n)}
addEventListener('hashchange',route);$('#home').onclick=()=>{if(!/^#u/.test(location.hash))route()};route();
