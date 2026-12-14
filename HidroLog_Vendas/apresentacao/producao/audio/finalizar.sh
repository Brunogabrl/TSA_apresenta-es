#!/usr/bin/env bash
# Normaliza e converte para assets/audio.
cd "$(dirname "$0")"
ffmpeg -y -v error -i trilha.wav -af loudnorm=I=-20:TP=-1.5:LRA=11 -ar 44100 -c:a libmp3lame -b:a 160k ../../assets/audio/trilha.mp3
ls -la ../../assets/audio
