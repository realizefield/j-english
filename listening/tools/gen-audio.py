"""音声と、単語ごとの時間を作る。
  python3 tools/gen-audio.py 0/4   4つに分けた1つ目を作る（0/1 なら全部）。文が前と同じなら作らない。
  python3 tools/gen-audio.py join  時間を timing.js にまとめる
  python3 tools/gen-audio.py kana  日本語の読みを出す
環境変数 TTS のフォルダに kdur.onnx（kokoro-v1.0 に '/encoder/Clip_output_0' の出力を足したもの）・voices-v1.0.bin・0.vvm・ort/ を置く。
声：F=af_heart M=am_michael Q=af_bella、日本語は VOICEVOX 四国めたん。"""
import sys,os,json,subprocess,glob,io,wave,re,hashlib
import numpy as np
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));K=os.environ.get('TTS','/home/user/tts');R=24000
C=json.loads(subprocess.check_output(['node',root+'/tools/load.js','clips']));arg=sys.argv[1]
T=root+'/tools/times';os.makedirs(T,exist_ok=True);os.makedirs(root+'/audio',exist_ok=True)
if arg=='join':
    o={k:{a:b for a,b in json.load(open(f'{T}/{k}.json')).items() if a!='h'} for k in C}
    open(root+'/timing.js','w').write('const TM='+json.dumps(o,separators=(',',':'))+';\n');print(len(o));sys.exit()
if arg!='kana':
    i,n=map(int,arg.split('/'));ids=[k for j,k in enumerate(C) if j%n==i]
else:ids=[k for k in C if C[k]['v']=='ja']
from voicevox_core.blocking import Onnxruntime,OpenJtalk,Synthesizer,VoiceModelFile
sy=Synthesizer(Onnxruntime.load_once(filename=K+'/ort/lib/libvoicevox_onnxruntime.so'),OpenJtalk(glob.glob(K+'/v/lib/python*/site-packages/pyopenjtalk/open_jtalk_dic*')[0]),cpu_num_threads=1)
with VoiceModelFile.open(K+'/0.vvm') as m:sy.load_voice_model(m)
EN=[('I read a','I red a'),('Ms. ','Miz ')]
PH=[('ˈeɪɑːi','ɑːˈoʊi'),('ɹˈaɪoʊ','ɹiˈoʊ'),('ʃˈʌn','ʃˈuːn'),('tˈækjuːmi','tɑːkˈuːmi'),('kaɪˈoʊɾoʊ','kjˈoʊtoʊ')]
JA=[('木の下','きのした'),('合う絵','あうえ'),('空所','くうしょ'),('モウスト','モースト'),('そのまま答え','そのまま、答え'),('絵','え'),('上は','うえは'),('後ろ','うしろ')]
def yomi(t):
    for a,b in JA:t=t.replace(a,b)
    return t
if arg=='kana':
    for k in ids:
        for t in C[k]['L']:print(t,'\n   ',re.sub("['_]",'',sy.create_audio_query(yomi(t),2).kana))
    sys.exit()
import onnxruntime as ort
from kokoro_onnx import Kokoro
so=ort.SessionOptions();so.intra_op_num_threads=1
se=ort.InferenceSession(K+'/kdur.onnx',so,providers=['CPUExecutionProvider']);ko=Kokoro.from_session(se,K+'/voices-v1.0.bin')
V={'F':'af_heart','M':'am_michael','Q':'af_bella'}
def align(words,ph):
    """音素の並び ph の中で、各単語が始まる位置を返す（単独の読みとつき合わせる）"""
    solo=[];own=[]
    for i,w in enumerate(words):
        p=ko.tokenizer.phonemize(w,'en-us').strip()
        for c in p:solo.append(c);own.append(i)
        solo.append(' ');own.append(i)
    n,m=len(solo),len(ph);S=np.zeros((n+1,m+1));S[:,0]=-np.arange(n+1);S[0]=-np.arange(m+1)
    sc=lambda a,b:(3 if a==' ' else 2) if a==b else (-3 if ' ' in (a,b) else -.5)
    for i in range(1,n+1):
        for j in range(1,m+1):S[i,j]=max(S[i-1,j-1]+sc(solo[i-1],ph[j-1]),S[i-1,j]-1,S[i,j-1]-1)
    i,j=n,m;st=[None]*len(words)
    while i and j:
        if S[i,j]==S[i-1,j-1]+sc(solo[i-1],ph[j-1]):
            if solo[i-1]!=' ':st[own[i-1]]=j-1
            i-=1;j-=1
        elif S[i,j]==S[i-1,j]-1:i-=1
        else:j-=1
    st[0]=0
    for k in range(1,len(st)):
        if st[k] is None or st[k]<=st[k-1]:print('  位置が不明:',words[k],ph);st[k]=min(m-1,st[k-1]+1)
    return st
