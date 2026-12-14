#!/usr/bin/env python3
"""Trilha de fundo da apresentação Vendas no HidroLog, sintetizada do zero (numpy e scipy, sem samples nem
música de terceiros). Timbres (dedilhado, piano FM, cordas) são os do gerador da apresentação da fazenda de
cavalos; tonalidade, andamento, progressão e dedilhado são novos.

  trilha.wav         fundo em loop sem emenda (16 compassos a 82 bpm), sob a fala do apresentador
  abertura.wav       partitura do filme de abertura (15 s): estufas 0, caixas 3,7, caminhões 6,2, cargas 8, entregas 9,9, tese 10,6, linhas 11,6
  encerramento.wav   partitura do filme de encerramento (10 s): entregues 0,2, pagos 1,7, dinheiro volta 3,4, recebido 4, frase 6,7

Depois rode ./finalizar.sh.
"""
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 44100
rng = np.random.default_rng(41)
midi = lambda n: 440 * 2 ** ((n - 69) / 12)

# Fá maior, claro e leve: acordes com sétima e nona
CH = {
    'F':  [41, 60, 64, 67, 69, 72],   # Fmaj7 com sexta
    'Dm': [38, 62, 65, 69, 72, 76],   # Dm9
    'Bb': [34, 62, 65, 69, 70, 74],   # Bbmaj7
    'C':  [36, 60, 64, 67, 70, 74],   # C9
    'Am': [33, 60, 64, 67, 69, 72],   # Am7
    'Gm': [31, 62, 65, 67, 70, 74],   # Gm7
}


class Bus:
    def __init__(self, dur):
        self.n = int(dur * SR)
        self.x = np.zeros((self.n, 2), dtype=np.float64)

    def add(self, sig, t, gain=1.0, pan=.5, wrap=False):
        i = int(max(t, 0) * SR)
        if sig.ndim == 1:
            l, r = np.cos(pan * np.pi / 2), np.sin(pan * np.pi / 2)
            sig = np.stack([sig * l, sig * r], 1)
        if wrap:  # a cauda que passa do fim volta ao começo: loop sem emenda
            idx = (np.arange(len(sig)) + i) % self.n
            np.add.at(self.x, idx, sig * gain)
            return
        if i >= self.n:
            return
        e = min(self.n, i + len(sig))
        self.x[i:e] += sig[:e - i] * gain


def lp(x, fc, o=2):
    return signal.sosfilt(signal.butter(o, fc / (SR / 2), 'low', output='sos'), x, axis=0)


def hp(x, fc, o=2):
    return signal.sosfilt(signal.butter(o, fc / (SR / 2), 'high', output='sos'), x, axis=0)


def tt(d):
    return np.arange(int(d * SR)) / SR


def env(n, a, r):
    a, r = min(int(a * SR), n), min(int(r * SR), n)
    e = np.ones(n)
    if a:
        e[:a] = np.linspace(0, 1, a) ** 1.4
    if r:
        e[n - r:] *= np.linspace(1, 0, r) ** 2
    return e


def pluck(f, dur=2.4, vel=.6, bright=1.):
    """Dedilhado de timbre acústico (náilon): harmônicos que decaem mais rápido quanto mais agudos,
    leve inarmonicidade e o ataque da unha"""
    t = tt(dur)
    y = np.zeros(len(t))
    for k in range(1, 12):
        a = (1 / k ** 1.25) * (1 if k < 6 else bright)
        y += a * np.sin(2 * np.pi * f * k * (1 + .00035 * k * k) * t + k * .7) * np.exp(-t * (1.3 + .85 * k + f / 700))
    nz = lp(rng.normal(0, 1, int(.025 * SR)), 2600) * np.linspace(1, 0, int(.025 * SR)) ** 2 * .35
    y[:len(nz)] += nz
    return y * env(len(t), .003, .35) * vel * .5


