#!/usr/bin/env python3
"""Trilha instrumental original da apresentação, 100% sintetizada (sem samples).
Forma: loop perfeito de 96 compassos a 92 BPM em Lá maior / Fá# menor.
Camadas: pad quente, piano suave, baixo redondo, pulso discreto e textura de ar.
Saída: trilha.wav (usado pelo ffmpeg para gerar o m4a/mp3 entregues)."""
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 44100
BPM = 92
BEAT = 60 / BPM
BAR = BEAT * 4
rng = np.random.default_rng(92)

# progressão de 8 compassos, repetida com variação nas seções
def midi(n): return 440 * 2 ** ((n - 69) / 12)
CH = {
 'A':  [57, 64, 69, 73, 76],
 'E':  [52, 64, 68, 71, 76],
 'Fm': [54, 61, 66, 69, 73],
 'D':  [50, 62, 66, 69, 74],
 'Bm': [47, 62, 66, 69, 73],
 'A/C':[49, 64, 69, 73, 76],
 'Dm9':[50, 64, 66, 69, 73],
 'E4': [52, 64, 69, 71, 76],
}
PROG = ['A','E','Fm','D','A','E/G' if False else 'A/C','D','E4']
PROG2 = ['Fm','D','A','E','Bm','D','E4','E']
SECTIONS = [(PROG,0),(PROG,1),(PROG2,2),(PROG,3)]   # 4 × 8 = 32 compassos
BARS = 32 * 2  # dois ciclos, segundo com mais movimento
L = int(BARS * BAR * SR)
TAIL = int(6 * SR)
N = L + TAIL
t_all = np.arange(N) / SR

def env_adsr(n, a, d, s, r):
    a,d,r = int(a*SR),int(d*SR),int(r*SR)
    s_n = max(n-a-d-r,0)
    e = np.concatenate([np.linspace(0,1,a,endpoint=False)**1.5, np.linspace(1,s,d,endpoint=False), np.full(s_n,s), s*np.linspace(1,0,r)**2])
    return e[:n] if len(e)>=n else np.pad(e,(0,n-len(e)))

def add(buf, x, start):
    i = int(start*SR)
    if i>=N: return
    e = min(N, i+len(x)); buf[i:e] += x[:e-i]

def pad_note(f, dur, seed):
    r = np.random.default_rng(seed); n = int(dur*SR); t = np.arange(n)/SR
    out = np.zeros((n,2))
    for k,det in enumerate([-3.5,-1.2,1.3,3.7]):
        ph = r.random()*6.28; fr = f*2**(det/1200)
        v = np.sin(2*np.pi*fr*t+ph) + .32*np.sin(2*np.pi*2*fr*t+ph*.5) + .12*np.sin(2*np.pi*3*fr*t+ph*.3)
        p = (k+.5)/4
        out[:,0] += v*np.cos(p*1.57); out[:,1] += v*np.sin(p*1.57)
    return out*env_adsr(n,1.8,.6,.85,2.4)[:,None]/4

def piano(f, dur, vel, seed):
    n = int((dur+2.4)*SR); t = np.arange(n)/SR
    # aditivo com inarmonicidade leve e decaimento por parcial: piano abafado
    x = np.zeros(n)
    for k,a in zip(range(1,7),[1,.42,.2,.09,.04,.02]):
        fk = f*k*np.sqrt(1+.00035*k*k)
        x += a*np.exp(-t*(1.3+.85*k))*np.sin(2*np.pi*fk*t)
    click = np.exp(-t*170)*np.random.default_rng(seed).normal(0,.016,n)
    x = (x+click)*(1-np.exp(-t*420))*vel
    return x

def bass(f, dur):
    n=int(dur*SR); t=np.arange(n)/SR
    x=np.sin(2*np.pi*f*t)+.22*np.sin(2*np.pi*2*f*t)
    return x*env_adsr(n,.03,.3,.6,.5)

def lowpass(x,fc,order=4):
    sos=signal.butter(order,fc/(SR/2),'low',output='sos'); return signal.sosfiltfilt(sos,x,axis=0)

pad=np.zeros((N,2)); pno=np.zeros((N,2)); bs=np.zeros(N); pulse=np.zeros((N,2))

