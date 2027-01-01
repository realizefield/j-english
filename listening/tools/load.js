/* データを読み、点検する。引数 clips で音声の一覧を出す。 */
const D=require('../data.js');
const seg=t=>{const o=[];let m,r=/\{([^|}]*)(?:\|([^}]*))?\}|([^{]+)/g;while(m=r.exec(t))o.push(m[3]!==undefined?{t:m[3]}:{t:m[1],f:1,n:m[2]||''});return o};
const plain=t=>seg(t).map(s=>s.t).join('');
const clips={},err=[];
const ck=(id,x)=>{const nf=x.a.reduce((n,l)=>n+seg(l[1]).filter(s=>s.f).length,0);
 for(const k in x.cue||{})if(+k>=nf)err.push(id+' cue '+k+'/'+nf);
 const np=x.pics?x.pics.length:0,nc=(x.ch||[]).length;
 [...Object.values(x.cue||{}).flat(),...(x.look||[])].filter(Boolean).forEach(c=>{if(c.c!==undefined?c.c>=nc:c.p!==undefined?c.p>=np:!x.one)err.push(id+' arrow '+JSON.stringify(c));});
 if(x.k==='pic'&&!(x.ans<np)||x.k==='txt'&&!(x.ans<nc))err.push(id+' ans');
 if(x.k==='sel'&&!x.ans.every(a=>a<nc))err.push(id+' ans');
 (x.parts||[]).forEach((p,i)=>{if(!p.ty&&!(p.ans<(p.ch||p.pics).length))err.push(id+' part '+i)});
 clips[id]={v:'en',L:x.a.map(l=>[l[0],plain(l[1])]),...(x.bell?{bell:1}:{})}};
D.forEach(u=>{clips[u.id+'w']={v:'en',L:u.words.map(w=>['F',w[0].replace(/ ?…\??/,w[0].endsWith('?')?'?':'.')]),gap:.7};
 u.demo.forEach((x,i)=>{ck(u.id+'d'+i,x);clips[u.id+'d'+i+'i']={v:'ja',L:x.intro.map(s=>Array.isArray(s)?s[1]:s)};clips[u.id+'d'+i+'p']={v:'ja',L:x.point.map(s=>Array.isArray(s)?s[1]:s)}});
 u.prac.forEach((x,i)=>ck(u.id+'p'+i,x));u.test.items.forEach((x,i)=>ck(u.id+'t'+i,x))});
if(err.length){console.error(err.join('\n'));process.exit(1)}
if(process.argv[2]==='clips')console.log(JSON.stringify(clips));
else{const c=Object.values(clips);console.log(D.length,'単元',c.length,'音声',JSON.stringify(D.map(u=>[u.id,u.demo.length,u.prac.length,u.test.items.length])))}
