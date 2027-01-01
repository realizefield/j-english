// 英文法ステップ：説明・例文・問題（すべて新作）。音声の場所は audio.js にある。
// 語のブロック  語:役目  s だれが / v する / o 何を / b be動詞 / n 何 / a どんな / p どこ / t 否定 / d do / w いつ / q 疑問詞
const say=a=>a.map(t=>t.startsWith('en:')?{v:'en',t:t.slice(3)}:{v:'ja',t});
const T=(g,pop,...s)=>({g,pop,say:say(s)});                       // 説明の 1枚（g＝段）
const X=(g,b,jp,note)=>({g,b,jp,note,en:b.split('|').map(t=>t.slice(0,t.lastIndexOf(':'))).join(' ')});  // 例文
const Q=(g,q,c,why,en,more)=>({g,q,c,why,en,ans:0,more:!!more});  // 確認（c の先頭が 正解、why は 選択肢ごと）
const D=(jp,en,hint,o={})=>({jp,en,hint,x:o.x||[],more:!!o.more}); // 実践（並べかえ）
const F=(g,jp,q,a,why,more)=>({t:'F',g,jp,q,a:[].concat(a),why,more:!!more}); // 1〜2語を 書く
const W=(jp,a,why,more)=>({t:'W',jp,a:[].concat(a),why,more:!!more});          // 全文を 書く
const S=(jp,q,ex)=>({t:'S',jp,q,ex});                                        // 自分のこと
// 単元で 使う 音声の 一覧（音声ファイルの 並び順。gen-audio.py と 画面の 両方が 使う）
const fullOf=d=>{if(d.t==='W')return d.a[0];if(d.t==='S')return '';const w=d.a[0].split(' ');let k=0;return d.q.replace(/＿/g,()=>w[k++])};
const clipsOf=u=>{const s=new Set(),a=(v,t)=>t&&s.add(v+'|'+t);u.talk.forEach(k=>k.say.forEach(x=>a(x.v,x.t)));u.ex.forEach(e=>a('en',e.en));u.quiz.forEach(q=>{q.why.slice(0,3).forEach(w=>a('ja',w));a('en',q.en)});
  u.drill.forEach(d=>{a('en',d.en);a('ja',d.hint)});u.write.forEach(d=>a('en',fullOf(d)));u.dlg.lines.forEach(l=>a('en',l[1]));return [...s]};
// くわしい説明（units/r*.js）。READ[単元]＝段ごとの 文字列。1行ずつ： # 見出し ／ 1) 手順 ／ = 役目つきの 例文 // 訳 ／ ~ 例文 // 訳 ／ x まちがい // わけ ／ | 表 | ／ ? 日本語 | 英文[正解/ほか/ほか]（[正解]だけ なら 書く。[正解=別の 正解]も できる） ／ ほかは 本文
// くわしく知る（units/g*.js）。DEEP[単元]＝同じ 書き方の 文字列 1つ。文の 要素・形の 表・きまり・例外
const READ={},DEEP={};
const parseRd=s=>s.trim().split('\n').reduce((a,l)=>{
  const c=l[0],[L,R]=l.slice(2).split(' // '),z=a[a.length-1];let m;
  if(l.startsWith('# '))a.push({k:'h',t:l.slice(2)});else if(m=l.match(/^(\d)\) (.*)/))a.push({k:'n',n:m[1],t:m[2]});
  else if(l.startsWith('= '))a.push({k:'b',b:L,en:L.split('|').map(t=>t.slice(0,t.lastIndexOf(':'))).join(' '),jp:R});
  else if(l.startsWith('~ '))a.push({k:'e',en:L,jp:R});else if(l.startsWith('x '))a.push({k:'x',en:L,why:R});
  else if(c==='|'){const r=l.replace(/^\||\|\s*$/g,'').split('|').map(s=>s.trim());if(z&&z.k==='t'&&z.rows[0].length===r.length)z.rows.push(r);else a.push({k:'t',rows:[r]})}
  else if(l.startsWith('? ')){const p=l.slice(2).split(' | '),o0=p[1].match(/\[(.+)\]/)[1],[o1,...alt]=/^[^/]*=/.test(o0)?o0.split('='):[o0],o=o1.split('/'),en=p[1].replace(/\[.+\]/,()=>o[0]);a.push({k:'q',jp:p[0],q:p[1].replace(/\[.+\]/,'＿'),o,alt,en,say:/[ぁ-んァ-ヶ一-龠]/.test(en)?'':en})}
  else a.push({k:'p',t:l});return a},[]);
