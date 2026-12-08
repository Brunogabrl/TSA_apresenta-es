#!/usr/bin/env bash
# Copia para cada filme as bibliotecas, o módulo do caminhão, as fontes e os logos.
cd "$(dirname "$0")"
for p in abertura encerramento; do
  mkdir -p $p/assets/fonts
  cp shared/three.min.js shared/gsap.min.js shared/caminhao.js shared/filme.css $p/assets/
  cp shared/fonts/* $p/assets/fonts/
  cp ../../assets/img/tsa-logo-branca.png ../../assets/img/tsa-monograma-branco.png $p/assets/
done
