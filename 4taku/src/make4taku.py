#!/usr/bin/env python3
"""爆速英文法の旧ページ(EAxx.html)の例文はそのまま使い、4択版のページを作る。
使い方: python3 make4taku.py <旧j-englishフォルダ> units/EA01.json <出力フォルダ>"""
import json, re, sys, html, random, pathlib
E = html.escape
old, cfgp, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]), pathlib.Path(sys.argv[3])
cfg = json.loads(cfgp.read_text(encoding="utf8"))
src = (old / f'{cfg["id"]}.html').read_text(encoding="utf8")
data = json.loads(re.search(r"const MASTER_DATA = (\{.*?\});\n", src).group(1))
dic = json.loads(re.search(r"const DICT = (\{.*?\});\n", src).group(1))
rnd = random.Random(cfg["id"])
def sform(v):
    if v == "have": return "has"
    if v.endswith("y") and v[-2] not in "aeiou": return v[:-1] + "ies"
    if v.endswith(("s", "sh", "ch", "x", "o")): return v + "es"
    return v + "s"
def ing(v):
    if v.endswith("ie"): return v[:-2] + "ying"
    if v.endswith("e") and v not in ("see",): return v[:-1] + "ing"
    if v in ("swim", "run", "sit", "get", "cut", "stop"): return v + v[-1] + "ing"
    return v + "ing"
groups = []
for g in cfg["groups"]:
    if isinstance(g, dict):
        for v in g["verbs"]:
            groups.append([v, sform(v), ing(v), "to " + v] if g.get("base_first", True) else [sform(v), v, ing(v), "to " + v])
    else:
        groups.append(g)
cfg["groups"] = groups
def md(s): return re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", E(s))
def fixc(t): return re.sub(r"^(Yes|No) ", r"\1, ", t)
def sentence(q): return fixc(" ".join(q["en"]) + q["mark"])
def blank_qs(q):
    res = []
    for g in cfg["groups"]:
        for i, w in enumerate(q["en"]):
            if w.lower() in [x.lower() for x in g[:-1]] or w in g:
                opts = [x if not w[0].isupper() or i else x.capitalize() for x in g]
                if g[-1].startswith("to "): rnd.shuffle(opts)
                ans = [o.lower() for o in opts].index(w.lower())
                t = q["en"][:i] + ["（　　）"] + q["en"][i+1:]
                res.append({"jp": q["jp"], "q": fixc(" ".join(t) + q["mark"]), "opts": opts, "a": ans, "en": sentence(q)})
                break
    return res
def whole_q(q):
    if q["en"][0] in ("Yes", "No"): return None
    variants = set()
    for g in cfg["groups"]:
        for i, w in enumerate(q["en"]):
            if w.lower() in [x.lower() for x in g]:
                for x in g:
                    if x.lower() != w.lower():
                        e = q["en"][:]; e[i] = x.capitalize() if i == 0 else x
                        variants.add(fixc(" ".join(e) + q["mark"]))
    variants = list(variants); rnd.shuffle(variants)
    if len(variants) < 3: return None
    opts = variants[:3] + [sentence(q)]; rnd.shuffle(opts)
    return {"jp": q["jp"], "q": "日本語に合う英文はどれ？", "opts": opts, "a": opts.index(sentence(q)), "en": sentence(q)}
sets = {}
for k in ("ex", "prac", "test"):
    qs = [x for q in data.get(k, []) for x in blank_qs(q)]
    if k == "test": qs += [x for x in (whole_q(q) for q in data.get(k, [])) if x]
    sets[k] = qs
MANIFEST = []
def explain():
    h = ""
    for i, s in enumerate(cfg["explain"], 1):
        h += f'<div class="sec"><h2><span class="num">{i}</span>{md(s["h"])}</h2>'
        if s.get("point"): h += '<div class="point"><span class="pt">ポイント</span><ul>' + "".join(f"<li>{md(p)}</li>" for p in s["point"]) + "</ul></div>"
        if s.get("rows"): h += '<table class="rows">' + "".join(f"<tr><th>{md(a)}</th><td class='v'>{md(b)}</td></tr>" for a, b in s["rows"]) + "</table>"
        if s.get("examples"): h += '<div class="exbox"><div class="exttl">例文まとめ</div>' + "".join(f'<div class="exr"><button class="say" data-say="{E(en)}">🔊</button><div><div class="en">{E(en)}</div><div class="ja">{E(ja)}</div></div></div>' for en, ja in s["examples"]) + "</div>"
        if s.get("narration"):
            lines = "".join(f'<p class="nl">{re.sub(r"[{][{](.+?)[}][}]", r"<span class=enw>\1</span>", E(t))}</p>' for t in s["narration"])
            for li, t in enumerate(s["narration"]):
                P = [(k % 2 == 1, x.strip()) for k, x in enumerate(re.split(r"[{][{](.+?)[}][}]", t)) if x.strip()]
                for pi, (en, x) in enumerate(P):
                    if not en: MANIFEST.append({"key": f'{cfg["id"]}-{i}-{li}-{pi}', "text": x})
            h += f'<div class="narr" data-sec="{i}" data-n=\'{E(json.dumps(s["narration"], ensure_ascii=False))}\'><button class="play">▶ 音声で説明を聞く</button><button class="stop">■ 止める</button><div class="lines">{lines}</div></div>'
        h += "</div>"
    return h
css = (pathlib.Path(__file__).parent / "4taku.css").read_text(encoding="utf8")
js = (pathlib.Path(__file__).parent / "4taku.js").read_text(encoding="utf8")
credit = f'<p class="credit">音声：VOICEVOX:{E(cfg["voice"])}</p>' if cfg.get("voice") else ""
nxt = f'<a class="nextu" href="{cfg["next"]}.html">次の単元 {cfg["next"]} →</a>' if cfg.get("next") else ""
page = f'''<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>爆速英文法 4択｜{E(cfg["id"])} {E(cfg["title"])}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=BIZ+UDPGothic:wght@400;700&display=swap"><style>{css}</style></head><body>
<header class="top"><div class="series">GAMBA 爆速英文法（4択版）</div><h1>{E(cfg["id"])}　{E(cfg["title"])}</h1></header>
<nav class="tabs"><button data-t="info" class="on">① 説明</button><button data-t="ex">② 例題</button><button data-t="prac">③ 類題</button><button data-t="test">④ テスト</button></nav>
<main><section id="info" class="pane on">{explain()}<button class="btn" data-go="ex">例題へ進む →</button></section>
<section id="ex" class="pane"></section><section id="prac" class="pane"></section><section id="test" class="pane"></section>
{credit}<p class="links"><a href="index.html">単元一覧へ</a>{nxt}</p></main>
<script>window.VOICE={'true' if cfg.get("voice") else 'false'};</script><script>const SETS={json.dumps(sets, ensure_ascii=False)};const UID="{cfg["id"]}";</script><script>{js}</script></body></html>'''
out.mkdir(parents=True, exist_ok=True)
(out / f'{cfg["id"]}.html').write_text(page, encoding="utf8")
mf = out / "voice_manifest.json"
allm = json.loads(mf.read_text(encoding="utf8")) if mf.exists() else {}
allm[cfg["id"]] = MANIFEST
mf.write_text(json.dumps(allm, ensure_ascii=False, indent=1), encoding="utf8")
print(cfg["id"], {k: len(v) for k, v in sets.items()}, "voice parts", len(MANIFEST))
