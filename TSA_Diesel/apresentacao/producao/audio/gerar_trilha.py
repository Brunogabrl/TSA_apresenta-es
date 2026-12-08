#!/usr/bin/env python3
"""Áudio original da apresentação da oficina diesel, sintetizado do zero (numpy e scipy, sem samples).
Os timbres de base vêm do gerador da apresentação da Métrika; harmonia, ritmo e partituras são novos.

  trilha.wav         fundo em loop, sob a fala do apresentador
  abertura.wav       partitura do filme de abertura (15 s): varredura, raio X, áreas, título
  encerramento.wav   partitura do filme de encerramento (9 s)

Os tempos dos filmes vêm de producao/video/*/index.html: se mudar um, mude o outro.
Depois normalize e converta com ./finalizar.sh.
"""
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 44100
rng = np.random.default_rng(57)
midi = lambda n: 440 * 2 ** ((n - 69) / 12)

# Campo harmônico: ré menor com empréstimos de si bemol lídio, mais grave e mecânico
CH = {
    'Dm': [38, 57, 60, 62, 65, 69],
    'Bb': [34, 58, 62, 65, 69, 72],
    'F':  [41, 57, 60, 65, 67, 72],
    'C':  [36, 55, 60, 64, 67, 71],
    'Gm': [43, 55, 58, 62, 65, 70],
    'Am': [45, 57, 60, 64, 67, 72],
}


class Bus:
    def __init__(self, dur):
        self.n = int(dur * SR)
        self.x = np.zeros((self.n, 2), dtype=np.float32)

    def add(self, sig, t, gain=1.0, pan=.5):
        i = int(max(t, 0) * SR)
        if i >= self.n:
            return
        if sig.ndim == 1:
            l, r = np.cos(pan * np.pi / 2), np.sin(pan * np.pi / 2)
            sig = np.stack([sig * l, sig * r], 1)
        e = min(self.n, i + len(sig))
        self.x[i:e] += sig[:e - i].astype(np.float32) * gain


def lp(x, fc, o=2):
    return signal.sosfilt(signal.butter(o, fc / (SR / 2), 'low', output='sos'), x, axis=0)


def hp(x, fc, o=2):
    return signal.sosfilt(signal.butter(o, fc / (SR / 2), 'high', output='sos'), x, axis=0)


def tt(d):
    return np.arange(int(d * SR)) / SR


def env(n, a, r):
    a, r = int(a * SR), int(r * SR)
    e = np.ones(n)
    a = min(a, n)
    r = min(r, n)
    e[:a] = np.linspace(0, 1, a) ** 1.4
    if r:
        e[n - r:] *= np.linspace(1, 0, r) ** 2
    return e


def keys(f, dur=2.6, vel=.7):
    """Piano elétrico por FM, macio, com ataque de martelo discreto"""
    t = tt(dur + .8)
    mod = (2.1 * vel) * np.exp(-t * 3.4) * np.sin(2 * np.pi * f * 2 * t)
    car = np.sin(2 * np.pi * f * t + mod) * np.exp(-t * (1.1 + f / 900))
    car += .28 * np.sin(2 * np.pi * f * 2.001 * t) * np.exp(-t * 3.2)
    tine = .12 * vel * np.sin(2 * np.pi * f * 7.02 * t) * np.exp(-t * 26)
    return (car + tine) * (1 - np.exp(-t * 500)) * env(len(t), .001, .3) * vel


def pad(notes, dur, a=1.6, r=2.2, seed=1):
    """Cordas sintéticas: quatro vozes desafinadas por nota, abertas no estéreo"""
    t = tt(dur)
    r0 = np.random.default_rng(seed)
    o = np.zeros((len(t), 2))
    for m in notes:
        f = midi(m)
        for k, det in enumerate((-4, -1.5, 1.5, 4)):
            fr = f * 2 ** (det / 1200)
            ph = r0.random() * 6.28
            v = np.sin(2 * np.pi * fr * t + ph) + .3 * np.sin(4 * np.pi * fr * t + ph * .7) + .1 * np.sin(6 * np.pi * fr * t)
            p = (k + .5) / 4
            o[:, 0] += v * np.cos(p * 1.57)
            o[:, 1] += v * np.sin(p * 1.57)
    return lp(o, 1800) * env(len(t), a, r)[:, None] / (len(notes) * 4)


def sub(f, dur, a=.02):
    t = tt(dur)
    return (np.sin(2 * np.pi * f * t) + .18 * np.sin(4 * np.pi * f * t)) * env(len(t), a, .25) * np.exp(-t * .6)


def thud(vel=1., f0=64):
    """Laje assentando: grave curto com queda de altura e sopro de poeira"""
    t = tt(.7)
    f = f0 + 70 * np.exp(-t * 28)
    b = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7.5)
    d = lp(rng.normal(0, 1, len(t)), 900) * np.exp(-t * 15) * .32
    return (b + d) * vel