PATTERNS=[[0,1.5,3,4,5.5],[0,2,3,4.5,6,7],[0,1,2.5,4,5,6.5,7]]
pos_seed=0
for cyc in range(2):
  for sec,(prog,idx) in enumerate(SECTIONS):
    for b,name in enumerate(prog):
        bar=cyc*32+sec*8+b; st=bar*BAR
        notes=CH[name]
        for j,m in enumerate(notes[1:]):
            pos_seed+=1
            pad[int(st*SR):] += 0  # marcador
            x=pad_note(midi(m),BAR*1.0+2.2,pos_seed)
            i=int(st*SR); e=min(N,i+len(x)); pad[i:e]+=x[:e-i]*(.8 if j==3 else 1)
        # baixo
        bs_notes=[(0,2.7),(3,.9)] if (idx in (1,2) or cyc==1) else [(0,3.8)]
        for off,d in bs_notes: add(bs,bass(midi(notes[0]-12+ (12 if notes[0]<40 else 0)),d*BEAT),st+off*BEAT)
        # piano arpejado em colcheias
        dens = idx>=1 or cyc==1
        pat=PATTERNS[(bar+cyc)%3] if dens else [0,3,5]
        rr=np.random.default_rng(1000+bar)
        for k,step in enumerate(pat):
            m=notes[1+ (k*2+bar)%4]+ (12 if rr.random()<.35 else 0)
            v=.55+.3*rr.random()
            x=piano(midi(m),BEAT,v,bar*10+k)
            tt=st+step*BEAT/2 + rr.normal(0,.006)
            p=.5+.28*np.sin(k*1.7+bar)
            i=int(max(tt,0)*SR); e=min(N,i+len(x))
            pno[i:e,0]+=x[:e-i]*np.cos(p*1.57); pno[i:e,1]+=x[:e-i]*np.sin(p*1.57)
        # pulso discreto (semicolcheias filtradas), entra na seção 2
        if idx>=1:
            for s in range(16):
                nn=int(.12*SR); tp=np.arange(nn)/SR
                f=midi(notes[1]+12)
                x=np.sin(2*np.pi*f*tp)*np.exp(-tp*34)*(.55 if s%4==0 else .26 if s%2==0 else .14)
                add(pulse[:,0 if s%2 else 1],x,st+s*BEAT/4)

# envoltório de ganho do pad para respirar
lfo=.86+.14*np.sin(2*np.pi*t_all/(BAR*4))
pad=lowpass(pad,1500)*lfo[:,None]
pno=lowpass(pno,3600)
bs=lowpass(bs,240)
pulse=lowpass(pulse,2200)

# ar: ruído filtrado muito baixo
air=rng.normal(0,1,(N,2)); sos=signal.butter(2,[1800/(SR/2),7000/(SR/2)],'band',output='sos'); air=signal.sosfilt(sos,air,axis=0)*.012*(.7+.3*np.sin(2*np.pi*t_all/(BAR*8)))[:,None]

dry=pad*.34+pno*.2+pulse*.13+np.stack([bs,bs],1)*.3+air

# reverberação de sala: IR sintética (ruído com decaimento exponencial, estéreo)
irn=int(3.2*SR); tir=np.arange(irn)/SR
ir=np.stack([rng.normal(0,1,irn),rng.normal(0,1,irn)],1)*np.exp(-tir*2.0)[:,None]
ir=lowpass(ir,5000)
ir/=np.sqrt((ir**2).sum(0))
wet=np.stack([signal.fftconvolve(dry[:,c]+pno[:,c]*.1,ir[:,c])[:N] for c in (0,1)],1)
mix=dry*.82+wet*.42

# loop perfeito: dobra a cauda sobre o início
out=mix[:L].copy(); tail=mix[L:L+TAIL]
out[:TAIL]+=tail

# acoplamento de sidechain suave com o tempo? não: manter neutra sob a fala
out-=out.mean(0)
out=out/np.max(np.abs(out))*.89
out=np.tanh(out*1.05)/np.tanh(1.05)*.89
wavfile.write('trilha.wav',SR,(out*32767).astype(np.int16))
print('dur',L/SR)
