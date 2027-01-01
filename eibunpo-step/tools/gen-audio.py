"""単元の 文から 音声を 作る。
  python3 tools/gen-audio.py s3 s4 …   単元ごとに sprite/<単元>.mp3 と sprite/<単元>.json（文の 一覧と 位置）を 作る。文が 前と 同じなら 作らない。
  python3 tools/gen-audio.py s3r s4r … くわしい説明（units/r*.js）の 音声。sprite/<単元>r.mp3
  python3 tools/gen-audio.py words      まだ 音声の ない 単語を 新しい sprite/w<番号>.mp3 に まとめる
  python3 tools/gen-audio.py why        「確認」の 4つ目の 答えの わけ（units/q4.js）
  python3 tools/gen-audio.py --kana s3  日本語の 読みだけ 出す
  node tools/build-audio.js             json を まとめて audio.js に する
環境：環境変数 TTS の フォルダに voicevox_core（0.vvm・onnxruntime）と kokoro-onnx の モデル。声は 四国めたん(2)、英語は Kokoro af_heart。
読みを 直すときは YOMI・JA に 足す。ない 英単語は 単語表の【】の 読みを 使う。"""
import sys,re,json,os,subprocess,glob,io,wave
import numpy as np
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));K=os.environ.get('TTS','/home/user/tts')
D=json.loads(subprocess.check_output(['node','-e','const {UNITS,WORDS,clipsOf,restClips,Q4W}=require(process.argv[1]+"/tools/load.js");console.log(JSON.stringify({W:WORDS,Q:Q4W,U:Object.fromEntries(UNITS.flatMap(u=>[[u.id,clipsOf(u)],[u.id+"r",restClips(u)]]))}))',root]))
arg=sys.argv[1:];kana='--kana' in arg;arg=[a for a in arg if a!='--kana']
YOMI={'j':'ジェー',"ken's":'ケンズ',"amn't":'アムント','ea':'イーエー','easiest':'イージエスト','goodly':'グッドリー','largest':'ラージェスト','listened':'リスンド','makeing':'メイケイング','enjoy':'エンジョイ','enjoyed':'エンジョイド','sushi':'すし','natto':'ナットー','ease':'イーズ','elect':'エレクト','knowed':'ノウド','himawari':'ひまわり','sakura':'さくら','bored':'ボアード','bore':'ボア','visits':'ビジッツ','hold':'ホールド','coco':'ココ','surprise':'サプライズ','ly':'エルワイ','childs':'チャイルズ','losed':'ルーズド','putted':'プッティド','taked':'テイクド','telled':'テルド','willn\'t':'ウィルント','musts':'マスツ','care':'ケア','fastly':'ファストリー','slow':'スロー','gooder':'グダー','goodest':'グデスト','v':'ブイ','r':'アール','b':'ビー','g':'ジー','while':'ホワイル','tasted':'テイスティド','k':'ケー','m':'エム','p':'ピー','i\'m':'アイム','ied':'アイイーディー','goed':'ゴード','eated':'イーティド','haved':'ハブド','buyed':'バイド','brought':'ブロート','bring':'ブリング','teached':'ティーチド','writed':'ライティド','stop':'ストップ','read':'リード','lead':'リード','tokyo':'トーキョー','ken':'ケン','tom':'トム','emi':'エミ','osaka':'オーサカ',"I'm":'アイム',"You're":'ユーアー',"don't":'ドント',"aren't":'アーント','am':'アム','be':'ビー','are':'アー','a':'ア','not':'ノット','no':'ノー','i':'アイ','you':'ユー','your':'ユア','from':'フロム','do':'ドゥー','yes':'イエス','like':'ライク','have':'ハブ','play':'プレイ','drink':'ドリンク','read':'リード','use':'ユーズ','what':'ワット','the':'ザ','well':'ウェル','busy':'ビジー','singer':'シンガー','is':'イズ','watch':'ウォッチ','japan':'ジャパン','tv':'テレビ',
's':'エス','es':'イーエス','ies':'アイイーエス','y':'ワイ','x':'エックス','o':'オー','n':'エヌ','t':'ティー','d':'ディー','ed':'イーディー','ing':'アイエヌジー','ch':'シーエイチ','e':'イー','er':'イーアール','est':'イーエスティー','f':'エフ','fe':'エフイー','ves':'ブイイーエス','his':'ヒズ','haves':'ハブズ','an':'アン','this':'ディス','that':'ザット',"that's":'ザッツ','it':'イット',"it's":'イッツ',"isn't":'イズント','or':'オア','who':'フー',"who's":'フーズ','he':'ヒー','she':'シー',"he's":'ヒーズ',"she's":'シーズ','how':'ハウ','many':'メニー','some':'サム','any':'エニー','we':'ウィー','they':'ゼイ','these':'ジーズ','those':'ゾーズ','their':'ゼア','them':'ゼム','our':'アワー','us':'アス','her':'ハー','him':'ヒム','me':'ミー','my':'マイ','has':'ハズ','does':'ダズ',"doesn't":'ダズント','to':'トゥー','at':'アット','in':'イン','on':'オン','and':'アンド','with':'ウィズ','very':'ベリー','please':'プリーズ',"let's":'レッツ','new':'ニュー','old':'オールド','big':'ビッグ','book':'ブック','studies':'スタディーズ','goes':'ゴーズ','ms':'ミズ','mr':'ミスター','there':'ゼア','their':'ゼア','then':'ゼン','than':'ザン','through':'スルー','three':'スリー','think':'シンク','thing':'シング','something':'サムシング','anything':'エニシング','nothing':'ナッシング','with':'ウィズ','without':'ウィザウト','mother':'マザー','brother':'ブラザー','father':'ファーザー','teacher':'ティーチャー','go':'ゴー','can':'キャン',"can't":'キャント','will':'ウィル','going':'ゴーイング','was':'ワズ','were':'ワー','did':'ディド',"didn't":'ディドント','when':'ホウェン','where':'ホウェア','which':'ウィッチ','whose':'フーズ','why':'ホワイ','for':'フォー','if':'イフ','by':'バイ','of':'オブ','as':'アズ','if':'イフ','but':'バット','so':'ソー','because':'ビコーズ','more':'モア','most':'モスト','better':'ベター','best':'ベスト','been':'ビーン','since':'シンス','ever':'エバー','never':'ネバー','already':'オールレディ','yet':'イェット','just':'ジャスト','too':'トゥー','it':'イット','must':'マスト','should':'シュッド','may':'メイ','shall':'シャル','would':'ウッド','could':'クッド','made':'メイド','make':'メイク'}
JA=[('行き方','いきかた'),(re.compile('(?<=[のうは] )下(?=(です|に|で|の|が|を|と|、|。))'),'した'),('行きかた','いきかた'),(' → ','、'),('…','、'),(' ／ ','、'),(' / ','、'),('間に 合','まにあ'),('間に合','まにあ'),('年下','としした'),('年上','としうえ'),('中3','ちゅうさん'),(re.compile('(?<![一-龠])中(?![一-龠])'),'なか'),('後から','あとから'),('同じ','おなじ'),('声に','こえに'),('声が','こえが'),('時刻','じこく'),('以上','いじょう'),('途中','とちゅう'),('長けれ','ながけれ'),('「中」','「なか」'),('ぎ方','ぎかた'),('いちばん 下の','いちばん したの'),('1週間','いっしゅうかん'),('かん後','かんご'),('分後','ふんご'),('時、分の','じ、ふんの'),('何と よびますか','なんと よびますか'),('分間','ふんかん'),('間接','かんせつ'),('空なので','からなので'),('片方','かたほう'),('中は','なかは'),('1さつ','いっさつ'),('過去形','かこけい'),('複数形','ふくすうけい'),('進行形','しんこうけい'),('と 後ろ','と、うしろ'),('ing 形','ing けい'),('ingの形','ing の形'),('3日間','みっかかん'),('日間','にちかん'),('最中','さいちゅう'),('降りそう','ふりそう'),(re.compile('(?<![一-龠0-9])数(?![一-龠え])'),'カズ'),(re.compile('(?<![一-龠])国(?![一-龠])'),'クニ'),(re.compile('(?<![一-龠])家(?![一-龠])'),'イエ'),(re.compile('(?:(?<=[ 「、。])|^)人(?=[ 」、])'),'ひと'),(re.compile('(?<=[ 「])好き'),'すき'),('分の 順','ふんの 順'),('否定文','ひていぶん'),('疑問文','ぎもんぶん'),('は いりません','は、要りません'),('「？」','はてなマーク'),('答え方','こたえかた'),('かんたん','簡単'),(' ＝ ','、イコール、'),('＋','と'),('× ',''),('・','、'),('の後ろ','のうしろ'),('後ろ','うしろ'),('最後','さいご'),('後です','あとです'),('が後','があと'),('が 後','が あと'),('後に','あとに'),('その後','そのあと'),('の 後','の あと'),('1人','ひとり'),('2人','ふたり'),('1つ','ひとつ'),('2つ','ふたつ'),('3つ','みっつ'),('4つ','よっつ'),('1語','いちご'),('中に','なかに'),('中で','なかで'),('中身','なかみ'),('何が','なにが'),('何を','なにを'),('何か','なにか'),('何も','なにも'),('何の','なんの'),('「何」','「なに」'),('、何。','、なに。'),('何、','なに、'),('犬','いぬ'),(re.compile('(?<=[いえきけしちつびみりれめ])方'),'かた'),('間違','まちが'),('時間','じかん'),('期間','きかん'),('人間','にんげん'),('週間','しゅうかん'),('年間','ねんかん'),('仲間','なかま'),('間','あいだ'),('弾','ひ'),('上の 文','うえの 文'),('下の 文','したの 文'),('上は','うえは'),('下は','したは'),('上げ','あげ'),('〜',''),('「する」の「','する」の「'),('地名','ちめい'),('同じ人','おなじひと'),('この 本','このほん'),('方が','ほうが'),('方を','ほうを'),('以外','いがい')]
KEEP=re.compile(r"[A-Za-z][A-Za-z']*");LOW={a.lower():b for a,b in YOMI.items()}
def kata(w):
    k=LOW.get(w.lower())
    if k:return k
    m=D['W'].get(w.lower())
    if m:
        k=re.split(r'[ （(]',m.replace('】','').replace('【',''))[0]
        if re.fullmatch('[ァ-ヶー]+',k):return k.replace('ヂ','ジ')
    miss.add(w);return w
