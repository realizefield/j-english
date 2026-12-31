# 英文法ステップ（中1 23単元・中2 25単元・中3 26単元）
- `index.html` 画面。`new-grammar/`（中学英文法）と同じ形に、「書く」「くわしく知る」「まとめテスト」（`#test-学年-区切り`）を足したもの。単元は `#s8` のように開く。
- `units.js` データを書くための関数と、共通の単語。`units/*.js` 単元の中身（`1*`＝中1、`2*`＝中2、`3*`＝中3、`9words.js`＝単語）。問題は すべて新作。
  - 単元の id は 中1 `s1`〜`s23`、中2 `b1`〜`b25`、中3 `c1`〜`c26`。番号は 塾で使う問題集に そろえてある。`c25`・`c26` は 今の教科書に合わせて 足したもの。
- `print.html` 印刷用プリント。`print.html?u=s8`。画面と同じデータから作るので、別に直さなくてよい。
- `audio.js`・`sprite/` 音声（日本語 VOICEVOX:四国めたん、英語 Kokoro）。
- 直したときの手順
  1. `node tools/load.js` … データの点検（答えの重なり、並べかえの語、説明の抜けなど）
  2. `python tools/gen-audio.py --kana s8` … 読みの確認。`python tools/gen-audio.py s8` … 音声を作る（文が同じなら飛ばす）。単語は `words`
  3. `node tools/build.js` … `units/` の読み込みと `audio.js` を そろえる
- 既存の `new-grammar/` は 変更しない。