def tick(vel=.5, f=3100):
    """Riscar de lápis, régua na mesa: metal bem discreto"""
    t = tt(.09)
    x = np.sin(2 * np.pi * f * t) * np.exp(-t * 130) + .5 * np.sin(2 * np.pi * f * 1.51 * t) * np.exp(-t * 190)
    x += hp(rng.normal(0, 1, len(t)), 2500) * np.exp(-t * 240) * .55
    return x * vel


def swish(d, f0=500, f1=5000, vel=.5, a=.35):
    """Sopro filtrado com centro de frequência variável"""
    n = int(d * SR)
    x = rng.normal(0, 1, n)
    fc = np.geomspace(f0, f1, n)
    y = np.zeros(n)
    b = 0.
    b2 = 0.
    for i in range(0, n, 32):  # filtro de estado por blocos
        k = np.exp(-2 * np.pi * fc[i] / SR)
        seg = x[i:i + 32]
        o = np.zeros(len(seg))
        for j, s in enumerate(seg):
            b = (1 - k) * s + k * b
            b2 = (1 - k) * b + k * b2
            o[j] = b - b2
        y[i:i + 32] = o
    return y / (np.abs(y).max() + 1e-6) * env(n, d * a, d * .35) * vel


def boom(vel=1.):
    """Impacto: grave longo e brilho que abre"""
    t = tt(4.5)
    f = 38 + 60 * np.exp(-t * 12)
    b = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 1.3)
    n = lp(rng.normal(0, 1, len(t)), 1400) * np.exp(-t * 6) * .35
    return (b + n) * vel


def reverb(dry, secs=2.8, decay=2.1, mix=.3, seed=7):
    r = np.random.default_rng(seed)
    n = int(secs * SR)
    t = np.arange(n) / SR
    ir = np.stack([r.normal(0, 1, n), r.normal(0, 1, n)], 1) * np.exp(-t * decay)[:, None]
    ir = lp(ir, 4800)
    ir /= np.sqrt((ir ** 2).sum(0))
    wet = np.stack([signal.fftconvolve(dry[:, c], ir[:, c])[:len(dry)] for c in (0, 1)], 1)
    return dry * (1 - mix) + wet * mix * 1.5


def master(x, peak=.9):
    x = x - x.mean(0)
    x = x / (np.abs(x).max() + 1e-9)
    x = np.tanh(x * 1.2) / np.tanh(1.2) * peak
    return x


def save(name, x):
    wavfile.write(name, SR, (x * 32767).astype(np.int16))
    print(name, round(len(x) / SR, 1), 's')



def hiss(d=.9, vel=.5):
    """Alívio de ar do freio: ruído agudo que abre e fecha"""
    n = int(d * SR)
    x = hp(rng.normal(0, 1, n), 2600) * env(n, .03, d * .6)
    return x / (np.abs(x).max() + 1e-9) * vel


def clank(vel=.6, f=420):
    """Metal de oficina, curto e abafado"""
    t = tt(.5)
    x = sum(np.sin(2 * np.pi * f * k * t) * np.exp(-t * (14 + 6 * k)) / k for k in (1, 2.76, 5.4))
    return lp(x, 2600) * vel