miss=set()
def yomi(t):
    for a,b in JA:t=t.replace(a,b) if isinstance(a,str) else a.sub(b,t)
    t=KEEP.sub(lambda x:kata(x[0]),t)
    return re.sub(r'(?<=[ぁ-んァ-ヶー一-龠」]) +(?=[ぁ-んァ-ヶ一-龠「])','',t)
def jobs(a):
    if a=='words':
        done=set()
        for f in glob.glob(root+'/sprite/w*.json')+glob.glob(root+'/sprite/common.json'):done|={c[0] for c in json.load(open(f))}
        L=['en|'+w for w in D['W'] if 'en|'+w not in done];n=len(glob.glob(root+'/sprite/w*.json'))+1
        return f'w{n}',L
    if a=='why':D['U'][a]=['ja|'+w for w in D['Q'].values()]
    f=f'{root}/sprite/{a}.json'
    if os.path.exists(f) and [c[0] for c in json.load(open(f))]==D['U'][a] and not kana:return a,[]
    return a,D['U'][a]
J=[jobs(a) for a in arg];Y={t[3:]:yomi(t[3:]) for _,L in J for t in L if t[:2]=='ja'}
if miss:sys.exit('読みがない: '+' '.join(sorted(miss)))
from voicevox_core.blocking import Onnxruntime,OpenJtalk,Synthesizer,VoiceModelFile
sy=Synthesizer(Onnxruntime.load_once(filename=glob.glob(K+'/ort/lib/libvoicevox_onnxruntime.so')[0]),OpenJtalk(glob.glob(K+'/v/lib/python*/site-packages/pyopenjtalk/dictionary')[0]),cpu_num_threads=int(os.environ.get('VT','2')))
with VoiceModelFile.open(K+'/0.vvm') as m:sy.load_voice_model(m)
if kana:
    # 漢字の 読みを 語ごとに まとめて 出す（tools/yomi-ok.txt に ある ものは 省く）
    import pyopenjtalk
    ok=set(open(root+'/tools/yomi-ok.txt').read().split('\n')) if os.path.exists(root+'/tools/yomi-ok.txt') else set();seen={}
    for t in Y:
        F=pyopenjtalk.run_frontend(Y[t])
        for i,f in enumerate(F):
            if re.search('[一-龠]',f['string']):seen.setdefault(f['string']+'='+f['pron'].replace('’',''),(F[i-1]['string'] if i else '')+f['string']+(F[i+1]['string'] if i+1<len(F) else ''))
    for k,v in seen.items():
        if k not in ok:print(k,v)
    if 'full' in os.environ:
      for t in Y:print(t,'\n   ',re.sub("['_]",'',sy.create_audio_query(Y[t],2).kana))
    sys.exit()
