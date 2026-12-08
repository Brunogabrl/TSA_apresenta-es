#!/usr/bin/env bash
# Copia para cada projeto de vídeo os assets compartilhados com a apresentação.
cd "$(dirname "$0")"
A=../../assets
for p in abertura transicao encerramento; do
  mkdir -p $p/assets/fonts
  cp $A/js/iso.js $A/js/vendor/gsap.min.js $A/img/logo-jr-ramos.png $p/assets/
  cp $A/fonts/inter-latin.woff2 $A/fonts/inter-latin-ext.woff2 $p/assets/fonts/
done
