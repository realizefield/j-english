# 爆速英文法（4択版）

これまでの版（../EAxx.html、語群から入れる形）は変更せず、例文（MASTER_DATA）をそのまま使って4択版を作ります。

```
python3 4taku/src/make4taku.py . 4taku/src/units/EA01.json 4taku
```
- `units/EAxx.json`：`explain`（説明・例文まとめ・`narration`＝音声解説。英語部分は {{ }} で囲む）、`groups`（4択の選択肢セット。`{"verbs":[...]}` で動詞の形の4択）
- 音声は端末の読み上げ機能（日本語＝日本語の女性の声、英語＝英語の女性の声に自動切替）
