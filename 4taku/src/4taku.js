(()=>{
const K="アイウエ",tabs=document.querySelectorAll(".tabs button"),key="4taku-"+UID,st=JSON.parse(localStorage.getItem(key)||"{}");
const say=t=>{try{const s=speechSynthesis;s.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="en-US";u.rate=.9;s.speak(u);}catch(e){}};
document.addEventListener("click",e=>{const b=e.target.closest("[data-say]");if(b)say(b.dataset.say);});
const show=t=>{tabs.forEach(b=>b.classList.toggle("on",b.dataset.t===t));document.querySelectorAll(".pane").forEach(p=>p.classList.toggle("on",p.id===t));scrollTo(0,0);if(SETS[t])run(t);};
tabs.forEach(b=>{b.onclick=()=>show(b.dataset.t);if(st[b.dataset.t])b.classList.add("done");});document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>show(b.dataset.go));
const NEXT={ex:"prac",prac:"test",test:null},NAME={ex:"類題",prac:"テスト"};
function run(k,order){const box=document.getElementById(k),Q=SETS[k];order=order||Q.map((_,i)=>i);let i=0,score=0,miss=[];
 const q1=()=>{if(i>=order.length)return res();const q=Q[order[i]];
  box.innerHTML=`<div class="qcard"><div class="qhead"><span>${i+1} / ${order.length}</span><span>正解 ${score}</span></div><div class="qbar"><i style="width:${i/order.length*100}%"></i></div><div class="qjp">${q.jp}</div><div class="qq">${q.q}</div>${q.opts.map((o,j)=>`<button class="choice" data-j="${j}"><b>${K[j]}</b><span>${o}</span></button>`).join("")}<div id="af-${k}"></div></div>`;
  box.querySelectorAll(".choice").forEach(b=>b.onclick=()=>{if(box.querySelector(".choice.ok"))return;const j=+b.dataset.j,ok=j===q.a;if(ok)score++;else miss.push(order[i]);
   box.querySelectorAll(".choice")[q.a].classList.add("ok");if(!ok)b.classList.add("ng");say(q.en);
   document.getElementById("af-"+k).innerHTML=`<div class="fb ${ok?"ok":"ng"}">${ok?"○ 正解！":"× おしい！ 正解は "+K[q.a]}</div><div class="full"><button class="say" data-say="${q.en}">🔊</button>${q.en}</div><button class="btn" id="nx-${k}">${i+1<order.length?"次の問題へ":"結果を見る"}</button>`;
   document.getElementById("nx-"+k).onclick=()=>{i++;q1();};});};
 const res=()=>{const n=order.length;if(n===Q.length&&score===n){st[k]=1;localStorage.setItem(key,JSON.stringify(st));document.querySelector(`.tabs [data-t=${k}]`).classList.add("done");}
  box.innerHTML=`<div class="qcard result"><div>${n}問中</div><div class="big">${score}問 正解</div><p>${score===n?"全問正解！":"まちがえた問題をもう一度やってみよう。"}</p>${miss.length?`<button class="btn" id="rm-${k}">まちがえた問題だけもう一度</button>`:""}<button class="btn sub" id="ra-${k}">最初からもう一度</button>${NEXT[k]?`<button class="btn sub" id="go-${k}">${NAME[k]}へ進む →</button>`:""}</div>`;
  const m=miss.slice();if(m.length)document.getElementById("rm-"+k).onclick=()=>run(k,m);document.getElementById("ra-"+k).onclick=()=>run(k);if(NEXT[k])document.getElementById("go-"+k).onclick=()=>show(NEXT[k]);};
 q1();}
})();
(()=>{
const S=window.speechSynthesis; if(!S) return;
const FJ=['kyoko','o-ren','oren','nanami','haruka','ayumi','mizuki','female','女性','google 日本語'], FE=['samantha','ava','allison','susan','karen','serena','kate','libby','sonia','jenny','aria','zira','female','google us english','google uk english female'];
const pick=(lang,keys)=>{const vs=S.getVoices().filter(v=>v.lang.replace('_','-').toLowerCase().startsWith(lang));return vs.find(v=>keys.some(k=>v.name.toLowerCase().includes(k)))||vs[0]||null;};
let token=0,cur=null;
const parts=t=>t.split(/\{\{(.+?)\}\}/).map((x,i)=>({en:i%2===1,t:x.trim()})).filter(p=>p.t);
function play(box){if(cur)cur.pause();const N=JSON.parse(box.dataset.n),ls=box.querySelectorAll('.nl');S.cancel();const my=++token;box.classList.add('on');
 const vj=pick('ja',FJ),ve=pick('en',FE);let li=0;
 const line=()=>{ls.forEach(l=>l.classList.remove('cur'));if(my!==token||li>=N.length)return;ls[li].classList.add('cur');ls[li].scrollIntoView({block:'nearest',behavior:'smooth'});const P=parts(N[li]);let pi=0;
  const next=()=>{if(my!==token)return;if(pi>=P.length){li++;return setTimeout(line,350);}const idx=pi,p=P[pi++];if(!p.en&&window.VOICE){const a=new Audio(`voice/${UID}-${box.dataset.sec}-${li}-${idx}.mp3`);cur=a;a.onended=next;a.onerror=()=>{window.VOICE=false;tts(p,next);};a.play().catch(()=>{window.VOICE=false;tts(p,next);});return;}tts(p,next);};const tts=(p,next)=>{const u=new SpeechSynthesisUtterance(p.t);u.lang=p.en?'en-US':'ja-JP';const v=p.en?ve:vj;if(v)u.voice=v;u.rate=p.en?.85:1;u.pitch=1.1;u.onend=next;u.onerror=next;S.speak(u);};next();};
 line();}
document.querySelectorAll('.narr').forEach(b=>{b.querySelector('.play').onclick=()=>play(b);b.querySelector('.stop').onclick=()=>{token++;S.cancel();if(cur)cur.pause();b.querySelectorAll('.nl').forEach(l=>l.classList.remove('cur'));};});
if(S.onvoiceschanged!==undefined)S.onvoiceschanged=()=>{};S.getVoices();
})();
