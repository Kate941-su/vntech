#!/usr/bin/env bash
# アプリのリポジトリにある素の画面（PNG）を LP 用の webp にして取り込む。
#
#   scripts/import-screens.sh <slug> <素の画面のフォルダ> [名前 ...]
#     例: scripts/import-screens.sh emojipop ~/emojipop/build/store_screenshots/raw/ja/phone home game skill
#     名前を省くとフォルダ内の *.png をすべて取り込む
#
# 出力: public/apps/<slug>/screens/<名前>.webp（幅 720、品質 82。.claude/rules/design.md §3）
# 最後に画像の幅 / 高さ（screenshots.aspect に書く値）を表示する。
set -euo pipefail

if [[ $# -lt 2 ]]; then
  echo "使い方: scripts/import-screens.sh <slug> <素の画面のフォルダ> [名前 ...]" >&2
  exit 1
fi
command -v cwebp >/dev/null || { echo "cwebp がありません（brew install webp）" >&2; exit 1; }

slug=$1
src=$2
shift 2
[[ -d $src ]] || { echo "フォルダがありません: $src" >&2; exit 1; }

cd "$(dirname "$0")/.."
out=public/apps/$slug/screens
mkdir -p "$out"

if [[ $# -eq 0 ]]; then
  names=()
  for f in "$src"/*.png; do names+=("$(basename "$f" .png)"); done
else
  names=("$@")
fi

first=""
for n in "${names[@]}"; do
  in=$src/$n.png
  [[ -f $in ]] || { echo "ありません: $in" >&2; exit 1; }
  cwebp -quiet -q 82 -resize 720 0 "$in" -o "$out/$n.webp"
  echo "  $out/$n.webp"
  first=${first:-$in}
done

size=$(sips -g pixelWidth -g pixelHeight "$first" | awk '/pixelWidth/{w=$2}/pixelHeight/{h=$2}END{print w " / " h}')
echo "screenshots.aspect: $size"
