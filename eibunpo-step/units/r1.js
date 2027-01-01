// くわしい説明（中1）。1段＝1つの 文字列。 # 見出し / 1) 手順 / = ブロック // 訳 / ~ 例文 // 訳 / x まちがい // わけ / | 表 | 表 | / ほかは 説明文
Object.assign(READ,{
s1:[`# 「わたしは ミカです」を 英語に してみよう
日本語を「わたしは」「ミカ」「です」の 3つに 分けます。これを 英語に かえて、英語の 順番に ならべます。
1) 「わたしは」を 英語に します。I です。
2) 「です」を すぐ 後ろに 置きます。I の ときの「です」は am です。
3) 最後に「ミカ」を 置きます。
= I:s|am:b|Mika.:n // わたしは ミカです。
日本語は「わたしは、ミカ、です」の 順番です。英語は「わたしは、です、ミカ」の 順番です。「です」の 場所が ちがいます。ここが いちばん 大事です。
# am は どんな ことば？
am は、左と 右が 同じだと 知らせる ことばです。算数の イコールの しるしと 同じ 働きです。
~ I am Ken. // わたしは ケンです。（わたし ＝ ケン）
~ I am busy. // わたしは いそがしいです。（わたし ＝ いそがしい）
x I Mika. // 「です」が ありません。日本語の「です」を わすれずに am に します。
x I Mika am. // 日本語の 順番の ままです。am は I の すぐ 後ろです。`,
`# 「生徒です」と 言うとき
名前では なく「生徒」「先生」「料理人」のような 仕事や 立場を 言うときは、その ことばの 前に a を 置きます。
= I:s|am:b|a student.:n // わたしは 生徒です。
# a は どんな ときに つける？
生徒は 世の中に たくさん います。その 中の 1人だから、「1人の」という 意味の a を つけます。
ケンや ミカは 名前です。「1人の ケン」とは 言わないので、a は つけません。
| a を つける | a student（生徒）・a teacher（先生）・a cook（料理人） |
| a を つけない | Ken・Mika・Ms. Sato（人の 名前） |
日本語では「わたしは 1人の 生徒です」とは 言いません。だから a は わすれやすいです。「生徒」と 書いたら、前に a が あるか 見直しましょう。
x I am student. // a が ありません。I am a student. が 正しいです。
x I am a Ken. // 名前に a は つけません。`,
`# 「〜の 出身です」と 言うとき
from は「〜から」という 意味です。「わたしは 日本から 来た 人です」と 考えて、I am の 後ろに from と 場所を 置きます。
1) 「わたしは 〜です」は、I am と 書きます。
2) 「日本から」は、from Japan と 書きます。日本語と 反対に、from が 先で、場所が 後です。
= I:s|am:b|from Japan.:p // わたしは 日本の 出身です。
~ I am from Osaka. // わたしは 大阪の 出身です。
~ You are from Canada. // あなたは カナダの 出身です。
国や 町の 名前は、大文字で 始めます。Japan の J、Osaka の O です。
x I from Japan. // from は「から」です。「です」の am が 別に 必要です。
x I am Japan. // 「わたし ＝ 日本」に なって しまいます。from を 入れます。`,
`# 「あなたは 〜です」と 言うとき
「あなたは」は You です。You の ときの「です」は、am では なく are です。意味は am と 同じで、相手に 合わせて 形が かわるだけです。
| わたしは 〜です | I am 〜. |
| あなたは 〜です | You are 〜. |
= You:s|are:b|a teacher.:n // あなたは 先生です。
# am か are か、まよったら
1) 「だれが」を 見ます。
2) I の ときは am を 使います。You の ときは are を 使います。
3) その 後ろに、名前・仕事・出身を 続けます。
~ You are Emma. // あなたは エマです。
~ You are a good singer. // あなたは 上手な 歌手です。
x You am a teacher. // You の ときは are です。
# 短く する 言い方
話すときは、2つの ことばを くっつけて 短く します。I am は I'm、You are は You're です。上の 小さい 点は「文字を 1つ 省きました」という しるしです。意味は 同じです。
~ I'm from Nara. // わたしは 奈良の 出身です。`],
s2:[`# 「〜では ありません」の 作り方
いきなり 作ろうと しないで、まず「〜です」の 文を 作ります。そこに not を 1つ 足すだけです。
1) まず「わたしは 看護師です」を 作ります。I am a nurse. に なります。
2) am の すぐ 後ろに not を 入れます。
= I:s|am not:t|a nurse.:n // わたしは 看護師では ありません。
not は「〜では ない」という 意味です。not の 後ろは、もとの 文と 何も かわりません。a も そのまま 残します。
~ You are not late. // あなたは おくれて いません。
x I not am a nurse. // not は am の 後ろです。
x I not a nurse. // am が 消えて います。am は 残します。
# 短い 形
| I am not | I'm not |
| You are not | You aren't（You're not） |
am not だけは、くっつけた 短い 形が ありません。I amn't とは 言わないので、I'm not と おぼえます。`,
`# 「〜ですか」の 作り方
日本語は、最後に「か」を つければ 質問に なります。英語には「か」が ありません。その かわり、順番を 入れかえて 質問だと 知らせます。
1) まず ふつうの 文を 作ります。You are busy. に なります。
2) are を いちばん 前に 出します。
3) 最後を「？」に します。
= You:s|are:b|busy.:a // あなたは いそがしいです。
= Are:b|you:s|busy?:a // あなたは いそがしいですか。
動いたのは are だけです。ほかの ことばは そのまま です。文の 最初に なった Are は 大文字、まん中に なった you は 小文字に かえます。
~ Are you a student? // あなたは 生徒ですか。
~ Are you from Hokkaido? // あなたは 北海道の 出身ですか。
読むときは、最後を 少し 上げます。
x You are busy? // 書くときは Are を 前に 出します。
x Are busy you? // Are の すぐ 後ろは you です。`,
`# 答える ときは「わたしは」に かわる
「あなたは いそがしいですか」と 聞かれたら、答えるのは「わたし」です。だから、答えは you では なく I で 始めます。
| はい、そうです | Yes, I am. |
| いいえ、ちがいます | No, I am not.（No, I'm not.） |
# 答え方の 手順
1) 「はい」なら Yes、「いいえ」なら No と 書きます。その 後ろに コンマを 書きます。
2) 「わたしは」の I を 置きます。
3) はいなら am、いいえなら am not を 置きます。
= Are:b|you:s|a nurse?:n // あなたは 看護師ですか。
= No,:x|I'm:s|not.:t // いいえ、ちがいます。
答えた 後に、もう 1つ 文を 足すと、よく 伝わります。
~ No, I'm not. I'm a doctor. // いいえ、ちがいます。わたしは 医者です。
x Yes, you are. // 自分の ことを 答えるので、I am です。
x Yes, I'm. // Yes の 答えは 短く できません。Yes, I am. と 言います。`],
s3:[`# 近くの ものを 紹介する
手で さわれるくらい 近くに ある ものを 指して「これは」と 言うときは This を 使います。this の ときの「です」は is です。
1) 「これは」は、This と 書きます。
2) 「です」は、is と 書きます。
3) 「1本の ペン」は、a pen と 書きます。
= This:s|is:b|a pen.:n // これは ペンです。
# 人を 紹介するとき
となりに いる 人を 紹介するときも This を 使います。日本語では「こちらは」と 言いますが、英語では 同じ This です。
~ This is Yuta. // こちらは ユウタです。
~ This is my friend. // こちらは わたしの 友だちです。
x This a pen. // is が ありません。
x This am a pen. // am は I の ときだけです。This の ときは is です。`,
`# 遠くの ものを 言う
手が とどかない、少し はなれた ものには That を 使います。日本語の「あれは」「それは」です。「です」は this と 同じ is です。
= That:s|is:b|a school.:n // あれは 学校です。
| 近い | This is 〜.（これは 〜です） |
| 遠い | That is 〜.（あれは 〜です） |
~ That is a park. // あれは 公園です。
# 短い 形
That is は That's と 短く できます。でも、This is を 短く した 書き方は ありません。
~ That's my house. // あれは わたしの 家です。
x This's a pen. // This is は 短く しません。`,
`# an は どうして あるの？
a の 後ろに「アップル」のような アの 音が 来ると、「ア・アップル」と なって 言いにくいです。そこで、間に n を 入れて an に します。意味は a と まったく 同じです。
# どちらを 使うか 決める 手順
1) a の すぐ 後ろの ことばを 声に 出します。
2) 最初の 音が「アイウエオ」に 近ければ、an を つけます。
3) そうで なければ、a を つけます。
| a | a book・a cat・a pen |
| an | an apple・an egg・an orange・an umbrella |
見るのは「すぐ 後ろの ことば」です。古い 本なら、すぐ 後ろは book では なく old なので、an に なります。
~ This is an egg. // これは 卵です。
~ That is an old book. // あれは 古い 本です。
x This is a apple. // apple は アの 音で 始まるので an です。
x This is an new book. // new は ニの 音なので a です。`,
`# 「わたしの」「あなたの」
「わたしの」は my、「あなたの」は your です。日本語と 同じで、ものの 前に 置きます。
= This:s|is:b|my bag.:n // これは わたしの かばんです。
= That:s|is:b|your bag.:n // あれは あなたの かばんです。
# my と a は いっしょに 使わない
my bag と 言えば、だれの かばんか もう 決まって います。「どれか 1つの」という 意味の a は、いらなく なります。
| どれか 1つの かばん | a bag |
| わたしの かばん | my bag |
~ My name is Mika. // わたしの 名前は ミカです。
~ Your pen is new. // あなたの ペンは 新しいです。
x This is a my bag. // a と my は どちらか 1つだけです。
x This is I bag. // 「わたしの」は I では なく my です。`],
s4:[`# 「これは 〜では ありません」
作り方は、I am not 〜. と 同じです。「です」の 後ろに not を 足します。this や that の「です」は is なので、is not に なります。
1) This is a pen. を 作ります。
2) is の 後ろに not を 入れます。
= This:s|is not:t|a pen.:n // これは ペンでは ありません。
| is not | isn't |
| are not | aren't |
~ That isn't my bag. // あれは わたしの かばんでは ありません。
「〜では ない」と 言った 後に、正しい ものを 続けると、よく 分かります。
~ This isn't a pen. It's a pencil. // これは ペンでは ありません。えん筆です。
x This not is a pen. // not は is の 後ろです。`,
`# 「これは 〜ですか」
Are you 〜? と 同じ 考え方です。「です」の is を いちばん 前に 出して、最後に「？」を つけます。
= This:s|is:b|your pen.:n // これは あなたの ペンです。
= Is:b|this:s|your pen?:n // これは あなたの ペンですか。
| You are 〜. → | Are you 〜? |
| This is 〜. → | Is this 〜? |
| That is 〜. → | Is that 〜? |
どの 文でも、「です」に あたる ことばを 前に 出すだけです。やり方は 1つです。
~ Is that a hospital? // あれは 病院ですか。
~ Is this an orange? // これは オレンジですか。
x This is your pen? // is を 前に 出します。
x Are this your pen? // this の「です」は is です。`,
`# 答えは it で 始める
「これは レモンですか」と 聞かれて、答える ときは「それは」と 言います。「それは」が it です。this や that を もう 一度 くり返す 必要は ありません。
| はい、そうです | Yes, it is. |
| いいえ、ちがいます | No, it is not.（No, it isn't.） |
1) 「はい」なら Yes、「いいえ」なら No と 書きます。
2) it を 置きます。
3) is か isn't を 置きます。
= Is:b|that:s|a dog?:n // あれは 犬ですか。
= No,:x|it:s|isn't.:t // いいえ、ちがいます。
~ It's a cat. // それは ネコです。
聞く 人の this・that は、どちらも 答えでは it に なる、と おぼえれば だいじょうぶです。
x Yes, this is. // 答えは it です。
x Yes, it's. // Yes の 答えは 短く しません。Yes, it is. です。`],
s5:[`# 分からない ものを 聞く
「これは 本です」の「本」が 分からない とき、その 場所に「何」を 入れて 聞きます。「何」は What です。
1) もとの 文は This is a book. です。
2) 「本」が 分からないので、What に かえます。
3) 聞きたい What を いちばん 前に 出します。
4) 質問なので、is を this の 前に 出します。
= What:q|is:b|this?:s // これは 何ですか。
What の 後ろは、is this に なります。「Is this 〜?」と 同じ 順番です。
~ What is that? // あれは 何ですか。
~ What's that? // あれは 何ですか。（What is を 短くした 形）
x What this is? // is が this の 前に 来ます。
x This is what? // ふつうに 聞くときは、What を 最初に 出します。`,
`# 聞かれた ものを 答える
「何ですか」と 聞かれて「はい」と 答える 人は いません。だから、What の 質問には Yes も No も 使いません。「それは 〜です」と、ものの 名前を 答えます。
1) 「それは」は、It と 書きます。
2) 「です」は、is と 書きます。
3) ものの 名前を 置きます。1つの ものなら a か an を つけます。
= What:q|is:b|this?:s // これは 何ですか。
= It:s|is:b|a clock.:n // それは 時計です。
~ It's an umbrella. // それは かさです。
| Is this 〜? と 聞かれたら | Yes か No で 答える |
| What is this? と 聞かれたら | It is 〜. で 答える |
x Yes, it is a clock. // What の 質問に Yes は 使いません。
x It is clock. // 1つの ものなので a が 必要です。`,
`# 2つの 中から えらんで もらう
「お茶ですか、それとも コーヒーですか」のように、2つを ならべて 聞くときは、間に or を 置きます。or は「または」「それとも」です。
1) Is this tea? を 作ります。
2) 後ろに or coffee を 足します。
= Is:b|this:s|tea or coffee?:n // これは お茶ですか、それとも コーヒーですか。
# 答え方
どちらかを えらんで ほしいのですから、「はい」では 答えに なりません。えらんだ ほうを 言います。
~ It's coffee. // コーヒーです。
~ Are you a teacher or a student? // あなたは 先生ですか、それとも 生徒ですか。
~ I'm a student. // 生徒です。
読むときは、1つ目の 後で 上げて、2つ目の 後で 下げます。
x Yes, it is. // どちらなのか 分かりません。It's coffee. のように 答えます。`],
s6:[`# 「新しい 本」と 言うとき
「新しい」「大きい」「古い」のように、ものの 様子を 表す ことばを、ものの 前に 置きます。「新しい 本」なら new book で、日本語と 同じ 順番です。
気をつけるのは a の 場所です。a は いちばん 前に 置きます。
1) a を 置きます。
2) 様子の ことば new を 置きます。
3) もの book を 置きます。
= This:s|is:b|a new book.:n // これは 新しい 本です。
| a ＋ もの | a book（本） |
| a ＋ 様子 ＋ もの | a new book（新しい 本） |
# very を 足す
「とても」は very です。様子の ことばの 前に 置きます。
~ That is a very big dog. // あれは とても 大きい 犬です。
a の すぐ 後ろが old に なったら、an に かえます。
~ This is an old house. // これは 古い 家です。
x This is new a book. // a は new の 前です。`,
`# 「この 本は 新しいです」と 言うとき
日本語で「新しい」が 最後の ほうに 来る 文です。英語では、be動詞の 後ろに new だけを 置きます。
= This book:s|is:b|new.:a // この 本は 新しいです。
# 2つの 文を くらべる
| これは 新しい 本です | This is a new book. |
| この 本は 新しいです | This book is new. |
上の 文は、後ろに book が あるので a が つきます。下の 文は、後ろに ものの 名前が ないので a は つきません。a は「1つの もの」に つける ことばだからです。
1) 後ろに ものの 名前が あるか 見ます。
2) あれば a を つけます。
3) なければ a は つけません。
~ Your bag is big. // あなたの かばんは 大きいです。
~ I am very hungry. // わたしは とても おなかが すいて います。
x This book is a new. // new の 後ろに ものが ないので a は いりません。
x This book new. // is が 必要です。`,
`# a と the は どう ちがう？
友だちに「ネコを 飼って いるよ」と 話すとき、友だちは その ネコを まだ 知りません。この ときは a です。次に「その ネコは 白いよ」と 言うときは、どの ネコか もう 分かって います。この ときは the に かわります。
= I:s|have:v|a cat.:o // わたしは ネコを 飼って います。
= The cat:s|is:b|white.:a // その ネコは 白いです。
# えらび方
1) 相手が「どれの こと？」と 思うなら、a を つけます。
2) 相手も「あれの ことだ」と 分かるなら、the を つけます。
# いつも the の もの
| 1つしか ない もの | the sun（太陽）・the moon（月） |
| 楽器を 弾く とき | play the piano・play the guitar |
~ The sun is very big. // 太陽は とても 大きいです。
a も the も、後ろに ものの 名前が 来ます。名前の Ken や、my book の 前には つけません。
x I have the cat.（はじめて 話すとき） // 相手が まだ 知らないので a です。
x I play piano. // 楽器の 前には the を つけます。`],
s7:[`# 「彼は」「彼女は」
話して いる 2人で ない、別の 1人の ことを 言うとき、男の人なら He、女の人なら She を 使います。「です」は どちらも is です。
= He:s|is:b|my brother.:n // 彼は わたしの 兄です。
= She:s|is:b|my friend.:n // 彼女は わたしの 友だちです。
# am・are・is の 分け方
| I（わたし） | am |
| You（あなた） | are |
| それ以外の 1人・1つ | is（He・She・This・Ken など） |
# 名前を He や She に かえる
はじめは 名前で 言って、2回目からは He や She に かえます。日本語では「彼は」と あまり 言いませんが、英語では よく 使います。
~ This is Tom. He is from Canada. // こちらは トムです。彼は カナダの 出身です。
短い 形は He's、She's です。
x She is my brother. // 兄や 弟は 男の人なので He です。
x He are kind. // He の ときは is です。`,
`# 打ち消す・たずねる
is の 文ですから、this や that の ときと 同じ やり方です。
1) 打ち消すときは、is の 後ろに not を 置きます。
2) たずねるときは、is を 前に 出します。
= He:s|isn't:t|a doctor.:n // 彼は 医者では ありません。
= Is:b|she:s|a doctor?:n // 彼女は 医者ですか。
# 答え方
He を 聞かれたら he、She を 聞かれたら she で 答えます。
| Is he 〜? | Yes, he is. / No, he isn't. |
| Is she 〜? | Yes, she is. / No, she isn't. |
名前で 聞かれた ときも、答えは he か she に かえます。
~ Is Emi a student? // エミは 生徒ですか。
~ Yes, she is. // はい、そうです。
x Yes, Emi is she. // Yes, she is. と 短く 答えます。
x Is he is a doctor? // is は 1つだけです。前に 出したら、もとの 場所には 残りません。`,
`# 「だれですか」と 聞く
「あの 女の子は エミです」の「エミ」が 分からない とき、そこを Who に かえます。Who は「だれ」です。What と 同じで、いちばん 前に 出します。
1) Who を 最初に 置きます。
2) is を 置きます。
3) 知りたい 人を 置きます。
= Who:q|is:b|that girl?:s // あの 女の子は だれですか。
| ものを 聞く | What is this?（これは 何ですか） |
| 人を 聞く | Who is he?（彼は だれですか） |
# 答え方
Yes や No では なく、He is か She is の 後ろに、名前か、自分との 関係を 言います。
~ Who is that man? // あの 男の人は だれですか。
~ He is my uncle. // 彼は わたしの おじです。
~ She is Ms. Green. She is our teacher. // 彼女は グリーン先生です。わたしたちの 先生です。
x Who that girl is? // is が that girl の 前に 来ます。`],
s8:[`# 「です」では ない 文
これまでの 文は「〜です」でした。ここからは「飲みます」「読みます」のように、動きを 表す 文です。be動詞の かわりに、動きの ことばを 使います。
「わたしは 牛乳を 飲みます」を 作って みましょう。
1) 「だれが」を 置きます。「わたしは」なので I です。
2) 「する」を 置きます。「飲む」は drink です。
3) 「何を」を 置きます。「牛乳を」は milk です。
= I:s|drink:v|milk.:o // わたしは 牛乳を 飲みます。
日本語では「飲みます」が 最後です。英語では、だれが の すぐ 次に「飲む」と 言って しまいます。「わたしは 飲みます。何を？ 牛乳を。」と 考えると、英語の 順番に なります。
~ I play tennis. // わたしは テニスを します。
~ You read books. // あなたは 本を 読みます。
| 動き | play（する）・read（読む）・clean（そうじする） |
| 気持ち・状態 | like（好き）・have（持って いる）・want（ほしい） |
x I milk drink. // drink が 先、milk が 後です。
x Drink milk I. // 「だれが」が いつも 最初です。`,
`# am を 使う 文と 使わない 文
「わたしは ネコが 好きです」には「です」が あります。でも、am は 使いません。like の 中に「好きです」が 全部 入って いるからです。
# 見分け方
1) 「わたし ＝ 後ろの ことば」に なるか 考えます。
2) イコールに なるなら、am を 使います。「わたし ＝ 生徒」は イコールに なります。
3) イコールに ならないなら、一般動詞を 使います。「わたし ＝ ネコ」は イコールに なりません。
= I:s|am:b|a student.:n // わたし ＝ 生徒。am を 使う。
= I:s|like:v|cats.:o // わたし ＝ ネコ では ない。like を 使う。
| I am 〜. | わたしは 〜です（イコール） |
| I like 〜. | わたしは 〜が 好きです（する） |
動詞は、1つの 文に 1つだけ です。am と like を ならべると、動詞が 2つに なって しまいます。
~ I have a bike. // わたしは 自転車を 持って います。
~ I want a new bag. // わたしは 新しい かばんが ほしいです。
x I am like cats. // am と like の 両方が あります。am を 取ります。
x I am play tennis. // play が あるので am は いりません。`,
`# 「〜しません」の 作り方
be動詞の 文では not を 足すだけでした。一般動詞の 文では、not だけでは 足りません。do という お手伝いの ことばを いっしょに 使って、do not に します。短く すると don't です。
1) まず「わたしは コーヒーを 飲みます」を 作ります。I drink coffee. に なります。
2) 動詞 drink の 前に don't を 入れます。
= I:s|don't:t|drink:v|coffee.:o // わたしは コーヒーを 飲みません。
# am not と don't の 分け方
もとの 文を 思い出して、動詞を 見ます。
| I am busy. | → I am not busy. |
| I play tennis. | → I don't play tennis. |
~ I don't like summer. // わたしは 夏が 好きでは ありません。
~ You don't have a dog. // あなたは 犬を 飼って いません。
x I not drink coffee. // not だけでは 足りません。don't に します。
x I am not drink coffee. // もとの 文に am は ありません。
x I drink don't coffee. // don't は 動詞の 前です。`,
`# 「〜しますか」の 作り方
be動詞は 自分で 前に 出ました。一般動詞は 前に 出られません。そこで、お手伝いの Do を 文の 前に 置きます。
1) まず ふつうの 文を 作ります。You use this pen. に なります。
2) いちばん 前に Do を 置きます。
3) 最後を「？」に します。
= Do:d|you:s|use:v|this pen?:o // あなたは この ペンを 使いますか。
Do を 置いただけで、後ろの 順番は 何も かわって いません。この Do には「する」という 意味は なく、「これから 質問します」という 合図です。
# 答え方
| はい | Yes, I do. |
| いいえ | No, I don't. |
# Are と Do の 分け方
~ Are you hungry? // おなかが すいて いますか。（hungry は 様子。be動詞の 文）
~ Do you like cats? // ネコが 好きですか。（like は 動詞。Do の 文）
x Are you like cats? // like が あるので Do です。
x Like you cats? // 一般動詞は 前に 出ません。
x Yes, I am.（Do you 〜? に） // Do で 聞かれたら do で 答えます。`,
`# 「何を 〜しますか」の 作り方
「あなたは 本を 読みますか」の「本を」が 分からない とき、そこを What に かえて、いちばん 前に 出します。
1) Do you read books? を 作ります。
2) 聞きたい books を What に かえます。
3) What を いちばん 前に 出します。残りは do you read です。
= What:q|do:d|you:s|read?:v // あなたは 何を 読みますか。
最後に「何を」の ことばは 残りません。What に なって 前へ 行ったからです。
# 答え方
Yes・No では なく、ふつうの 文で 答えます。
~ What do you want? // あなたは 何が ほしいですか。
~ I want a new bike. // わたしは 新しい 自転車が ほしいです。
~ What do you have in your bag? // かばんの 中に 何を 持って いますか。
| これは 何ですか（です） | What is this? |
| 何を 読みますか（する） | What do you read? |
x What you read? // do が ぬけて います。
x What are you read? // read が あるので do を 使います。`],
s9:[`# 2つ以上に なると s が つく
日本語では、1ぴきでも 3びきでも「犬」です。英語では、2つ以上に なると、ことばの 最後に s を つけます。数を 言わなくても、s を 見れば「1つでは ない」と 分かります。
| 1つ | a dog・one dog |
| 2つ以上 | two dogs・three dogs・dogs |
1) いくつ あるか 考えます。
2) 1つなら、前に a を つけます。
3) 2つ以上なら、a を 取って、後ろに s を つけます。
= I:s|have:v|two dogs.:o // わたしは 犬を 2ひき 飼って います。
~ I like cats. // わたしは ネコが 好きです。（ネコ みんなの こと なので s）
~ You have five pens. // あなたは ペンを 5本 持って います。
x I have two dog. // 2ひきなので s が 必要です。
x I have a dogs. // a は「1つの」です。s と いっしょに は 使えません。`,
`# s を つける だけでは ない もの
ほとんどは s を つけるだけです。言いにくい ものだけ、つけ方が かわります。最後の 文字を 見て 決めます。
| ふつう | book → books・pen → pens |
| s・x・ch・sh で 終わる | bus → buses・box → boxes・watch → watches |
| y で 終わる（前が アイウエオの 文字 以外） | city → cities・baby → babies |
| f・fe で 終わる | knife → knives・leaf → leaves |
| 形が かわる | man → men・woman → women・child → children |
bus に s だけ つけると、s が 続いて 言えません。だから 間に e を 入れます。
# 数えられない もの
水や 牛乳は、1つ、2つと 分けられません。お金は money 全体の ことなので、これも 数えません。数えない ものには a も s も つけません。
~ I drink milk. // わたしは 牛乳を 飲みます。
~ I have three boxes. // わたしは 箱を 3つ 持って います。
x two citys // y を ies に かえて two cities です。
x two childs // children と、形が かわります。
x a water // 水には a を つけません。`,
`# 「いくつか」と ぼんやり 言う
数を はっきり 言わずに「いくつか」「何人か」と 言いたい ときは some を 使います。日本語では 言わないことも 多いですが、英語では よく 入れます。
= I:s|have:v|some books.:o // わたしは 本を 何さつか 持って います。
some の 後ろは、2つ以上なので s を つけます。水の ように 数えない ものなら、s は つけません。
~ I want some water. // わたしは 水が ほしいです。
# 質問と 打ち消しでは any
| ふつうの 文 | I have some books. |
| 質問（いくつか・少しでも） | Do you have any books? |
| 打ち消し（1つも 〜ない） | I don't have any books. |
1) 文に don't が あるか、「？」が あるか 見ます。
2) 「？」か not が あれば、any を 使います。
3) どちらも なければ、some を 使います。
~ Do you have any questions? // 何か 質問が ありますか。
~ I don't have any brothers. // わたしには 兄弟が 1人も いません。
x I don't have some books. // don't が あるので any です。
x I have some book. // some の 後ろは books です。`,
`# 数を たずねる
How many は「いくつの」です。その 後ろに、数を 知りたい ものを 続けます。「いくつの 犬を」で ひとかたまりに するのが コツです。
1) 「何びきの 犬を」は、How many dogs と 書きます。
2) それを いちばん 前に 置きます。
3) 後ろに do you have と 質問の 形を 続けます。
= How many dogs:q|do:d|you:s|have?:v // あなたは 犬を 何びき 飼って いますか。
いくつか 分からない ときは、2つ以上の 形に します。だから、必ず s を つけます。
# 答え方
~ I have three dogs. // 3びき 飼って います。
~ I have three. // 3びきです。（dogs を 省いても よい）
~ How many books do you read? // あなたは 本を 何さつ 読みますか。
x How many dog do you have? // 後ろは dogs です。
x How many do you have dogs? // How many と dogs は はなしません。`],
s10:[`# 2人以上を まとめて 言う
| わたしたちは（自分を 入れて 2人以上） | We |
| あなたたちは（話し相手が 2人以上） | You |
| 彼らは・それらは（自分も 相手も 入らない） | They |
「ケンと わたし」なら、自分が 入るので We です。「ケンと エミ」なら、自分が 入らないので They です。
1) 自分が 入って いるか 見ます。入って いれば、We を 使います。
2) 自分が 入って いなければ、相手が 入って いるか 見ます。入って いれば、You を 使います。
3) 自分も 相手も 入って いなければ、They を 使います。
~ We are friends. // わたしたちは 友だちです。
~ They play tennis. // 彼らは テニスを します。
They は、ものにも 使えます。ペンが 3本 あるなら「それらは」で They です。
~ I have two cats. They are cute. // ネコを 2ひき 飼って います。それらは かわいいです。`,
`# 2人以上なら are
We も You も They も、2人以上です。2人以上の「です」は、いつも are です。
| am | I |
| is | He・She・It・This・Ken（1人・1つ） |
| are | You・We・They・Ken and Emi（2人以上） |
= They:s|are:b|students.:n // 彼らは 生徒です。
2人以上なので、後ろの ことばも s が つきます。a は つけません。
1) 「だれが」が 2人以上か 見ます。
2) 「です」を are に します。
3) 後ろの ことばに s を つけます。
~ Ken and Tom are brothers. // ケンと トムは 兄弟です。
打ち消しと 質問は これまでと 同じです。
~ We aren't tired. // わたしたちは つかれて いません。
~ Are they from China? // 彼らは 中国の 出身ですか。
x They are a student. // 2人以上なので students です。
x Ken and Tom is brothers. // 2人なので are です。`,
`# 「これら」「あれら」
this と that にも、2つ以上の 形が あります。
| 近い | this（1つ） → these（2つ以上） |
| 遠い | that（1つ） → those（2つ以上） |
# 1つの 文を 2つ以上に かえる
1つの 文を、2つ以上に すると、4か所が かわります。
= This:s|is:b|a book.:n // これは 本です。
= These:s|are:b|books.:n // これらは 本です。
1) This を These に かえます。
2) is を are に かえます。
3) a を 取ります。
4) book に s を つけます。
~ Those are my shoes. // あれは わたしの くつです。
答えるときは、these も those も they に かわります。
~ What are these? // これらは 何ですか。
~ They are eggs. // （それらは）卵です。
x These is my books. // These の ときは are です。
x This are books. // are に 合わせて These に します。`,
`# 「する」の 文では 形が かわらない
We・You・They の ときの 一般動詞は、I の ときと まったく 同じ 形です。新しく おぼえる ことは ありません。
| わたしは サッカーを します | I play soccer. |
| わたしたちは サッカーを します | We play soccer. |
| 彼らは サッカーを します | They play soccer. |
打ち消すなら don't、たずねるなら Do です。
= They:s|don't:t|play:v|soccer.:o // 彼らは サッカーを しません。
= Do:d|they:s|play:v|soccer?:o // 彼らは サッカーを しますか。
答えは、聞かれた they に 合わせます。
~ Yes, they do. // はい、します。
~ No, they don't. // いいえ、しません。
相手が 2人以上で「あなたたちは」と 聞かれたら、答えは we に なります。
~ Do you live here? — Yes, we do. // あなたたちは ここに 住んで いますか。— はい、住んで います。
x They are play soccer. // play が あるので are は いりません。`],
s11:[`# 「だれの」を 表す ことば
「わたしの 自転車」「彼の 自転車」と 言うときの「〜の」です。日本語は 全部「の」を つけるだけですが、英語は 人によって ことばが かわります。
| わたしの | my | あなたの | your |
| 彼の | his | 彼女の | her |
| わたしたちの | our | 彼らの | their |
使い方は 1つだけです。ものの すぐ 前に 置きます。
= This:s|is:b|his bike.:n // これは 彼の 自転車です。
~ Her name is Aya. // 彼女の 名前は アヤです。
~ Our school is old. // わたしたちの 学校は 古いです。
~ I know their father. // わたしは 彼らの お父さんを 知って います。
x This is he bike. // he は「彼は」です。「彼の」は his です。
x This is a his bike. // his が あれば a は いりません。`,
`# 「だれを」を 表す ことば
「わたしは 彼を 知って います」の「彼を」です。「彼は」は he ですが、「彼を」は him に かわります。
| わたしを | me | あなたを | you |
| 彼を | him | 彼女を | her |
| わたしたちを | us | 彼らを | them |
# 場所で 決まる
1) 動詞の 前に 来る 人は「〜は」の 形に します。I・he・she などです。
2) 動詞の 後ろに 来る 人は「〜を」の 形に します。me・him・her などです。
= I:s|know:v|him.:o // わたしは 彼を 知って います。
= He:s|knows:v|me.:o // 彼は わたしを 知って います。
with や for の 後ろに 来る 人も、「〜を」の 形に します。
~ I play tennis with her. // わたしは 彼女と テニスを します。
~ Please help us. // わたしたちを 手伝って ください。
「〜が 好き」も、英語では like の 後ろなので「〜を」の 形です。
x I like she. // 動詞の 後ろなので her です。
x Him is my brother. // 動詞の 前なので He です。`,
`# 表を 声に 出して おぼえる
「は・の・を」の 順に、3つずつ 声に 出します。リズムで おぼえるのが いちばん 早いです。
| わたし | I ・ my ・ me |
| あなた | you ・ your ・ you |
| 彼 | he ・ his ・ him |
| 彼女 | she ・ her ・ her |
| わたしたち | we ・ our ・ us |
| 彼ら | they ・ their ・ them |
# どれを 使うか 決める 手順
1) 動詞の 前で「〜は」と 言うときは、1つ目の 形を 使います。
2) 後ろに ものの 名前が あって「〜の」と 言うときは、2つ目の 形を 使います。
3) 動詞の 後ろで「〜を」「〜に」と 言うときは、3つ目の 形を 使います。
~ He is my friend. His house is near here. I like him. // 彼は わたしの 友だちです。彼の 家は この 近くです。わたしは 彼が 好きです。
her だけは「彼女の」と「彼女を」の 両方に 使います。後ろに ものが あれば「彼女の」、なければ「彼女を」です。
~ I know her mother. // わたしは 彼女の お母さんを 知って います。
~ I know her. // わたしは 彼女を 知って います。`],
s12:[`# s を つける とき・つけない とき
「だれが」が 彼や 彼女の ように、自分でも 相手でも ない 1人の とき、動詞の 最後に s を つけます。意味は かわりません。
# 手順
1) 「だれが」は I か you ですか。そうなら s は つけません。
2) 2人以上ですか。そうなら s は つけません。
3) 残りは 1人か 1つです。動詞に s を つけます。
= I:s|play:v|tennis.:o // わたしは テニスを します。
= He:s|plays:v|tennis.:o // 彼は テニスを します。
| s を つけない | I・you・we・they・Ken and Emi |
| s を つける | he・she・it・Ken・my mother・the dog |
~ My mother likes flowers. // わたしの 母は 花が 好きです。
~ Ken and Emi like music. // ケンと エミは 音楽が 好きです。（2人なので s は なし）
ものの 名前に つく s は「2つ以上」の しるしです。動詞に つく s は「1人」の しるしです。意味が 反対なので、まぜない ように しましょう。
x He play tennis. // 1人なので plays です。
x They plays tennis. // 2人以上なので play です。`,
`# s の つけ方
ほとんどは s を つけるだけです。最後の 文字で、つけ方が かわる ものが あります。ものの 名前を 2つ以上に するときと、ほとんど 同じ きまりです。
| ふつう | like → likes・read → reads |
| o・s・x・ch・sh で 終わる | go → goes・watch → watches・wash → washes |
| y で 終わる（前が アイウエオの 文字 以外） | study → studies・carry → carries |
| y の 前が アイウエオの 文字 | play → plays・enjoy → enjoys |
study は、y の 前が d です。だから、y を i に かえて es を つけます。play は、y の 前が a です。だから、そのまま s を つけます。
= She:s|goes:v|to school:p|by bus.:w // 彼女は バスで 学校に 行きます。
~ He watches TV every day. // 彼は 毎日 テレビを 見ます。
~ Emi studies English. // エミは 英語を 勉強します。
x He gos to school. // o で 終わるので goes です。
x She studys English. // y を i に かえて studies です。`,
`# have だけは has に なる
have は「持って いる」「飼って いる」「食べる」という 意味です。he や she の ときは、haves では なく has に なります。これは 1つだけの 特別な 形です。
| I・you・we・they | have |
| he・she・it・Ken | has |
= She:s|has:v|a cat.:o // 彼女は ネコを 飼って います。
~ I have two sisters. // わたしには 姉妹が 2人 います。
~ Tom has two sisters. // トムには 姉妹が 2人 います。
~ My dog has long ears. // わたしの 犬は 耳が 長いです。
「〜が いる」「〜が 長い」も、英語では「持って いる」と 考えて have を 使います。
~ He has lunch at twelve. // 彼は 12時に 昼食を 食べます。
x She haves a cat. // has に なります。
x She is have a cat. // has が 動詞なので、is は いりません。`],
s13:[`# 「彼は 〜しません」
I の ときは don't でした。he や she の ときは doesn't に かわります。does は、do に s が ついた 形です。
1) He plays tennis. を 作ります。
2) 動詞の 前に doesn't を 入れます。
3) plays の s を 取って、play に もどします。
= He:s|plays:v|tennis.:o // 彼は テニスを します。
= He:s|doesn't:t|play:v|tennis.:o // 彼は テニスを しません。
# s は どこへ 行ったの？
「1人です」という しるしは、1つの 文に 1つで 足ります。doesn't の 中に es が 入って いるので、動詞の s は いらなく なります。
| I don't like milk. | わたしは 牛乳が 好きでは ありません |
| She doesn't like milk. | 彼女は 牛乳が 好きでは ありません |
has も、もとの have に もどします。
~ Tom doesn't have a bike. // トムは 自転車を 持って いません。
x He doesn't plays tennis. // s が 2回に なって います。
x He don't play tennis. // He の ときは doesn't です。`,
`# 「彼は 〜しますか」
I や you の ときは Do でした。he や she の ときは Does を 文の 前に 置きます。
1) He likes cats. を 作ります。
2) 前に Does を 置きます。
3) likes の s を 取ります。
= Does:d|he:s|like:v|cats?:o // 彼は ネコが 好きですか。
# 答え方
Does で 聞かれたら、does で 答えます。
| はい | Yes, he does. |
| いいえ | No, he doesn't. |
~ Does your sister play the piano? // あなたの お姉さんは ピアノを 弾きますか。
~ Yes, she does. // はい、弾きます。
「あなたの お姉さん」は 1人の 女の人なので、答えでは she に かわります。
# Is と Does の 分け方
~ Is he busy? // 彼は いそがしいですか。（busy は 様子）
~ Does he cook? // 彼は 料理を しますか。（cook は 動詞）
x Does he likes cats? // Does が あるので like です。
x Do he like cats? // He の ときは Does です。`,
`# 「彼女は 何を 〜しますか」
What do you 〜? の do を、does に かえるだけです。
1) Does she eat bread? を 作ります。
2) 聞きたい bread を What に かえて、前に 出します。
= What:q|does:d|she:s|eat?:v // 彼女は 何を 食べますか。
# 答えでは s が もどる
答えの 文には does が ありません。だから、「1人です」の しるしの s を、動詞に つけます。ここを わすれる 人が とても 多いです。
~ What does she eat? // 彼女は 何を 食べますか。
~ She eats bread. // 彼女は パンを 食べます。
~ What does your father do? // あなたの お父さんは 何を して いますか。（仕事を たずねる）
~ He teaches math. // 数学を 教えて います。
| does が ある 文 | 動詞は もとの 形（eat） |
| does が ない 文 | 動詞に s（eats） |
x What does she eats? // does が あるので eat です。
x She eat bread. // 答えでは eats に します。`],
s14:[`# 相手に「〜しなさい」と 言う
相手に 何かを させたい ときは、動詞で 文を 始めます。「だれが」は 言いません。目の前の 相手に 言って いるのだから、言わなくても 分かるからです。
1) You open the door. を 考えます。
2) You を 取ります。
3) 最初に なった Open を 大文字に します。
= Open:v|the door.:o // ドアを 開けなさい。
# ていねいに する
please を つけると「〜して ください」に なります。最初でも 最後でも 使えます。最後に 置くときは、前に コンマを 書きます。
~ Please sit down. // すわって ください。
~ Wash your hands, please. // 手を 洗って ください。
# be動詞の 文
「静かに しなさい」「親切に しなさい」は 様子を 言う 文です。動きの ことばが ないので、am や are の もとの 形の Be を 使います。
~ Be quiet. // 静かに しなさい。
~ Be kind to your brother. // 弟に 親切に しなさい。
x You open the door. // 「あなたは ドアを 開けます」に なります。
x Quiet. → Be quiet. // 文に するには Be が 必要です。`,
`# 「〜しないで」と 言う
前に Don't を 置くだけです。後ろは「〜しなさい」の 文と 同じです。
1) Run here. を 作ります。
2) 前に Don't を 置いて、Run を 小文字に します。
= Don't:t|run:v|here.:p // ここで 走っては いけません。
~ Don't open the window. // 窓を 開けないで ください。
~ Please don't touch this. // これに さわらないで ください。
# Be の 文の 打ち消し
Be で 始まる 文も、前に Don't を 置きます。be を 消さない ように 注意します。
~ Don't be late. // おくれないで。
~ Don't be afraid. // こわがらないで。
| 〜しなさい | Run. / Be quiet. |
| 〜しないで | Don't run. / Don't be late. |
x Don't late. // late は 様子なので be が 必要です。
x Not run here. // Not では なく Don't です。`,
`# 「いっしょに 〜しよう」と さそう
Let's は、相手と 自分の 両方で「〜しよう」と さそう ことばです。後ろには 動詞の もとの 形を 置きます。
= Let's:d|play:v|soccer.:o // サッカーを しましょう。
~ Let's go to the park. // 公園へ 行きましょう。
~ Let's eat lunch together. // いっしょに 昼食を 食べましょう。
# 答え方
| いいよ | Yes, let's. / OK. |
| やめておこう | No, let's not. |
# 3つを くらべる
| 相手だけが する | Play soccer.（サッカーを しなさい） |
| 相手は しない | Don't play soccer.（サッカーを しないで） |
| いっしょに する | Let's play soccer.（サッカーを しよう） |
x Let's playing soccer. // 後ろは もとの 形の play です。
x Let's to go. // to は いりません。`],
s15:[`# 「わたしのもの」を 1語で 言う
「この 自転車は わたしの 自転車です」は、同じ「自転車」を 2回 言って います。日本語でも「わたしのものです」と 短く しますね。その「わたしのもの」が mine です。
| my bike → | mine（わたしのもの） |
| your bike → | yours（あなたのもの） |
| his bike → | his（彼のもの） |
| her bike → | hers（彼女のもの） |
| our bike → | ours（わたしたちのもの） |
| their bike → | theirs（彼らのもの） |
= This bike:s|is:b|mine.:n // この 自転車は わたしのものです。
# my と mine の 分け方
1) 後ろに ものの 名前が あるか 見ます。
2) 後ろに ものの 名前が あれば、my を 使います。「わたしの 〜」という 意味です。
3) 後ろに ものの 名前が なければ、mine を 使います。「わたしのもの」という 意味です。
~ This is my pen. // これは わたしの ペンです。
~ This pen is mine. // この ペンは わたしのものです。
x This is mine pen. // 後ろに pen が あるので my です。
x This pen is my. // 後ろに 何も ないので mine です。`,
`# 名前に 's を つける
人の 名前で「〜の」と 言うときは、名前の 後ろに 's を つけます。点を 書いてから s です。
= This:s|is:b|Ken's bag.:n // これは ケンの かばんです。
「〜のもの」と 言うときも、同じ 形です。後ろに ものが あるか ないかで 意味が 分かります。
| Ken's bag | ケンの かばん |
| This is Ken's. | これは ケンのものです |
~ My mother's car is white. // わたしの 母の 車は 白いです。
~ That umbrella is Emi's. // あの かさは エミのものです。
ふつうの s は「2つ以上」という 意味です。's は「〜の」という 意味です。点が あるか ないかで、意味が まったく ちがいます。
~ I have two sisters. // わたしには 姉妹が 2人 います。
~ This is my sister's room. // これは わたしの 姉の 部屋です。
x This is Kens bag. // 点が ぬけて います。
x This is bag of Ken. // 人の ものは Ken's bag と 言います。`,
`# 「だれの 〜ですか」と 聞く
Whose は「だれの」です。後ろに ものの 名前を 続けて、「だれの かばん」で ひとかたまりに します。
1) 「だれの かばん」は、Whose bag と 書きます。
2) いちばん 前に 置きます。
3) 後ろに is this を 続けます。
= Whose bag:q|is:b|this?:s // これは だれの かばんですか。
# 答え方
「〜のものです」と 答えます。ここで mine や Ken's を 使います。
~ Whose notebook is that? // あれは だれの ノートですか。
~ It's mine. // わたしのものです。
~ It's Yuta's. // ユウタのものです。
くつの ように 2つ以上の ときは、are these に なります。
~ Whose shoes are these? — They're hers. // これは だれの くつですか。— 彼女のものです。
| Who | だれ（Who is he? 彼は だれですか） |
| Whose | だれの（Whose pen is this?） |
x Whose is this bag?（かばんが だれの か） // これも 使えますが、まずは Whose bag の 形を おぼえましょう。
x Who bag is this? // 「だれの」は Whose です。`],
s16:[`# 時刻を 言う
時刻は It is で 始めます。この It は、何かを 指して いるのでは ありません。英語の 文には「だれが」の 場所が 必要なので、そこを うめて いる だけです。日本語には しません。
1) It is を 置きます。
2) 時の 数を 置きます。
3) 分の 数を 置きます。
= It:s|is:b|seven thirty.:n // 7時30分です。
ちょうどの 時刻は、数の 後ろに o'clock を つける ことも あります。
~ It's nine o'clock. // 9時です。
# 聞き方
~ What time is it? // 何時ですか。
~ What time do you go to bed? // あなたは 何時に ねますか。
~ I go to bed at eleven. // わたしは 11時に ねます。
「7時です」は It is seven. 「7時に」は at seven. 「に」が あれば at を つけます。
x Now is seven. // 時刻は It で 始めます。
x I get up seven. // 「7時に」なので at seven です。`,
`# 曜日を 言う
曜日も It is で 始めます。曜日の 名前は、いつも 大文字で 始めます。
= It:s|is:b|Monday.:n // 月曜日です。
~ What day is it today? // 今日は 何曜日ですか。
~ It's Friday. // 金曜日です。
| 日・月・火 | Sunday・Monday・Tuesday |
| 水・木・金・土 | Wednesday・Thursday・Friday・Saturday |
# 「〜曜日に」は on
~ I play tennis on Sunday. // わたしは 日曜日に テニスを します。
~ I have a piano lesson on Wednesday. // わたしは 水曜日に ピアノの レッスンが あります。
on の 後ろの 曜日に s を つけると「毎週 〜曜日に」という 感じに なります。
~ We clean the park on Saturdays. // わたしたちは 土曜日に 公園を そうじします。
x It's monday. // 曜日は 大文字で 始めます。
x I play tennis in Sunday. // 曜日には on です。`,
`# 日付を 言う
日付も It is で 始めます。「5月5日」は、月を 先に、日を 後に 言います。日は「5番目の」という 言い方を します。
= It:s|is:b|May fifth.:n // 5月5日です。
| 1日〜5日 | first・second・third・fourth・fifth |
| 6日から 先 | 数の 後ろに th を つける（sixth・tenth） |
| 20日から 先 | twenty-first（21日）・thirtieth（30日） |
書くときは May 5 と 数字で 書いて、読むときは May fifth と 読みます。
~ What is the date today? // 今日は 何月何日ですか。
~ My birthday is June tenth. // わたしの たん生日は 6月10日です。
# 「に」に あたる ことば
| 時刻 | at seven（7時に） |
| 曜日・日付 | on Sunday・on May 5 |
| 月・季節・年 | in May・in summer・in 2030 |
せまい 時には at、1日には on、長い 間には in を 使います。短い ほうから at、on、in と おぼえましょう。
x It is five May. // 月が 先です。
x My birthday is in May 5. // 日付が あるので on です。`,
`# 天気を 言う
天気も It is で 始めます。後ろに 天気の 様子を 置きます。
= It:s|is:b|sunny.:a // 晴れです。
| 晴れ・くもり | sunny・cloudy |
| 雨・雪 | rainy・snowy |
| 暑い・寒い | hot・cold |
| 暖かい・すずしい | warm・cool |
# 聞き方
~ How is the weather today? // 今日の 天気は どうですか。
~ It's cloudy and cold. // くもりで 寒いです。
~ How is the weather in Tokyo? // 東京の 天気は どうですか。
「今日は 寒い」は、Today is cold. では なく It is cold today. と 言うのが ふつうです。「今日」は 文の 最後に 置きます。
~ It is very hot today. // 今日は とても 暑いです。
x It is rain. // rain は「雨」という 意味です。「雨の 天気」と 言うときは、rainy を 使います。
x Today rainy. // It is が 必要です。`],
s17:[`# 場所を 言う ことば
「つくえの 上に」は、日本語では「つくえ、の上に」の 順です。英語では 反対で、「上に」を 先に 言って、「つくえ」を 後に 言います。
1) 「〜の 上に」を on に します。
2) その 後ろに、the desk を 置きます。
= The cat:s|is:b|on the desk.:p // ネコは つくえの 上に います。
| in | 〜の 中に（in the box） |
| on | 〜に くっついて（on the desk・on the wall） |
| under | 〜の 下に（under the chair） |
| by | 〜の そばに（by the window） |
| near | 〜の 近くに（near my house） |
on は「上」だけでは ありません。くっついて いれば、かべでも 天じょうでも on です。
~ The picture is on the wall. // 絵は かべに かかって います。
「います・あります」は is です。場所を 言う 文でも be動詞を 使います。
x The cat is the desk on. // on が 先です。
x The cat on the desk. // is が ないと「つくえの 上の ネコ」で 止まって しまいます。`,
`# 時を 言う ことば
時の「〜に」は、at・on・in を 使い分けます。「〜の 前に」は before、「〜の 後に」は after です。どれも、時の ことばの 前に 置きます。
| at ＋ 時刻 | at six（6時に） |
| on ＋ 曜日・日付 | on Monday（月曜日に） |
| in ＋ 月・季節 | in July（7月に） |
| before | before dinner（夕食の 前に） |
| after | after school（放課後に） |
= I:s|study:v|English:o|after dinner.:w // わたしは 夕食の 後に 英語を 勉強します。
時の かたまりは、ふつう 文の 最後に 置きます。
~ I wash my hands before lunch. // わたしは 昼食の 前に 手を 洗います。
~ He gets up at six. // 彼は 6時に 起きます。
# つけない ことば
every day、today、tomorrow の 前には、何も つけません。もう「〜に」が 中に 入って いるからです。
x I study after dinner English. // 「何を」の English が 先です。
x I play tennis on every day. // every day には つけません。`,
`# そのほかの よく 使う ことば
| with ＋ 人 | 〜と いっしょに（with Ken） |
| with ＋ 道具 | 〜を 使って（with a pen） |
| by ＋ 乗り物 | 〜で（by bus・by train） |
| for ＋ 人 | 〜の ために（for my mother） |
| to ＋ 場所 | 〜へ（to school） |
| from ＋ 場所 | 〜から（from Osaka） |
= I:s|go:v|to school:p|by bus.:w // わたしは バスで 学校へ 行きます。
by の 後ろの 乗り物には、a も the も つけません。「バスという やり方で」という 意味だからです。歩くときだけは walk を 使います。
~ I walk to school. // わたしは 歩いて 学校へ 行きます。
~ She makes lunch for her brother. // 彼女は 弟の ために 昼食を 作ります。
# いくつも 続くとき
場所を 先に、時を 後に 言います。
~ I play tennis with Emi in the park on Sunday. // わたしは 日曜日に 公園で エミと テニスを します。
x I go to school by a bus. // a は いりません。
x I go to school with bus. // 乗り物は by です。`,
`# ことばや 文を つなぐ
| and | 〜と・そして |
| but | でも・しかし |
| or | または・それとも |
ことばと ことばも、文と 文も つなげます。
= I:s|like:v|dogs and cats.:o // わたしは 犬と ネコが 好きです。
~ I get up at six and make lunch. // わたしは 6時に 起きて、昼食を 作ります。
# but は 反対の ことを つなぐ
前と 後ろで、話が ひっくり返る とき but を 使います。but の 前には コンマを 書きます。
~ I like cats, but my brother likes dogs. // わたしは ネコが 好きですが、弟は 犬が 好きです。
~ This bag is old, but it is good. // この かばんは 古いですが、良いです。
# or は どちらか 1つ
~ Do you want tea or milk? // お茶が ほしいですか、それとも 牛乳が ほしいですか。
3つ以上 ならべるときは、最後の 前だけに and を 置きます。
~ I have a pen, a pencil, and a book. // わたしは ペンと えん筆と 本を 持って います。
x I like cats but dogs. // 両方 好きなら and です。`],
s18:[`# 場所を たずねる
「わたしの かばんは つくえの 上です」の「つくえの 上」が 分からない とき、Where を 使います。Where は「どこに」です。
# be動詞の 文
1) Where を 最初に 置きます。
2) is を 置きます。
3) さがして いる ものを 置きます。
= Where:q|is:b|my bag?:s // わたしの かばんは どこですか。
~ It's under the chair. // いすの 下です。
# 一般動詞の 文
動きの ことばが あるときは、do や does を 使います。
= Where:q|do:d|you:s|live?:v // あなたは どこに 住んで いますか。
~ I live in Chiba. // わたしは 千葉に 住んで います。
~ Where does Tom play soccer? // トムは どこで サッカーを しますか。
| どこに ある・いる | Where is 〜? / Where are 〜? |
| どこで 〜する | Where do you 〜? / Where does he 〜? |
x Where my bag is? // is が 先です。
x Where you live? // do が ぬけて います。`,
`# 時を たずねる
When は「いつ」です。作り方は Where と 同じです。
= When:q|is:b|your birthday?:s // あなたの たん生日は いつですか。
= When:q|do:d|you:s|study?:v // あなたは いつ 勉強しますか。
1) 聞きたい「いつ」を When に して、最初に 置きます。
2) 後ろに、ふつうの 質問の 形を 続けます。
~ When does he play tennis? // 彼は いつ テニスを しますか。
~ He plays tennis on Sunday. // 日曜日に します。
# When と What time
| When | 日や 時期を 聞く（いつ） |
| What time | 時刻を 聞く（何時に） |
~ What time do you have dinner? — At seven. // 何時に 夕食を 食べますか。— 7時です。
答えるときは、before dinner や on Sunday の ように、時の かたまりだけでも 通じます。
x When you study? // do が 必要です。
x When is he study? // study が あるので does を 使います。`,
`# どちらかを たずねる
Which は「どちら」「どの」です。見えて いる ものや、決まった 数の 中から えらんで もらう ときに 使います。
= Which:q|is:b|your bag?:s // あなたの かばんは どちらですか。
# Which ＋ もの
後ろに ものを 続けると、「どの 〜」に なります。
= Which bag:q|is:b|yours?:n // どの かばんが あなたのものですか。
~ Which bus goes to the station? // どの バスが 駅へ 行きますか。
# A or B を つける
えらぶ ものを、コンマの 後ろに ならべます。
~ Which do you want, tea or coffee? // お茶と コーヒーでは、どちらが ほしいですか。
~ I want tea. // お茶が ほしいです。
答えるときの one は「〜の もの」です。同じ ことばを くり返さない ために 使います。
~ The red one is mine. // 赤い ものが わたしのものです。
x Which you want, tea or coffee? // do を 入れます。`,
`# 聞く ことばを まとめる
| What | 何 |
| Who | だれ |
| Whose | だれの |
| Where | どこ |
| When | いつ |
| Which | どちら・どの |
| How | どうやって・どんな |
# どれを 使う ときも 作り方は 同じ
1) 何を 聞きたいか 決めて、その ことばを 最初に 置きます。
2) 後ろに「様子や イコール」が 来るなら、be動詞を 使います。is he、are you の 順です。
3) 後ろに「動き」が 来るなら、do か does を 使います。do you live の 順です。
= Where:q|is:b|he?:s // 彼は どこに いますか。
= Where:q|does:d|he:s|live?:v // 彼は どこに 住んで いますか。
どの 質問にも、Yes・No では 答えません。聞かれた こと だけを 答えます。
~ Who is she? — She is my aunt. // 彼女は だれですか。— わたしの おばです。
~ When do you read books? — Before bed. // いつ 本を 読みますか。— ねる 前です。`],
s19:[`# 「どうやって」と「どんな 様子」
How だけで 使うと、2つの 意味が あります。
| やり方を 聞く | どうやって 〜しますか |
| 様子を 聞く | 〜は どうですか |
# やり方を 聞く
動きの 文なので、do や does を 使います。
= How:q|do:d|you:s|come:v|to school?:p // あなたは どうやって 学校へ 来ますか。
~ I come by bike. // 自転車で 来ます。
# 様子を 聞く
be動詞の 文です。
= How:q|is:b|your mother?:s // お母さんは お元気ですか。
~ She is fine, thank you. // 元気です、ありがとう。
~ How is your new school? // 新しい 学校は どうですか。
x How you come to school? // do が 必要です。`,
`# 数と 量を 聞く
| How many | 数えられる もの。後ろは s の ついた 形 |
| How much | 数えられない もの・ねだん |
= How many books:q|do:d|you:s|have?:v // 本を 何さつ 持って いますか。
= How much water:q|do:d|you:s|drink?:v // 水を どのくらい 飲みますか。
水は 1つ、2つと 数えないので、many では なく much を 使います。water に s は つきません。
# ねだんを 聞く
How much だけで、「いくらですか」に なります。買い物で いちばん よく 使う 文です。
1) How much を 置きます。
2) is を 置きます。2つ以上なら are です。
3) 買いたい ものを 置きます。
~ How much is this cap? // この ぼうしは いくらですか。
~ It's one thousand yen. // 1000円です。
~ How much are these shoes? // この くつは いくらですか。
x How many water do you drink? // 水は How much です。
x How many is this cap? // ねだんは How much です。`,
`# How ＋ 様子の ことば
How の すぐ 後ろに 様子の ことばを 置くと、「どのくらい 〜」という 意味に なります。この 2語は、はなさずに いっしょに 前へ 出します。
| How old | 何さい・どのくらい 古い |
| How long | どのくらい 長い・どのくらいの 時間 |
| How tall | どのくらい 背が 高い |
| How far | どのくらい 遠い |
| How often | どのくらい よく（何回） |
= How old:q|is:b|your brother?:s // あなたの 弟は 何さいですか。
~ He is ten years old. // 10さいです。
~ How tall is Tom? // トムは どのくらい 背が 高いですか。
~ How long do you study every day? // 毎日 どのくらい 勉強しますか。
~ For two hours. // 2時間です。
# 作る 手順
1) How と 様子の ことばを くっつけて 置きます。
2) 後ろに、ふつうの 質問の 形を 続けます。
x How is he old? // How と old を はなしては いけません。
x How old he is? // is が 先です。`],
s20:[`# 動詞の 前に can を 置く
「泳ぐ」を「泳げる」に するときは、動詞の 前に can を 置きます。can は「〜できる」という 意味を 足す ことばです。
1) I swim. を 作ります。
2) swim の 前に can を 入れます。
= I:s|can:m|swim.:v // わたしは 泳げます。
# he や she でも 形は かわらない
can が あると、動詞は いつも もとの 形です。he でも s は つけません。can にも s は つきません。
| He swims.（彼は 泳ぎます） | → He can swim.（彼は 泳げます） |
~ She can play the piano. // 彼女は ピアノを 弾けます。
~ My father can cook well. // わたしの 父は 上手に 料理が できます。
be動詞の 文に can を 入れるときは、am・is・are が もとの be に なります。
~ You can be a good teacher. // あなたは よい 先生に なれます。
x He can swims. // can の 後ろは swim です。
x I can to swim. // to は いりません。
x I am can swim. // am は いりません。`,
`# 「〜できません」
can の 後ろに not を つけます。don't や doesn't は 使いません。can が 自分で 打ち消せるからです。
| can not | cannot（1語で 書く）・can't（短い 形） |
= I:s|can't:t|swim.:v // わたしは 泳げません。
1) I can swim. を 作ります。
2) can を can't に かえます。それだけです。
~ He can't drive. // 彼は 運転できません。
~ I can't find my key. // かぎが 見つかりません。
~ We can't play here. // ここでは 遊べません。
「〜できない」だけでなく「〜しては いけない」という 意味に なる ことも あります。
x I don't can swim. // can の 文に don't は 使いません。
x She can't plays tennis. // 後ろは もとの 形の play です。`,
`# 「〜できますか」
can を 文の 前に 出します。Do は 使いません。
1) You can swim. を 作ります。
2) Can を 前に 出します。
= Can:m|you:s|swim?:v // あなたは 泳げますか。
| はい | Yes, I can. |
| いいえ | No, I can't. |
~ What can you make? // あなたは 何を 作れますか。
~ I can make curry. // カレーを 作れます。
# お願いや 許可にも 使う
| Can I 〜? | わたしが 〜しても いい？ |
| Can you 〜? | 〜して くれる？ |
「だれが」を 見れば、だれが するのかが 分かります。I なら 自分、you なら 相手です。
~ Can I open the window? // 窓を 開けても いいですか。
~ Can you close the door? // ドアを 閉めて くれますか。
~ Sure. // いいですよ。
x Do you can swim? // Can を 前に 出します。
x Can you swims? // 後ろは もとの 形です。`],
s21:[`# 「今 〜して いる」を 作る
ふだんの ことでは なく、今 まさに やって いる 最中の ことを 言う 形です。「be動詞」と「動詞に ing を つけた 形」の 2つを 組み合わせます。
1) I read a book. を 作ります。
2) 「だれが」に 合う be動詞を 入れます。I なので am です。
3) read に ing を つけます。
= I:s|am:b|reading:v|a book.:o // わたしは 本を 読んで います。
reading は「読んで いる 最中」という 意味です。「わたし ＝ 読んで いる 最中」と 考えると、am が 必要な わけが 分かります。
| I | am reading |
| He・She・Ken | is reading |
| We・You・They | are reading |
~ My mother is cooking dinner. // 母は 夕食を 作って います。
~ They are singing. // 彼らは 歌って います。
x I reading a book. // am が ぬけて います。
x I am read a book. // ing が ぬけて います。
どちらか 1つだけでは だめです。いつも 2つ セットです。`,
`# ing の つけ方
| ふつう | play → playing・read → reading |
| e で 終わる（e を 取る） | make → making・write → writing・use → using |
| 最後の 文字を 重ねる | run → running・swim → swimming・sit → sitting |
e で 終わる ことばは、e を 消してから ing を つけます。makeing とは 書きません。
run、swim、sit、get、cut の ように、短くて、最後の 音の 前に アイウエオの 文字が 1つだけ ある ことばは、最後の 文字を もう 1つ 書きます。read は ea と 2つ あるので、重ねません。
~ He is writing a letter. // 彼は 手紙を 書いて います。
~ She is swimming. // 彼女は 泳いで います。
~ I am using this pen. // わたしは この ペンを 使って います。
x makeing // e を 取って making です。
x runing // n を 重ねて running です。`,
`# 打ち消す・たずねる
be動詞の 文ですから、やり方は「〜です」の 文と 同じです。do や does は 出て きません。
1) 打ち消すときは、be動詞の 後ろに not を 置きます。
2) たずねるときは、be動詞を 前に 出します。
= He:s|isn't:t|sleeping.:v // 彼は 眠って いません。
= Is:b|he:s|sleeping?:v // 彼は 眠って いますか。
~ Yes, he is. // はい、眠って います。
# 「何を して いますか」
= What:q|are:b|you:s|doing?:v // あなたは 何を して いますか。
この doing は「する」の do に ing を つけた 形です。答えるときは、やって いる ことを ing で 言います。
~ I'm washing the dishes. // 皿を 洗って います。
~ What is Emi reading? // エミは 何を 読んで いますか。
~ She is reading a comic book. // マンガを 読んで います。
x Does he sleeping? // ing が あるので Is です。
x What do you doing? // be動詞の are を 使います。`,
`# ふだんの ことか、今の ことか
日本語では、どちらも「テニスを して います」と 言うことが あります。英語では、はっきり 分けます。
| いつも する こと | I play tennis every day. |
| 今 している 最中 | I am playing tennis now. |
# 見分ける 合図
1) every day や on Sundays が あれば、ふだんの 形に します。
2) now、Look!、Listen! が あれば、今 して いる 形に します。
~ Ken walks to school every day. // ケンは 毎日 歩いて 学校へ 行きます。
~ Look! Ken is walking to school. // 見て。ケンが 学校へ 歩いて います。
# ing に しない ことば
「知って いる」「好き」「持って いる」は、動きでは なく、ずっと 続く 状態です。日本語は「〜して いる」でも、英語は ing に しません。
~ I know her. // わたしは 彼女を 知って います。
~ He has a bike. // 彼は 自転車を 持って います。
x I am knowing her. // know は 状態なので I know です。
x I am playing tennis every day. // 毎日の ことなので I play です。`],
s22:[`# 終わった ことを 言う
「〜しました」と 言うときは、動詞の 最後に ed を つけます。日本語の「た」に あたります。
1) I play tennis. を 作ります。
2) play に ed を つけます。
3) 「いつ」を 最後に 足します。
= I:s|played:v|tennis:o|yesterday.:w // わたしは 昨日 テニスを しました。
# he や she でも 同じ 形
今の 文では he の とき s が つきました。過去の 文では、だれでも 同じ ed の 形です。s は いりません。
~ She helped her mother. // 彼女は お母さんを 手伝いました。
~ They cleaned the room. // 彼らは 部屋を そうじしました。
# 終わった 時を 表す ことば
| yesterday | 昨日 |
| last ＋ 時 | last night（昨夜）・last week（先週） |
| 時 ＋ ago | two days ago（2日前）・three years ago（3年前） |
この ことばを 見たら、動詞を 過去の 形に します。
x I play tennis yesterday. // yesterday が あるので played です。
x I am played tennis. // am は いりません。`,
`# ed の つけ方
| ふつう | play → played・help → helped |
| e で 終わる | like → liked・use → used（d だけ） |
| y で 終わる（前が アイウエオの 文字 以外） | study → studied・carry → carried |
| 短い ことば | stop → stopped（最後を 重ねる） |
like は もう e が あるので、d だけ 足します。study は、y を i に かえてから ed です。play は、y の 前が a なので、そのまま ed です。
# ed の 読み方
| ド | played・lived・cleaned |
| ト | helped・liked・washed・watched |
| イッド | wanted・visited・needed |
最後が トや ドの 音で 終わる ことばだけ、「イッド」と 読みます。
~ He studied math last night. // 彼は 昨夜 数学を 勉強しました。
~ The bus stopped. // バスが 止まりました。
x studyed // y を i に かえて studied です。
x stoped // p を 重ねて stopped です。`,
`# 「〜しませんでした」
今の 文では don't や doesn't を 使いました。過去の 文では、だれでも didn't です。did not を 短く した 形です。
1) I played tennis. を 作ります。
2) 動詞の 前に didn't を 入れます。
3) played を、もとの 形の play に もどします。
= I:s|didn't:t|play:v|tennis.:o // わたしは テニスを しませんでした。
「終わった こと」という しるしは、1つの 文に 1つで 足ります。didn't が その しるしなので、動詞の ed は いりません。
| 今（I・you） | I don't play. |
| 今（he・she） | He doesn't play. |
| 過去（だれでも） | I didn't play. He didn't play. |
~ She didn't watch TV last night. // 彼女は 昨夜 テレビを 見ませんでした。
x I didn't played tennis. // ed が 残って います。play です。
x I don't played tennis. // 過去なので didn't play です。`,
`# 「〜しましたか」
過去の 質問は、Did を 文の 前に 置きます。Do や Does の 過去の 形です。だれでも Did で よいので、今の 文より かんたんです。
1) You played tennis. を 作ります。
2) Did を 前に 置きます。
3) played を play に もどします。
= Did:d|you:s|play:v|tennis?:o // あなたは テニスを しましたか。
| はい | Yes, I did. |
| いいえ | No, I didn't. |
# 何を・どこで などを 聞く
聞きたい ことばを 最初に 置いて、did you を 続けます。
= What:q|did:d|you:s|cook?:v // あなたは 何を 料理しましたか。
答えの 文には did が ないので、動詞を 過去の 形に します。
~ I cooked curry. // わたしは カレーを 作りました。
~ Where did you play soccer? — In the park. // どこで サッカーを しましたか。— 公園です。
x Did you played tennis? // Did が あるので play です。
x What did you cooked? // 正しくは cook です。`],
s23:[`# ed を つけない 動詞
よく 使う 動詞ほど、ed を つけずに、形が まるごと かわります。「行った」は goed では なく went です。これは おぼえる しか ありませんが、使うのは よく 出る ものからで だいじょうぶです。
= I:s|went:v|to the park:p|yesterday.:w // わたしは 昨日 公園に 行きました。
| 行く | go → went |
| 来る | come → came |
| 食べる | eat → ate |
| 見る | see → saw |
| 持って いる・食べる | have → had |
| する | do → did |
| 作る | make → made |
| 手に 入れる | get → got |
だれが しても、形は 同じです。s は つきません。
~ She went to bed at ten. // 彼女は 10時に ねました。
~ We had lunch together. // わたしたちは いっしょに 昼食を 食べました。
~ I saw Ken at the station. // わたしは 駅で ケンを 見ました。
x I goed to the park. // went に なります。
x She wents to bed. // 過去の 形に s は つけません。`,
`# 音の なかまで おぼえる
ばらばらに おぼえると 大変です。音が 似て いる ものを まとめて、声に 出して おぼえましょう。
| 「オート」の 音 | buy → bought・think → thought・teach → taught |
| かわらない | put → put・cut → cut |
| 最後が t | leave → left・feel → felt・sleep → slept |
| 最後が d | say → said・tell → told・hear → heard |
| 真ん中が かわる | write → wrote・speak → spoke・take → took |
# おぼえ方の 手順
1) 「行く、go、went」と 3つ 続けて 声に 出します。
2) 1日に 3つだけ おぼえます。
3) 次の 日に、日本語だけ 見て 言って みます。
~ I bought a new cap. // わたしは 新しい ぼうしを 買いました。
~ He took a picture. // 彼は 写真を とりました。
~ She put her bag on the desk. // 彼女は かばんを つくえの 上に 置きました。
put は 今と 過去が 同じ 形です。She なのに s が なければ、過去だと 分かります。`,
`# 打ち消すときと たずねるとき
形が かわる 動詞でも、やり方は ed の 動詞と 同じです。didn't や Did を 使って、動詞を もとの 形に もどします。
1) I went to school. を 作ります。
2) 動詞の 前に didn't を 入れます。
3) went を go に もどします。
= I:s|didn't:t|go:v|to school.:p // わたしは 学校に 行きませんでした。
= Did:d|you:s|go:v|there?:p // あなたは そこへ 行きましたか。
# 聞くときは もとの 形、答えるときは 過去の 形
~ Where did you go? // どこへ 行きましたか。
~ I went to Kyoto. // 京都へ 行きました。
~ What did she eat? // 彼女は 何を 食べましたか。
~ She ate a sandwich. // サンドイッチを 食べました。
もとの 形に もどせないと ここで 止まって しまいます。だから、go と went は いつも 2つ いっしょに おぼえます。
x I didn't went to school. // went を go に もどします。
x Did you ate lunch? // eat に もどします。`]
});
