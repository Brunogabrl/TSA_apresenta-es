#!/usr/bin/env python3
"""Áudio original da apresentação, sintetizado do zero (numpy e scipy, sem samples).

  trilha.wav         fundo em loop, sob a fala do apresentador
  abertura.wav       partitura do filme de abertura, cada pavimento é uma nota
  transicao.wav      papéis que se alinham até a pergunta
  encerramento.wav   luzes que acendem, marca e acorde final

Os tempos dos filmes vêm de producao/video/*/index.html: se mudar um, mude o outro.
Depois normalize e converta com ./finalizar.sh.
"""
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 44100
rng = np.random.default_rng(84)
midi = lambda n: 440 * 2 ** ((n - 69) / 12)

# Campo harmônico: fá maior com relativa ré menor
CH = {
    'F':  [41, 60, 64, 67, 69, 72],
    'Am': [45, 60, 64, 67, 71, 76],
    'Dm': [38, 60, 62, 65, 69, 72],
    'Bb': [46, 60, 62, 65, 69, 74],
    'C':  [48, 60, 62, 67, 69, 76],
    'Gm': [43, 58, 62, 65, 69, 74],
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


# ---------------------------------------------------------------- trilha de fundo
def trilha():
    bpm, beat = 84, 60 / 84
    bar = beat * 4
    prog = ['F', 'Am', 'Dm', 'Bb', 'F', 'C', 'Dm', 'Bb', 'Gm', 'Bb', 'F', 'C', 'Dm', 'Am', 'Bb', 'C']
    bars = len(prog) * 8
    L = bars * bar
    TAIL = 6
    B = Bus(L + TAIL)
    arp = [[0, 2, 3, 5], [0, 1.5, 3, 4.5, 6], [0, 2, 2.5, 4, 6, 7]]
    for b in range(bars):
        name = prog[b % len(prog)]
        st = b * bar
        n = CH[name]
        sec = (b // len(prog)) % 8
        energy = [.5, .7, 1, 1, .7, 1, 1, .6][sec]
        if b % 2 == 0:
            B.add(pad([m + 12 * (k == 0) for k, m in enumerate(n[1:5])], bar * 2 + 2.4, seed=b), st, .24)
        B.add(sub(midi(n[0]), bar * .95), st, .26)
        if energy >= .7:
            B.add(sub(midi(n[0]), beat * .9), st + beat * 2.5, .14)
        r = np.random.default_rng(100 + b)
        for k, s in enumerate(arp[(b + sec) % 3]):
            if energy < .6 and k % 2:
                continue
            m = n[1 + (k * 2 + b) % (len(n) - 1)] + (12 if r.random() < .3 else 0)
            B.add(keys(midi(m), vel=.45 + .25 * r.random()), st + s * beat / 2 + r.normal(0, .005), .17, pan=.5 + .25 * np.sin(k * 1.7 + b))
        if energy >= 1:
            for s in range(8):
                B.add(tick(.5 if s % 4 == 0 else .25, f=2400), st + s * beat / 2, .035, pan=.3 + .4 * (s % 2))
    mix = reverb(B.x.astype(np.float64), mix=.26)
    n = int(L * SR)
    t = int(TAIL * SR)
    out = mix[:n].copy()
    out[:t] += mix[n:n + t]  # a cauda dobra sobre o início: loop sem emenda
    save('trilha.wav', master(out, .86))


# ---------------------------------------------------------------- abertura
def abertura():
    D = 20
    B = Bus(D)
    FLOOR0, RATE = 3.2, .42
    # 0 a 3 s: o traço. Cada eixo é um toque de lápis; o contorno, quatro batidas de régua.
    B.add(pad([50, 57, 62, 65], 4.2, a=1.8, r=1.6, seed=1), 0, .34)
    B.add(swish(2.6, 900, 2600, .12, .2), .25, 1, .35)
    r = np.random.default_rng(5)
    for i in range(11):
        B.add(tick(.5, f=2800 + r.random() * 900), .25 + i * .105, .22, pan=.2 + .06 * i)
    for i in range(4):
        B.add(tick(.9, f=1900), 1.28 + i * .14, .4, pan=.5)
    for i, tc in enumerate((2.0, 2.12, 2.1, 2.22)):
        B.add(tick(.6, f=3600), tc, .2, pan=.7)
    B.add(keys(midi(62), 3, .6), 2.7, .4)
    B.add(keys(midi(69), 3, .5), 2.7, .3)
    # 3,2 a 7,6 s: um pavimento, uma laje, uma nota. A escala sobe com o edifício.
    esc = [50, 53, 55, 57, 60, 62, 65, 67, 69, 72]
    for i, m in enumerate(esc):
        t = FLOOR0 + i * RATE + .15
        B.add(thud(.75 + i * .02), t, .62)
        B.add(keys(midi(m + 12), 2.2, .62), t, .42, pan=.35 + .03 * i)
        B.add(sub(midi(38 if i < 5 else 46), .5), FLOOR0 + i * RATE, .2 if i % 2 == 0 else 0)
    B.add(pad([50, 57, 60, 65, 69], 5, a=1.2, r=1.2, seed=2), 3.1, .34)
    # 7 a 10,8 s: as outras obras, camadas em contratempo
    B.add(pad([46, 58, 62, 65, 69, 74], 4.6, a=.9, r=1.3, seed=3), 6.9, .42)
    for k in range(9):
        t = 7 + k * RATE
        B.add(sub(midi(46 if k < 5 else 41), .42), t, .3)
        B.add(keys(midi(74 - (k % 3) * 5), 1.4, .5), t + RATE / 2, .24, pan=.2 + .15 * (k % 5))
        B.add(thud(.45, 72), t, .34)
        B.add(tick(.5, 2400), t + RATE / 2, .12, pan=.75)
    # 11 a 13,3 s: as linhas correm para o centro
    B.add(swish(2.2, 300, 7000, .34, .75), 11, 1, .35)
    B.add(swish(2.2, 340, 6000, .34, .75), 11, 1, .65)
    B.add(pad([41, 53, 60, 64, 67, 72], 2.5, a=.5, r=.5, seed=4), 10.9, .5)
    for k in range(18):
        t = 11 + k * RATE / 2 * (1 - k * .012)
        B.add(keys(midi(65 + (k % 4) * 3.5), 1, .4 + k * .016), t, .2 + k * .006, pan=.5 + .3 * np.sin(k))
    # 13,3 s: a íris abre; 14 s: o título
    B.add(boom(1.), 13.3, 1.0)
    B.add(swish(.9, 7000, 800, .3, .1), 13.3, 1)
    B.add(pad([41, 53, 60, 64, 67, 69, 76], 6, a=.35, r=2.6, seed=5), 13.25, .62)
    B.add(sub(midi(41), 4.5, .05), 13.3, .5)
    for k, m in enumerate([60, 64, 67, 69, 72, 76]):
        B.add(keys(midi(m + 12), 3.5, .55), 14 + k * .09, .3, pan=.3 + .08 * k)
    x = reverb(B.x.astype(np.float64), secs=3.4, decay=1.7, mix=.32)
    fade = np.ones(len(x))
    fade[int(18.2 * SR):] = np.linspace(1, 0, len(x) - int(18.2 * SR)) ** 2
    save('abertura.wav', master(x * fade[:, None]))


# ---------------------------------------------------------------- transição
def transicao():
    D = 8
    B = Bus(D)
    r = np.random.default_rng(21)
    # papéis se movendo
    for i in range(14):
        B.add(swish(.28 + r.random() * .25, 900, 3800, .2, .3), .15 + i * .19 + r.random() * .08, 1, r.random())
    B.add(pad([50, 57, 62, 65], 3.2, a=.9, r=1.2, seed=6), 0, .3)
    # cada folha pousa em seu lugar
    for i in range(32):
        t = 1.3 + r.random() * 1.75
        B.add(tick(.6, 1500 + r.random() * 600), t, .2, pan=r.random())
    # a pergunta
    B.add(pad([41, 53, 60, 64, 69], 3.8, a=.3, r=1.6, seed=7), 2.15, .5)
    B.add(keys(midi(72), 3, .6), 2.2, .42, .4)
    B.add(keys(midi(81), 3, .5), 2.34, .3, .6)
    # a chapa se fecha e a câmera mergulha
    B.add(swish(1.3, 300, 6000, .36, .8), 4.25, 1)
    B.add(thud(.9, 54), 3.72, .6)
    B.add(boom(.5), 5.5, .6)
    for k, m in enumerate([72, 76, 79, 84]):
        B.add(keys(midi(m), 2.4, .5), 5.5 + k * .06, .34, pan=.3 + .13 * k)
    save('transicao.wav', master(reverb(B.x.astype(np.float64), mix=.34)))


# ---------------------------------------------------------------- encerramento
def encerramento():
    D = 18
    B = Bus(D)
    r = np.random.default_rng(9)
    B.add(pad([38, 50, 57, 60, 65], 5.2, a=2, r=1.6, seed=8), 0, .4)
    B.add(sub(midi(38), 4.5, .8), .2, .2)
    # janelas que acendem
    esc = [69, 72, 74, 77, 79, 81, 84]
    for i in range(20):
        t = .5 + (i / 20) ** .8 * 3.4 + r.random() * .09
        B.add(keys(midi(esc[int(r.random() * 7)] + 12 * (r.random() < .25)), 1.8, .36), t, .16, pan=r.random())
    # as linhas ligam tudo
    B.add(pad([46, 58, 62, 65, 69], 4.4, a=1, r=1.6, seed=9), 4.4, .44)
    B.add(swish(2.6, 260, 3800, .22, .65), 4.6, 1)
    B.add(sub(midi(46), 3.6, .3), 4.6, .24)
    for k in range(10):
        B.add(keys(midi([62, 65, 69, 74][k % 4] + 12), 1.8, .42), 4.7 + k * .34, .2, pan=.5 + .3 * np.sin(k * 1.3))
    # a marca
    B.add(boom(.75), 8.9, .9)
    B.add(pad([41, 53, 60, 64, 67, 69, 76], 8.4, a=.6, r=3.2, seed=10), 8.8, .62)
    B.add(sub(midi(41), 6, .1), 8.9, .4)
    for k, m in enumerate([60, 64, 67, 69, 72, 76, 79, 81, 84]):
        B.add(keys(midi(m + 12), 3.8, .5), 9.7 + k * .09, .24, pan=.25 + .06 * k)
    B.add(keys(midi(53), 5, .7), 11, .3)
    B.add(keys(midi(72), 5, .6), 11, .3)
    x = reverb(B.x.astype(np.float64), secs=4.2, decay=1.4, mix=.38)
    fade = np.ones(len(x))
    fade[int(15.5 * SR):] = np.linspace(1, 0, len(x) - int(15.5 * SR)) ** 2
    save('encerramento.wav', master(x * fade[:, None]))


if __name__ == '__main__':
    import sys
    alvos = sys.argv[1:] or ['trilha', 'abertura', 'transicao', 'encerramento']
    for a in alvos:
        globals()[a]()