# ---------------------------------------------------------------- trilha de fundo
def trilha():
    beat = 60 / 90
    bar = beat * 4
    prog = ['Dm', 'Bb', 'F', 'C', 'Dm', 'Bb', 'Gm', 'C', 'Bb', 'F', 'Am', 'Dm', 'Gm', 'Bb', 'C', 'C']
    bars = len(prog) * 7
    L = bars * bar
    TAIL = 6
    B = Bus(L + TAIL)
    pat = [[0, 3, 4, 6], [0, 2, 3, 5, 6], [0, 1.5, 3, 4, 6, 7]]
    for b in range(bars):
        name = prog[b % len(prog)]
        st = b * bar
        n = CH[name]
        sec = (b // len(prog)) % 7
        energy = [.5, .8, 1, .7, 1, 1, .6][sec]
        if b % 2 == 0:
            B.add(pad([m + 12 * (k == 0) for k, m in enumerate(n[1:5])], bar * 2 + 2.4, seed=b), st, .22)
        B.add(sub(midi(n[0]), bar * .9), st, .27)
        if energy >= .8:
            B.add(sub(midi(n[0]), beat * .8), st + beat * 3, .13)
        r = np.random.default_rng(300 + b)
        for k, s in enumerate(pat[(b + sec) % 3]):
            if energy < .6 and k % 2:
                continue
            m = n[1 + (k * 3 + b) % (len(n) - 1)] + (12 if r.random() < .25 else 0)
            B.add(keys(midi(m), vel=.42 + .22 * r.random()), st + s * beat / 2 + r.normal(0, .004), .16, pan=.5 + .28 * np.sin(k * 1.3 + b))
        if energy >= 1:
            for s in range(8):
                B.add(tick(.45 if s % 4 == 0 else .2, f=2100), st + s * beat / 2, .032, pan=.35 + .3 * (s % 2))
    mix = reverb(B.x.astype(np.float64), mix=.27)
    n = int(L * SR)
    t = int(TAIL * SR)
    out = mix[:n].copy()
    out[:t] += mix[n:n + t]  # a cauda dobra sobre o início: loop sem emenda
    save('trilha.wav', master(out, .86))


# ---------------------------------------------------------------- abertura (15 s)
def abertura():
    B = Bus(18)
    # 0 a 3,1 s: a varredura desenha o caminhão de trás para a frente
    B.add(pad([38, 50, 57, 62, 65], 4.2, a=1.4, r=1.4, seed=1), 0, .36)
    B.add(swish(3.0, 400, 5200, .18, .55), .05, 1, .5)
    r = np.random.default_rng(3)
    for i in range(16):
        B.add(tick(.45, f=2300 + r.random() * 1100), .2 + i * .18, .2, pan=.15 + .045 * i)
    for i, t in enumerate((1.0, 1.55, 2.2, 2.75)):
        B.add(clank(.5, 380 + 40 * i), t, .3, pan=.3 + .1 * i)
    B.add(hiss(.9, .5), 3.05, .26, .6)
    B.add(keys(midi(62), 3, .6), 3.1, .38)
    # 3,6 a 7 s: raio X; cada sistema que acende é uma nota
    B.add(pad([34, 50, 58, 62, 65, 69], 4.2, a=.8, r=1.4, seed=2), 3.5, .38)
    for i, (t, m) in enumerate(((4.4, 69), (4.75, 72), (5.1, 74))):
        B.add(keys(midi(m), 2.4, .65), t, .4, pan=.35 + .15 * i)
        B.add(thud(.5, 70), t, .3)
    for k in range(10):
        B.add(tick(.3, 3200), 3.8 + k * .33, .1, pan=.5 + .3 * np.sin(k))
    # 7,3 a 10,2 s: as áreas aparecem e as linhas sobem do caminhão
    B.add(pad([41, 53, 60, 65, 69, 72], 3.6, a=.8, r=1.2, seed=3), 7.1, .42)
    for i in range(5):
        t = 7.7 + i * .22
        B.add(keys(midi([65, 69, 72, 74, 77][i] + 12), 1.8, .55), t, .3, pan=.15 + .18 * i)
        B.add(sub(midi(41), .4), t, .14)
    B.add(swish(2.2, 260, 6000, .3, .7), 8.2, 1, .45)
    B.add(swish(2.2, 300, 5200, .3, .7), 8.25, 1, .55)
    # 10,4 s: o véu; 11,1 s: o título palavra por palavra
    B.add(boom(.9), 10.9, .9)
    B.add(pad([38, 50, 57, 62, 65, 69, 74], 6, a=.4, r=2.6, seed=4), 10.8, .6)
    B.add(sub(midi(38), 4, .05), 10.9, .45)
    for k, m in enumerate([62, 65, 69, 72, 74, 77]):
        B.add(keys(midi(m + 12), 3.2, .5), 11.1 + k * .1, .28, pan=.3 + .08 * k)
    x = reverb(B.x.astype(np.float64), secs=3.4, decay=1.7, mix=.32)
    fade = np.ones(len(x))
    fade[int(15.6 * SR):] = np.linspace(1, 0, len(x) - int(15.6 * SR)) ** 2
    save('abertura.wav', master(x * fade[:, None]))


# ---------------------------------------------------------------- encerramento (9 s)
def encerramento():
    B = Bus(12)
    B.add(pad([34, 50, 58, 62, 65], 4.6, a=1.6, r=1.4, seed=8), 0, .4)
    B.add(sub(midi(34), 4, .8), .2, .2)
    r = np.random.default_rng(11)
    for i in range(12):
        B.add(keys(midi([62, 65, 69, 72, 74][int(r.random() * 5)] + 12 * (r.random() < .3)), 1.8, .38), .4 + i * .29, .15, pan=r.random())
    B.add(hiss(.8, .4), 3.6, .2, .4)
    B.add(boom(.75), 4.5, .85)
    B.add(pad([38, 50, 57, 62, 65, 69, 74], 6.5, a=.5, r=3, seed=9), 4.4, .6)
    B.add(sub(midi(38), 5, .1), 4.5, .4)
    for k, m in enumerate([62, 65, 69, 72, 74, 77, 81, 84, 86]):
        B.add(keys(midi(m + 12), 3.4, .48), 5.1 + k * .08, .22, pan=.25 + .06 * k)
    x = reverb(B.x.astype(np.float64), secs=4, decay=1.5, mix=.36)
    fade = np.ones(len(x))
    fade[int(9.6 * SR):] = np.linspace(1, 0, len(x) - int(9.6 * SR)) ** 2
    save('encerramento.wav', master(x * fade[:, None]))


if __name__ == '__main__':
    import sys
    alvos = sys.argv[1:] or ['trilha', 'abertura', 'encerramento']
    for a in alvos:
        globals()[a]()
