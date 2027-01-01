// units.js と units/*.js を まとめて 読む（node tools/load.js で 点検）
const fs=require('fs'),vm=require('vm'),path=require('path'),R=path.join(__dirname,'..');
const files=['units.js',...fs.readdirSync(R+'/units').filter(f=>f.endsWith('.js')).sort().map(f=>'units/'+f)];
const {UNITS,WORDS,full,clipsOf,READ,DEEP,Q4,Q4W,deepOf,readOf,readClips,allClips}=vm.runInNewContext(files.map(f=>fs.readFileSync(R+'/'+f,'utf8')).join('\n;')+'\n;({UNITS,WORDS,full:fullOf,clipsOf,READ,DEEP,Q4,Q4W,deepOf,readOf,readClips,allClips})',{});
const clipsIn=id=>{const f=R+'/sprite/'+id+'.json';return fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):[]};
// sprite/<単元>r に 入れる 文: sprite/<単元> に まだ ない もの
const restClips=u=>{const h=new Set(clipsIn(u.id).map(c=>c[0]));return allClips(u).filter(k=>!h.has(k))};
module.exports={UNITS,WORDS,full,clipsOf,readClips,allClips,clipsIn,restClips,readOf,deepOf,Q4W,files};
if(require.main===module){
  const e=[],miss={},A=process.argv.slice(2),US=UNITS.filter(u=>!A.length||A.includes(u.id));
  const ROLE=/^[svobnaptdmqkchyfrwzjx]$/;
  for(const u of US){const er=m=>e.push(u.id+' '+m),N=u.segs.length;
    for(const k of ['title','sum','rule','talk','ex','quiz','drill','write','point','deep','deepq','dlg'])if(!u[k])er('なし '+k);
    const bl=(r,m)=>r.split('|').forEach(t=>{const p=t.split(':');const i=m?p.length-2:p.length-1;if(!ROLE.test(p[i])||(m?p.length!==3:p.length!==2))er('役目 '+t)});
    bl(u.sum);const gs=new Set();
    u.talk.forEach((t,i)=>{gs.add(t.g);if(t.g>N)er('talk g '+i);if(t.pop.rows)t.pop.rows.forEach(r=>bl(r));if(t.pop.morph){if(t.pop.morph.length!==2)er('morph');t.pop.morph.forEach(r=>bl(r,1))}
      t.say.forEach(s=>{if(s.v==='en'&&/[ぁ-ん]/.test(s.t)||s.v==='ja'&&!/[ぁ-んァ-ヶ]/.test(s.t))er('say '+s.t)})});
    for(let g=1;g<=N;g++)if(!gs.has(g))er('説明のない段 '+g);
    if((Q4[u.id]||'').split(';').length!==u.quiz.length)er('4つ目の 答えの 数');u.ex.forEach(x=>bl(x.b));{const n=s=>s.toLowerCase().replace(/[.?!]/g,''),D=u.drill.map(d=>n(d.en));u.write.forEach(d=>{if(d.t!=='S'&&D.includes(n(full(d))))er('実践と 同じ 文 '+full(d))})}
u.deep.forEach(d=>(d.rows||[]).forEach(r=>bl(r)));
    u.quiz.forEach(q=>{if(q.c.length!==4||q.why.length!==4||q.why.some(w=>!w)||new Set(q.c).size!==4)er('選択肢 '+q.q);if(q.g>N+1)er('quiz g '+q.q);if(/[ぁ-ん]/.test(q.en))er('quiz en '+q.en);
      const m=q.q.match(/([A-Z(（(][^「」。]*)\(　\)([^「」]*)$/);if(m){const f=s=>s.toLowerCase().replace(/[^a-z' ]/g,' ').replace(/\s+/g,' ').trim();const a=/×/.test(q.c[0])?'':q.c[0];const t=f(q.q.slice(q.q.lastIndexOf('」')+1).replace(/^.*—/,'').replace('(　)',a));const g=f(q.en);if(/\(　\)/.test(q.q.replace(/^.*—/,''))&&!t.includes(g)&&!g.includes(t))er('文ちがい '+t+' / '+g)}
      else if(q.c[0].length>14&&/[.?!]$/.test(q.c[0])&&!q.en.startsWith(q.c[0]))er('文ちがい2 '+q.c[0]+' / '+q.en)});
    u.drill.forEach(d=>{if(!/[.?!]$/.test(d.en)||/[ぁ-ん]/.test(d.en))er('drill '+d.en);const w=d.en.toLowerCase().replace(/[.?!]$/,'').split(' ');d.x.forEach(x=>{if(w.includes(x.toLowerCase()))er('dummy '+x+' '+d.en)})});
    u.write.forEach(d=>{if(d.t==='F'){const n=(d.q.match(/＿/g)||[]).length;d.a.forEach(a=>{if(a.split(' ').length!==n)er('空所 '+d.q)})}if(d.t==='W')d.a.forEach(a=>{if(!/[.?!]$/.test(a)||!/^[A-Z]/.test(a))er('W '+a)});if(/[ぁ-ん]/.test(full(d)))er('full '+full(d))});
    u.point.forEach(p=>{if(!/\{.+?\}/.test(p))er('point '+p)});u.deepq.forEach(q=>{if(q.c.length!==3||q.ans!==0||!q.why)er('deepq '+q.q)});
    if(!DEEP[u.id])er('くわしく知る なし');else{const L=deepOf(u.id),w=' くわしく知る';if(L[0].k!=='h'||L.filter(x=>x.k==='h').length<4)er('見出し'+w);
      L.forEach((x,j)=>{if(x.k==='b')bl(x.b);if('be'.includes(x.k)&&!x.jp||x.k==='x'&&!x.why||x.k==='q')er('訳・わけ なし'+w+' '+x.en);if(x.k==='h'&&(!L[j+1]||L[j+1].k==='h'))er('中身のない 見出し'+w+' '+x.t);
        if(x.k==='p'&&/ \/\/ |^[#=~x|?]/.test(x.t))er('行の 形'+w+' '+x.t);if(x.k==='t'&&x.rows[0].length<2)er('表'+w+' '+x.rows[0])})}
    if((READ[u.id]||[]).length!==N)er('くわしい説明の 数');else for(let i=0;i<N;i++){const L=readOf(u.id,i),w=' 段'+(i+1),q=L.filter(x=>x.k==='q');
      if(q.map(x=>x.o.length).join()!=='4,4,1')er('練習は 4択・4択・書く'+w);if(L[0].k!=='h')er('見出し'+w);
      L.forEach((x,j)=>{if(x.k==='b')bl(x.b);if('be'.includes(x.k)&&!x.jp||x.k==='x'&&!x.why)er('訳・わけ なし'+w+' '+x.en);if(x.k==='e'&&!/[A-Z].*[.?!)—]|^[a-z]/.test(x.en))er('例文'+w+' '+x.en);
        if(x.k==='t'&&new Set(x.rows.map(r=>r.length)).size>1)er('表の 列'+w+' '+x.rows[0]);if(x.k==='p'&&/ \/\/ |^[#=~x|?]/.test(x.t))er('行の 形'+w+' '+x.t);
        if(x.k==='q'&&(![1,4].includes(x.o.length)||x.o.slice(1).some(o=>x.alt.includes(o))||new Set(x.o).size!==x.o.length||!x.q.includes('＿')))er('練習'+w+' '+x.en)})
      for(const t of readClips(u))if(t.startsWith('ja')){for(const w of t.match(/[A-Za-z][A-Za-z']*/g).slice(1))if(!WORDS[w.toLowerCase()])(miss[u.id+'読み']=miss[u.id+'読み']||new Set()).add(w)}else for(const w of t.slice(3).replace(/’/g,"'").match(/[A-Za-z][A-Za-z']*/g))if(!WORDS[w.toLowerCase()])(miss[u.id]=miss[u.id]||new Set()).add(w)}
    const en=[...u.ex.map(x=>x.en),...u.dlg.lines.map(l=>l[1]),...u.quiz.map(q=>q.en),...u.drill.map(d=>d.en),...u.write.map(full),...u.talk.flatMap(t=>t.say.filter(s=>s.v==='en').map(s=>s.t))].join(' ');
    for(const w of en.replace(/’/g,"'").match(/[A-Za-z][A-Za-z']*/g)||[]){const k=w.toLowerCase();if(!WORDS[k])(miss[u.id]=miss[u.id]||new Set()).add(w)}
    const jaT=[...u.talk.flatMap(t=>t.say.filter(s=>s.v==='ja').map(s=>s.t)),...u.quiz.flatMap(q=>q.why),...u.drill.map(d=>d.hint)].join(' ');
    for(const w of jaT.match(/[A-Za-z][A-Za-z']*/g)||[])if(!WORDS[w.toLowerCase()])(miss[u.id+'読み']=miss[u.id+'読み']||new Set()).add(w);
    console.log(u.id,'説明',u.talk.length,'例文',u.ex.length,'確認',u.quiz.filter(q=>!q.more).length+'+'+u.quiz.filter(q=>q.more).length,'実践',u.drill.length,'書く',u.write.length)}
  for(const k in miss)console.log(k,[...miss[k]].join(' '));console.log(e.length?e.join('\n'):'OK',UNITS.length+'単元');
}
