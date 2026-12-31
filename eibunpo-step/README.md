# 英文法ステップ（単元1・2・8）
- `index.html` 画面。作りは `new-grammar/`（中学英文法）と同じで、「書く」を足し、確認を 段ごと＋まぜてとく に分けた。
- `units.js` 説明・例文・問題・会話・まとめ・単語（すべて新作）。`more` は 追加練習用で、初めは出さない。
- `audio.js`・`sprite/` 音声。`tools/gen-audio.py` が作る（日本語 VOICEVOX:四国めたん、英語 Kokoro）。文を直したら作り直す。`--kana` で読みだけ確かめる。
- `print.html`・`print-data.js`・`print.js`・`print.css` 書きこみ用プリント。`print.html?print=8` を印刷したものが `pdf/`。
- 単元番号は 塾で使う 中1問題集の 単元番号に そろえてある。
- 既存の `new-grammar/` は 変更しない。
