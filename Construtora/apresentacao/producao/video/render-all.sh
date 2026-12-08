#!/usr/bin/env bash
# Renderiza os filmes e gera H.264 + VP9 + pôster em assets/video, mais a maquete da cena 01.
set -e
cd "$(dirname "$0")"; ./sync-assets.sh
OUT=../../assets/video
for p in ${@:-abertura transicao encerramento}; do
  ( cd $p && npx hyperframes render --quality delivery --workers 2 --output "../_$p.mp4" )
  ffmpeg -y -v error -i _$p.mp4 -an -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -movflags +faststart $OUT/$p.mp4
  ffmpeg -y -v error -i _$p.mp4 -an -c:v libvpx-vp9 -crf 30 -b:v 0 -row-mt 1 -cpu-used 2 $OUT/$p.webm
  # o pôster é o último quadro: é nele que a cena seguinte começa
  ffmpeg -y -v error -sseof -0.1 -i _$p.mp4 -frames:v 1 -q:v 2 -update 1 $OUT/$p-poster.jpg
  rm -f _$p.mp4
done
( cd maquete && npx hyperframes render --quality delivery --output "../_maquete.mp4" )
ffmpeg -y -v error -ss 0.4 -i _maquete.mp4 -frames:v 1 -q:v 2 -update 1 ../../assets/img/maquete.jpg
rm -f _maquete.mp4
ls -la $OUT
