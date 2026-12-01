#!/usr/bin/env bash
# 画像を横に並べた 1 枚の PNG を作る（取り込んだスクショを目で見て選ぶため）。
#
#   scripts/contact-sheet.sh <出力.png> <画像> [画像 ...]
#     例: scripts/contact-sheet.sh /tmp/sheet.png public/apps/<slug>/screenshots/*.webp
#
# 画像は高さ 800 にそろえて並べ、全体を幅 1800 以下に縮める。webp / png / jpg のどれでもよい。
set -euo pipefail

if [[ $# -lt 2 ]]; then
  echo "使い方: scripts/contact-sheet.sh <出力.png> <画像> [画像 ...]" >&2
  exit 1
fi
command -v ffmpeg >/dev/null || { echo "ffmpeg がありません（brew install ffmpeg）" >&2; exit 1; }

out=$1
shift
inputs=()
filter=""
i=0
for f in "$@"; do
  inputs+=(-i "$f")
  filter+="[$i]scale=-2:800[s$i];"
  i=$((i + 1))
done
if [[ $i -eq 1 ]]; then
  filter+="[s0]scale='min(1800,iw)':-2"
else
  for ((k = 0; k < i; k++)); do filter+="[s$k]"; done
  filter+="hstack=$i,scale='min(1800,iw)':-2"
fi

ffmpeg -v error -y "${inputs[@]}" -filter_complex "$filter" -frames:v 1 "$out"
echo "$out"
