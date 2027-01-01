// sprite/*.json を audio.js に まとめる。音声の ない 文が あれば 知らせる。
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),{UNITS,WORDS,allClips,clipsIn,Q4W}=require('./load.js');
const out={},words={},bad=[];
for(const f of fs.readdirSync(R+'/sprite').filter(f=>/^(w\d+|common|why)\.json$/.test(f)))for(const [k,d,s] of JSON.parse(fs.readFileSync(R+'/sprite/'+f)))words[k]=[f.replace('.json',''),d,s];
for(const u of UNITS){const m={};[u.id,u.id+'r'].forEach((id,n)=>clipsIn(id).forEach(x=>m[x[0]]=[n,x[1],x[2]]));
  const a=allClips(u),no=a.filter(k=>!m[k]).length;if(no)bad.push(u.id+' '+no+'文 音声なし');
  out[u.id]=a.flatMap(k=>m[k]||[0,0,0])}
const nw=Object.keys(WORDS).filter(w=>!words['en|'+w]);if(Object.values(Q4W).some(w=>!words['ja|'+w]))bad.push('確認の 4つ目の わけ 音声なし');
if(nw.length)bad.push('単語 '+nw.length+'語 音声なし');
fs.writeFileSync(R+'/audio.js','// tools/build-audio.js が 作る。単元 → allClips の 順に [0＝<単元>.mp3・1＝<単元>r.mp3, 長さ, 始まり]。長さ 0 は 音声なし\nconst AUDIO='+JSON.stringify(out)+',\nWORDAUDIO='+JSON.stringify(words)+';\n');
console.log(Object.keys(out).length+'単元',Object.keys(words).length+'語',bad.join(' / ')||'OK');
