# リスニング得点アップ練習

高校入試のリスニングを8つの型に分けた練習。未公開（main に入れると生徒に公開される）。

- `data.js` 中身（問題・解説・矢印）。書き方は先頭の説明。英文・設問・絵はすべて新作。
- `pics.js` 絵の部品。`index.html` 画面。`timing.js` 単語ごとの時間（自動で作る。手で直さない）。
- 点検：`node tools/load.js`
- 英文や「コツ」の文を変えたとき：`python3 tools/gen-audio.py 0/1` のあと `python3 tools/gen-audio.py join`。変えた文の音声だけを作り直す。
  必要なもの：kokoro-onnx、voicevox_core、モデル（`tools/gen-audio.py` の先頭に説明）。`kdur.onnx` は kokoro-v1.0.onnx に出力 `/encoder/Clip_output_0` を足して保存したもの。
- 単語の時間は Kokoro の音素の長さから計算する。別の音声認識と約1,500語で照合し、ずれの中央は0.05秒、9割が0.15秒以内。
- 県名つきの類題は2022年入試の形式に合わせたもの。最新年度の形式は未確認。
- 音声の表示：VOICEVOX:四国めたん（必ず画面に残す）。
