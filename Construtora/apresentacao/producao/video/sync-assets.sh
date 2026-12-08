#!/usr/bin/env bash
# Copia para cada filme as bibliotecas, fontes e logos compartilhados.
cd "$(dirname "$0")"
for p in abertura transicao encerramento maquete; do
  mkdir -p $p/assets/fonts
  cp shared/three.min.js shared/gsap.min.js shared/mundo.js shared/cidade.js shared/filme.css $p/assets/
  cp shared/fonts/* $p/assets/fonts/
  cp ../../assets/img/tsa-logo-preta.png ../../assets/img/tsa-logo-branca.png $p/assets/
done
