// 1段ごとの 練習（中1）。? 日本語 | 英文。[正解/ほか/ほか]＝えらぶ、[正解]＝書く。4択・4択・書く（1問だけ）の 順に 3問。
const TRY1={
s1:[`? わたしは ミカです。 | I [am/are/is/be] Mika.
? わたしは いそがしいです。 | [I am/Am I/I are/I is] busy.
? わたしは ユウタです。 | I [am] Yuta.`,
`? わたしは 生徒です。 | I am [a student/student/a Ken/an student].
? わたしは 料理人です。（cook） | I [am a cook/am cook/are a cook/a am cook].
? わたしは 先生です。 | I am [a] teacher.`,
`? わたしは 日本の 出身です。 | I am [from/a/am/is] Japan.
? わたしは カナダの 出身です。 | I [am from/from/am/are from] Canada.
? わたしは 奈良の 出身です。 | I am [from] Nara.`,
`? あなたは 先生です。 | You [are/am/is/be] a teacher.
? あなたは 生徒です。 | [You are a/You are/You am a/You a are] student.
? あなたは カナダの 出身です。 | You [are] from Canada.`],
s2:[`? わたしは 生徒では ありません。 | I am [not/no/don't/isn't] a student.
? わたしは 医者では ありません。 | I [am not/not am/are not/don't] a doctor.
? あなたは いそがしく ありません。 | You are [not] busy.`,
`? あなたは 先生ですか。 | [Are/Am/You/Is] you a teacher?
? あなたは 神戸の 出身ですか。 | [Are you from/You are from/Are from you/Am you from] Kobe?
? あなたは いそがしいですか。 | [Are] you busy?`,
`? Are you a nurse? に「はい」 | Yes, I [am/are/do/is].
? Are you from Japan? に「はい」 | Yes, [I am/you are/I are/I do].
? Are you busy? に「いいえ」 | No, I [am] not.`],
s3:[`? これは ペンです。 | This [is/am/are/be] a pen.
? これは 本です。 | [This is a/This a/This am a/This are a] book.
? こちらは エミです。 | [This] is Emi.`,
`? あれは 学校です。 | [That/This/It's/Is] is a school.
? あれは 病院です。（hospital） | [That is a/This is a/That a/That are a] hospital.
? あれは 公園です。 | That [is] a park.`,
`? これは りんごです。 | This is [an/a/the/some] apple.
? あれは かさです。（umbrella） | That is [an umbrella/a umbrella/umbrella/umbrella an].
? これは 卵です。 | This is [an] egg.`,
`? これは わたしの かばんです。 | This is [my/I/a/me] bag.
? わたしの 名前は ケンです。 | [My name is/My name/I name is/Name my is] Ken.
? あれは あなたの 本です。 | That is [your] book.`],
s4:[`? これは ペンでは ありません。 | This is [not/no/don't/isn't] a pen.
? これは わたしの かばんでは ありません。 | This [is not/not is/am not/don't] my bag.
? あれは 犬では ありません。 | That is [not] a dog.`,
`? これは あなたの ペンですか。 | [Is/Are/This/Am] this your pen?
? これは レモンですか。 | [Is this a/This is a/Is this/Are this a] lemon?
? あれは 病院ですか。 | [Is] that a hospital?`,
`? Is this a dog? に「はい」 | Yes, [it/this/that/I] is.
? Is this an egg? に「はい」 | Yes, [it is/this is/it/is it].
? Is that your bag? に「いいえ」 | No, it [is] not.`],
s5:[`? これは 何ですか。 | [What/Who/Is/This] is this?
? これは 何ですか。 | [What is this/What this is/Is what this/What are this]?
? あれは 何ですか。 | What [is] that?`,
`? What is this? に「時計です」 | [It/This/Yes/What] is a clock.
? What is this? に「卵です」 | [It is an/It is a/It an/This an is] egg.
? What is that? に「学校です」 | It [is] a school.`,
`? これは お茶ですか、それとも コーヒーですか。 | Is this tea [or/and/but/is] coffee?
? Is this tea or coffee? に「お茶です」 | [It is/It/Is it/This it] tea.
? あれは 犬ですか、それとも ネコですか。 | Is that a dog [or] a cat?`],
s6:[`? これは 新しい 本です。 | This is [a new/new a/new/new an] book.
? これは 古い 本です。（old） | This is [an old/a old/old a/old] book.
? あれは 大きい 犬です。（big） | That is a [big] dog.`,
`? この 本は 新しいです。 | This book is [new/a new/new a/new is].
? この かばんは 古いです。 | This bag [is old/old/is an old/is a old].
? あなたの 犬は 大きいです。 | Your dog [is] big.`,
`? わたしは ネコを 飼って います。（はじめて 話す） | I have [a/the/an/any] cat.
? わたしは ピアノを 弾きます。 | I play [the piano/a piano/an piano/on piano].
? その ネコは 白いです。 | [The] cat is white.`],
s7:[`? 彼は わたしの 兄です。 | [He/She/His/Him] is my brother.
? 彼は カナダの 出身です。 | [He is/She is/He am/He are] from Canada.
? 彼女は 生徒です。 | [She] is a student.`,
`? 彼は 医者では ありません。 | He [isn't/aren't/don't/not] a doctor.
? Is Ken busy? に「はい」 | Yes, [he is/she is/he/he isn't].
? 彼女は 先生ですか。 | [Is] she a teacher?`,
`? 彼は だれですか。 | [Who/What/Whose/Where] is he?
? Who is he? に「わたしの おじです」（uncle） | [He is my/She is my/He my is/He is] uncle.
? あの 女の子は だれですか。 | Who [is] that girl?`],
s8:[`? わたしは 牛乳を 飲みます。 | I [drink milk/milk drink/am milk/milk am drink].
? わたしは 本を 読みます。（read） | I [read books/books read/read book/am read books].
? わたしは テニスを します。（play） | I [play] tennis.`,
`? わたしは ネコが 好きです。 | I [like/am like/am/likes] cats.
? わたしは 犬が 好きです。 | [I like/I am like/I am/Like I] dogs.
? わたしは 生徒です。 | I [am] a student.`,
`? わたしは コーヒーを 飲みません。 | I [don't/am not/not/doesn't] drink coffee.
? わたしは ネコが 好きでは ありません。 | I [don't like/am not like/not like/don't] cats.
? わたしは テニスを しません。 | I [don't] play tennis.`,
`? あなたは この ペンを 使いますか。 | [Do/Are/Does/Am] you use this pen?
? あなたは テニスを しますか。 | [Do you play/Are you play/You do play/Do play you] tennis?
? あなたは ネコが 好きですか。 | [Do] you like cats?`,
`? あなたは 何を 読みますか。 | What [do/are/is/am] you read?
? あなたは 何を 飲みますか。（drink） | [What do you drink/What you drink/What are you drink/What drink you]?
? あなたは 何が 好きですか。 | [What] do you like?`],
s9:[`? わたしは 犬を 2ひき 飼って います。 | I have two [dogs/dog/a dog/doges].
? わたしは 本を 5さつ 持って います。 | I have [five books/five book/five a book/book five].
? わたしは ペンを 3本 持って います。（pen） | I have three [pens].`,
`? 箱を 2つ | two [boxes/boxs/box/a box]
? 子どもが 2人（child） | two [children/childs/child/childrens]
? 町を 3つ（city） | three [cities]`,
`? わたしは 本を 何さつか 持って います。 | I have [some/any/a/an] books.
? あなたは 本を 何さつか 持って いますか。 | Do you have [any books/any book/a books/any a book]?
? わたしは ペンを 1本も 持って いません。 | I don't have [any] pens.`,
`? あなたは 犬を 何びき 飼って いますか。 | How many [dogs/dog/a dog/the dog] do you have?
? あなたは ペンを 何本 持って いますか。 | [How many pens/How many pen/How many do pens/How pens many] do you have?
? あなたは 本を 何さつ 持って いますか。 | [How] many books do you have?`],
s10:[`? わたしたちは 友だちです。 | [We/They/He/I] are friends.
? （ケンと エミは）→ 彼らは | Ken and Emi = [They/He/We/It]
? 彼らは 生徒です。 | [They] are students.`,
`? 彼らは 生徒です。 | They [are/is/am/be] students.
? わたしたちは 先生では ありません。 | We [are not/is not/am not/don't] teachers.
? わたしたちは いそがしいです。 | We [are] busy.`,
`? これらは わたしの 本です。 | [These/This/That/It] are my books.
? これらは ペンです。 | [These are/This is/These is/That are] pens.
? あれらは 卵です。 | [Those] are eggs.`,
`? 彼らは サッカーを します。 | They [play/are play/plays/playing] soccer.
? 彼らは テニスを しますか。 | [Do they play/Are they play/Does they play/They do play] tennis?
? わたしたちは サッカーを しません。 | We [don't] play soccer.`],
s11:[`? これは 彼の 自転車です。 | This is [his/he/him/she] bike.
? これは わたしたちの 学校です。 | This is [our school/we school/us school/ours school].
? 彼女の 名前は アヤです。 | [Her] name is Aya.`,
`? わたしは 彼を 知って います。 | I know [him/he/his/she].
? わたしを 手伝って ください。（help） | Please [help me/help I/help my/help mine].
? わたしは 彼女が 好きです。 | I like [her].`,
`? （わたしは・わたしの・わたしを）I, my, □ | I, my, [me/mine/I/we]
? 彼は わたしの 友だちです。わたしは 彼が 好きです。 | He is my friend. I like [him/he/his/her].
? （彼は・彼の・彼を）he, his, □ | he, his, [him]`],
s12:[`? 彼は テニスを します。 | He [plays/play/is play/playes] tennis.
? わたしの 母は 本を 読みます。（read） | My mother [reads books/read books/reads a books/is read books].
? エミは ネコが 好きです。（like） | Emi [likes] cats.`,
`? 彼女は 学校へ 行きます。 | She [goes/gos/go/is go] to school.
? ケンは 英語を 勉強します。（study） | Ken [studies/studys/study/studyes] English.
? 彼は テレビを 見ます。（watch） | He [watches] TV.`,
`? 彼女は ネコを 飼って います。 | She [has/have/haves/is have] a cat.
? わたしは 自転車を 持って います。 | I [have/has/am have/haves] a bike.
? トムは 自転車を 持って います。 | Tom [has] a bike.`],
s13:[`? 彼は テニスを しません。 | He doesn't [play/plays/playing/to play] tennis.
? トムは 車を 持って いません。 | Tom [doesn't have/doesn't has/don't have/isn't have] a car.
? 彼女は 牛乳が 好きでは ありません。 | She [doesn't] like milk.`,
`? 彼は ネコが 好きですか。 | [Does/Do/Is/Are] he like cats?
? Does he like cats? に「はい」 | Yes, [he does/he is/he do/he doesn't].
? 彼女は テニスを しますか。 | [Does] she play tennis?`,
`? 彼女は 何を 食べますか。 | What [does/do/is/are] she eat?
? 彼女は パンを 食べます。（答え） | She [eats/eat/is eat/does eats] bread.
? 彼は 何を 読みますか。 | What does he [read]?`],
s14:[`? ドアを 開けなさい。 | [Open/Opens/You open/To open] the door.
? ここに すわって ください。（sit） | Please [sit/sits/sitting/to sit] here.
? 静かに しなさい。 | [Be] quiet.`,
`? ここで 走らないで。 | [Don't/Not/Doesn't/No] run here.
? ドアを 開けないで。 | [Don't open/Not open/Doesn't open/Don't opens] the door.
? おくれないで。 | Don't [be] late.`,
`? サッカーを しましょう。 | [Let's/Do/Don't/Let] play soccer.
? 昼食を 食べましょう。（eat） | [Let's eat/Let's eats/Let's eating/Let eat] lunch.
? 公園へ 行きましょう。 | [Let's] go to the park.`],
s15:[`? この 自転車は わたしのものです。 | This bike is [mine/my/me/I].
? あの かばんは 彼女のものです。 | That bag [is hers/hers/is her/is she].
? この ペンは あなたのものです。 | This pen is [yours].`,
`? これは ケンの かばんです。 | This is [Ken's/Kens/Ken/Ken is] bag.
? これは わたしの 母の 車です。 | This is my [mother's car/mothers car/mother car/mother is car].
? この かばんは エミのものです。 | This bag is [Emi's].`,
`? これは だれの かばんですか。 | [Whose/Who/What/Whose is] bag is this?
? Whose bag is this? に「わたしのものです」 | It's [mine/my/me/I].
? あれは だれの 本ですか。 | [Whose] book is that?`],
s16:[`? 7時30分です。 | [It/This/Now/That] is seven thirty.
? わたしは 6時に 起きます。 | I get up [at six/on six/in six/six at].
? 何時ですか。 | What [time] is it?`,
`? 月曜日です。 | It is [Monday/monday/a Monday/the Monday].
? わたしは 日曜日に テニスを します。 | I play tennis [on Sunday/in Sunday/at Sunday/Sunday on].
? 今日は 何曜日ですか。 | What [day] is it today?`,
`? 5月5日です。 | It is May [fifth/five/fiveth/fifths].
? わたしの たん生日は 5月です。 | My birthday is [in May/on May/at May/May in].
? 6月1日です。 | It is June [first].`,
`? 晴れです。 | It is [sunny/sun/a sunny/suns].
? 天気は どうですか。 | [How is the/How the/How is/Who is the] weather?
? 今日は 寒いです。（cold） | It is [cold] today.`],
s17:[`? ネコは つくえの 上に います。 | The cat is [on/in/under/of] the desk.
? ネコは いすの 下に います。（chair） | The cat is [under the chair/on the chair/under chair the/chair under the].
? ボールは 箱の 中に あります。 | The ball is [in] the box.`,
`? 夕食の 前に | [before/after/on/in] dinner
? わたしは 夕食の 後に 勉強します。 | I study [after dinner/before dinner/dinner after/on dinner].
? 昼食の 後に | [after] lunch`,
`? ケンと いっしょに | [with/by/for/on] Ken
? わたしは 電車で 学校へ 行きます。（train） | I go to school [by train/on train/by a train/with train].
? バスで | [by] bus`,
`? 犬と ネコ | dogs [and/but/or/is] cats
? お茶ですか、それとも 牛乳ですか。 | Is this tea [or milk/and milk/milk or/but milk]?
? ネコは 好きですが、犬は 好きでは ありません。 | I like cats, [but] I don't like dogs.`],
s18:[`? わたしの かばんは どこですか。 | [Where/When/What/Who] is my bag?
? あなたは どこに 住んで いますか。 | [Where do you/Where are you/Where you/When do you] live?
? ケンは どこに いますか。 | Where [is] Ken?`,
`? あなたの たん生日は いつですか。 | [When/Where/Who/What] is your birthday?
? 彼は いつ テニスを しますか。 | [When does he/When he/When do he/Where does he] play tennis?
? あなたは いつ 勉強しますか。 | When [do] you study?`,
`? あなたの かばんは どちらですか。 | [Which/Who/When/How] is your bag?
? お茶と 牛乳では、どちらが ほしいですか。 | [Which do you/Which are you/Which you/Who do you] want, tea or milk?
? どの 本が あなたのものですか。 | [Which] book is yours?`,
`? だれ？ | [Who/Whose/Where/When] is she?
? 彼は どこに 住んで いますか。 | [Where does he/Where do he/Where he/Where is he] live?
? 何？ | [What] is this?`],
s19:[`? あなたは どうやって 学校へ 来ますか。 | [How/What/Who/Where] do you come to school?
? 天気は どうですか。 | [How is/What is/How are/How does] the weather?
? お母さんは お元気ですか。 | [How] is your mother?`,
`? 本を 何さつ 持って いますか。 | How [many/much/old/tall] books do you have?
? 水を どのくらい 飲みますか。 | [How much water/How many water/How water much/How much waters] do you drink?
? この かばんは いくらですか。 | How [much] is this bag?`,
`? あなたは 何さいですか。 | How [old/tall/many/much] are you?
? 彼は どのくらい 背が 高いですか。 | [How tall is/How is tall/How tall are/How old is] he?
? この 川は どのくらい 長いですか。 | How [long] is this river?`],
s20:[`? わたしは 泳げます。 | I can [swim/swims/to swim/swimming].
? エミは ピアノを 弾けます。（play） | Emi [can play/can plays/cans play/play can] the piano.
? 彼は 泳げます。 | He [can] swim.`,
`? わたしは 泳げません。 | I [can't/don't can/am not/not can] swim.
? 彼女は 料理が できません。（cook） | She [can't cook/don't can cook/can't cooks/isn't cook].
? 彼は 運転できません。（drive） | He [can't] drive.`,
`? あなたは 泳げますか。 | [Can/Do/Are/Does] you swim?
? わたしを 手伝って くれる？ | [Can you help/Are you help/Can help you/Do you can help] me?
? この ペンを 使っても いい？ | [Can=May] I use this pen?`],
s21:[`? わたしは 本を 読んで います。 | I am [reading/read/reads/to read] a book.
? 彼らは 料理を して います。（cook） | They [are cooking/is cooking/are cook/are cooks].
? 彼は 走って います。 | He [is] running.`,
`? make ＋ ing | [making/makeing/makking/makeng]
? わたしは 手紙を 書いて います。（write） | I am [writing/writeing/writting/write] a letter.
? run ＋ ing | [running]`,
`? 彼は 眠って いません。 | He [isn't/doesn't/don't/aren't] sleeping.
? あなたは 何を して いますか。 | What [are you/do you/you are/is you] doing?
? 彼は 眠って いますか。 | [Is] he sleeping?`,
`? わたしは 毎日 テニスを します。 | I [play/am playing/playing/plays] tennis every day.
? 彼女は 今 料理を して います。（cook） | She [is cooking/cooking/is cook/are cooking] now.
? わたしは 今 テニスを して います。 | I am [playing] tennis now.`],
s22:[`? わたしは 昨日 テニスを しました。 | I [played/play/am played/playing] tennis yesterday.
? わたしたちは 部屋を そうじしました。（clean） | We [cleaned/clean/cleanned/cleans] the room.
? 彼は お母さんを 手伝いました。（help） | He [helped] his mother.`,
`? study の 過去の 形 | [studied/studyed/studed/studies]
? バスが 止まりました。（stop） | The bus [stopped/stoped/stop/stopping].
? like の 過去の 形 | [liked]`,
`? わたしは テニスを しませんでした。 | I didn't [play/played/plays/playing] tennis.
? わたしは 勉強しませんでした。（study） | I [didn't study/didn't studied/don't study/wasn't study].
? 彼は テレビを 見ませんでした。 | He [didn't] watch TV.`,
`? あなたは テニスを しましたか。 | [Did/Do/Were/Are] you play tennis?
? あなたは 何を 料理しましたか。（cook） | [What did you/What do you/What were you/What you did] cook?
? Did you play tennis? に「はい」 | Yes, I [did].`],
s23:[`? わたしは 公園に 行きました。 | I [went/goed/go/goes] to the park.
? わたしは ケンを 見ました。（see） | I [saw Ken/see Ken/seed Ken/Ken saw].
? わたしは 昼食を 食べました。（have） | I [had] lunch.`,
`? buy の 過去の 形 | [bought/buyed/boght/buied]
? 彼は 写真を とりました。（take） | He [took/taked/take/taken] a picture.
? put の 過去の 形 | [put]`,
`? わたしは 学校に 行きませんでした。 | I didn't [go/went/goed/goes] to school.
? あなたは どこへ 行きましたか。 | [Where did you go/Where do you/Where you did/Where were you]?
? あなたは そこへ 行きましたか。 | [Did] you go there?`]
};
for(const k in TRY1)READ[k]=READ[k].map((t,i)=>t+'\n'+TRY1[k][i]);
