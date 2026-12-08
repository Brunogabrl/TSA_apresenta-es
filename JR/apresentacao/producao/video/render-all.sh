#!/usr/bin/env bash
# Renderiza os três vídeos e gera H.264 + VP9 + pôster em assets/video.
set -e
cd "$(dirname "$0")"; ./sync-assets.sh
OUT=../../assets/video
for p in abertura transicao encerramento; do
  ( cd $p && npx hyperframes render --quality delivery --output "../_$p.mp4" )
  ffmpeg -y -v error -i _$p.mp4 -an -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -movflags +faststart $OUT/$p.mp4
  ffmpeg -y -v error -i _$p.mp4 -an -c:v libvpx-vp9 -crf 34 -b:v 0 -row-mt 1 -cpu-used 2 $OUT/$p.webm
done
ffmpeg -y -v error -ss 11.5 -i _abertura.mp4 -frames:v 1 -q:v 3 $OUT/abertura-poster.jpg
ffmpeg -y -v error -ss 4.2 -i _transicao.mp4 -frames:v 1 -q:v 3 $OUT/transicao-poster.jpg
ffmpeg -y -v error -ss 0 -i _encerramento.mp4 -frames:v 1 -q:v 3 $OUT/encerramento-poster.jpg
rm -f _*.mp4
ls -la $OUT
