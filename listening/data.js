/* リスニング得点アップ練習の中身。文・設問・絵はすべて新作。
 英文  {語|書きこみ} … 聞くポイント。音声に合わせて印と書きこみが出る
 cue   聞くポイントの番号（0から）→ 矢印。p=絵の番号 x,y=指す場所 t=ことば ／ c=選択肢の番号
 b     囲む場所 [x,y,幅,高さ]   d,l 矢印の出る向きと長さ（なければ自動）
 r     地図の道順。点をつないだ矢印
 look  聞く前に見るところの矢印（書き方は cue と同じ）
 k     pic=絵をえらぶ（pics） txt=ことばをえらぶ parts=小問が複数 order=ならべかえ own=自分で書く
 one   選択肢とは別に見せる1枚の絵   ch の [ ] はちがうところ  ja は「文」か［文, 読み］ */
const D=(P=>{
const at=(x,y,k,s)=>`<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
const B=P.bg(),R=P.room();
const week=L=>P.grid(L,[44,136],26,false,42);
const birdsTree=(n,d)=>{const q=[[58,52],[86,30],[106,60],[62,78]];return B+P.tree(82,126,1.2)+q.slice(0,n).map(a=>P.bird(a[0],a[1])).join('')+(d>0?P.dog(138,142):'')+(d>1?P.dog(175,128,'#8b6b4f'):'')};
const U=[];

/* ───────── 質問の聞き方 ───────── */
U.push({id:'u0',name:'質問の聞き方',type:'どの型でも使います',sub:'Do ／ Does ／ How many など',
goal:'質問の最初のことばを聞いて、何を答えるかを決めます。',
eye:[['Do で聞かれたら','do で答えます。Yes, I do. ／ No, I don\'t.'],['Does で聞かれたら','does で答えます。Yes, she does. ／ No, he doesn\'t.'],['Did で聞かれたら','did で答えます。Yes, I did.'],['How many のとき','すぐ次の単語に集中します。その単語の数を数えます。'],['Where ／ When ／ Who','場所 ／ 時 ／ 人 を答えます。']],
words:[['How many','いくつ、何人（数）'],['How long','どのくらいの間（長さ）'],['How much','いくら（ねだん）'],['What time','何時'],['Where','どこ（場所）'],['When','いつ（時）'],['Who','だれ（人）'],['Why','なぜ（理由）']],
demo:[
{t:'Do で聞かれたら、do で答えます',intro:[['質問の最初が Do のときは、do で答えます。','質問の最初が、ドゥーのときは、ドゥーで答えます。'],'最初のことばに印が出ます。よく聞きましょう。'],
 a:[['F','{Do|最初を聞く} you {like} music?'],['M','Yes, I {do|do で答える}.']],jp:'「音楽が好きですか。」「はい、好きです。」',point:[['Do you で聞かれたら、答えは Yes, I do. か No, I don\'t. です。','ドゥー ユーで聞かれたら、答えは、イエス アイ ドゥーか、ノー アイ ドントです。']]},
{t:'Does で聞かれたら、does で答えます',intro:[['質問の最初が Does のときは、does で答えます。','質問の最初が、ダズのときは、ダズで答えます。'],'だれのことを聞いているかも、いっしょに聞き取ります。'],
 a:[['M','{Does|最初を聞く} your {sister|だれ？} play tennis?'],['F','Yes, {she|sister なので she} {does|does で答える}.']],jp:'「あなたのお姉さんはテニスをしますか。」「はい、します。」',point:[['your sister は女の人なので、答えでは she に変わります。','ユア シスターは女の人なので、答えでは、シーに変わります。']]},
{t:'How many の次の単語に集中します',intro:[['How many と聞こえたら、すぐ次の単語に集中します。','ハウ メニーと聞こえたら、すぐ次の単語に集中します。'],'次の単語が鳥ならば、絵の中の鳥だけを数えます。何羽いるでしょうか。'],
 one:birdsTree(3,2),a:[['F','{How many|数を聞いている} {birds|次の単語！} are there in the tree?'],['M','There are {three}.']],cue:{1:[{x:60,y:40,t:'1'},{x:88,y:18,t:'2'},{x:108,y:48,t:'3'}]},jp:'「木には鳥が何羽いますか。」「3羽います。」',point:['犬もいますが、聞かれたのは鳥です。犬は数えません。','答えは3羽です。']},
{t:'Where は場所、When は時です',intro:['最初のことばで、答えの種類が決まります。',['Where ならば場所、When ならば時、Who ならば人を答えます。','ホウェアならば場所、ホウェンならば時、フーならば人を答えます。']],
 a:[['M','{Where|場所} did you meet Lisa?'],['F','I met her {at the library|場所で答える}.']],jp:'「どこで Lisa に会いましたか。」「図書館で会いました。」',point:['聞かれたことに合う種類の答えをえらびます。']}],
prac:[
{k:'txt',a:[['F','{Does|最初のことば} {Ken|男の人 → he} play the piano?']],ch:['Yes, he [is].','Yes, he [does].','Yes, he [did].'],ans:1,look:[{c:0,t:'ちがいはここ'}],lk:'選択肢のちがいは is、does、did だけです。質問の最初のことばを聞けば答えが決まります。',cue:{0:{c:1,t:'does で答えます'}},jp:'ケンはピアノをひきますか。',tip:'Does で聞かれたので、does で答えます。Ken は男の人なので、he になります。'},
{k:'txt',a:[['M','{Do|最初のことば} {you|あなた → I} have any brothers?']],ch:['Yes, I [do].','Yes, I [am].','Yes, I [can].'],ans:0,lk:'選択肢のちがいは do、am、can です。最初のことばを聞きます。',cue:{0:{c:0,t:'do で答えます'}},jp:'あなたには兄弟がいますか。',tip:'Do で聞かれたので、do で答えます。you（あなた）と聞かれたら、I（わたし）で答えます。'},
{k:'txt',a:[['F','{Did|最初のことば} you eat breakfast this morning?']],ch:['No, I [don\'t].','No, I\'m [not].','No, I [didn\'t].'],ans:2,lk:'今のことか、前のことかを聞き分けます。',cue:{0:{c:2,t:'did で答えます'}},jp:'けさ、朝ごはんを食べましたか。',tip:'Did で聞かれたので、did で答えます。「いいえ」のときは didn\'t になります。'},
{k:'txt',a:[['M','{Are|最初のことば} {you} from Canada?']],ch:['Yes, I [do].','Yes, I [did].','Yes, I [am].'],ans:2,lk:'Do ではないものが最初に来ることもあります。',cue:{0:{c:2,t:'am で答えます'}},jp:'あなたはカナダの出身ですか。',tip:'Are you で聞かれたら、I am で答えます。Do で聞かれていないので、do は使いません。'},
{k:'txt',one:R+P.sofa(100,126)+P.cat(76,98)+P.cat(124,98,'#d08a3a')+P.cat(28,146),a:[['F','{How many|数} {cats|次の単語} are there {on the sofa|どこの？}?']],ch:['One.','Two.','Three.'],ans:1,look:[{x:100,y:78,t:'ソファの上'},{x:28,y:106,t:'ゆか'}],lk:'絵の中に何がいるか、どこにいるかを見ておきます。',cue:{1:[{x:76,y:60,t:'1'},{x:124,y:60,t:'2'}],2:{c:1,t:'上だけを数えます'}},jp:'ソファの上にはネコが何びきいますか。',tip:'How many の次は cats なので、ネコを数えます。on the sofa（ソファの上）と言っているので、ゆかの1ぴきは数えません。'},
{k:'txt',one:B+P.dog(40,140)+P.dog(100,142,'#8b6b4f')+P.dog(160,138)+P.bird(60,40)+P.bird(132,34,'#3f78c9'),a:[['M','{How many|数} {dogs|次の単語} can you see?']],ch:['Two.','Three.','Five.'],ans:1,look:[{x:100,y:110,t:'犬'},{x:150,y:34,t:'鳥',d:[1,0],l:18}],lk:'絵の中に動物が2種類います。どちらを数えるかを、質問で聞きます。',cue:{1:[{x:50,y:106,t:'1'},{x:108,y:108,t:'2'},{x:170,y:104,t:'3'}]},jp:'犬は何びき見えますか。',tip:'How many の次は dogs なので、犬だけを数えます。鳥は2羽いますが、聞かれていません。'}],
test:{src:'全国でよく出る質問',plays:2,items:[
{k:'txt',a:[['F','{What time|時刻} does the shop {open}?']],ch:['On Sunday.','At ten.','Near the station.','For two hours.'],ans:1,cue:{0:{c:1,t:'時刻'}},jp:'その店は何時に開きますか。',tip:'What time は時刻を聞いています。時刻を答えているのは At ten. だけです。'},
{k:'txt',a:[['M','This cake is very good. {Who|人} {made} it?']],ch:['My father did.','In the kitchen.','Yesterday.','Yes, I do.'],ans:0,cue:{0:{c:0,t:'人'}},jp:'このケーキはとてもおいしいです。だれが作りましたか。',tip:'Who は人を聞いています。made は前のことなので、did で答えます。'},
{k:'txt',a:[['F','{How|方法} did you {come here}?']],ch:['With my sister.','At nine.','By bus.','To see my friend.'],ans:2,cue:{0:{c:2,t:'方法'}},jp:'どうやってここに来ましたか。',tip:'How は方法を聞いています。By bus. は「バスで」という意味です。With my sister. は「だれと」の答えです。'},
{k:'txt',a:[['M','{How long|長さ} will you {stay} in Kyoto?']],ch:['Next week.','Three hotels.','By train.','For five days.'],ans:3,cue:{0:{c:3,t:'長さ'}},jp:'京都にはどのくらいいますか。',tip:'How long は時間の長さを聞いています。For five days. は「5日間」という意味です。Next week. は When の答えです。'},
{k:'txt',a:[['F','{Can|最初} your {brother|男の人 → he} swim well?']],ch:['No, he isn\'t.','No, he can\'t.','No, I can\'t.','No, he doesn\'t.'],ans:1,cue:{0:{c:1,t:'can で答えます'}},jp:'あなたの弟さんは上手に泳げますか。',tip:'Can で聞かれたら、can で答えます。brother のことなので、I ではなく he を使います。'}]}});

/* ───────── 型1 絵 ───────── */
const gPic={readTree:B+P.tree(56,122)+P.floor('boy',118,138)+P.book(118,114),sleepTree:B+P.tree(56,122)+P.sleep('boy',120,138),readRoom:R+P.chair(100,138)+P.sit('boy',100,104)+P.book(100,90),girlTree:B+P.tree(56,122)+P.floor('girl',118,138)+P.book(118,114)};
U.push({id:'u1',name:'絵をえらぶ',type:'型1',sub:'人・物・動作・場所のちがい',
goal:'4枚の絵のちがいを先に見つけて、そこだけをねらって聞きます。',
eye:[['人','男の人か、女の人か、何人いるかを見ます。'],['動作','何をしているかを見ます。-ing の前の動詞を聞きます。'],['場所','上、下、中、となりのどこかを見ます。on ／ under ／ in ／ by を聞きます。'],['数','鳥が何羽、花が何本かを先に数えておきます。'],['ひっかけ','but のあとで話が変わります。最後まで聞いてから決めます。']],
words:[['on the table','テーブルの上に'],['under the table','テーブルの下に'],['in the box','箱の中に'],['by the door','ドアのそばに'],['reading a book','本を読んでいる'],['running','走っている'],['sitting','すわっている'],['two flowers','花が2本']],
demo:[
{t:'絵のちがいを先に見つけます',intro:['音声が流れる前に、4枚の絵をくらべます。','人がちがうのか、していることがちがうのか、場所がちがうのかを見ます。'],
 pics:[gPic.readTree,gPic.sleepTree,gPic.readRoom,gPic.girlTree],ans:0,a:[['F','The {boy|人} is {reading a book|動作} {under the tree|場所}.']],cue:{0:{p:0,x:118,y:78,t:'男の子'},1:{p:0,x:118,y:114,t:'本'},2:{p:0,x:56,y:70,t:'木の下'}},jp:'男の子が木の下で本を読んでいます。',point:['人、動作、場所の3つが全部合っているのは、アだけです。','1つだけ合っている絵に、すぐ決めないようにします。']}],
prac:[
{k:'pic',pics:[R+P.chair(100,138)+P.cat(103,100),R+P.chair(100,138)+at(102,138,.72,P.cat(0,0)),R+P.chair(70,138)+P.cat(140,140),R+P.chair(100,138)+P.dog(101,100)],ans:0,a:[['F','There is a {cat|何が？} {on the chair|どこに？}.']],look:[{p:0,x:103,y:66,t:'上'},{p:1,x:102,y:120,t:'下'},{p:3,x:112,y:72,t:'犬'}],lk:'いすの上か、下か、となりかを見ます。動物も1つだけちがいます。',cue:{0:{p:0,x:108,y:64,t:'ネコ'},1:{p:0,x:92,y:102,t:'上'}},jp:'いすの上にネコがいます。',tip:'on は「上に」、under は「下に」、by は「そばに」です。動物の名前と場所の2つを聞き取ります。'},
{k:'pic',pics:[B+P.stand('girl',100,140,1)+P.flower(77,82),B+P.stand('boy',100,140,1)+P.flower(77,82)+P.flower(123,82),B+P.stand('girl',100,140,1)+P.flower(77,82)+P.flower(123,82),B+P.stand('girl',100,140)+P.ball(128,118,12)],ans:2,a:[['M','The {girl|人} has {two|数} {flowers|物}.']],look:[{p:0,x:77,y:74,t:'1本'},{p:2,x:123,y:74,t:'2本'},{p:1,x:100,y:62,t:'男の子'}],lk:'人がちがう絵と、数がちがう絵があります。',cue:{0:{p:2,x:100,y:60,t:'女の子'},1:{p:2,x:76,y:74,t:'1'},2:{p:2,x:124,y:74,t:'2'}},jp:'その女の子は花を2本持っています。',tip:'人、数、物の3つを順番に聞き取ります。two のあとの flowers は、2本なので s がつきます。'},
{k:'pic',pics:[B+P.stand('boy',76,140)+P.dog(136,140),B+P.run('boy',76,138)+P.ball(150,138),B+P.run('girl',76,138)+P.dog(146,140),B+P.run('boy',76,138)+P.dog(146,140)],ans:3,a:[['F','A boy is {running|動作} in the park {with his dog|だれと？}.']],look:[{p:0,x:76,y:58,t:'立つ'},{p:3,x:80,y:56,t:'走る'}],lk:'走っている絵と、立っている絵があります。犬がいない絵もあります。',cue:{0:{p:3,x:82,y:56,t:'走る'},1:{p:3,x:150,y:112,t:'犬'}},jp:'男の子が公園で犬と走っています。',tip:'is running は「走っている」です。with his dog は「犬といっしょに」なので、犬がいる絵をえらびます。'},
{k:'pic',pics:[R+P.cup(100,104),'<rect width="200" height="150" fill="#eef3f8"/>'+P.umb(100,68),R+P.pencil(100,75),R+P.scis(100,70)],ans:1,a:[['M','We use this {when it rains|いつ使う？}.']],look:[{p:1,x:100,y:34,t:'かさ'},{p:3,x:100,y:40,t:'はさみ'}],lk:'絵の物の名前が、そのまま読まれるとは限りません。いつ、何に使うかを考えておきます。',cue:{0:{p:1,x:100,y:34,t:'雨の日'}},jp:'これは雨が降るときに使います。',tip:'物の名前を言わずに、使い方で説明する問題です。use（使う）のあとの説明を聞き取ります。'},
{k:'pic',pics:[R+P.table(100,138)+P.ball(100,94,12),R+P.table(100,138)+P.ball(100,138,12),R+P.box(100,136,P.ball(100,116,14)),R+P.box(70,136)+P.ball(138,138,12)],ans:2,a:[['F','My ball was {on the table|前の場所}, {but|ここに注意} I put it {in the box|今の場所}.']],look:[{p:0,x:100,y:76,t:'上'},{p:2,x:100,y:94,t:'中'}],lk:'ボールの場所だけがちがいます。場所のことばを聞きます。',cue:{0:{p:0,x:100,y:72,t:'前'},1:null,2:{p:2,x:100,y:92,t:'今はここ'}},jp:'わたしのボールはテーブルの上にありましたが、箱の中に入れました。',tip:'先に聞こえた on the table に飛びつかないようにします。but のあとで話が変わり、今は箱の中にあります。'}],
test:{src:'茨城県類題（2022年の形式）',plays:2,items:[
{k:'pic',pics:[B+P.bench(100,138)+P.sit('girl',100,108)+P.book(100,94),B+P.bench(100,138)+P.sit('boy',100,108)+P.guitar(100,98),B+P.stand('girl',100,140)+P.guitar(100,98),B+P.bench(100,138)+P.sit('girl',100,108)+P.guitar(100,98)],ans:3,a:[['F','A {girl|人} is {playing the guitar|動作} {on a bench|場所}.']],cue:{0:{p:3,x:98,y:46,t:'女の子',d:[-.2,-1],l:16},1:{p:3,x:140,y:82,t:'ギター',d:[.6,-.8]},2:{p:3,x:60,y:98,t:'ベンチ',d:[-.3,-.9],l:22}},jp:'女の子がベンチでギターをひいています。',tip:'人、動作、場所の3つを聞き取ります。立ってひいている絵は、場所が合いません。'},
{k:'pic',pics:[R+P.scis(100,70),R+P.pencil(100,75),R+P.cup(100,104),'<rect width="200" height="150" fill="#eef3f8"/>'+P.umb(100,68)],ans:0,a:[['M','You can use this {when you want to cut paper|いつ使う？}.']],cue:{0:{p:0,x:100,y:50,t:'切る'}},jp:'紙を切りたいときに、これを使うことができます。',tip:'cut paper は「紙を切る」です。物の名前を言わない問題では、使い方の動詞が手がかりになります。'},
{k:'pic',pics:[birdsTree(2,1),birdsTree(3,2),birdsTree(3,1),birdsTree(4,1)],ans:2,a:[['F','There are {three birds|鳥の数} in the tree, and there is {one dog|犬の数} under it.']],cue:{0:{p:2,x:88,y:20,t:'鳥3羽'},1:{p:2,x:116,y:128,t:'犬1ぴき',d:[-1,0],l:24}},jp:'木には鳥が3羽いて、木の下には犬が1ぴきいます。',tip:'数が2回出てきます。「何が、いくつ」を1組にして聞き取ります。音声の前に、鳥の数と犬の数を数えておきます。'},
{k:'pic',pics:[P.wx('rain','sun'),P.wx('sun','rain'),P.wx('sun','cloud'),P.wx('cloud','rain')],ans:1,a:[['M','It is {sunny now|今}, but it will {rain in the afternoon|午後}.']],cue:{0:{p:1,x:50,y:62,t:'今'},1:{p:1,x:150,y:62,t:'午後'}},jp:'今は晴れていますが、午後は雨が降るでしょう。',tip:'天気と時をいっしょに聞き取ります。now は「今」、in the afternoon は「午後」です。'},
{k:'pic',pics:[R+P.table(100,140,104)+P.ball(100,96,11)+at(100,140,.84,P.cat(0,0)),R+P.table(100,140,104)+P.cat(100,98)+P.ball(100,140,11),R+P.table(100,140,104)+P.ball(100,96,11)+at(97,140,.84,P.dog(0,0)),R+P.table(78,140,104)+P.ball(78,96,11)+P.cat(166,142)],ans:0,a:[['F','A {ball is on|ボールは上} the table, and a {cat is under|ネコは下} it.']],cue:{0:{p:0,x:100,y:76,t:'ボール'},1:{p:0,x:112,y:118,t:'ネコ'}},jp:'ボールがテーブルの上にあり、ネコがその下にいます。',tip:'on と under が両方出てきます。「何が、どこに」を1組ずつ確かめます。'}]}});

/* ───────── 型3 応答 ───────── */
U.push({id:'u3',name:'応答をえらぶ',type:'型3',sub:'会話の最後に続くことば',
goal:'会話の最後の1文を聞いて、合う返事をえらびます。',
eye:[['最後の1文','最後に話した人のことばに集中します。'],['疑問詞','Where なら場所、When なら時、Who なら人を答えます。'],['さそい','Shall we 〜? には、賛成か反対かを答えます。'],['うれしい話','That\'s great! や Congratulations! で返します。'],['こまった話','That\'s too bad. や「手伝いましょう」で返します。']],
words:[['That\'s too bad.','それはお気のどくです。'],['That\'s great!','それはすばらしいです。'],['Good idea.','いい考えです。'],['No, thank you.','いいえ、けっこうです。'],['You\'re welcome.','どういたしまして。'],['Of course.','もちろんです。'],['Take care.','お大事に。'],['I\'ll help you.','手伝いますよ。']],
demo:[
{t:'最後の質問の、最初のことばを聞きます',intro:['会話の最後の1文に集中します。','最後が質問ならば、最初の疑問詞で答えの種類が決まります。'],ch:['By bike.','To the park.','At three.'],ans:1,
 a:[['F','Hi, Tom. You have a big bag.'],['F','{Where|場所} are you {going}?']],cue:{0:{c:1,t:'場所の答え'}},jp:'「こんにちは、トム。大きなかばんですね。どこに行くのですか。」',point:['場所を答えている「公園へ」をえらびます。']},
{t:'質問でないときは、気持ちに合う返事です',intro:['最後が質問でないこともあります。','うれしい話か、こまった話かを考えます。'],ch:['That\'s great!','You\'re welcome.','I\'ll help you look for it.'],ans:2,
 a:[['M','Oh, no. I {can\'t find|こまっている} my pen.']],cue:{0:{c:2,t:'助ける返事'}},jp:'「ああ、こまった。わたしのペンが見つかりません。」',point:['こまっている人には、「さがすのを手伝います」と返します。']}],
prac:[
{k:'txt',a:[['F','This is a beautiful picture.'],['F','{Who|人} {took} it?']],ch:['In Hokkaido.','My uncle did.','Last summer.'],ans:1,look:[{c:0,t:'場所'},{c:1,t:'人'},{c:2,t:'時'}],lk:'選択肢が「場所」「人」「時」のどれかを、先に決めておきます。',cue:{0:{c:1,t:'人の答え'}},jp:'「これは美しい写真ですね。だれがとりましたか。」',tip:'Who は人を聞いています。My uncle did. は「おじがとりました」という意味です。'},
{k:'txt',a:[['M','I want to give you a present.'],['M','{When|時} is your birthday?']],ch:['It\'s May fifth.','It\'s a watch.','It\'s at my house.'],ans:0,look:[{c:0,t:'時'},{c:1,t:'物'},{c:2,t:'場所'}],lk:'選択肢は全部 It\'s で始まります。そのあとの種類を見ます。',cue:{0:{c:0,t:'時の答え'}},jp:'「プレゼントをあげたいです。誕生日はいつですか。」',tip:'When は「いつ」です。present につられて「物」をえらばないようにします。最後の文で決めます。'},
{k:'txt',a:[['F','You look happy, Ken.'],['M','Yes! I {won|うれしい話} the tennis match!']],ch:['That\'s too bad.','Congratulations!','No, thank you.'],ans:1,look:[{c:0,t:'こまった話に'},{c:1,t:'うれしい話に'}],lk:'どんな話のときの返事かを考えておきます。',cue:{0:{c:1,t:'おめでとう'}},jp:'「うれしそうですね、ケン。」「はい。テニスの試合に勝ちました。」',tip:'won は「勝った」です。うれしい話なので、「おめでとう」と返します。'},
{k:'txt',a:[['M','It\'s twelve o\'clock. I\'m hungry.'],['M','{Shall we|さそい} {have lunch}?']],ch:['Yes, we did.','I had curry.','Yes, let\'s.'],ans:2,lk:'前のことを話している選択肢と、これからのことを話している選択肢があります。',cue:{0:{c:2,t:'賛成の返事'}},jp:'「12時です。おなかがすきました。昼ごはんを食べましょうか。」',tip:'Shall we 〜? は「いっしょに〜しましょうか」というさそいです。賛成するときは Yes, let\'s. と返します。'},
{k:'txt',a:[['F','{Would you like|すすめている} some more tea?']],ch:['Yes, please.','Yes, I do.','I like coffee shops.'],ans:0,lk:'Yes の選択肢が2つあります。最初のことばで決めます。',cue:{0:{c:0,t:'お願いします'}},jp:'「お茶をもう少しいかがですか。」',tip:'Would you like 〜? は「〜はいかがですか」とすすめる言い方です。ほしいときは Yes, please.、いらないときは No, thank you. と返します。Do で聞かれていないので、I do. では答えません。'}],
test:{src:'岩手県類題（2022年の形式）',plays:2,items:[
{k:'txt',a:[['F','I went shopping with my mother yesterday.'],['M','That\'s nice. {What|物} did you {buy}?']],ch:['At the new shop.','A blue sweater.','By car.','At two o\'clock.'],ans:1,cue:{0:{c:1,t:'物の答え'}},jp:'「きのう、母と買い物に行きました。」「いいですね。何を買いましたか。」',tip:'What did you buy? は「何を買ったか」です。物を答えているのは A blue sweater. だけです。'},
{k:'txt',a:[['M','Hello. This is Mike. Can I speak to Yumi?'],['F','Sorry, she is not at home.'],['M','{Where|場所} is she {now}?']],ch:['She is fine.','She came home at five.','She is twelve.','She is at the library.'],ans:3,cue:{0:{c:3,t:'場所の答え'}},jp:'「もしもし、マイクです。ユミさんをお願いします。」「すみません、家にいません。」「今どこにいますか。」',tip:'選択肢は全部 She で始まります。最後の Where を聞き取れば、場所の答えをえらべます。'},
{k:'txt',a:[['F','Are you OK, Tom? You look tired.'],['M','I {have a cold|こまった話}. I\'ll {go home now}.']],ch:['That\'s great.','See you there.','That\'s too bad. Take care.','Yes, it\'s cold today.'],ans:2,cue:{0:{c:2,t:'お大事に'}},jp:'「だいじょうぶですか、トム。つかれているようです。」「かぜをひいています。もう家に帰ります。」',tip:'have a cold は「かぜをひいている」です。cold が聞こえても「寒い」の答えに飛びつかないようにします。'}]}});

/* ───────── 型2 表・グラフ・地図 ───────── */
const M2=[['郵便局',108,192],['図書館',212,56],['駅',212,192],['ア',60,110],['イ',282,56],['ウ',60,56],['エ',250,140]];
const M3=[['図書館',108,56],['本屋',212,110],['銀行',108,140],['ア',276,110],['イ',276,56],['ウ',40,56],['エ',250,196]];
const bar=(a,b,c)=>P.bars([['犬',a],['ねこ',b],['鳥',c]]);
U.push({id:'u2',name:'表・グラフ・地図',type:'型2',sub:'予定表・時刻・道案内',
goal:'聞く前に、建物の名前や表のちがうマスに目を付けます。',
eye:[['地図','郵便局か、図書館か、博物館かに目を付けます。曲がり角の建物が目じるしになります。'],['地図の動き','turn right は右、turn left は左、go straight はまっすぐです。自分が歩いているつもりで指を動かします。'],['予定表','曜日ごとに見て、ちがうマスだけを聞きます。'],['時刻','開く時刻、閉まる時刻、休みの曜日を見ます。'],['グラフ','一番多いものと、2つをくらべるところを見ます。most ／ more than を聞きます。']],
words:[['post office','郵便局'],['library','図書館'],['museum','博物館、美術館'],['hospital','病院'],['station','駅'],['turn right','右に曲がる'],['turn left','左に曲がる'],['go straight','まっすぐ行く'],['on your left','あなたの左側に'],['between','〜と〜の間に']],
demo:[
{t:'地図は、目じるしの建物に目を付けます',intro:['地図の問題では、音声の前に建物の名前を見ます。','郵便局か、図書館か、博物館かに目を付けます。','赤い矢印のところから、歩き始めます。'],
 one:P.wide(P.map([['郵便局',108,140],['図書館',212,56],['公園',50,56],['博物館',250,140,'#ffd0d0'],['駅',108,196]])),
 a:[['F','Go {straight|まっすぐ} and {turn right|右に曲がる} at the {post office|郵便局！}.'],['F','The {museum|博物館} is {on your left|左側}.']],
 cue:{0:{r:[[160,194],[160,166]]},1:{r:[[160,166],[222,166]]},2:{x:108,y:126,t:'',d:[0,-1],l:24},3:{x:250,y:126,t:'',d:[0,-1],l:24},4:{x:250,y:156,t:'左側',d:[0,1],l:24}},jp:'まっすぐ行って、郵便局で右に曲がってください。博物館は左側にあります。',point:['目じるしの郵便局を見つければ、曲がる場所が分かります。','左か右かは、歩いていく向きで考えます。']},
{t:'グラフは、くらべることばを聞きます',intro:['グラフの問題では、一番多いものと、くらべることばを聞きます。'],one:bar(10,7,4),
 a:[['M','Dogs are {the most|一番} popular.'],['M','Cats are {more popular than|より多い} birds.']],cue:{0:{x:60,y:43,t:'一番',d:[0,-1],l:15},1:{x:112,y:61,t:'多い',d:[0,-1]}},jp:'犬が一番人気です。ネコは鳥より人気があります。',point:[['the most は一番、more than は、くらべて多い、という意味です。','ザ モウストは一番、モア ザンは、くらべて多い、という意味です。']]}],
prac:[
{k:'txt',one:P.low(P.row([['ア',28,34],['郵便局',92,34],['イ',160,34],['公園',228,34],['ウ',292,34],['学校',160,116]])),ch:['ア','イ','ウ'],ans:1,a:[['F','The library is {between|間} the {post office|郵便局} and the {park|公園}.']],look:[{x:92,y:50,t:'',d:[0,1],l:24},{x:228,y:50,t:'',d:[0,1],l:24}],lk:'図書館の場所を答えます。先に、郵便局と公園の場所を見ておきます。',q:'図書館はどこですか。',cue:{1:{x:92,y:50,t:'',d:[0,1],l:24},2:[{x:228,y:50,t:'',d:[0,1],l:24},{x:160,y:50,t:'間はここ',d:[0,1],l:26}]},jp:'図書館は郵便局と公園の間にあります。',tip:'between A and B は「A と B の間に」です。2つの建物の名前を聞き取れば、間の場所が分かります。'},
{k:'pic',pics:[P.sign('LIBRARY',['9:00 - 7:00','Closed: Monday']),P.sign('LIBRARY',['9:00 - 5:00','Closed: Sunday']),P.sign('LIBRARY',['10:00 - 5:00','Closed: Monday']),P.sign('LIBRARY',['9:00 - 5:00','Closed: Monday'])],ans:3,a:[['M','The library is open from {nine|開く} to {five|閉まる}.'],['M','It is closed on {Mondays|休み}.']],look:[{p:0,b:[54,51,92,20]},{p:1,b:[98,73,58,20]}],lk:'開く時刻、閉まる時刻、休みの曜日の3つがちがいます。',cue:{0:{p:3,b:[56,51,38,20]},1:{p:3,b:[106,51,38,20]},2:[{p:3,b:[98,73,58,20]},{p:3,x:127,y:95,t:'休み',d:[0,1],l:16}]},jp:'図書館は9時から5時まで開いています。月曜日は休みです。',tip:'from A to B は「A から B まで」です。数字を2つと曜日を1つ、メモに書きます。「9-5、月×」のように短く書きます。'},
{k:'txt',q:'博物館は ア〜エ のどれですか。',one:P.wide(P.map(M2)),ch:['ア','イ','ウ','エ'],ans:2,a:[['F','Go straight and {turn left|左へ} at the {library|図書館！}.'],['F','You can see the museum {on your right|右側}.']],look:[{x:108,y:178,t:'',d:[0,-1],l:24},{x:212,y:42,t:'',d:[0,-1],l:24}],lk:'郵便局か、図書館かに目を付けます。どちらの角で曲がるかを聞きます。',cue:{0:{r:[[160,194],[160,82],[84,82]]},1:{x:212,y:42,t:'',d:[0,-1],l:24},2:{x:79,y:56,t:'右側',d:[1,0],l:20}},jp:'まっすぐ行って、図書館で左に曲がってください。右側に博物館が見えます。',tip:'図書館は2つ目の角にあります。左に曲がったあと、進む向きの右側は、地図では上になります。分かりにくいときは、地図を回して考えます。'},
{k:'pic',pics:[P.bars([['春',5],['夏',11],['秋',5],['冬',8]]),P.bars([['春',8],['夏',11],['秋',5],['冬',5]]),P.bars([['春',5],['夏',8],['秋',5],['冬',11]]),P.bars([['春',5],['夏',5],['秋',11],['冬',8]])],ans:0,a:[['M','{Summer|夏} is {the most|一番} popular season in our class.'],['M','{Winter|冬} is {more popular than|より多い} spring.']],look:[{p:0,x:92,y:38,t:'一番',d:[0,-1],l:12},{p:1,x:50,y:55,t:'春',d:[0,-1],l:20},{p:1,x:176,y:72,t:'冬',d:[0,-1],l:20}],lk:'一番高い棒を先に見ます。次に、春と冬をくらべます。',cue:{0:{p:0,x:92,y:38,t:'一番',d:[0,-1],l:12},2:{p:0,x:176,y:55,t:'多い',d:[0,-1],l:20}},jp:'わたしたちのクラスでは、夏が一番人気のある季節です。冬は春より人気があります。',tip:'the most popular は「一番人気がある」です。more popular than の前が多いほう、後ろが少ないほうです。'}],
test:{src:'香川県類題（2022年の形式）と、地図・グラフの問題',plays:2,items:[
{k:'pic',src:'香川県類題（2022年の形式）',q:'ユウタの1週間の予定表はどれですか。',pics:[week([['火','バンド'],['水','祖母の家'],['木','バンド'],['金','図書館']]),week([['火','祖母の家'],['水','バンド'],['木','バンド'],['金','休み']]),week([['火','バンド'],['水','祖母の家'],['木','バンド'],['金','休み']]),week([['火','バンド'],['水','バンド'],['木','祖母の家'],['金','休み']])],ans:2,
 a:[['F','Are you busy this week, Yuta?'],['M','Yes. I have band practice on {Tuesday and Thursday|火・木}.'],['F','How about Wednesday?'],['M','I\'ll visit {my grandmother|水} on that day.'],['F','I see. Do you study at the library on Friday?'],['M','{Usually|いつもは}, yes. {But|ここに注意} it is {closed this Friday|金は休館}, so I\'m {free|金は休み}.']],cue:{0:[{p:2,b:[54,42,136,26]},{p:2,x:160,y:55,t:'',d:[1,0],l:24},{p:2,b:[54,94,136,26]},{p:2,x:160,y:107,t:'',d:[1,0],l:24}],1:[{p:2,b:[54,68,136,26]},{p:2,x:160,y:81,t:'',d:[1,0],l:24}],5:[{p:2,b:[54,120,136,26]},{p:2,x:160,y:133,t:'',d:[1,0],l:24}]},jp:'「今週はいそがしいですか、ユウタ。」「はい。火曜と木曜にバンドの練習があります。」「水曜はどうですか。」「その日は祖母をたずねます。」「金曜は図書館で勉強しますか。」「いつもはそうです。でも今週の金曜は閉まっているので、ひまです。」',tip:'Usually（いつもは）が聞こえたら、あとで予定が変わると考えます。But のあとの「金曜は閉まっている」が決め手です。'},
{k:'txt',src:'地図の問題',q:'病院は ア〜エ のどれですか。',one:P.wide(P.map(M3)),ch:['ア','イ','ウ','エ'],ans:0,a:[['M','Excuse me. Where is the hospital?'],['F','Go straight and {turn right|右へ} at the {library|図書館！}.'],['F','It is {on your right|右側}, {next to the bookstore|本屋のとなり}.'],['M','Thank you.']],cue:{0:{r:[[160,194],[160,82],[246,82]]},1:{x:108,y:42,t:'',d:[0,-1],l:24},2:{x:276,y:126,t:'右側',d:[0,1],l:22},3:{x:212,y:126,t:'本屋',d:[0,1],l:22}},jp:'「すみません。病院はどこですか。」「まっすぐ行って、図書館で右に曲がってください。右側の、本屋のとなりです。」「ありがとうございます。」',tip:'目じるしは図書館と本屋の2つです。1回目で曲がる角を決めて、2回目で右側か左側かを確かめます。'},
{k:'pic',src:'グラフの問題',pics:[bar(11,4,7),bar(7,11,4),bar(4,11,7),bar(11,7,4)],ans:1,a:[['F','We asked our class about pets.'],['F','{More|より多い} students have dogs than birds.'],['F','{But|ここに注意} {cats are the most|ネコが一番} popular.']],cue:{0:{p:1,x:60,y:61,t:'多い',d:[0,-1]},2:{p:1,x:112,y:38,t:'一番',d:[0,-1],l:12}},jp:'クラスでペットについて聞きました。鳥より犬をかっている生徒のほうが多いです。でも、ネコが一番人気です。',tip:'最初の文だけで決めると、犬が一番だと思ってしまいます。But のあとの the most を聞いてから決めます。'}]}});

/* ───────── 型4 短い会話 ───────── */
U.push({id:'u4',name:'短い会話と質問',type:'型4',sub:'だれが何をするか',
goal:'会話のあとの質問で、「何を」「だれが」聞かれているかを聞き取ります。',
eye:[['質問の2か所','疑問詞と、だれのことかを聞きます。What will the girl do? なら「何を」「女の子が」です。'],['選択肢','動詞のちがいを先に見ます。'],['変わるところ','but、sorry、How about のあとで予定が変わります。'],['計算','ねだんや時刻は、足し算や引き算が必要なことがあります。'],['ひっかけ','相手がすること、もう終わったことは答えになりません。']],
words:[['How about …?','〜はどうですか'],['Actually','実は'],['Sorry, but …','すみませんが〜'],['I have to go.','行かなければなりません'],['twenty minutes earlier','20分早く'],['Let\'s meet at two.','2時に会いましょう'],['I\'ve already done it.','もうしました'],['Can you …?','〜してくれますか']],
demo:[
{t:'予定が変わるところに気をつけます',intro:['会話では、最初の予定があとで変わることがよくあります。','変わったあとのことが、答えになります。'],ch:['To the library.','To the bookstore.','To school.'],ans:1,
 a:[['M','Hi, Mika. Are you going to the library?'],['F','Yes, {but|変わる合図} it was {closed}. So I\'ll {go to the bookstore|新しい予定}.'],['Q','{Where|場所} will {Mika|だれが} go?']],cue:{2:{c:1,t:'変わったあと'},3:null},jp:'「やあ、ミカ。図書館へ行くのですか。」「はい、でも閉まっていました。だから本屋に行きます。」質問「ミカはどこに行きますか。」',point:['先に聞こえた図書館は、ひっかけです。','最後の質問は、疑問詞と、だれが、の2か所を聞きます。']}],
prac:[
{k:'txt',a:[['M','Let\'s go camping this weekend. I\'ll bring the food.'],['F','Good. Then {I\'ll make some cookies|女の子がする}.'],['Q','{What|何を} will {the girl|だれが} do?']],ch:['[Bring] the food.','[Make] some cookies.','[Buy] a tent.'],ans:1,look:[{c:0,t:'動詞'},{c:1,t:'動詞'}],lk:'動詞のちがいを見ます。だれがするかは、最後の質問で聞きます。',cue:{0:{c:1,t:'女の子'},2:null},jp:'「今週末、キャンプに行きましょう。わたしは食べ物を持っていきます。」「いいですね。では、わたしはクッキーを作ります。」質問「女の子は何をしますか。」',tip:'食べ物を持っていくのは男の子です。質問は the girl なので、女の子のことを答えます。'},
{k:'txt',a:[['F','How much is this notebook?'],['M','It\'s {two hundred yen|1さつ}. But if you buy two, they are {three hundred and fifty yen|2さつ}.'],['F','OK. I\'ll take {two|2さつ買う}.'],['Q','{How much|いくら} will the woman pay?']],ch:['200 yen.','350 yen.','400 yen.'],ans:1,lk:'ねだんの問題です。数字と、いくつ買うかを聞きます。',look:[{c:0,t:'数字'}],cue:{1:{c:1,t:'2さつのねだん'},2:{c:1,t:'2さつなので、これ'}},jp:'「このノートはいくらですか。」「200円です。でも2さつ買うと350円です。」「では2さつください。」質問「女の人はいくらはらいますか。」',tip:'200円を2倍して400円としないようにします。「2さつ買うと350円」という特別なねだんを聞き取ります。'},
{k:'txt',a:[['M','The movie starts at {two thirty|2:30}. Let\'s meet at the station.'],['F','OK. How about {twenty minutes earlier|20分前} than that?'],['M','Sure.'],['Q','{What time|時刻} will they {meet|会う}?']],ch:['At 2:10.','At 2:30.','At 2:50.'],ans:0,lk:'時刻の問題です。足すか引くかを聞き取ります。',cue:{0:{c:1,t:'映画の時刻'},1:{c:0,t:'20分前'}},jp:'「映画は2時30分に始まります。駅で会いましょう。」「はい。それより20分早くはどうですか。」「いいですよ。」質問「2人は何時に会いますか。」',tip:'earlier は「より早く」なので引きます。2時30分の20分前は2時10分です。later なら「よりおそく」なので足します。'},
{k:'txt',a:[['F','Dad, can I play the game now?'],['M','Did you do your homework?'],['F','Yes, I did. But I have to {return this book|すること} to the library {first|先に}.'],['Q','What will the girl do {first|最初に}?']],ch:['Do her homework.','Play the game.','Return the book.'],ans:2,lk:'することが3つあります。順番を聞き取ります。',cue:{0:{c:2,t:'最初にする'}},jp:'「お父さん、今ゲームをしてもいいですか。」「宿題はしましたか。」「はい、しました。でも先にこの本を図書館に返さなければなりません。」質問「女の子は最初に何をしますか。」',tip:'宿題はもう終わっています。first（最初に）の近くにあることが答えになります。'}],
test:{src:'山口県類題（2022年の形式）',plays:2,items:[
{k:'txt',a:[['F','Are you thirsty, Ken? We have orange juice and milk.'],['M','Do you have {apple juice|飲みたい物}?'],['F','Yes. {Here you are|わたす}.'],['Q','{What|何を} will {Ken|だれが} drink?']],ch:['Milk.','Orange juice.','Apple juice.','Water.'],ans:2,cue:{0:{c:2,t:'ケンの注文'}},jp:'「のどがかわきましたか、ケン。オレンジジュースと牛乳があります。」「りんごジュースはありますか。」「はい。どうぞ。」質問「ケンは何を飲みますか。」',tip:'飲み物が3つ出てきます。Here you are. は「はい、どうぞ」なので、ケンがたのんだ物が答えです。'},
{k:'txt',a:[['M','Excuse me. Does {this bus|乗り物} go to the museum?'],['F','No. {Take the number five bus|5番のバス}. It will come soon.'],['M','Thank you. I\'ll {wait here|ここで待つ}.'],['Q','{Where|場所} are they talking?']],ch:['At a bus stop.','At a museum.','At a restaurant.','At home.'],ans:0,cue:{0:{c:0,t:'バスの話'},2:{c:0,t:'待つ場所'}},jp:'「すみません。このバスは博物館に行きますか。」「いいえ。5番のバスに乗ってください。もうすぐ来ます。」「ありがとう。ここで待ちます。」質問「2人はどこで話していますか。」',tip:'場所の名前は直接出てきません。bus と wait here から、バス停だと考えます。museum は行き先です。'},
{k:'txt',a:[['M','You are early today, Emi. Did you come by bike?'],['F','No. It was raining, so {my brother drove me|兄の車} here.'],['Q','{How|方法} did {Emi|だれが} come?']],ch:['By bike.','By car.','By bus.','On foot.'],ans:1,cue:{0:{c:1,t:'drove → 車'}},jp:'「今日は早いですね、エミ。自転車で来たのですか。」「いいえ。雨が降っていたので、兄が車で送ってくれました。」質問「エミはどうやって来ましたか。」',tip:'car という単語は出てきません。drove me は「車で送ってくれた」です。選択肢は、別の言い方に変わっていることがあります。'},
{k:'txt',a:[['F','Mark, can you clean the board?'],['M','I\'ve {already|もう終わった} done that, Ms. Green.'],['F','Thank you. Then, can you {bring some chairs|次の仕事} from the next room?'],['M','Sure.'],['Q','{What|何を} will Mark {do next|次に}?']],ch:['Clean the board.','Open the window.','Bring some chairs.','Go home.'],ans:2,cue:{0:{c:0,t:'終わった'},1:{c:2,t:'次はこれ'}},jp:'「マーク、黒板をきれいにしてくれますか。」「もうしました、グリーン先生。」「ありがとう。では、となりの部屋からいすを持ってきてくれますか。」「はい。」質問「マークは次に何をしますか。」',tip:'already は「もう」で、終わったことを表します。聞かれているのは「次にすること」なので、Then のあとが答えです。'}]}});

/* ───────── 型5 長い話 ───────── */
U.push({id:'u5',name:'長い話と質問',type:'型5',sub:'スピーチ・お知らせ',
goal:'全部を聞き取ろうとせず、質問の答えになるところだけをつかみます。',
eye:[['先に質問','質問が印刷されていれば、疑問詞に丸をつけておきます。'],['答えの順番','答えは、多くの場合、質問の順番に出てきます。'],['順番のことば','First、Next、After that、Last が話の区切りです。'],['理由','so の前、because の後ろが理由になります。'],['聞きのがしたら','考えこまずに、次の質問へ進みます。']],
words:[['last summer','去年の夏'],['at first','最初は'],['after that','そのあと'],['because','なぜなら'],['so','だから'],['for the first time','初めて'],['in the future','将来'],['I learned that …','〜ということを学びました']],
demo:[
{t:'質問を先に読み、答えのところを待ちます',intro:['長い話では、先に質問を読みます。','ここでは、どこへ、なぜ、の2つを待ちながら聞きます。'],
 q:'① Emma はどこへ行きましたか。　② なぜつかれましたか。',a:[['F','Hi, I\'m Emma. Last Sunday, I {went to the mountain|① どこへ} with my family.'],['F','We saw many beautiful flowers.'],['F','I was very tired {because|理由の合図} I {walked for five hours|② なぜ}.'],['F','But I want to go there again.']],jp:'わたしはエマです。先週の日曜日、家族と山へ行きました。美しい花をたくさん見ました。5時間歩いたので、とてもつかれました。でも、また行きたいです。',point:['花の話は、質問の答えではありません。聞きのがしても、だいじょうぶです。',['because の後ろに、理由がありました。','ビコーズの後ろに、理由がありました。']]}],
prac:[
{k:'parts',a:[['M','This is a story about my dog, Coco. Every morning, I walk with Coco {before breakfast|① いつ}.'],['M','One day, Coco stopped near the river. She {found a wallet|② 見つけた物} in the grass.'],['M','I took it to the police station. Later, an old man called me. He said, "{Thank you|③ 気持ち} very much. It was a present from my wife."'],['M','I was happy, and I gave Coco a big piece of meat.']],lk:'質問の When、What、How に注目します。答えはこの順番で出てきます。',
 parts:[{q:'[When] do they walk?',ch:['Before breakfast.','After school.','After dinner.'],ans:0,tip:'最初のほうに before breakfast（朝ごはんの前に）とあります。Every morning も手がかりです。'},{q:'[What] did Coco find?',ch:['A ball.','A wallet.','Some meat.'],ans:1,tip:'found は find（見つける）の前の形です。質問の find と同じ意味の found を待ちます。meat はあとでもらった物です。'},{q:'[How] did the old man feel?',ch:['Angry.','Sad.','Happy.'],ans:2,tip:'おじいさんは Thank you very much. と言っています。お礼のことばから、うれしい気持ちだと分かります。'}],
 jp:'これはわたしの犬、ココの話です。毎朝、朝ごはんの前にココと散歩します。ある日、ココは川の近くで止まりました。草の中でさいふを見つけたのです。わたしはそれを警察署に届けました。あとで、おじいさんが電話をくれました。「どうもありがとう。あれは妻からのプレゼントでした。」と言いました。わたしはうれしくなり、ココに大きな肉をあげました。'},
{k:'parts',a:[['F','Welcome to Green Zoo! Today, we {close at four|① 何時} because it is a holiday.'],['F','At eleven, you can {give food to the birds|② 11時}. Please come to the bird house.'],['F','We have a baby lion now. You can see her, but {please don\'t take pictures|③ しない}. She is still small and sleeps a lot.'],['F','Have a nice day!']],lk:'お知らせの放送です。時刻、できること、してはいけないことを聞きます。',
 parts:[{q:'What time does the zoo [close] today?',ch:['At 11:00.','At 4:00.','At 5:00.'],ans:1,tip:'close at four と言っています。11時は、鳥にえさをあげる時刻です。'},{q:'What can people do [at eleven]?',ch:['Give food to the birds.','See a movie.','Play with the lion.'],ans:0,tip:'質問の at eleven が聞こえたら、すぐあとが答えです。'},{q:'What should people [not] do?',ch:['See the baby lion.','Take pictures of the lion.','Eat lunch.'],ans:1,tip:'please don\'t のあとが「してはいけないこと」です。見ることはできます。'}],
 jp:'グリーン動物園へようこそ。今日は祝日なので、4時に閉まります。11時に、鳥にえさをあげることができます。鳥の家に来てください。今、ライオンの赤ちゃんがいます。見ることはできますが、写真はとらないでください。まだ小さくて、よくねむります。よい1日を。'}],
test:{src:'和歌山県類題（2022年の形式）',plays:2,items:[
{k:'parts',lk:'スピーチのあとに、質問が5つ読まれます。選択肢を先に読んでおきます。',
 a:[['M','Hello, I\'m Takumi. Last summer, I stayed at {my uncle\'s farm|① どこに} for {one week|② 長さ}.'],['M','Every day, I got up at five and {picked tomatoes|③ 仕事} with him. At first, it was hard because it was very hot.'],['M','One day, my uncle and I took the tomatoes to a market. A little girl ate one and said, "{It\'s so sweet|④ うれしい理由}!" I was very happy to hear that.'],['M','I learned that growing food is hard but wonderful. In the future, I want to {have my own farm|⑤ 将来}.'],['Q','Question one. {Where} did Takumi stay?'],['Q','Question two. {How long} did he stay there?'],['Q','Question three. {What} did he do every day?'],['Q','Question four. {Why} was he happy at the market?'],['Q','Question five. What does he want to do {in the future}?']],
 parts:[{h:'Where did Takumi stay?',ch:['At a hotel.','At his uncle\'s farm.','At his school.','At a market.'],ans:1,tip:'Where なので場所です。stayed at のすぐあとに出てきます。market は、あとで行った場所です。'},{h:'How long did he stay there?',ch:['For one day.','For five days.','For one week.','For one month.'],ans:2,tip:'How long なので長さです。for one week と言っています。five は起きた時刻の数字です。'},{h:'What did he do every day?',ch:['He picked tomatoes.','He cooked dinner.','He sold flowers.','He studied English.'],ans:0,tip:'質問の every day が、話の Every day と同じです。そのすぐあとが答えです。'},{h:'Why was he happy at the market?',ch:['Because he bought a tomato.','Because it was very hot.','Because he met his friend.','Because a girl liked the tomato.'],ans:3,tip:'女の子が It\'s so sweet! と言ったことがうれしかったのです。選択肢では「トマトを気に入った」という言い方に変わっています。'},{h:'What does he want to do in the future?',ch:['Go to the market.','Have a farm.','Be a teacher.','Live in a big city.'],ans:1,tip:'In the future のあとに答えがあります。将来の夢は、話の最後に出てくることが多いです。'}],
 jp:'こんにちは、タクミです。去年の夏、おじの農場に1週間とまりました。毎日5時に起きて、おじとトマトをつみました。最初は、とても暑くて大変でした。ある日、おじとわたしはトマトを市場に持っていきました。小さな女の子が1つ食べて、「とてもあまい。」と言いました。それを聞いて、とてもうれしかったです。食べ物を育てることは大変ですが、すばらしいと学びました。将来は自分の農場を持ちたいです。'}]}});

/* ───────── 型6 メモ ───────── */
U.push({id:'u6',name:'メモの穴うめ',type:'型6',sub:'空所の前後を見て聞く',
goal:'空所に入るのが、曜日か、数字か、物かを先に決めてから聞きます。',
eye:[['空所の種類','Day なら曜日、Time なら時刻、Place なら場所、Bring なら持ち物です。'],['空所の前','空所のすぐ前のことばが聞こえたら、次が答えです。'],['1回目','カタカナや頭の文字だけを、すばやく書きます。'],['2回目','つづりを直します。'],['s の確認','2つ以上の物ならば、s がついているかを確かめます。']],
words:[['Monday','月曜日'],['Wednesday','水曜日'],['Saturday','土曜日'],['half past eight','8時半'],['quarter past eight','8時15分'],['a hat','ぼうし'],['lunch','昼ごはん'],['bring','持ってくる']],
demo:[
{t:'空所に何が入るかを、先に決めます',intro:['メモの空所を先に見ます。','ここは場所、ここは時刻、と決めてから聞きます。'],memo:'English Club\nPlace: room （①）\nTime: （②）',
 a:[['F','We will have the English club in {room three|① 部屋の番号}.'],['F','It starts {at four|② 時刻} o\'clock.']],jp:'英語クラブは3番の部屋で行います。4時に始まります。',point:['部屋ということばの、すぐあとが答えでした。',['① は 3、② は 4時です。','1番は、さん、2番は、よじです。']]}],
prac:[
{k:'parts',memo:'Lisa と出かける日\nDay:（①）\nMeet at: the （②）\nTime:（③）\nBring: a （④）',lk:'曜日、場所、時刻、持ち物の順番に聞きます。',
 a:[['F','Hi, this is Lisa. Let\'s go to the beach {this Saturday|① 曜日}.'],['F','Let\'s meet {at the station|② 場所} {at ten|③ 時刻}.'],['F','It will be hot, so please {bring a hat|④ 持ち物}. Bye!']],
 parts:[{q:'① Day',ch:['Saturday','Sunday','Monday'],ans:0,tip:'Saturday と Sunday は、最初の音が似ています。サタデー、サンデーと、2つ目の音で聞き分けます。'},{q:'② Meet at',ch:['beach','station','school'],ans:1,tip:'beach は行き先です。meet at のすぐあとの station が、会う場所です。'},{q:'③ Time',ch:['2:00','10:00','12:00'],ans:1,tip:'at ten と言っています。at のあとに時刻が来ます。'},{q:'④ Bring',ch:['hat','bag','ball'],ans:0,tip:'bring a のすぐあとが持ち物です。'}],
 jp:'もしもし、リサです。今週の土曜日に海に行きましょう。10時に駅で会いましょう。暑くなるので、ぼうしを持ってきてください。さようなら。'},
{k:'parts',memo:'School Trip\nGo to: the （①）\nHow: by （②）\nLeave school at: （③）\nBring: （④）',lk:'行き先、乗り物、出発の時刻、持ち物を聞きます。',
 a:[['M','Listen, everyone. Tomorrow, we will {visit the city museum|① 行き先}.'],['M','We will go there {by bus|② 乗り物}. School starts at eight, and we will {leave at eight fifteen|③ 出発}.'],['M','There is no restaurant there, so {bring your lunch|④ 持ち物}.']],
 parts:[{q:'① Go to',ch:['museum','library','restaurant'],ans:0,tip:'visit（おとずれる）のあとが行き先です。restaurant は「ない」と言っています。'},{q:'② by',ch:['train','bike','bus'],ans:2,tip:'by のすぐあとが乗り物です。'},{q:'③ Leave at',ch:['8:00','8:15','8:50'],ans:1,tip:'8時は学校が始まる時刻です。leave（出発する）のあとの eight fifteen が答えです。fifteen（15）と fifty（50）は、後ろをのばすかどうかで聞き分けます。'},{q:'④ Bring',ch:['lunch','money','camera'],ans:0,tip:'bring your のすぐあとが持ち物です。'}],
 jp:'みなさん、聞いてください。明日は市の博物館へ行きます。バスで行きます。学校は8時に始まり、8時15分に出発します。レストランがないので、昼ごはんを持ってきてください。'}],
test:{src:'栃木県類題（2022年の形式）',plays:2,items:[
{k:'parts',q:'Ken が Baker 先生にインタビューをしています。メモの空所に、英語を1語ずつ書きましょう。',memo:'About Ms. Baker\'s Town\n・There is a big （①） near her house.\n・People eat a lot of （②）.\n・The （③） is 200 years old.',lk:'空所の前を見ます。a big のあと、eat a lot of のあと、The のあとに入る物を聞きます。',
 a:[['M','Ms. Baker, please tell me about your town.'],['F','Sure. My house is near {a big lake|① 大きな何？}. In winter, we can skate on it.'],['M','That sounds fun! What do people eat in your town?'],['F','We {eat a lot of fish|② 何を食べる？}. My favorite food is fish soup.'],['M','What do people visit there?'],['F','They visit {the old bridge|③ 古い何？}. It is {two hundred years old|200年}.']],
 parts:[{ty:'in',q:'①',ans:['lake'],tip:'メモの a big と同じことばが、放送にも出てきます。そのすぐあとの lake（湖）が答えです。'},{ty:'in',q:'②',ans:['fish'],tip:'eat a lot of のすぐあとです。fish（魚）は、ふつう s をつけません。'},{ty:'in',q:'③',ans:['bridge'],tip:'200 years old が先に見えているので、古い物の名前を待ちます。bridge（橋）は d を忘れないようにします。'}],
 jp:'「ベイカー先生、先生の町について教えてください。」「はい。わたしの家は大きな湖の近くにあります。冬は、そこでスケートができます。」「楽しそうですね。町の人は何を食べますか。」「魚をたくさん食べます。わたしの好きな食べ物は魚のスープです。」「人々はどこをおとずれますか。」「古い橋をおとずれます。200年前の橋です。」'}]}});

/* ───────── 型8 変わり型 ───────── */
const S8={dog:B+P.run('boy',76,138)+P.dog(146,140),rain:'<rect width="200" height="150" fill="#dbe4ee"/>'+P.rain(44,34)+P.rain(160,38)+P.stand('boy',100,144,0)+P.umb(118,74,.95),book:R+P.chair(100,138)+P.sit('boy',100,104)+P.book(100,90),guitar:R+P.chair(100,138)+P.sit('boy',100,104)+P.guitar(100,94)};
U.push({id:'u8',name:'ならべかえ・正誤',type:'型8（変わり型）',sub:'順番・正しいか・合わないもの',
goal:'順番のことばと、「合わないもの」という指示に気をつけます。',
eye:[['順番のことば','First、Then、After that、Finally に合わせて、絵に番号を書きます。'],['Before that','「その前に」なので、順番が入れかわります。'],['正誤','1文ごとに、○か×をすぐ書きます。'],['合わないもの','「ない」に線を引きます。聞こえたものを消していきます。']],
words:[['first','最初に'],['then','それから'],['before that','その前に'],['after that','そのあと'],['finally','最後に'],['before lunch','昼ごはんの前に'],['after dinner','夕ごはんのあとに'],['in the evening','夕方に']],
demo:[
{t:'Before that で、順番が入れかわります',intro:['話に出てきた順番と、本当にした順番は、ちがうことがあります。',['Before that は、その前に、という意味です。','ビフォア ザットは、その前に、という意味です。']],pics:[S8.book,S8.dog],
 a:[['M','I {read a book|2番目} in the morning.'],['M','{Before that|その前に！}, I {ran with my dog|1番目}.']],cue:{0:{p:0,x:117,y:92,t:'本',d:[1,0]},2:{p:1,x:140,y:116,t:'先'}},jp:'午前中に本を読みました。その前に、犬と走りました。',point:['先に聞こえたのは本ですが、先にしたのは、犬と走ることです。','正しい順番は、イ、ア、になります。']}],
prac:[
{k:'order',q:'した順番に、絵をタップしましょう。',pics:[S8.guitar,S8.dog,S8.book],ans:[1,0,2],a:[['M','Yesterday, I {ran with my dog|1} first.'],['M','{Then|それから}, I {played the guitar|2}.'],['M','{After dinner|夕食のあと}, I {read a book|3}.']],look:[{p:0,x:140,y:78,t:'ギター'},{p:1,x:150,y:112,t:'犬'},{p:2,x:117,y:92,t:'本',d:[1,0]}],lk:'それぞれの絵を、英語の動詞で言えるようにしておきます。play、run、read です。',cue:{0:{p:1,x:146,y:112,t:'1番'},2:{p:0,x:140,y:78,t:'2番'},4:{p:2,x:117,y:92,t:'3番',d:[1,0]}},jp:'きのう、最初に犬と走りました。それからギターをひきました。夕ごはんのあとに本を読みました。',tip:'first、Then、After dinner が順番の合図です。聞きながら、絵に1、2、3と番号を書きます。'},
{k:'parts',one:P.sign('GREEN BOOKS',['10:00 - 7:00','Closed: Tuesday','Near the station']),q:'看板に合っていれば「正しい」、ちがっていれば「正しくない」をえらびましょう。',lk:'看板の時刻、休みの曜日、場所を先に見ておきます。',look:[{b:[52,51,96,20]},{b:[96,73,62,20]},{b:[38,95,124,20]}],
 a:[['Q','Number one. The shop opens at {ten|開く時刻}.'],['Q','Number two. The shop is closed on {Thursday|休みの曜日}.'],['Q','Number three. The shop is {near the station|場所}.']],cue:{0:{b:[52,51,46,20]},1:{b:[96,73,62,20]},2:{b:[38,95,124,20]}},
 parts:[{q:'1',ch:['正しい','正しくない'],ans:0,tip:'看板に 10:00 とあるので、正しいです。'},{q:'2',ch:['正しい','正しくない'],ans:1,tip:'看板は Tuesday（火曜）です。放送は Thursday（木曜）なので、正しくありません。この2つは音が似ているので、とくに注意します。'},{q:'3',ch:['正しい','正しくない'],ans:0,tip:'Near the station とあるので、正しいです。'}],jp:'1 その店は10時に開きます。　2 その店は木曜日が休みです。　3 その店は駅の近くにあります。'},
{k:'txt',q:'キャンプで、ユキが「しなかったこと」はどれですか。',ch:['山に登ったこと','歌を歌ったこと','魚を食べたこと','川で泳いだこと'],ans:2,lk:'「しなかったこと」に線を引きます。聞こえたものを消して、残ったものを答えます。',look:[{c:0,t:'聞こえたら消す'}],
 a:[['F','I\'m Yuki. I went camping with my friends.'],['F','We {climbed a mountain|消す} in the morning. After lunch, we {swam in the river|消す}.'],['F','We wanted to eat fish, {but|ここに注意} we {couldn\'t catch any|魚はなし}. So we ate curry.'],['F','At night, we {sang songs|消す} together.']],cue:{0:{c:0,t:'した'},1:{c:3,t:'した'},3:{c:2,t:'しなかった'},4:{c:1,t:'した'}},jp:'ユキです。友達とキャンプに行きました。午前中に山に登りました。昼ごはんのあと、川で泳ぎました。魚を食べたかったのですが、1ぴきもつれませんでした。だからカレーを食べました。夜は、みんなで歌を歌いました。',tip:'fish が聞こえただけで「食べた」と決めないようにします。but のあとの couldn\'t（できなかった）が決め手です。'}],
test:{src:'宮崎県類題（2022年の形式）',plays:1,items:[
{k:'order',q:'ケンがした順番に、絵をタップしましょう。放送は1回だけです。',pics:[S8.rain,S8.book,S8.guitar,S8.dog],ans:[3,0,1,2],lk:'1回だけの放送です。絵を英語の動詞で言えるようにしてから聞きます。',
 a:[['M','Hi, I\'m Ken. Today, I got up early and {ran with my dog|1}.'],['M','After breakfast, I walked to the library. {It started to rain|2}, so I used my umbrella.'],['M','At the library, I {read a book|3} about music.'],['M','After I came home, I {played the guitar|4} for my family.']],cue:{0:{p:3,x:146,y:112,t:'1番'},1:{p:0,x:118,y:48,t:'2番'},2:{p:1,x:117,y:92,t:'3番',d:[1,0]},3:{p:2,x:140,y:78,t:'4番'}},jp:'こんにちは、ケンです。今日は早く起きて、犬と走りました。朝ごはんのあと、図書館へ歩いていきました。雨が降りだしたので、かさを使いました。図書館では音楽の本を読みました。家に帰ってから、家族のためにギターをひきました。',tip:'1回だけの放送では、聞きながら番号を書きます。music（音楽）が先に出てきますが、そのときは本を読んでいます。動詞を聞いて決めます。'}]}});

/* ───────── 型7 自分の答え ───────── */
const CK=['主語（I など）と動詞がありますか。','質問に合う答えになっていますか。','大文字で始まり、最後にピリオドがありますか。'];
U.push({id:'u7',name:'自分の答えを書く',type:'型7',sub:'最後の質問に英語で答える',
goal:'最後の質問を聞き取り、質問の動詞を使って短い文で答えます。',
eye:[['最後の質問','最後の1文だけは必ず聞き取ります。'],['質問の動詞','What do you like …? なら、答えも I like … で始めます。'],['2文の型','答えの1文と、理由の1文を書きます。'],['知っている単語','むずかしい単語は使いません。正しく書ける単語をえらびます。'],['見直し','主語、動詞、大文字、ピリオドを確かめます。']],
words:[['I like …','わたしは〜が好きです'],['I want to …','わたしは〜したいです'],['because','なぜなら'],['It is fun.','それは楽しいです'],['I usually …','わたしはふだん〜します'],['listen to music','音楽を聞く'],['go to bed early','早くねる'],['with my family','家族といっしょに']],
demo:[
{t:'質問の動詞を、答えに使います',intro:['最後の質問を聞き取ります。','質問の中の動詞を、そのまま答えの文に使います。'],
 a:[['F','I like cats. {What animal|何を} do you {like|動詞を使う}?'],['M','I {like|同じ動詞} dogs. They are {cute|理由}.']],jp:'「わたしはネコが好きです。あなたはどんな動物が好きですか。」「わたしは犬が好きです。かわいいからです。」',point:['答えの1文と、理由の1文で、2文になりました。','短くても、正しい文ならば点になります。']}],
prac:[
{k:'own',q:'最後の質問に、英語で答えましょう。',lk:'最後の1文に集中します。',a:[['F','I like winter because I can enjoy skiing.'],['F','{Which season|どの季節} do {you like|動詞は like}? And {why|理由も}?']],start:'I like ',ex:['I like summer because I can swim in the sea.','I like spring. I can see beautiful flowers.'],ck:CK,jp:'わたしはスキーを楽しめるので、冬が好きです。あなたはどの季節が好きですか。それはなぜですか。',tip:'I like 季節 because 理由. の形で書けます。because が書きにくいときは、2つの文に分けます。'},
{k:'own',q:'最後の質問に、英語で答えましょう。',lk:'今のことか、これからのことかを聞きます。',a:[['M','This weekend, I want to play tennis with my friends.'],['M','{What|何を} do you {want to do|want to を使う} {this weekend|今週末}?']],start:'I want to ',ex:['I want to watch a movie with my sister.','I want to sleep at home. I am tired.'],ck:CK,jp:'今週末、わたしは友達とテニスをしたいです。あなたは今週末、何をしたいですか。',tip:'want to のあとは、動詞のもとの形を書きます。I want to play. のように、s や ed はつけません。'}],
test:{src:'青森県類題（2022年の形式）',plays:2,items:[
{k:'own',q:'先生の話を聞いて、最後の質問に英語で答えましょう。',lk:'長い話でも、答えるのは最後の質問だけです。',a:[['F','Hello, everyone. Last week, I was very busy, and I was tired every day.'],['F','When I am tired, I take a long bath and go to bed early. Then I feel better in the morning.'],['F','{What|何を} do you {do|すること} when you are {tired|つかれたとき}?']],start:'',ex:['I listen to music.','I eat sweet food and go to bed early.','I play with my cat. She makes me happy.'],ck:CK,jp:'みなさん、こんにちは。先週わたしはとてもいそがしくて、毎日つかれていました。つかれたときは、ゆっくりおふろに入って、早くねます。すると、朝には元気になります。あなたは、つかれたときに何をしますか。',tip:'What do you do? は「何をしますか」です。I のあとに動詞を書けば答えになります。I listen to music. のように、3語か4語の文でも答えられます。'}]}});
return U})(typeof module!=='undefined'?require('./pics.js'):P);
if(typeof module!=='undefined')module.exports=D;