const rdCache={},readOf=(id,i)=>rdCache[id+i]||(rdCache[id+i]=parseRd((READ[id]||[])[i])),deepOf=id=>rdCache['g-'+id]||(rdCache['g-'+id]=parseRd(DEEP[id]||''));
const TBL='表を 見て みましょう。';
// 読み上げの 順：[声, 文] の ならび
const readSay=x=>x.k==='h'||x.k==='p'?[['ja',x.t]]:x.k==='n'?[['ja',x.t]]:x.k==='b'||x.k==='e'?[...(/[ぁ-ん]/.test(x.en)?[]:[['en',x.en.replace(/ ?[／＝→] ?/g,' ')]]),...(x.jp?[['ja',x.jp]]:[])]:x.k==='x'?[['ja',x.why]]:x.k==='t'?[['ja',TBL]]:x.say?[['en',x.say]]:[];
// 単元の 音声の 一覧。sprite/<単元> に ない 文は sprite/<単元>r に 入る
const allClips=u=>[...new Set([...clipsOf(u),...readClips(u)])];
const readClips=u=>[...new Set(u.segs.flatMap((_,i)=>readOf(u.id,i).flatMap(x=>readSay(x).map(s=>s[0]+'|'+s[1]))))];
// 画面と プリントで 同じ 形に する（e＝文字の 始末、w＝英文、b＝役目つき）
const readHTML=(L,e,w,b)=>L.map((x,i)=>x.k==='q'?'':`<div class="ri ri-${x.k}" data-i="${i}">`+(x.k==='h'?e(x.t):x.k==='p'?w(x.t):x.k==='n'?`<i>${x.n}</i><span>${w(x.t)}</span>`:x.k==='b'?b(x.b)+`<div class="rj">${e(x.jp)}</div>`:x.k==='e'?`<div class="re">${w(x.en)}</div><div class="rj">${e(x.jp)}</div>`:x.k==='x'?`<div class="re"><b>✕</b> <s>${e(x.en)}</s></div><div class="rj">${w(x.why)}</div>`:`<table>${x.rows.map(r=>'<tr>'+r.map(c=>`<td>${w(c)}</td>`).join('')+'</tr>').join('')}</table>`)+'</div>').join('');
const P1='「です」の文',P3='「する」の文';
const UNITS=[
{id:'s1',lb:'1',pdf:'u01',part:P1,title:'I am 〜. / You are 〜.（わたしは・あなたは 〜です）',
segs:['am は「＝」','a を つける','出身の from','You are'],
sum:'I:s|am:b|a student:n',
rule:['I am 〜. ＝ わたしは 〜です。','You are 〜. ＝ あなたは 〜です。','student（生徒）や teacher（先生）の 前には a を つけます。Ken などの 名前には つけません。','〜の 出身は from ＋ 場所です。'],
talk:[
T(1,{big:'わたしは 〜です'},'単元1では、「わたしは ミカです」のように、自分のことを 言う 文を 学びます。'),
T(1,{morph:['わたしは:s:1|ミカ:n:3|です:b:2','I:s:1|am:b:2|Mika.:n:3'],cap:'「です」が 前に 来る'},'日本語は「です」が 最後です。英語では、「わたしは」の すぐ後ろに「です」が 来ます。','en:I am Mika.'),
T(1,{rows:['I:s|＝:x|Mika:n'],jp:'わたし ＝ ミカ',cap:'am は イコールの 役目'},'am は、イコールの 役目です。わたしと ミカは 同じ人だと、つないでいます。','この なかまを be動詞と いいます。'),
T(1,{ng:'I Mika.',rows:['I:s|am:b|Mika.:n'],cap:'am を ぬかさない'},'am を ぬかすと、わたしと ミカが つながりません。「です」が あったら、am を 入れます。'),
T(1,{rows:['I:s|am:b|Mika.:n'],cap:'大文字で 始めて ピリオドで 終わる'},'書くときの 約束です。文の 最初は 大文字で 書きます。最後に ピリオドを つけます。','「わたし」の I と、人の名前の 最初は、文の どこに あっても 大文字です。'),
T(2,{rows:['I:s|am:b|a student.:n'],jp:'わたしは 生徒です。',cap:'仕事や 立場を 言う'},'名前の かわりに、「生徒」や「先生」も 入れられます。','en:I am a student.'),
T(2,{rows:['a:x|student:n'],jp:'（1人の）生徒',cap:'a ＝ 1人の・1つの'},'a は、「1人の」「1つの」という 意味です。日本語では ふつう 言わないので、わすれやすい 所です。'),
T(2,{ng:'I am a Mika.',rows:['I:s|am:b|Mika.:n'],cap:'名前には a を つけない'},'人の名前には、a を つけません。「1人の ミカです」とは 言わないからです。'),
T(3,{morph:['日本:p:2|から:x:1','from:x:1|Japan:p:2'],cap:'「から」が 先'},'出身を 言うときは、from を 使います。from は「から」という 意味です。日本語と 順番が 逆に なります。'),
T(3,{rows:['I:s|am:b|from Japan.:p'],jp:'わたしは 日本の 出身です。',cap:'from ＋ 場所'},'「日本から 来た 人です」と 考えます。','en:I am from Japan.'),
T(3,{ng:'I from Japan.',rows:['I:s|am:b|from Japan.:p'],cap:'from の 前に am'},'from が あっても、「です」の am は 必要です。ぬかさないように しましょう。'),
T(4,{morph:['I:s:1|am:b:2|a teacher.:n:3','You:s:1|are:b:2|a teacher.:n:3'],jp:'あなたは 先生です。',cap:'You のときは are'},'「あなたは」は You です。You のときは、am が are に かわります。','en:You are a teacher.'),
T(4,{table:[['I','am'],['You','are']],cap:'ペアで おぼえる'},'I には am、You には are を 使います。いつも この ペアで 使います。','en:I am. You are.'),
T(4,{ng:'You am a teacher.',rows:['You:s|are:b|a teacher.:n'],cap:'まず「だれが」を 見る'},'「です」を 見たら、まず「だれが」を 確かめます。それから、am か are かを 選びます。'),
T(4,{rows:["I'm:s|Mika.:n","You're:s|a teacher.:n"],cap:"I am → I'm　You are → You're"},'会話では 短く 言います。意味は 同じです。',"en:I'm Mika. You're a teacher."),
T(4,{rows:['だれが:s|am / are:b|何・どこから:n'],cap:'この 順番で 言う'},'まとめます。「だれが」、「です」、「何」の 順番で 書きます。')],
ex:[X('名前','I:s|am:b|Ken.:n','わたしは ケンです。','名前には a を つけません。'),
X('仕事・立場','I:s|am:b|a cook.:n','わたしは 料理人です。','cook は「料理人」です。1人なので a を 使います。'),
X('仕事・立場','You:s|are:b|a good singer.:n','あなたは じょうずな 歌手です。','good（よい・じょうずな）が 入っても、a は その 前です。'),
X('出身','I:s|am:b|from Canada.:p','わたしは カナダの 出身です。','from ＋ 場所の 順に 書きます。'),
X('出身','You:s|are:b|from Osaka.:p','あなたは 大阪の 出身です。','You なので are を 使います。'),
X('短い 形',"I'm:s|a soccer fan.:n",'わたしは サッカーの ファンです。',"I am は I'm です。"),
X('短い 形',"You're:s|a doctor.:n",'あなたは 医者です。',"You are は You're です。")],
quiz:[
Q(1,'「わたしは ケンです。」 I (　) Ken.',['am','are','a'],['I と ペアの be動詞は am です。','are は You の ときに 使います。','a は「1人の」という 意味です。「です」の 役目は ありません。'],'I am Ken.'),
Q(1,'「わたしは ユキです。」 正しい文は どれ？',['I am Yuki.','I Yuki am.','I Yuki.'],['「だれが」の すぐ後ろに「です」が 来ています。','日本語の 順番の ままです。am は I の すぐ後ろです。','「です」の am が ぬけています。'],'I am Yuki.'),
Q(2,'「わたしは 先生です。」 I am (　) teacher.',['a','am','×（入れない）'],['先生は 1人なので、a を つけます。','am は もう 入っています。','数えられる 人が 1人のとき、a が 必要です。'],'I am a teacher.'),
Q(2,'「わたしは ジュンです。」 I am (　) Jun.',['×（入れない）','a','from'],['人の名前には、何も つけません。','a は 名前には つけません。','from は「〜の 出身」の ときに 使います。'],'I am Jun.'),
Q(3,'「わたしは 京都の 出身です。」 I am (　) Kyoto.',['from','a','×（入れない）'],['「から」の from を、場所の 前に 置きます。','地名に a は つけません。','これだと「わたしは 京都という 名前です」に なります。'],'I am from Kyoto.'),
Q(3,'「わたしは カナダの 出身です。」 正しい文は どれ？',['I am from Canada.','I from Canada.','I am Canada from.'],['am と from の 両方が 入っています。','「です」の am が ぬけています。','日本語の 順番の ままです。from が 先です。'],'I am from Canada.'),
Q(4,'「あなたは 歌手です。」 You (　) a singer.',['are','am','a'],['You と ペアの be動詞は are です。','am は I の ときだけ 使います。','「です」が まだ ありません。are を 入れます。'],'You are a singer.'),
Q(4,'「あなたは 奈良の 出身です。」 You (　) from Nara.',['are','am','×（入れない）'],['You なので are です。','You の ときは am では ありません。','from が あっても、「です」の are は 必要です。'],'You are from Nara.'),
Q(4,"You are を 短く した 形は どれ？",["You're",'Your',"You'm"],["are の a を 省いて、You're と 書きます。",'Your は「あなたの」という、別の ことばです。',"You と ペアに なるのは are です。"],"You're a student."),
Q(5,'正しい文は どれ？',['I am a singer.','I am singer.','I a singer.'],['am と a の 両方が 入っています。','a が ぬけています。歌手は 1人です。','「です」の am が ぬけています。'],'I am a singer.'),
Q(5,'「あなたは 東京の 出身です。」',['You are from Tokyo.','You am from Tokyo.','You are Tokyo.'],['You と are、from と 場所です。2つとも そろっています。','You の ときは are です。','from が ないと「あなたは 東京という 名前です」に なります。'],'You are from Tokyo.'),
Q(5,'「あなたは クミです。」',['You are Kumi.','You are a Kumi.','You Kumi are.'],['名前なので a は つけません。','名前に a は つけません。','are は You の すぐ後ろです。'],'You are Kumi.'),
Q(5,'「わたしは 中国の 出身です。」 I (　) China.',['am from','from','am a'],['「です」の am と、「から」の from です。','am が ぬけています。','国の名前に a は つけません。'],'I am from China.',1),
Q(5,'「わたしは 料理人です。」',['I am a cook.','I a am cook.','I am cook.'],['a は、人を 表す ことばの すぐ前です。','am が 先、a が 後です。','a が ぬけています。'],'I am a cook.',1),
Q(5,'「わたしは サッカーの ファンです。」 (　) a soccer fan.',["I'm",'I','You'],["I'm の 中に am が 入っています。",'「です」が ありません。I am か I\'m に します。','You は「あなたは」です。'],"I'm a soccer fan.",1)],
drill:[
D('わたしは アヤです。','I am Aya.','「わたしは」、「です」、名前の 順です。'),
D('わたしは 歌手です。','I am a singer.','a は、singer の すぐ前に 置きます。'),
D('わたしは 福岡の 出身です。','I am from Fukuoka.','「から」の from を、場所の 前に 置きます。'),
D('あなたは 先生です。','You are a teacher.','You の 次は are です。'),
D('あなたは 野球の ファンです。','You are a baseball fan.','a は、「野球の ファン」全体の 前に 置きます。'),
D('わたしは 音楽の 先生です。','I am a music teacher.','a は、「音楽の 先生」全体の 前に 置きます。',{more:1}),
D('わたしは オーストラリアの 出身です。','I am from Australia.','「です」と「から」の 両方を 入れます。',{more:1})],
write:[
F(1,'わたしは トムです。','I ＿ Tom.','am','「わたし ＝ トム」と つなぐ am です。'),
F(2,'わたしは 医者です。','I am ＿ doctor.','a','医者は 1人なので a を 使います。'),
F(3,'わたしは 埼玉の 出身です。','I am ＿ Saitama.','from','場所の 前に from を 置きます。'),
F(4,'あなたは 生徒です。','＿ ＿ a student.','You are','「あなたは」は You です。ペアは are です。'),
F(4,'わたしは 料理人です。（短い形で）','＿ a cook.',"I'm","I am を 短くすると I'm です。"),
W('わたしは 医者です。','I am a doctor.','am と a の 両方を 入れます。'),
W('わたしは 名古屋（Nagoya）の 出身です。','I am from Nagoya.','am ＋ from ＋ 場所の 順に 書きます。'),
W('あなたは 看護師（a nurse）です。','You are a nurse.','You と are は ペアです。看護師は 1人なので a を 使います。'),
S('自分の 名前を 英語で 書こう。','わたしは 〜です。','I am Mika.'),
S('自分の 出身地を 英語で 書こう。','わたしは 〜の 出身です。','I am from Saitama.'),
F(2,'わたしは 生徒です。','I ＿ ＿ student.','am a','「です」の am と「1人の」の a です。',1),
F(4,'あなたは 静岡の 出身です。','You ＿ ＿ Shizuoka.','are from','You の「です」は are です。「〜出身」は from です。',1),
W('あなたは ケン（Ken）です。','You are Ken.','名前に a は つけません。',1)],
point:['「です」の 仲間（am / are / is）は {be動詞} です。','I と ペアの be動詞は {am} です。','You と ペアの be動詞は {are} です。','「わたしは 生徒です」は I am {a} student. です（student や teacher の 前に つけます）。','「わたしは ケンです」は I am Ken. です（名前の 前に a は {つけません}）。','「〜の 出身」は {from} ＋ 場所です。',"I am を 短くすると {I'm}、You are は {You're} です。"],
deep:[
{h:'なぜ「です」が 前に 来るの？',t:'英語は「だれが」「どうする・どうだ」を 先に 言う ことばです。くわしい 中身は 後から 足します。だから「です」が 名前より 前に 来ます。',rows:['I:s|am:b|Mika.:n']},
{h:'a を つける・つけない',t:'「1人、2人」と 数えられる 仕事や 立場には a を つけます。人の名前や 国の名前は、数える ものでは ないので つけません。',rows:['I:s|am:b|a student.:n','I:s|am:b|Ken.:n'],ng:'× I am student.　× I am a Ken.'},
{h:'I は いつも 大文字',t:'I（わたし）は、文の 途中でも 大文字で 書きます。you は 文の 最初のときだけ You に なります。'},
{h:'「\'」の しるし',t:"I'm の「'」は、文字を 省いた しるしです。I am の a を 省いています。書くときは 上の ほうに 小さく 書きます。",rows:["I'm:s|from Osaka.:p"]}],
deepq:[
{q:'a が 必要な 文は どれ？',c:['I am (　) nurse.','I am (　) Emi.','I am from (　) Kyoto.'],ans:0,why:'nurse（看護師）は 数えられる 人なので a が 必要です。'},
{q:'「わたしは」の I の 書き方で 正しいのは？',c:['いつも 大文字','文の 最初だけ 大文字','いつも 小文字'],ans:0,why:'I は 文の どこに あっても 大文字です。'},
{q:"I'm from Japan. と 同じ 意味は？",c:['I am from Japan.','I from Japan.','You are from Japan.'],ans:0,why:"I'm は I am を 短くした 形です。"}],
dlg:{scene:'はじめて 会った 人に 自己紹介を するとき',lines:[['Aya',"Hi! I'm Aya.",'こんにちは！ わたしは アヤです。'],['Tom',"Hi, Aya. I'm Tom. I'm from Canada.",'こんにちは、アヤ。ぼくは トム。カナダの 出身だよ。'],['Aya',"I'm from Osaka. I'm a student.",'わたしは 大阪の 出身。生徒だよ。'],['Tom',"I'm a student, too!",'ぼくも 生徒だよ！'],['Aya','I am a tennis fan.','わたしは テニスの ファンなんだ。'],['Tom',"Oh, you are a tennis fan! I'm a tennis fan, too.",'へえ、テニスの ファンなんだね！ ぼくも そうだよ。']]}},

{id:'s2',lb:'2',pdf:'u02',part:P1,title:'I am not 〜. / Are you 〜?（ではない・ですか）',
segs:['not を 足す','Are を 前に','答え方'],
sum:'Are:b|you:s|busy?:a',
rule:['「〜では ありません」と 言うときは、am / are の 後ろに not を つけます。','「〜ですか」は Are を 前に 出して、最後に「？」です。','you で 聞かれたら I で 答えます。Yes, I am. / No, I am not. です。'],
talk:[
T(1,{big:'ではない ／ ですか'},'単元2では、「〜では ありません」と 打ち消す 文と、「〜ですか」と たずねる 文を 学びます。'),
T(1,{morph:['I:s:1|am:b:2|a nurse.:n:3','I:s:1|am:b:2|not:t:4|a nurse.:n:3'],jp:'わたしは 看護師では ありません。',cap:'am の 後ろに not を 足すだけ'},'打ち消す 文は、かんたんです。am の すぐ後ろに、not を 足すだけです。','en:I am not a nurse.'),
T(1,{morph:['You:s:1|are:b:2|busy.:a:3','You:s:1|are:b:2|not:t:4|busy.:a:3'],jp:'あなたは いそがしく ありません。',cap:'are の 後ろに not'},'You の 文でも 同じです。are の 後ろに not を 足します。','en:You are not busy.'),
T(1,{ng:'I not am busy.',rows:['I:s|am:b|not:t|busy.:a'],cap:'前では なく 後ろ'},'not を 置く 場所に 気を つけましょう。am や are の、前では なく、後ろです。'),
T(1,{rows:["I'm:s|not:t|busy.:a","You:s|aren't:t|busy.:a"],cap:"I'm not　／　You aren't"},"短い 形も あります。am not は 短く できないので、I am の ほうを 短く します。","en:I'm not busy. You aren't busy."),
T(2,{morph:['You:s:1|are:b:2|busy.:a:3','Are:b:2|you:s:1|busy?:a:3'],jp:'あなたは いそがしいですか。',cap:'You と are を 入れかえる'},'次は、たずねる 文です。You と are を 入れかえて、are を 前に 出します。','en:Are you busy?'),
T(2,{rows:['Are:b|you:s|a nurse?:n'],jp:'あなたは 看護師ですか。',cap:'順番で「質問だ」と 知らせる'},'日本語の「か」に あたる ことばは、英語には ありません。順番を かえて、質問だと 知らせます。','en:Are you a nurse?'),
T(2,{ng:'You are busy?',rows:['Are:b|you:s|busy?:a'],cap:'「？」だけでは たりない'},'はてなマークを つけるだけでは、たりません。Are を 前に 出します。声は、最後を 上げます。'),
T(2,{rows:['Are:b|you:s|from Kobe?:p'],jp:'あなたは 神戸の 出身ですか。',cap:'後ろは そのまま'},'入れかえるのは、最初の 2つだけです。その 後ろは、もとの 文の ままです。','en:Are you from Kobe?'),
T(3,{rows:['Are:b|you:s|busy?:a','Yes,:x|I:s|am.:b'],cap:'you で 聞かれたら I で 答える'},'答え方です。「あなたは」と 聞かれたら、「わたしは」と 答えます。だから、you が I に かわります。','en:Are you busy? Yes, I am.'),
T(3,{rows:['No,:x|I:s|am:b|not.:t'],jp:'いいえ、ちがいます。',cap:'No の 後ろは not が 入る'},'「いいえ」なら、not を 入れます。',"en:No, I am not. No, I'm not."),
T(3,{ng:'Yes, you are.',rows:['Yes,:x|I:s|am.:b'],cap:'自分のことなら I'},'自分のことを 答えるので、you では なく I です。まちがえやすい 所です。'),
T(3,{rows:['もとの文:s|not:t|前に出す:b'],cap:'まず ふつうの 文を 考える'},'まとめます。まず、ふつうの 文を 考えます。打ち消すなら、後ろに not を つけます。たずねるなら、are を 前に 出します。')],
ex:[X('〜では ありません','I:s|am:b|not:t|a doctor.:n','わたしは 医者では ありません。','am の 後ろに not を つけます。a も 残ります。'),
X('〜では ありません',"You:s|aren't:t|from Tokyo.:p",'あなたは 東京の 出身では ありません。',"are not は aren't です。"),
X('〜では ありません',"I'm:s|not:t|tired.:a",'わたしは つかれて いません。','tired は 様子の ことばです。a は つけません。'),
X('〜ですか','Are:b|you:s|a student?:n','あなたは 生徒ですか。','Are の A は 大文字、you は 小文字です。'),
X('〜ですか','Are:b|you:s|happy?:a','あなたは うれしいですか。','最後を 上げて 読みます。'),
X('答え方','Yes,:x|I:s|am.:b','はい、そうです。',"Yes, I'm. とは 言いません。"),
X('答え方',"No,:x|I'm:s|not.:t",'いいえ、ちがいます。','No, I am not. でも よいです。')],
quiz:[
Q(1,'「わたしは 生徒では ありません。」 I am (　) a student.',['not','no','a'],['「〜では ない」は not です。','no は「いいえ」と 答えるときの ことばです。','a は もう 入っています。打ち消す ことばが 必要です。'],'I am not a student.'),
Q(1,'「あなたは いそがしく ありません。」',['You are not busy.','You not are busy.','You are busy not.'],['are の すぐ後ろに not が あります。','not は are の 後ろです。','not は 最後では なく、are の すぐ後ろです。'],'You are not busy.'),
Q(1,'I am not を 短く した 形は どれ？',["I'm not","I amn't",'I not'],["短く するのは I am の ほうです。","am not を 短く した 形は ありません。",'am が ぬけています。'],"I'm not tired."),
Q(2,'「あなたは 先生ですか。」 (　) a teacher?',['Are you','You are','Am you'],['are を 前に 出しています。','これは「あなたは 先生です」の 順番です。','you と ペアに なるのは are です。'],'Are you a teacher?'),
Q(2,'「あなたは 神戸の 出身ですか。」',['Are you from Kobe?','You are from Kobe?','Are from you Kobe?'],['You と are だけを 入れかえています。','「？」を つけるだけでは たりません。Are を 前に 出します。','Are の 次は you です。from は 場所の 前に 残ります。'],'Are you from Kobe?'),
Q(3,'Are you a student? ―「はい」',['Yes, I am.','Yes, you are.',"Yes, I'm."],['you で 聞かれたので、I で 答えています。','自分のことなので I です。',"Yes の 後ろでは、I'm と 短く しません。"],'Are you a student? Yes, I am.'),
Q(3,'Are you tired? ―「いいえ」',["No, I'm not.",'No, I am.',"No, you aren't."],['No の ときは not が 入ります。','not が ありません。','自分のことなので I です。'],"Are you tired? No, I'm not."),
Q(4,'「わたしは つかれて います。」 I (　) tired.',['am','am not','are'],['ふつうの 文なので、not は 入りません。','これだと「つかれて いません」に なります。','I と ペアの be動詞は am です。'],'I am tired.'),
Q(4,'「あなたは 京都の 出身ですか。」 (　) you from Kyoto?',['Are','Am','Not'],['たずねる 文なので、Are を 前に 出します。','you と ペアに なるのは are です。','not は 打ち消す ときの ことばです。'],'Are you from Kyoto?'),
Q(4,"Yes, I am. と 答える 質問は どれ？",['Are you a cook?','Am I a cook?','You are a cook.'],['I で 答えているので、you で 聞かれています。','「わたしは 料理人ですか」という 意味です。答えるときは Yes, you are. と 言います。','これは 質問の 文では ありません。'],'Are you a cook? Yes, I am.'),
Q(4,'正しい文は どれ？',['Are you Emi?','Are you a Emi?','You Emi?'],['Are が 前に あり、名前に a が ついて いません。','名前に a は つけません。','「です」の are が ぬけています。'],'Are you Emi?'),
Q(4,'「わたしは 看護師では ありません。」',['I am not a nurse.','I am not nurse.','I not a nurse.'],['not を 入れても、a は 残ります。','a が ぬけています。','am が ぬけています。'],'I am not a nurse.',1),
Q(4,'Are you from China? ―「いいえ」 No, (　).',["I'm not",'I not',"you aren't"],["I am not を 短く した 形です。",'am が ぬけています。','自分のことなので I です。'],"Are you from China? No, I'm not.",1),
Q(4,'「あなたは 歌手ですか。」',['Are you a singer?','Are a singer you?','Are you singer?'],['Are you の 後ろは、もとの 文の ままです。','Are の 次は you です。','歌手は 1人なので a が 必要です。'],'Are you a singer?',1)],
drill:[
D('わたしは つかれて いません。','I am not tired.','am の すぐ後ろに、not を 置きます。'),
D('あなたは サッカーの 選手では ありません。','You are not a soccer player.','are の すぐ後ろに、not を 置きます。'),
D('あなたは いそがしいですか。','Are you busy?','たずねる 文なので、are から 始めます。'),
D('あなたは テニスの ファンですか。','Are you a tennis fan?','Are you の 後ろは、もとの 文の ままです。'),
D('あなたは 日本の 出身では ありません。','You are not from Japan.','You are、not、from Japan の 順です。'),
D('わたしは 歌手では ありません。','I am not a singer.','not の 後ろに、a singer を 置きます。',{more:1}),
D('あなたは カナダの 出身ですか。','Are you from Canada?','Are you の 後ろに、from と 場所を 置きます。',{more:1})],
write:[
F(1,'わたしは 料理人では ありません。','I am ＿ a cook.','not','am の 後ろに not を つけます。'),
F(1,'あなたは 医者では ありません。（短い形で）','You ＿ a doctor.',"aren't","are not を 短くすると aren't です。"),
F(2,'あなたは うれしいですか。','＿ you happy?','Are','文の 最初なので 大文字の A です。'),
F(3,'Are you from Osaka? ―「はい」','Yes, ＿ ＿.','I am','you で 聞かれたら I am です。'),
F(3,'Are you busy? ―「いいえ」','No, I ＿ ＿.','am not','am の 後ろに not を つけます。'),
W('わたしは 先生では ありません。','I am not a teacher.','not を 入れても、a は 残ります。'),
W('あなたは いそがしく ありません。','You are not busy.','busy は 様子の ことばです。a は つけません。'),
W('あなたは 看護師ですか。','Are you a nurse?','Are を 前に 出します。最後は「？」です。'),
S('自分のことを 答えよう。','Are you tired?','Yes, I am. / No, I am not.'),
S('自分に あてはまらない ことを 1つ 書こう。','わたしは 〜では ありません。','I am not a doctor.'),
F(2,'あなたは ケイトですか。','＿ ＿ Kate?','Are you','Are you の 後ろに 名前です。',1),
W('あなたは 千葉（Chiba）の 出身ですか。','Are you from Chiba?','Are you ＋ from ＋ 場所の 順に 書きます。',1),
W('わたしは 京都（Kyoto）の 出身では ありません。','I am not from Kyoto.','am → not → from ＋ 場所の 順に 書きます。',1)],
point:['「〜では ない」は be動詞の {後ろ}に not を つけます。','are not を 短くすると {aren\'t} です。','I am not を 短くすると {I\'m not} です。','「〜ですか」は {Are} を 文の 前に 出します。','質問の 文の 最後は {？} です。','you で 聞かれたら {I} で 答えます。','「はい」は Yes, I {am}.、「いいえ」は No, I am {not}. と 答えます。'],
deep:[
{h:'not が 入っても ほかは かわらない',t:'not を 1つ 足すだけで、ほかの ことばは そのままです。a を 消して しまう まちがいが 多いので、もとの 文と 見くらべましょう。',rows:['I:s|am:b|a nurse.:n','I:s|am:b|not:t|a nurse.:n']},
{h:'be動詞は 自分で 前に 出られる',t:'be動詞は、自分で 前に 出て 質問の 文を 作れます。単元8で 学ぶ 一般動詞は、自分では 前に 出られません。この ちがいが、あとで とても 大事に なります。',rows:['Are:b|you:s|busy?:a']},
{h:"Yes, I'm. と 言わない わけ",t:"Yes の 後ろの am は、いちばん 伝えたい ことばです。強く 言うので、短く しません。No のときは not を 強く 言うので、No, I'm not. と 短く できます。",ng:"× Yes, I'm.　○ Yes, I am."}],
deepq:[
{q:'You are a cook. を 打ち消すと？',c:['You are not a cook.','You are not cook.','You not a cook.'],ans:0,why:'not を 足すだけです。a は 残ります。'},
{q:"「はい」の 答えで 正しいのは？",c:['Yes, I am.',"Yes, I'm.",'Yes, I not.'],ans:0,why:"Yes の 後ろでは 短い 形に しません。"},
{q:'質問の 文に するとき 動かすのは？',c:['be動詞','a','名前や 場所'],ans:0,why:'be動詞を「だれが」の 前に 出します。'}],
dlg:{scene:'となりの 席の 人に 話しかけるとき',lines:[['Aya','Hi. Are you Tom?','こんにちは。あなたは トム？'],['Ben',"No, I'm not. I'm Ben.",'ううん、ちがうよ。ぼくは ベン。'],['Aya',"I'm Aya. Are you from Canada, Ben?",'わたしは アヤ。ベン、カナダの 出身？'],['Ben','Yes, I am. Are you a tennis player?','うん、そうだよ。きみは テニスの 選手？'],['Aya',"No, I'm not. I'm a tennis fan.",'ううん、選手じゃないよ。テニスの ファンなの。'],['Ben',"I'm not busy today. Are you busy?",'今日は いそがしくないんだ。きみは いそがしい？'],['Aya',"No, I'm not!",'ううん、いそがしくないよ！']]}},

{id:'s8',lb:'8',pdf:'u08',part:P3,title:'一般動詞（I / you ＋「する」の ことば）',
segs:['語順','am と くらべる',"don't",'Do you 〜?','What'],
sum:'I:s|drink:v|milk:o|every day:w',
rule:['「だれが」→「する」→「何を」の 順です。','am / are と 一般動詞は いっしょに 使いません。',"「〜しません」は、動詞の 前に don't を 置きます。",'「〜しますか」は、文の 前に Do を 置きます。「何を」は What do you 〜? です。'],
talk:[
T(1,{big:'わたしは 〜を します'},'単元8では、「牛乳を 飲む」「犬が 好き」のような、「する」の 文を 学びます。'),
T(1,{morph:['わたしは:s:1|牛乳を:o:3|飲みます:v:2','I:s:1|drink:v:2|milk.:o:3'],cap:'だれが → する → 何を'},'日本語は「牛乳を、飲みます」です。英語では「飲む」が 先で、「牛乳を」が 後に なります。','en:I drink milk.'),
T(1,{rows:['I:s|drink:v|milk.:o'],jp:'「は」や「を」は ない',cap:'置く 場所で 知らせる'},'英語には、「は」や「を」に あたる ことばが ありません。その かわり、置く 場所で 知らせます。だから、順番が とても 大事です。'),
T(1,{rows:['play:v|like:v|have:v|use:v','read:v|watch:v|clean:v'],cap:'「する」の ことば ＝ 一般動詞'},'動きや 気持ちを 表す ことばを、一般動詞と いいます。','en:play, like, have, use, read, watch, clean.'),
T(1,{ng:'I milk drink.',rows:['I:s|drink:v|milk.:o'],cap:'「だれが」の 次は「する」'},'日本語の 順番の まま ならべると、まちがいです。「だれが」の 次は「する」と おぼえましょう。'),
T(2,{rows:['I:s|like:v|cats.:o'],jp:'わたしは ネコが 好きです。',cap:'like だけで「好きです」'},'「好きです」と 言いたいとき、am は いりません。like だけで「好きです」という 意味です。','en:I like cats.'),
T(2,{ng:'I am like cats.',rows:['I:s|like:v|cats.:o'],cap:'動詞は 1つの 文に 1つ'},'am も like も 動詞です。1つの 文には、どちらか 1つだけ 使います。いちばん 多い まちがいです。'),
T(2,{rows:['I:s|am:b|a cat fan.:n','I:s|like:v|cats.:o'],cap:'イコールに なるときだけ am'},'上の 文は、「わたし」イコール「ファン」です。下の 文は、「わたし」イコール「ネコ」では ありません。イコールに なるときだけ、am を 使います。','en:I am a cat fan. I like cats.'),
T(2,{rows:['I:s|play:v|soccer:o|every day.:w'],jp:'わたしは 毎日 サッカーを します。',cap:'「いつ」は 最後'},'「毎日」のような「いつ」は、文の 最後に 置きます。','en:I play soccer every day.'),
T(3,{morph:['I:s:1|drink:v:2|coffee.:o:3',"I:s:1|don't:t:4|drink:v:2|coffee.:o:3"],jp:'わたしは コーヒーを 飲みません。',cap:"動詞の 前に don't"},"「飲みません」と 打ち消すときは、動詞の 前に don't を 置きます。","en:I don't drink coffee."),
T(3,{rows:["do:d|not:t|＝:x|don't:t"],cap:'do は お手伝い役'},"am は、自分で not を つけられます。でも 一般動詞は、自分では つけられません。だから、お手伝い役の do を よびます。do と not を くっつけて、don't です。"),
T(3,{rows:['I:s|am not:t|a doctor.:n',"I:s|don't:t|like:v|coffee.:o"],cap:'もとの 文の 動詞を 見る'},"「です」の 文なら am not を 使います。「する」の 文なら don't を 使います。もとの 文の 動詞を 見て 決めます。","en:I am not a doctor. I don't like coffee."),
T(3,{ng:'I am not like coffee.',rows:["I:s|don't:t|like:v|coffee.:o"],cap:'am は 出てこない'},'「コーヒーが 好きです」の 文に、am は ありません。だから、打ち消すときも、am は 出てきません。'),
T(4,{morph:['You:s:1|use:v:2|this pen.:o:3','Do:d:4|you:s:1|use:v:2|this pen?:o:3'],jp:'あなたは この ペンを 使いますか。',cap:'文の 前に Do'},'たずねる ときは、文の 前に Do を 置きます。後ろの 順番は、かわりません。','en:Do you use this pen?'),
T(4,{rows:['Are:b|you:s|busy?:a','Do:d|you:s|use:v|it?:o'],cap:'一般動詞は 自分で 前に 出ない'},'are は、自分で 前に 出ます。一般動詞は 自分では 出ないので、かわりに Do が 前に 立ちます。','en:Are you busy? Do you use it?'),
T(4,{rows:['Yes,:x|I:s|do.:d',"No,:x|I:s|don't.:t"],cap:'Do で 聞かれたら do で 答える'},'答え方です。Do で 聞かれたら、do で 答えます。Are で 聞かれたら、am で 答えます。質問の 最初の ことばを 見ましょう。',"en:Yes, I do. No, I don't."),
T(5,{morph:['Do:d:1|you:s:2|read:v:3|books?:o:4','What:q:4|do:d:1|you:s:2|read?:v:3'],jp:'あなたは 何を 読みますか。',cap:'「何を」は What に して 前へ'},'「何を」と 聞きたいときは、What を 使います。いちばん 聞きたい ことなので、文の 最初に 出します。','en:What do you read?'),
T(5,{ng:'What you read?',rows:['What:q|do:d|you:s|read?:v'],cap:'What do you で ひとかたまり'},'お手伝い役の do を わすれないように しましょう。What do you で、ひとかたまりです。'),
T(5,{rows:['What:q|do:d|you:s|read?:v','I:s|read:v|comics.:o'],cap:'はい・いいえ では なく 中身を'},'「何を」と 聞かれたら、「はい」では 答えに なりません。読む ものを 答えます。','en:What do you read? I read comics.'),
T(5,{rows:['だれが:s|する:v|何を:o|いつ:w'],cap:'もとの 順番は いつも これ'},"まとめます。もとの 順番は、「だれが」、「する」、「何を」、「いつ」です。打ち消すときは don't を、たずねるときは Do を 足すだけです。")],
ex:[X('〜します','I:s|play:v|the guitar.:o','わたしは ギターを 弾きます。','楽器には the を つけます。'),
X('〜します','You:s|have:v|a camera.:o','あなたは カメラを 持っています。','have は「持っている・飼っている」という 意味です。'),
X('〜します','I:s|clean:v|my room:o|every day.:w','わたしは 毎日 自分の 部屋を そうじします。','「いつ」は 最後です。'),
X('〜しません',"I:s|don't:t|watch:v|TV.:o",'わたしは テレビを 見ません。',"動詞の 前に don't を 置きます。"),
X('〜しません',"You:s|don't:t|like:v|milk.:o",'あなたは 牛乳が 好きでは ありません。','「好きでは ない」も am / are は 使いません。'),
X('〜しますか','Do:d|you:s|play:v|tennis?:o','あなたは テニスを しますか。','最後を 上げて 読みます。'),
X('〜しますか','Do:d|you:s|have:v|a dog?:o','あなたは 犬を 飼っていますか。',"答えは Yes, I do. / No, I don't. です。"),
X('何を 〜しますか','What:q|do:d|you:s|like?:v','あなたは 何が 好きですか。','最後を 下げて 読みます。'),
X('何を 〜しますか','I:s|like:v|music.:o','わたしは 音楽が 好きです。','What の 答えです。中身を 言います。')],
quiz:[
Q(1,'「わたしは ギターを 弾きます。」',['I play the guitar.','I the guitar play.','Play I the guitar.'],['「だれが」「する」「何を」の 順です。','日本語の 順番の ままです。','文は「だれが」から 始めます。'],'I play the guitar.'),
Q(1,'「わたしは コーヒーを 飲みます。」 I (　) coffee.',['drink','read','am'],['「飲む」は drink です。','read は「読む」です。','「わたし ＝ コーヒー」に なって しまいます。'],'I drink coffee.'),
Q(2,'「わたしは 犬が 好きです。」 I (　) dogs.',['like','am like','am'],['like だけで「好きです」という 意味に なります。動詞は 1つです。','動詞が 2つに なっています。am は いりません。','これだと「わたし ＝ 犬」に なります。'],'I like dogs.'),
Q(2,'「わたしは 生徒です。」 I (　) a student.',['am','like','have'],['「わたし ＝ 生徒」なので am です。','like は「好き」です。','have は「持っている」です。'],'I am a student.'),
Q(2,'「わたしは テニスを します。」 I (　) tennis.',['play','am play','am'],['スポーツを「する」は play です。','am と play を いっしょに 使って います。','「わたし ＝ テニス」では ありません。'],'I play tennis.'),
Q(3,'「わたしは テレビを 見ません。」 I (　) watch TV.',["don't",'am not','not'],["「見る」は「する」の ことばなので don't です。",'am not は「です」の 文を 打ち消すときに 使います。',"not だけでは 使えません。do の 助けが 必要です。"],"I don't watch TV."),
Q(3,'「わたしは 歌手では ありません。」 I (　) a singer.',['am not',"don't",'not'],['「です」の 文なので am not です。',"「する」の ことばが ないので、don't は 使いません。",'am が ぬけています。'],'I am not a singer.'),
Q(4,'「あなたは 音楽が 好きですか。」 (　) you like music?',['Do','Are','Am'],['like が あるので Do です。','like が あるので、Are は 使いません。','am は I の ときの ことばです。'],'Do you like music?'),
Q(4,'「あなたは いそがしいですか。」 (　) you busy?',['Are','Do','Have'],['「する」の ことばが ないので Are です。','busy は「いそがしい」という 様子の ことばです。動詞では ありません。','have は「持っている」です。'],'Are you busy?'),
Q(4,'Do you play tennis? ―「はい」',['Yes, I do.','Yes, I am.','Yes, you do.'],['Do で 聞かれたので do で 答えています。','am は、Are で 聞かれたときの 答え方です。','自分のことなので I です。'],'Do you play tennis? Yes, I do.'),
Q(5,'「あなたは 何を 飲みますか。」 What (　) you drink?',['do','are','×（入れない）'],['drink が あるので do です。','drink が あるので、are は 使いません。','お手伝い役の do が 必要です。'],'What do you drink?'),
Q(5,'What do you like? の 答えは どれ？',['I like music.','Yes, I do.','I am music.'],['「何が」と 聞かれたので、中身を 答えています。','What の 質問には、はい・いいえで 答えません。','「わたし ＝ 音楽」に なって しまいます。'],'What do you like? I like music.'),
Q(6,'「わたしは ネコの ファンです。」 I (　) a cat fan.',['am','like','do'],['「わたし ＝ ファン」なので am です。','「ファンが 好き」という 意味に なって しまいます。','do は お手伝い役です。「です」の 役目は ありません。'],'I am a cat fan.'),
Q(6,'「あなたは 先生では ありません。」 You (　) a teacher.',["aren't","don't",'not'],["「する」の ことばが ないので aren't です。","動詞が ないので、don't は 使えません。",'are が ぬけています。'],"You aren't a teacher."),
Q(6,'「あなたは この ペンを 使いません。」 You (　) use this pen.',["don't","aren't",'not'],["use が あるので don't です。","use が あるので、aren't は 使いません。",'do の 助けが 必要です。'],"You don't use this pen."),
Q(6,'「あなたは 京都の 出身ですか。」 (　) you from Kyoto?',['Are','Do','What'],['「する」の ことばが ないので Are です。','from は 動詞では ありません。','「何」と 聞く 文では ありません。'],'Are you from Kyoto?'),
Q(6,'Do you have a camera? ―「いいえ」',["No, I don't.","No, I'm not.",'I have a bike.'],["Do で 聞かれたので don't で 答えています。","I'm not は、Are で 聞かれたときの 答えです。",'はい・いいえで 聞かれています。'],"Do you have a camera? No, I don't."),
Q(6,'正しい文は どれ？',['I read books.','I am read books.','I books read.'],['「だれが」「する」「何を」の 順で、動詞は 1つです。','am と read を いっしょに 使って います。','日本語の 順番の ままです。'],'I read books.'),
Q(6,'「わたしは 千葉の 出身です。」 I (　) from Chiba.',['am','use','do'],['「です」の 文なので am です。','use は「使う」です。','「する」の ことばが ないので、do も 使いません。'],'I am from Chiba.',1),
Q(6,'「あなたは ギターを 弾きません。」 You (　) play the guitar.',["don't","aren't",'no'],["play が あるので don't です。","play が あるので、aren't は 使いません。",'no は「いいえ」と 答えるときの ことばです。'],"You don't play the guitar.",1),
Q(6,'I watch TV. と 答える 質問は どれ？',['What do you watch?','Do you watch TV?','Are you a TV fan?'],['見る ものを 答えているので、What の 質問です。','これなら Yes, I do. と 答えます。','これなら Yes, I am. と 答えます。'],'What do you watch? I watch TV.',1),
Q(6,'Are you a student? ―「はい」',['Yes, I am.','Yes, I do.','Yes, I like.'],['Are で 聞かれたので am です。','do は、Do で 聞かれたときの 答え方です。','like は「好き」です。'],'Are you a student? Yes, I am.',1)],
drill:[
D('わたしは 本を 読みます。','I read books.','「読む」が 先、「本を」が 後です。'),
D('わたしは 毎日 牛乳を 飲みます。','I drink milk every day.','「毎日」は、文の 最後に 置きます。'),
D('わたしは ネコが 好きでは ありません。',"I don't like cats.","「好き」の 前に don't を 置きます。am は 使いません。",{x:['am']}),
D('あなたは コーヒーを 飲みますか。','Do you drink coffee?','文の 前に Do を 置きます。'),
D('あなたは 何を 持っていますか。','What do you have?','What、do、you、動詞の 順です。'),
D('あなたは サッカーを しますか。','Do you play soccer?','「する」の ことばが あるので、are は 使いません。',{x:['are']}),
D('わたしは この 部屋を そうじします。','I clean this room.','「そうじする」が 先、「この 部屋を」が 後です。',{more:1}),
D('あなたは じょうずに ピアノを 弾きます。','You play the piano well.','「じょうずに」の well は、最後に 置きます。',{more:1}),
D('あなたは 何を 使いますか。','What do you use?','「使う」の use が あるので、are は 使いません。',{x:['are'],more:1})],
write:[
F(1,'わたしは 音楽が 好きです。','I ＿ music.','like','「好きです」は like 1語です。'),
F(1,'あなたは ペンを 1本 持っています。','You ＿ a pen.','have','「持っている」は have です。'),
F(3,'わたしは 牛乳を 飲みません。','I ＿ ＿ milk.',"don't drink","don't の 後ろに「飲む」です。"),
F(4,'あなたは 犬を 飼っていますか。','＿ ＿ have a dog?','Do you','文の 前に Do を 置きます。'),
F(4,'Do you read books? ―「いいえ」','No, I ＿.',"don't","Do で 聞かれたら don't です。"),
F(5,'あなたは 何を 読みますか。','＿ ＿ you read?','What do','What do you で ひとかたまりです。'),
W('わたしは 毎日 テレビを 見ます。',['I watch TV every day.','Every day I watch TV.'],'だれが → する → 何を → いつです。'),
W('わたしは コーヒーが 好きでは ありません。',"I don't like coffee.","like が あるので don't です。am は 使いません。"),
W('あなたは この ペンを 使いますか。','Do you use this pen?','Do を 前に 出します。最後は「？」です。'),
W('あなたは 何を 飲みますか。','What do you drink?','What do you ＋ 動詞の 順に 書きます。'),
S('自分のことを 答えよう。','Do you like dogs?',"Yes, I do. / No, I don't."),
S('好きな ものを 答えよう。','What do you like?','I like music.'),
F(2,'あなたは つかれて います。','You ＿ tired.','are','「あなた ＝ つかれた 様子」なので are を 使います。',1),
F(3,'わたしは カメラを 持っていません。','I ＿ ＿ a camera.',"don't have","don't ＋ have の 順に 書きます。",1),
W('わたしは ギターを 弾きます。','I play the guitar.','楽器には the を つけます。',1),
W('あなたは 何が 好きですか。','What do you like?','What do you ＋ like の 順に 書きます。',1)],
point:['動きや 気持ちを 表す ことば（play / like / have）は {一般動詞} です。','順番は「だれが」→「{する}」→「何を」です。','am / are と 一般動詞は {いっしょに 使いません}。',"「〜しません」は {don't} ＋ 動詞です。",'「〜しますか」は {Do} you ＋ 動詞 〜? です。',"答えは Yes, I {do}. / No, I {don't}. です。",'「何を 〜しますか」は {What do you} ＋ 動詞? です。'],
deep:[
{h:'「です」に だまされない',t:'「ネコが 好きです」「かぜを ひいて います」のように、日本語は 何でも「です・ます」で 終わります。英語では、イコールに なるときだけ am / are を 使います。',rows:['I:s|like:v|cats.:o'],ng:'× I am like cats.'},
{h:'be動詞と 一般動詞の くらべ方',t:'まず、文の 中に「する」の ことばが あるかを 探します。あれば do の 仲間、なければ be動詞です。これだけで、ほとんどの 問題が とけます。',rows:['Are:b|you:s|tired?:a','Do:d|you:s|play:v|tennis?:o']},
{h:'「この」や「わたしの」の 場所',t:'「この 部屋」は this room、「わたしの 部屋」は my room です。日本語と 同じ 順番なので、ひとかたまりで「何を」の 場所に 入れます。',rows:['I:s|clean:v|my room.:o']},
{h:'2つの do',t:'What do you do? には do が 2つ あります。前の do は お手伝い役、後ろの do は「する」という 動詞です。「あなたは 何を しますか」という 意味に なります。',rows:['What:q|do:d|you:s|do?:v']}],
deepq:[
{q:"don't が 入るのは どれ？",c:['You (　) like milk.','You (　) a doctor.','You (　) from Osaka.'],ans:0,why:"like が あるので don't を 使います。ほかの 2つは aren't を 使います。"},
{q:'Do が 入るのは どれ？',c:['(　) you have a pen?','(　) you tired?','(　) you a cook?'],ans:0,why:'have が あるので Do を 使います。ほかの 2つは Are を 使います。'},
{q:'What do you do? の 後ろの do の 意味は？',c:['する','です','お手伝い役'],ans:0,why:'後ろの do は「する」という 動詞です。'}],
dlg:{scene:'休みの日に することを 話すとき',lines:[['Aya','Do you like music, Tom?','トム、音楽は 好き？'],['Tom','Yes, I do. I play the guitar.','うん、好きだよ。ギターを 弾くんだ。'],['Aya','Do you play the guitar every day?','毎日 ギターを 弾くの？'],['Tom','Yes, I do. What do you do on Sundays?','うん、弾くよ。きみは 日曜日に 何を するの？'],['Aya',"I read comics. I don't watch TV.",'マンガを 読むよ。テレビは 見ないんだ。'],['Tom','I like comics, too! What do you read?','ぼくも マンガが 好き！ 何を 読むの？'],['Aya',"I read soccer comics. I'm a soccer fan!",'サッカーの マンガを 読むよ。サッカーの ファンなの！']]}}
];
// 単語（タップで 意味）
const WORDS={am:'【ア】ム です（I のとき）',are:'【ア】ー です（you のとき）',a:'【ア】 1人の・1つの',i:'【ア】イ わたしは',you:'【ユ】ー あなたは・あなたを',hi:'【ハ】イ こんにちは・やあ',oh:'【オ】ウ ああ・へえ',too:'【トゥ】ー 〜も',from:'フ【ラ】ム 〜から・〜の出身',student:'ス【トゥ】ーデント (名)生徒',teacher:'【ティ】ーチャ (名)先生',doctor:'【ダ】クタ (名)医者',singer:'【スィ】ンガ (名)歌手',cook:'【ク】ック (名)料理人',fan:'【ファ】ン (名)ファン',good:'【グ】ッド (形)よい・じょうずな',japan:'ヂャ【パ】ン (名)日本',canada:'【キャ】ナダ (名)カナダ',china:'【チャ】イナ (名)中国',soccer:'【サ】カ (名)サッカー',tennis:'【テ】ニス (名)テニス',baseball:'【ベ】イスボール (名)野球',music:'【ミュ】ーズィク (名)音楽',not:'【ナ】ット 〜ない',yes:'【イェ】ス はい',no:'【ノ】ウ いいえ',busy:'【ビ】ズィ (形)いそがしい',tired:'【タ】イアド (形)つかれた',happy:'【ハ】ピィ (形)うれしい・幸せな',nurse:'【ナ】ース (名)看護師',player:'プ【レ】イア (名)選手',today:'トゥ【デ】イ (名)今日',play:'プ【レ】イ (動)（スポーツ・楽器を）する',like:'【ラ】イク (動)好きだ',have:'【ハ】ヴ (動)持っている・飼っている',drink:'ド【リ】ンク (動)飲む',use:'【ユ】ーズ (動)使う',read:'【リ】ード (動)読む',watch:'【ワ】ッチ (動)（テレビなどを）見る',clean:'ク【リ】ーン (動)そうじする',"do":'【ドゥ】ー お手伝い役・(動)する',"don't":'【ド】ウント 〜しない',what:'【ワ】ット 何・何を',milk:'【ミ】ルク (名)牛乳',coffee:'【コ】ーフィ (名)コーヒー',cat:'【キャ】ット (名)ネコ',cats:'【キャ】ッツ (名)ネコ（2ひき以上）',dog:'【ド】ーグ (名)犬',dogs:'【ド】ーグズ (名)犬（2ひき以上）',guitar:'ギ【ター】 (名)ギター',piano:'ピ【ア】ノウ (名)ピアノ',camera:'【キャ】メラ (名)カメラ',pen:'【ペ】ン (名)ペン',room:'【ル】ーム (名)部屋',books:'【ブ】ックス (名)本（2冊以上）',comics:'【カ】ミクス (名)マンガ',tv:'ティー【ヴィ】ー (名)テレビ',every:'【エ】ヴリ (形)毎〜・どの〜も',day:'【デ】イ (名)日',my:'【マ】イ わたしの',the:'ザ その・（楽器の 前に つける）',"this":'【ズィ】ス この・これ',well:'【ウェ】ル (副)じょうずに',sundays:'【サ】ンデイズ (名)日曜日',on:'【ア】ン （曜日）に'};
if(typeof module!=='undefined')module.exports={UNITS,WORDS};
