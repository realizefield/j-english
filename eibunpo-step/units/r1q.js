// 1段ごとの 練習（中1）。? 日本語 | 英文。[正解/ほか/ほか]＝えらぶ、[正解]＝書く。やさしい 順に 3問。
const TRY1={
s1:[`? わたしは ミカです。 | I [am/are/is] Mika.
? わたしは ユウタです。 | I [am] Yuta.
? わたしは いそがしいです。 | [I am] busy.`,
`? わたしは 生徒です。 | I am [a student/student/a Ken].
? わたしは 先生です。 | I am [a] teacher.
? わたしは 料理人です。（cook） | I [am a cook].`,
`? わたしは 日本の 出身です。 | I am [from/a/am] Japan.
? わたしは 奈良の 出身です。 | I am [from] Nara.
? わたしは カナダの 出身です。 | I [am from] Canada.`,
`? あなたは 先生です。 | You [are/am/is] a teacher.
? あなたは カナダの 出身です。 | You [are] from Canada.
? あなたは 生徒です。 | [You are a] student.`],
s2:[`? わたしは 生徒では ありません。 | I am [not/no/don't] a student.
? あなたは いそがしく ありません。 | You are [not] busy.
? わたしは 医者では ありません。 | I [am not] a doctor.`,
`? あなたは 先生ですか。 | [Are/Am/You] you a teacher?
? あなたは いそがしいですか。 | [Are] you busy?
? あなたは 神戸の 出身ですか。 | [Are you from] Kobe?`,
`? Are you a nurse? に「はい」 | Yes, I [am/are/do].
? Are you busy? に「いいえ」 | No, I [am] not.
? Are you from Japan? に「はい」 | Yes, [I am].`],
s3:[`? これは ペンです。 | This [is/am/are] a pen.
? こちらは エミです。 | [This] is Emi.
? これは 本です。 | [This is a] book.`,
`? あれは 学校です。 | [That/This/It's] is a school.
? あれは 公園です。 | That [is] a park.
? あれは 病院です。（hospital） | [That is a] hospital.`,
`? これは りんごです。 | This is [an/a/the] apple.
? これは 卵です。 | This is [an] egg.
? あれは かさです。（umbrella） | That is [an umbrella].`,
`? これは わたしの かばんです。 | This is [my/I/a] bag.
? あれは あなたの 本です。 | That is [your] book.
? わたしの 名前は ケンです。 | [My name is] Ken.`],
s4:[`? これは ペンでは ありません。 | This is [not/no/don't] a pen.
? あれは 犬では ありません。 | That is [not] a dog.
? これは わたしの かばんでは ありません。 | This [is not] my bag.`,
`? これは あなたの ペンですか。 | [Is/Are/This] this your pen?
? あれは 病院ですか。 | [Is] that a hospital?
? これは レモンですか。 | [Is this a] lemon?`,
`? Is this a dog? に「はい」 | Yes, [it/this/that] is.
? Is that your bag? に「いいえ」 | No, it [is] not.
? Is this an egg? に「はい」 | Yes, [it is].`],
s5:[`? これは 何ですか。 | [What/Who/Is] is this?
? あれは 何ですか。 | What [is] that?
? これは 何ですか。 | [What is this]?`,
`? What is this? に「時計です」 | [It/This/Yes] is a clock.
? What is that? に「学校です」 | It [is] a school.
? What is this? に「卵です」 | [It is an] egg.`,
`? これは お茶ですか、それとも コーヒーですか。 | Is this tea [or/and/but] coffee?
? あれは 犬ですか、それとも ネコですか。 | Is that a dog [or] a cat?
? Is this tea or coffee? に「お茶です」 | [It is] tea.`],
s6:[`? これは 新しい 本です。 | This is [a new/new a/new] book.
? あれは 大きい 犬です。（big） | That is a [big] dog.
? これは 古い 本です。（old） | This is [an old] book.`,
`? この 本は 新しいです。 | This book is [new/a new/new a].
? あなたの 犬は 大きいです。 | Your dog [is] big.
? この かばんは 古いです。 | This bag [is old].`,
`? わたしは ネコを 飼って います。（はじめて 話す） | I have [a/the/an] cat.
? その ネコは 白いです。 | [The] cat is white.
? わたしは ピアノを 弾きます。 | I play [the piano].`],
s7:[`? 彼は わたしの 兄です。 | [He/She/His] is my brother.
? 彼女は 生徒です。 | [She] is a student.
? 彼は カナダの 出身です。 | [He is] from Canada.`,
`? 彼は 医者では ありません。 | He [isn't/aren't/don't] a doctor.
? 彼女は 先生ですか。 | [Is] she a teacher?
? Is Ken busy? に「はい」 | Yes, [he is].`,
`? 彼は だれですか。 | [Who/What/Whose] is he?
? あの 女の子は だれですか。 | Who [is] that girl?
? Who is he? に「わたしの おじです」（uncle） | [He is my] uncle.`],
s8:[`? わたしは 牛乳を 飲みます。 | I [drink milk/milk drink/am milk].
? わたしは テニスを します。（play） | I [play] tennis.
? わたしは 本を 読みます。（read） | I [read books].`,
`? わたしは ネコが 好きです。 | I [like/am like/am] cats.
? わたしは 生徒です。 | I [am] a student.
? わたしは 犬が 好きです。 | [I like] dogs.`,
`? わたしは コーヒーを 飲みません。 | I [don't/am not/not] drink coffee.
? わたしは テニスを しません。 | I [don't] play tennis.
? わたしは ネコが 好きでは ありません。 | I [don't like] cats.`,
`? あなたは この ペンを 使いますか。 | [Do/Are/Does] you use this pen?
? あなたは ネコが 好きですか。 | [Do] you like cats?
? あなたは テニスを しますか。 | [Do you play] tennis?`,
`? あなたは 何を 読みますか。 | What [do/are/is] you read?
? あなたは 何が 好きですか。 | [What] do you like?
? あなたは 何を 飲みますか。（drink） | [What do you drink]?`],
s9:[`? わたしは 犬を 2ひき 飼って います。 | I have two [dogs/dog/a dog].
? わたしは ペンを 3本 持って います。（pen） | I have three [pens].
? わたしは 本を 5さつ 持って います。 | I have [five books].`,
`? 箱を 2つ | two [boxes/boxs/box]
? 町を 3つ（city） | three [cities]
? 子どもが 2人（child） | two [children]`,
`? わたしは 本を 何さつか 持って います。 | I have [some/any/a] books.
? わたしは ペンを 1本も 持って いません。 | I don't have [any] pens.
? あなたは 本を 何さつか 持って いますか。 | Do you have [any books]?`,
`? あなたは 犬を 何びき 飼って いますか。 | How many [dogs/dog/a dog] do you have?
? あなたは 本を 何さつ 持って いますか。 | [How] many books do you have?
? あなたは ペンを 何本 持って いますか。 | [How many pens] do you have?`],
s10:[`? わたしたちは 友だちです。 | [We/They/He] are friends.
? 彼らは 生徒です。 | [They] are students.
? （ケンと エミは）→ 彼らは | Ken and Emi = [They]`,
`? 彼らは 生徒です。 | They [are/is/am] students.
? わたしたちは いそがしいです。 | We [are] busy.
? わたしたちは 先生では ありません。 | We [are not] teachers.`,
`? これらは わたしの 本です。 | [These/This/That] are my books.
? あれらは 卵です。 | [Those] are eggs.
? これらは ペンです。 | [These are] pens.`,
`? 彼らは サッカーを します。 | They [play/are play/plays] soccer.
? わたしたちは サッカーを しません。 | We [don't] play soccer.
? 彼らは テニスを しますか。 | [Do they play] tennis?`],
s11:[`? これは 彼の 自転車です。 | This is [his/he/him] bike.
? 彼女の 名前は アヤです。 | [Her] name is Aya.
? これは わたしたちの 学校です。 | This is [our school].`,
`? わたしは 彼を 知って います。 | I know [him/he/his].
? わたしは 彼女が 好きです。 | I like [her].
? わたしを 手伝って ください。（help） | Please [help me].`,
`? （わたしは・わたしの・わたしを）I, my, □ | I, my, [me/mine/I]
? （彼は・彼の・彼を）he, his, □ | he, his, [him]
? 彼は わたしの 友だちです。わたしは 彼が 好きです。 | He is my friend. I like [him].`],
s12:[`? 彼は テニスを します。 | He [plays/play/is play] tennis.
? エミは ネコが 好きです。（like） | Emi [likes] cats.
? わたしの 母は 本を 読みます。（read） | My mother [reads books].`,
`? 彼女は 学校へ 行きます。 | She [goes/gos/go] to school.
? 彼は テレビを 見ます。（watch） | He [watches] TV.
? ケンは 英語を 勉強します。（study） | Ken [studies] English.`,
`? 彼女は ネコを 飼って います。 | She [has/have/haves] a cat.
? トムは 自転車を 持って います。 | Tom [has] a bike.
? わたしは 自転車を 持って います。 | I [have] a bike.`],
s13:[`? 彼は テニスを しません。 | He doesn't [play/plays/playing] tennis.
? 彼女は 牛乳が 好きでは ありません。 | She [doesn't] like milk.
? トムは 車を 持って いません。 | Tom [doesn't have] a car.`,
`? 彼は ネコが 好きですか。 | [Does/Do/Is] he like cats?
? 彼女は テニスを しますか。 | [Does] she play tennis?
? Does he like cats? に「はい」 | Yes, [he does].`,
`? 彼女は 何を 食べますか。 | What [does/do/is] she eat?
? 彼は 何を 読みますか。 | What does he [read]?
? 彼女は パンを 食べます。（答え） | She [eats] bread.`],
s14:[`? ドアを 開けなさい。 | [Open/Opens/You open] the door.
? 静かに しなさい。 | [Be] quiet.
? ここに すわって ください。（sit） | Please [sit] here.`,
`? ここで 走らないで。 | [Don't/Not/Doesn't] run here.
? ドアを 開けないで。 | [Don't open] the door.
? おくれないで。 | Don't [be] late.`,
`? サッカーを しましょう。 | [Let's/Do/Don't] play soccer.
? 公園へ 行きましょう。 | [Let's] go to the park.
? 昼食を 食べましょう。（eat） | [Let's eat] lunch.`],
s15:[`? この 自転車は わたしのものです。 | This bike is [mine/my/me].
? この ペンは あなたのものです。 | This pen is [yours].
? あの かばんは 彼女のものです。 | That bag [is hers].`,
`? これは ケンの かばんです。 | This is [Ken's/Kens/Ken] bag.
? この かばんは エミのものです。 | This bag is [Emi's].
? これは わたしの 母の 車です。 | This is my [mother's car].`,
`? これは だれの かばんですか。 | [Whose/Who/What] bag is this?
? あれは だれの 本ですか。 | [Whose] book is that?
? Whose bag is this? に「わたしのものです」 | It's [mine].`],
s16:[`? 7時30分です。 | [It/This/Now] is seven thirty.
? 何時ですか。 | What [time] is it?
? わたしは 6時に 起きます。 | I get up [at six].`,
`? 月曜日です。 | It is [Monday/monday/a Monday].
? 今日は 何曜日ですか。 | What [day] is it today?
? わたしは 日曜日に テニスを します。 | I play tennis [on Sunday=on Sundays].`,
`? 5月5日です。 | It is May [fifth/five/fiveth].
? 6月1日です。 | It is June [first].
? わたしの たん生日は 5月です。 | My birthday is [in May].`,
`? 晴れです。 | It is [sunny/sun/a sunny].
? 今日は 寒いです。（cold） | It is [cold] today.
? 天気は どうですか。 | [How is the] weather?`],
s17:[`? ネコは つくえの 上に います。 | The cat is [on/in/under] the desk.
? ボールは 箱の 中に あります。 | The ball is [in] the box.
? ネコは いすの 下に います。（chair） | The cat is [under the chair].`,
`? 夕食の 前に | [before/after/on] dinner
? 昼食の 後に | [after] lunch
? わたしは 夕食の 後に 勉強します。 | I study [after dinner].`,
`? ケンと いっしょに | [with/by/for] Ken
? バスで | [by] bus
? わたしは 電車で 学校へ 行きます。（train） | I go to school [by train].`,
`? 犬と ネコ | dogs [and/but/or] cats
? ネコは 好きですが、犬は 好きでは ありません。 | I like cats, [but] I don't like dogs.
? お茶ですか、それとも 牛乳ですか。 | Is this tea [or milk]?`],
s18:[`? わたしの かばんは どこですか。 | [Where/When/What] is my bag?
? ケンは どこに いますか。 | Where [is] Ken?
? あなたは どこに 住んで いますか。 | [Where do you] live?`,
`? あなたの たん生日は いつですか。 | [When/Where/Who] is your birthday?
? あなたは いつ 勉強しますか。 | When [do] you study?
? 彼は いつ テニスを しますか。 | [When does he] play tennis?`,
`? あなたの かばんは どちらですか。 | [Which/Who/When] is your bag?
? どの 本が あなたのものですか。 | [Which] book is yours?
? お茶と 牛乳では、どちらが ほしいですか。 | [Which do you] want, tea or milk?`,
`? だれ？ | [Who/Whose/Where] is she?
? 何？ | [What] is this?
? 彼は どこに 住んで いますか。 | [Where does he] live?`],
s19:[`? あなたは どうやって 学校へ 来ますか。 | [How/What/Who] do you come to school?
? お母さんは お元気ですか。 | [How] is your mother?
? 天気は どうですか。 | [How is] the weather?`,
`? 本を 何さつ 持って いますか。 | How [many/much/old] books do you have?
? この かばんは いくらですか。 | How [much] is this bag?
? 水を どのくらい 飲みますか。 | [How much water] do you drink?`,
`? あなたは 何さいですか。 | How [old/tall/many] are you?
? この 川は どのくらい 長いですか。 | How [long] is this river?
? 彼は どのくらい 背が 高いですか。 | [How tall is] he?`],
s20:[`? わたしは 泳げます。 | I can [swim/swims/to swim].
? 彼は 泳げます。 | He [can] swim.
? エミは ピアノを 弾けます。（play） | Emi [can play] the piano.`,
`? わたしは 泳げません。 | I [can't/don't can/am not] swim.
? 彼は 運転できません。（drive） | He [can't] drive.
? 彼女は 料理が できません。（cook） | She [can't cook].`,
`? あなたは 泳げますか。 | [Can/Do/Are] you swim?
? この ペンを 使っても いい？ | [Can=May] I use this pen?
? わたしを 手伝って くれる？ | [Can you help=Will you help=Could you help] me?`],
s21:[`? わたしは 本を 読んで います。 | I am [reading/read/reads] a book.
? 彼は 走って います。 | He [is] running.
? 彼らは 料理を して います。（cook） | They [are cooking].`,
`? make ＋ ing | [making/makeing/makking]
? run ＋ ing | [running]
? わたしは 手紙を 書いて います。（write） | I am [writing] a letter.`,
`? 彼は 眠って いません。 | He [isn't/doesn't/don't] sleeping.
? 彼は 眠って いますか。 | [Is] he sleeping?
? あなたは 何を して いますか。 | What [are you] doing?`,
`? わたしは 毎日 テニスを します。 | I [play/am playing/playing] tennis every day.
? わたしは 今 テニスを して います。 | I am [playing] tennis now.
? 彼女は 今 料理を して います。（cook） | She [is cooking] now.`],
s22:[`? わたしは 昨日 テニスを しました。 | I [played/play/am played] tennis yesterday.
? 彼は お母さんを 手伝いました。（help） | He [helped] his mother.
? わたしたちは 部屋を そうじしました。（clean） | We [cleaned] the room.`,
`? study の 過去の 形 | [studied/studyed/studed]
? like の 過去の 形 | [liked]
? バスが 止まりました。（stop） | The bus [stopped].`,
`? わたしは テニスを しませんでした。 | I didn't [play/played/plays] tennis.
? 彼は テレビを 見ませんでした。 | He [didn't] watch TV.
? わたしは 勉強しませんでした。（study） | I [didn't study].`,
`? あなたは テニスを しましたか。 | [Did/Do/Were] you play tennis?
? Did you play tennis? に「はい」 | Yes, I [did].
? あなたは 何を 料理しましたか。（cook） | [What did you] cook?`],
s23:[`? わたしは 公園に 行きました。 | I [went/goed/go] to the park.
? わたしは 昼食を 食べました。（have） | I [had] lunch.
? わたしは ケンを 見ました。（see） | I [saw Ken].`,
`? buy の 過去の 形 | [bought/buyed/boght]
? put の 過去の 形 | [put]
? 彼は 写真を とりました。（take） | He [took] a picture.`,
`? わたしは 学校に 行きませんでした。 | I didn't [go/went/goed] to school.
? あなたは そこへ 行きましたか。 | [Did] you go there?
? あなたは どこへ 行きましたか。 | [Where did you go]?`]
};
for(const k in TRY1)READ[k]=READ[k].map((t,i)=>t+'\n'+TRY1[k][i]);