import onnxruntime as ort
from kokoro_onnx import Kokoro
so=ort.SessionOptions();so.intra_op_num_threads=int(os.environ.get('VT','2'))
ko=Kokoro.from_session(ort.InferenceSession(K+'/kokoro-v1.0.onnx',so,providers=['CPUExecutionProvider']),K+'/voices-v1.0.bin');R=24000
SAY={'a':'uh','i':'I','tv':'TV','read':'reed','us':'us'}
def synth(x):
    v,t=x[:2],x[3:]
    if v=='ja':
        w=wave.open(io.BytesIO(sy.synthesis(sy.create_audio_query(Y[t],2),2)));a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    else:a=np.asarray(ko.create(SAY.get(t,t),voice='af_heart',speed=0.85,lang='en-us')[0],np.float32)
    i=np.flatnonzero(np.abs(a)>.004);a=a[max(0,i[0]-1200):i[-1]+2400]
    return np.clip(a*(.075/np.sqrt((a[np.abs(a)>.01]**2).mean())),-.97,.97)
for name,L in J:
    if not L:print(name,'そのまま');continue
    parts=[];pos=0;out=[]
    for x in L:
        a=synth(x);out.append([x,round(len(a)/R,2),round(pos/R,2)]);g=np.zeros(int(.6*R),np.float32);parts+=[a,g];pos+=len(a)+len(g)
    raw=(np.concatenate(parts)*32767).astype(np.int16).tobytes()
    subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(R),'-ac','1','-i','-','-b:a','32k',f'{root}/sprite/{name}.mp3'],input=raw,check=True)
    json.dump(out,open(f'{root}/sprite/{name}.json','w'),ensure_ascii=False,indent=0);print(name,len(L),'文',round(pos/R),'秒',flush=True)