def keys(f, dur=2.8, vel=.6):
    """Piano elétrico por FM, macio"""
    t = tt(dur + .8)
    mod = (1.8 * vel) * np.exp(-t * 3.4) * np.sin(2 * np.pi * f * 2 * t)
    car = np.sin(2 * np.pi * f * t + mod) * np.exp(-t * (1.1 + f / 900))
    car += .25 * np.sin(2 * np.pi * f * 2.001 * t) * np.exp(-t * 3.2)
    return car * (1 - np.exp(-t * 500)) * env(len(t), .001, .4) * vel


def pad(notes, dur, a=1.8, r=2.4, seed=1):
    """Cordas: quatro vozes levemente desafinadas por nota, abertas no estéreo"""
    t = tt(dur)
    r0 = np.random.default_rng(seed)
    o = np.zeros((len(t), 2))
    for m in notes:
        f = midi(m)
        for k, det in enumerate((-5, -1.5, 1.5, 5)):
            fr = f * 2 ** (det / 1200)
            ph = r0.random() * 6.28
            v = np.sin(2 * np.pi * fr * t + ph) + .25 * np.sin(4 * np.pi * fr * t + ph * .7)
            p = (k + .5) / 4
            o[:, 0] += v * np.cos(p * 1.57)
            o[:, 1] += v * np.sin(p * 1.57)
    return lp(o, 1500) * env(len(t), a, r)[:, None] / (len(notes) * 4)


def bass(f, dur, vel=.6):
    t = tt(dur)
    return (np.sin(2 * np.pi * f * t) + .15 * np.sin(4 * np.pi * f * t)) * env(len(t), .02, .5) * np.exp(-t * .5) * vel


def swell(d, vel=.4):
    """Sopro de ar que cresce: transição suave entre imagens"""
    n = int(d * SR)
    x = lp(hp(rng.normal(0, 1, n), 300), 2200)
    return x / (np.abs(x).max() + 1e-6) * np.linspace(0, 1, n) ** 2.2 * env(n, .01, d * .15) * vel


def reverb(x, wet=.25):
    """Sala simples: ecos difusos decrescentes"""
    y = x.copy()
    for i, (d, g) in enumerate(((.031, .5), (.047, .42), (.071, .36), (.113, .3), (.167, .24), (.241, .18), (.353, .13), (.517, .09))):
        k = int(d * SR)
        y[k:] += x[:-k] * g * wet * np.array([1, .85] if i % 2 else [.85, 1])  # ecos alternados entre os lados
    return y


def save(nome, bus, peak=.9):
    x = reverb(bus.x, .3)
    x = x / (np.abs(x).max() + 1e-9) * peak
    wavfile.write(nome, SR, (x * 32767).astype(np.int16))
    print(nome, f'{len(x) / SR:.1f} s')


def arpejo(bus, notas, t0, passo, vel=.5, pan0=.3, wrap=False, bright=.9):
    for i, m in enumerate(notas):
        bus.add(pluck(midi(m), 2.6, vel * (.92 if i % 2 else 1), bright), t0 + i * passo, 1, pan0 + .4 * (i % 3) / 2, wrap)


# ---------- trilha de fundo: 16 compassos, loop sem emenda ----------
BPM = 82
beat = 60 / BPM
bar = 4 * beat
prog = ['F', 'Am', 'Bb', 'C'] * 2 + ['Dm', 'Am', 'Bb', 'F', 'Gm', 'Am', 'Bb', 'C']
dur = len(prog) * bar
B = Bus(dur)
for k, c in enumerate(prog):
    t = k * bar
    n = CH[c]
    B.add(pad(n[1:5], bar + 2.4, 1.6, 2.4, seed=k + 40), t, .5, wrap=True)
    B.add(bass(midi(n[0] + 12), bar * .9, .5), t, 1, .5, wrap=True)
    B.add(bass(midi(n[0] + 19), beat * 1.2, .28), t + 3 * beat, 1, .5, wrap=True)
    padrao = [n[1], n[2], n[3], n[5] if n[5] < 79 else n[4], n[3], n[2], n[4], n[3]]
    for i, m in enumerate(padrao):
        sw = .05 * beat if i % 2 else 0
        B.add(pluck(midi(m), 2.2, .4 if i % 4 else .52, .85), t + i * beat / 2 + sw, 1, .3 + .4 * (i % 2), wrap=True)
    if k >= 8 and k % 2 == 1:
        for i, m in enumerate([n[5], n[4] + 2, n[4]]):
            B.add(keys(midi(m), 2.4, .3), t + beat * (.5 + i * 1.25), 1, .62, wrap=True)
