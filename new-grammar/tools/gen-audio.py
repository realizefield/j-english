"""index.html の DATA で、まだ音声のない文だけ音声を作り、sprite/<名前>.mp3 にまとめて、場所を書きこむ。
使い方： python3 tools/gen-audio.py n1      （n1 は新しく作る mp3 の名前。前と同じ名前は使わない）
        python3 tools/gen-audio.py h06 6 （単元6の 文だけ作る）
        python3 tools/gen-audio.py --kana   （読みだけ確かめる）
環境：VOICEVOX エンジン（localhost:50021、四国めたん id=2）、kokoro-onnx（KOKORO フォルダに onnx と voices）、ffmpeg
読みを直すときは YOMI に足す。"""
import sys,re,json,os,subprocess,urllib.request,urllib.parse,io,wave
import numpy as np
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P=root+'/index.html';K=os.environ.get('KOKORO','/home/user/tts')
src=open(P,encoding='utf8').read();m=re.search(r'^const DATA=(\{.*\});?$',src,re.M);D=json.loads(m[1])
# 日本語の文の中の英語の読み
YOMI={"I'm":'アイム',"don't":'ドント',"didn't":'ディドゥント',"aren't":'アーント',"isn't":'イズント','am':'アム','are':'アー','is':'イズ','be':'ビー','not':'ノット','I':'アイ','you':'ユー','You':'ユー','he':'ヒー','she':'シー','it':'イット','we':'ウィー','We':'ウィー','they':'ゼイ','They':'ゼイ','in':'イン','at':'アット','from':'フロム','home':'ホーム','here':'ヒア','Are':'アー','Is':'イズ','Do':'ドゥー','Did':'ディド','did':'ディド','No':'ノー','Were':'ワー','play':'プレイ','come':'カム','go':'ゴー','eat':'イート','watch':'ウォッチ','drink':'ドリンク','study':'スタディ','like':'ライク','student':'スチューデント','s':'エス','busy':'ビジー','Ken':'ケン','Emma':'エマ','and':'アンド','I の':'アイの'}
EXTRA={'take':'テイク','last':'ラスト','an':'アン','is':'イズ','book':'ブック','she':'シー','have':'ハブ','I':'アイ','or':'オア','bought':'ボート','know':'ノウ','The':'ザ','speaks':'スピークス','yesterday':'イエスタデイ','to':'トゥー','how':'ハウ','what':'ワット','which':'ウィッチ','when':'ウェン','where':'ウェア','who':'フー','that':'ザット','has':'ハズ','make':'メイク','made':'メイド','by':'バイ','can':'キャン','will':'ウィル','could':'クド','would':'ウッド','might':'マイト','should':'シュッド','this':'ディス','cake':'ケイク','windows':'ウィンドウズ','wish':'ウィッシュ','if':'イフ','had':'ハド','for':'フォー','since':'シンス','just':'ジャスト','already':'オールレディ','yet':'イェット','ever':'エバー','never':'ネバー','before':'ビフォー','been':'ビーン','gone':'ゴーン','ago':'アゴー','a':'ア','cook':'クック','bus':'バス','something':'サムシング','start':'スタート','want':'ウォント','say':'セイ','girl':'ガール','shop':'ショップ','lives':'リブズ','next':'ネクスト','door':'ドア','the':'ザ','man':'マン','doctor':'ドクター','does':'ダズ','es':'イーエス','ed':'イーディー','ing':'アイエヌジー','ie':'アイイー','sh':'エスエイチ','ch':'シーエイチ','gh':'ジーエイチ','x':'エックス','o':'オー','a':'エー','i':'アイ','u':'ユー','e':'イー','y':'ワイ','d':'ディー','t':'ティー','do':'ドゥー','have':'ハブ','has':'ハズ','stop':'ストップ','look':'ルック','help':'ヘルプ','visit':'ヴィジット','read':'リード','sing':'シング','listen':'リッスン','see':'シー','goed':'ゴード','went':'ウェント','yesterday':'イエスタデイ','cuts':'カッツ','was':'ワズ','were':'ワー','teacher':'ティーチャー'}
JA=[('の語','のご'),('三単現','さんたんげん'),('過去形','カコケイ'),('何のため','なんのため'),('人か ものか','ひとか、ものか'),('1組','ひとくみ'),('同じ 型','おなじカタ'),('進行形','しんこうけい'),('母音字','ぼいんじ'),('子音字','しいんじ'),('そのまま ','そのまま、'),('オート という','オート、と いう'),('ゴード とは','ゴード、とは'),('・','、'),('形 ','形、'),('動詞 ','動詞、'),('→',''),('中なので','なかなので'),('彼ら','かれら'),('何か','なにか'),('何」','なに」'),('「何','「なに')]
def yomi(t):
    t=re.sub(r'\ba (?=[a-z])','ア ',t)
    t=re.sub(r"[A-Za-z][A-Za-z']*",lambda x:YOMI.get(x[0]) or YOMI.get(x[0].lower()) or EXTRA.get(x[0].lower()) or sys.exit('読みがない: '+x[0]+' / '+t),t)
    for a,b in JA:t=t.replace(a,b)
    return re.sub(r'(?<=[ぁ-んァ-ヶ一-龠]) +(?=[ぁ-んァ-ヶ一-龠「])','',t)
def post(path,body=None,**q):
    r=urllib.request.Request('http://127.0.0.1:50021/'+path+'?'+urllib.parse.urlencode(q),data=json.dumps(body).encode() if body is not None else b'',headers={'Content-Type':'application/json'},method='POST');return urllib.request.urlopen(r).read()
