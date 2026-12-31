"""units.js の 文から 音声を 作り、sprite/<単元>.mp3 と audio.js に 書く。
使い方： python3 tools/gen-audio.py [--kana]     --kana は 読みだけ 出す
環境： TTS フォルダに voicevox_core（0.vvm・onnxruntime）と kokoro-onnx のモデル。声は 四国めたん(2)、英語は Kokoro af_heart。
すでに audio.js に ある 文も 作り直す。読みを 直すときは YOMI・JA に 足す。"""
import sys,re,json,os,subprocess,glob,io,wave
import numpy as np
from concurrent.futures import ThreadPoolExecutor
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));K=os.environ.get('TTS','/home/user/tts')
D=json.loads(subprocess.check_output(['node','-e','''const {UNITS,WORDS}=require(process.argv[1]);const o={};const full=d=>{if(d.t==="W")return d.a[0];const w=d.a[0].split(" ");let k=0;return d.q.replace(/ ―「.*?」/g,"").replace(/＿/g,()=>w[k++])};
o.common=[...["よくできました！","とても良いです。","良いです。","あと少し。もう一度、言ってみましょう。"].map(t=>["ja",t]),...Object.keys(WORDS).map(w=>["en",w])];
for(const u of UNITS){const a=o[u.id]=[];u.talk.forEach(t=>t.say.forEach(s=>a.push([s.v,s.t])));u.ex.forEach(e=>a.push(["en",e.en]));u.quiz.forEach(q=>{q.why.forEach(w=>a.push(["ja",w]));a.push(["en",q.en])});u.drill.forEach(d=>{a.push(["en",d.en]);a.push(["ja",d.hint])});u.write.forEach(d=>{if(d.t!=="S")a.push(["en",full(d)])});u.dlg.lines.forEach(l=>a.push(["en",l[1]]))}
console.log(JSON.stringify(o))''',root+'/units.js']))
YOMI={"I'm":'アイム',"You're":'ユーアー',"don't":'ドント',"aren't":'アーント',"amn't":'アムント','am':'アム','be':'ビー','are':'アー','a':'ア','not':'ノット','no':'ノー','i':'アイ','you':'ユー','your':'ユア','from':'フロム','do':'ドゥー','yes':'イエス','like':'ライク','have':'ハブ','play':'プレイ','drink':'ドリンク','read':'リード','use':'ユーズ','what':'ワット','the':'ザ','well':'ウェル','busy':'ビジー','singer':'シンガー','is':'イズ','watch':'ウォッチ','japan':'ジャパン','tv':'テレビ'}
JA=[('は いりません','は、要りません'),('「？」','はてなマーク'),('答え方','こたえかた'),('かんたん','簡単'),(' ＝ ','、イコール、'),('× ',''),('・','、'),('の後ろ','のうしろ'),('後ろ','うしろ'),('最後','さいご'),('後です','あとです'),('が後','があと'),('が 後','が あと'),('後に なり','あとに なり'),('1人','ひとり'),('1つ','ひとつ'),('2つ','ふたつ'),('1語','いちご'),('中に','なかに'),('中身','なかみ'),('何が','なにが'),('何を','なにを'),('何も','なにも'),('「何」','「なに」'),('、何。','、なに。'),('犬','いぬ'),('間','あいだ'),('弾','ひ'),('上の 文','うえの 文'),('下の 文','したの 文'),('上げ','あげ'),('〜',''),('「する」の「','する」の「'),('地名','ちめい'),('同じ人','おなじひと')]
KEEP=re.compile(r"[A-Za-z][A-Za-z']*")
def yomi(t):
    for a,b in JA:t=t.replace(a,b)
    def f(x):
        w=x[0];k={a.lower():b for a,b in YOMI.items()}.get(w.lower())
        if not k:miss.add(w);return w
        return k
    t=KEEP.sub(f,t)
    return re.sub(r'(?<=[ぁ-んァ-ヶー一-龠」]) +(?=[ぁ-んァ-ヶ一-龠「])','',t)
miss=set()
ja=list(dict.fromkeys(t for v in D.values() for l,t in v if l=='ja'));Y={t:yomi(t) for t in ja}
if miss:sys.exit('読みがない: '+' '.join(sorted(miss)))
from voicevox_core.blocking import Onnxruntime,OpenJtalk,Synthesizer,VoiceModelFile
sy=Synthesizer(Onnxruntime.load_once(filename=glob.glob(K+'/ort/lib/libvoicevox_onnxruntime.so')[0]),OpenJtalk(glob.glob(K+'/v/lib/python*/site-packages/pyopenjtalk/dictionary')[0]))
with VoiceModelFile.open(K+'/0.vvm') as m:sy.load_voice_model(m)
if '--kana' in sys.argv:
    for t in ja:print(t,'\n   ',re.sub("['_]",'',sy.create_audio_query(Y[t],2).kana))
    sys.exit()
from kokoro_onnx import Kokoro
ko=Kokoro(K+'/kokoro-v1.0.onnx',K+'/voices-v1.0.bin');R=24000
SAY={'a':'uh','i':'I','tv':'TV','the':'the','read':'reed'}
def synth(x):
    v,t=x
    if v=='ja':
        w=wave.open(io.BytesIO(sy.synthesis(sy.create_audio_query(Y[t],2),2)));a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    else:a=np.asarray(ko.create(SAY.get(t,t),voice='af_heart',speed=0.85,lang='en-us')[0],np.float32)
    i=np.flatnonzero(np.abs(a)>.004);a=a[max(0,i[0]-1200):i[-1]+2400]
    return np.clip(a*(.075/np.sqrt((a[np.abs(a)>.01]**2).mean())),-.97,.97)
at={}
for name,lst in D.items():
    todo=[x for x in dict.fromkeys(map(tuple,lst)) if x[0]+'|'+x[1] not in at]
    with ThreadPoolExecutor(2) as ex:au=list(ex.map(synth,todo))
    parts=[];pos=0
    for (v,t),a in zip(todo,au):
        at[v+'|'+t]=[name+'.mp3',round(len(a)/R,3),round(pos/R,3)];g=np.zeros(int(.6*R),np.float32);parts+=[a,g];pos+=len(a)+len(g)
    raw=(np.concatenate(parts)*32767).astype(np.int16).tobytes()
    subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(R),'-ac','1','-i','-','-b:a','48k',f'{root}/sprite/{name}.mp3'],input=raw,check=True);print(name,len(todo),'文',round(pos/R),'秒',flush=True)
open(root+'/audio.js','w',encoding='utf8').write('// tools/gen-audio.py が 作る。文 → [ファイル, 長さ, 始まり]\nconst AUDIO='+json.dumps(at,ensure_ascii=False,indent=0)+';\n')