save('trilha.wav', B, .8)

# ---------- partitura da abertura (15 s) ----------
A = Bus(16.5)
A.add(pad(CH['F'][1:5], 4.0, 1.6, 1.4, 51), 0, .55)                 # estufas crescendo
arpejo(A, [60, 64, 67, 72, 76, 72], .4, .5, .38)
for i, m in enumerate([72, 76, 79]):                                 # culturas
    A.add(pluck(midi(m), 2.0, .34), .9 + i * .25, 1, .3 + .2 * i)
A.add(pad(CH['Dm'][1:5], 3.4, .6, 1.2, 52), 3.6, .56)               # caixas
A.add(bass(midi(38), 3.0, .5), 3.7)
for i in range(8):
    A.add(pluck(midi([62, 65, 69, 72][i % 4] + 12 * (i // 4)), 1.4, .26), 3.75 + i * .12, 1, .25 + .07 * i)
A.add(pad(CH['Bb'][1:5], 3.6, .6, 1.2, 53), 6.1, .58)               # caminhões saem
for i, m in enumerate([34, 36, 38, 41]):
    A.add(bass(midi(m + 12), .9, .42), 6.2 + i * .4)
for i, m in enumerate([70, 74, 77, 81]):                             # cargas
    A.add(pluck(midi(m), 2.0, .34), 8.0 + i * .3, 1, .2 + .2 * i)
A.add(pad(CH['C'][1:5], 1.6, .5, .8, 54), 9.4, .5)
for i, t in enumerate([9.92, 11.03, 11.1, 11.55]):                   # entregas
    A.add(keys(midi([79, 81, 84, 88][i]), 1.8, .3), t, 1, .25 + .17 * i)
A.add(pad(CH['F'][1:6], 5.2, .3, 2.8, 55), 10.6, .72)                # tese
A.add(bass(midi(41), 4.4, .68), 10.65)
for i, m in enumerate([60, 64, 67, 72, 76]):
    A.add(keys(midi(m), 3.8, .4), 10.7 + i * .06, 1, .3 + .1 * i)
A.add(swell(1.0, .16), 11.0)
arpejo(A, [72, 76, 79, 84], 11.7, .26, .3, .6)
save('abertura.wav', A, .88)

# ---------- partitura do encerramento (10 s) ----------
E = Bus(11.5)
E.add(pad(CH['Dm'][1:5], 3.6, 1.2, 1.2, 61), 0, .56)
E.add(bass(midi(38), 3.0, .48), .2)
for i, m in enumerate([69, 72, 74, 77]):                             # entregues
    E.add(pluck(midi(m), 1.8, .32), .2 + i * .12, 1, .25 + .17 * i)
for i, m in enumerate([77, 81, 84, 89]):                             # pagos
    E.add(keys(midi(m), 1.8, .3), 1.8 + i * .25, 1, .25 + .17 * i)
E.add(swell(1.1, .16), 2.3)
E.add(pad(CH['Bb'][1:5], 3.4, .5, 1.2, 62), 3.3, .58)               # o dinheiro volta
E.add(bass(midi(34), 3.0, .52), 3.4)
arpejo(E, [65, 69, 72, 77, 81], 4.0, .32, .36)
E.add(pad(CH['C'][1:5], 1.6, .4, .8, 63), 5.6, .52)
E.add(bass(midi(36), 1.4, .5), 5.7)
E.add(pad(CH['F'][1:6], 4.6, .3, 2.8, 64), 6.7, .72)                 # tudo no mesmo sistema
E.add(bass(midi(41), 3.8, .68), 6.75)
for i, m in enumerate([60, 64, 67, 72, 76]):
    E.add(keys(midi(m), 3.4, .4), 6.8 + i * .06, 1, .3 + .1 * i)
arpejo(E, [72, 76, 79, 84], 7.4, .3, .28, .6)
save('encerramento.wav', E, .88)