def _walk(x):
    if isinstance(x,(dict,list)):
        yield x
        for y in (x.values() if isinstance(x,dict) else x):yield from _walk(y)
# 英語の 読みが 2つ ある 動詞（発音記号で 指定）
PH=[(r'\blive\b','lˈɪv'),(r'\buse\b','jˈuːz'),(r'\bclose\b','klˈoʊz'),(r'(?<=read, )read\b','ɹˈɛd')]
def phon(t):
    if not any(re.search(a,t) for a,_ in PH) or not re.fullmatch(r"[a-z]+(, [a-z]+)*\.( [a-z]+(, [a-z]+)+\.)*",t):return None
    out=t
    for a,b in PH:out=re.sub(a,'<'+b+'>',out)
    return ''.join(x[1:-1] if x[0]=='<' else x if re.fullmatch(r'[., ]+',x) else ko.tokenizer.phonemize(x,'en-us').strip() for x in re.findall(r'<[^>]+>|[., ]+|[a-z]+',out))
jobs=[] # (声, 文, 書きこむ場所)
def need(v,t,o,k):jobs.append((v,t,o,k))
for u in D['units']:
    for s in u['talk']:
        for x in s['say']:
            if 'c' not in x:need(x['v'],x['t'],x,'c')
    for e in u['ex']:
        if 'c' not in e:need('en',e['en'],e,'c')
    for q in u['quiz']:
        if 'c_en' not in q:need('en',q['en'],q,'c_en')
        if 'wc' not in q:
            q['wc']=[None]*4
        for i,w in enumerate(q['why']):
            if not q['wc'][i]:need('ja',w,q['wc'],i)
    for d in u['drill']:
        if 'c' not in d:need('en',' '.join(d['w'])+d['end'],d,'c')
        if 'hc' not in d:need('ja',d['hint'],d,'hc')
    for l in u['dlg']['lines']:
        if len(l)<4:l.append(None);need('en',l[1],l,3)
def how_need(v,t,o,k):
    if k not in o if isinstance(o,dict) else len(o)<=k or not o[k]:
        if isinstance(o,list):
            while len(o)<=k:o.append(0)
        need(v,t,o,k)
for u in D['units']:
    for h in u.get('how',[]):   # つけ方レッスン
        for s in h['talk']:
            for x in s['say']:how_need(x['v'],x['t'],x,'c')
        for r in h.get('rows',[]):
            for w in r['w']:b,n,t=w['f'];how_need('en',f'{b}, {b[:len(b)-n]+t}.',w,'c')
        for g in h.get('groups',[]):
            for w in g['w']:how_need('en',f'{w[0]}, {w[1]}, {w[5]}.' if len(w)>5 else f'{w[0]}, {w[1]}.',w,4)
if len(sys.argv)>2:   # 単元を しぼる
    keep={id(o) for u in D['units'] if u['lb']==sys.argv[2] for o in _walk(u)};jobs=[j for j in jobs if id(j[2]) in keep]
uniq=list(dict.fromkeys((v,t) for v,t,_,_ in jobs));print(len(jobs),'か所',len(uniq),'文')
if '--kana' in sys.argv:
    from concurrent.futures import ThreadPoolExecutor as X
    ts=[t for v,t in uniq if v=='ja'];[yomi(t) for t in ts]
    for t,b in zip(ts,X(8).map(lambda t:post('audio_query',text=yomi(t),speaker=2),ts)):
            q=json.loads(b);print(t,'\n   ',re.sub("['_]",'',q['kana']))
    sys.exit()
name=sys.argv[1]+'.mp3';out=root+'/sprite/'+name
if os.path.exists(out):sys.exit('その名前はもうあります')
from kokoro_onnx import Kokoro
ko=Kokoro(K+'/kokoro-v1.0.onnx',K+'/voices-v1.0.bin');R=24000;parts=[];pos=0;at={}
for v,t in uniq:
    if v=='ja':
        q=json.loads(post('audio_query',text=yomi(t),speaker=2));q['outputSamplingRate']=R;q['outputStereo']=False
        w=wave.open(io.BytesIO(post('synthesis',q,speaker=2)));a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    else:
        ph=phon(t);a,_=ko.create(ph or t,voice='af_heart',speed=0.9,lang='en-us',is_phonemes=bool(ph));a=np.asarray(a,np.float32)
    n=np.abs(a)>.004;i=np.flatnonzero(n);a=a[max(0,i[0]-1200):i[-1]+2400]
    a=a*(.075/np.sqrt((a[np.abs(a)>.01]**2).mean()));a=np.clip(a,-.97,.97)
    at[v,t]=[name,round(len(a)/R,3),round(pos/R,3)];g=np.zeros(int(.6*R),np.float32);parts+=[a,g];pos+=len(a)+len(g)
raw=(np.concatenate(parts)*32767).astype(np.int16).tobytes()
subprocess.run(['ffmpeg','-v','error','-f','s16le','-ar',str(R),'-ac','1','-i','-','-b:a','48k',out],input=raw,check=True)
for v,t,o,k in jobs:o[k]=at[v,t]
new=json.dumps(D,ensure_ascii=False).replace('</','<\\/')
open(P,'w',encoding='utf8').write(src[:m.start()]+'const DATA='+new+';'+src[m.end():]);print(name,round(pos/R),'秒')