def norm(a,lead=1200,tail=2400):
    i=np.flatnonzero(np.abs(a)>.004);s=max(0,i[0]-lead);e=min(len(a),i[-1]+tail);a=a[s:e]
    return np.clip(a*(.075/np.sqrt((a[np.abs(a)>.01]**2).mean())),-.97,.97),s
def en(v,t,sp):
    for a,b in EN:t=t.replace(a,b)
    ph=ko.tokenizer.phonemize(t,'en-us')
    for a,b in PH:ph=ph.replace(a,b)
    tk=ko.tokenizer.tokenize(ph);ph=''.join(c for c in ph if c in ko.tokenizer.vocab);assert len(ph)==len(tk)
    au,d=se.run(None,{'tokens':[[0,*tk,0]],'style':np.asarray(ko.get_voice_style(V[v])[len(tk)],np.float32).reshape(1,-1),'speed':np.array([sp],np.float32)})
    au=np.asarray(au,np.float32).ravel();b=np.concatenate([[0],np.cumsum(d.ravel())])*600;assert abs(b[-1]-len(au))<700,(b[-1],len(au))
    W=t.split();st=align(W,ph);a,s=norm(au);out=[]
    for i,p in enumerate(st):
        e=st[i+1] if i+1<len(st) else len(ph)
        out.append([max(0,b[p+1]-s)/R,min(len(a),b[e+1]-s)/R])
    return a,out
def ja(t):
    w=wave.open(io.BytesIO(sy.synthesis(sy.create_audio_query(yomi(t),2),2)));a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    return norm(a)[0]
r2=lambda x:round(float(x),2)
for k in ids:
    c=C[k];sp=.96 if re.search(r't\d',k) else .88;h=hashlib.md5(json.dumps([c,sp,[a for a in (JA if c['v']=='ja' else EN+[('Takumi',1),('Kyoto',1)]) if any(a[0] in (x if isinstance(x,str) else x[1]) for x in c['L'])]]).encode()).hexdigest();f=f'{T}/{k}.json'
    if os.path.exists(f) and json.load(open(f))['h']==h and os.path.exists(f'{root}/audio/{k}.mp3'):continue
    P=[];pos=0;W=[];L=[]
    for n,x in enumerate(c['L']):
        if n:
            gp=c.get('gap',.35 if c['v']=='ja' else 1.5 if x[0]=='Q' else .55 if x[0]!=c['L'][n-1][0] else .4);g=np.zeros(int(gp*R),np.float32);P.append(g);pos+=len(g)/R
        if c['v']=='ja':a=ja(x)
        else:
            a,w=en(x[0],x[1],sp);W+=[[r2(pos+s),r2(pos+e)] for s,e in w]
        L.append([r2(pos),r2(pos+len(a)/R)]);P.append(a);pos+=len(a)/R
    if c.get('bell'):
        t=np.arange(int(1.1*R))/R;P+=[np.zeros(int(.3*R),np.float32),(.22*np.exp(-4*t)*(np.sin(2*np.pi*880*t)+.4*np.sin(2*np.pi*1760*t))).astype(np.float32)]
    P.append(np.zeros(int(.25*R),np.float32))
    subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(R),'-ac','1','-i','-','-b:a','40k',f'{root}/audio/{k}.mp3'],input=(np.concatenate(P)*32767).astype(np.int16).tobytes(),check=True)
    json.dump({'h':h,'w':W,'l':L} if W else {'h':h,'l':L},open(f,'w'));print(k,r2(pos),flush=True)
