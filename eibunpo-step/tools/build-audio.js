// sprite/*.json を audio.js に まとめる。文と 音声が ずれていたら 止まる。
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),{UNITS,WORDS,clipsOf,readClips}=require('./load.js');
const out={},words={},bad=[];
for(const f of fs.readdirSync(R+'/sprite').filter(f=>/^(w\d+|common)\.json$/.test(f)))for(const [k,d,s] of JSON.parse(fs.readFileSync(R+'/sprite/'+f)))words[k]=[f.replace('.json',''),d,s];
for(const u of UNITS)for(const [id,c] of [[u.id,clipsOf(u)],[u.id+'r',readClips(u)]]){const f=R+'/sprite/'+id+'.json';if(!fs.existsSync(f)){bad.push(id+' 音声なし');continue}
  const j=JSON.parse(fs.readFileSync(f));if(j.length!==c.length||j.some((x,i)=>x[0]!==c[i])){bad.push(id+' 文が 変わった');continue}
  out[id]=j.flatMap(x=>[x[1],x[2]])}
const nw=Object.keys(WORDS).filter(w=>!words['en|'+w]);if(nw.length)bad.push('単語 '+nw.length+'語 音声なし');
fs.writeFileSync(R+'/audio.js','// tools/build-audio.js が 作る。単元 → clipsOf の 順に [長さ, 始まり]\nconst AUDIO='+JSON.stringify(out)+',\nWORDAUDIO='+JSON.stringify(words)+';\n');
console.log(Object.keys(out).filter(k=>!k.endsWith('r')).length+'単元',Object.keys(out).filter(k=>k.endsWith('r')).length+'説明',Object.keys(words).length+'語',bad.join(' / ')||'OK');
