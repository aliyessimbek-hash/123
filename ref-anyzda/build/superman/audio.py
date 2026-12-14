# Звук эпизода «Супермен»: голос ElevenLabs (по секциям) + своя процедурная музыка (8 кью на одной
# гармонической сетке ре мажора, своя тема «Ұшу») + процедурные SFX по кадрам. Никакой чужой музыки и сэмплов.
# python3 audio.py → out/mix_raw.wav (стерео 48 кГц); громкость −14 LUFS делает ffmpeg loudnorm после.
import json, subprocess, os, wave
import numpy as np
from scipy.signal import lfilter, butter, sosfilt, fftconvolve
from scipy.ndimage import maximum_filter1d, minimum_filter1d

D = os.path.dirname(os.path.abspath(__file__))
SR = 48000
tl = json.load(open(f'{D}/out/timeline.json'))
DUR = tl['duration']; N = int(DUR * SR) + 2 * SR
shots, secs = tl['shots'], tl['sections']
rng = np.random.default_rng(1938)
f32 = np.float32
clamp = lambda x, a=0.0, b=1.0: max(a, min(b, x))


def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(f32) / 32768


def put(buf, x, t, g=1.0):
    i = int(round(t * SR))
    if i < 0: x = x[-i:]; i = 0
    j = min(len(buf), i + len(x))
    if j > i: buf[i:j] += (x[:j - i] * g).astype(f32)


def tt(n): return np.arange(n, dtype=np.float64) / SR
def ex(n, tau): return np.exp(-np.arange(n) / SR / tau).astype(f32)
def noise(n): return rng.standard_normal(n).astype(f32)
def midi(n): return 440.0 * 2 ** ((n - 69) / 12)
def sos(kind, f, order=2): return butter(order, f, kind, fs=SR, output='sos')
def lpf(x, f, o=2): return sosfilt(sos('low', f, o), x).astype(f32)
def hpf(x, f, o=2): return sosfilt(sos('high', f, o), x).astype(f32)
def bpf(x, a, b, o=2): return sosfilt(sos('band', [a, b], o), x).astype(f32)
def saw(f, t, ph=0.0): return (2 * ((f * t + ph) % 1.0) - 1).astype(f32)
def sq(f, t): return np.sign(np.sin(2 * np.pi * f * t)).astype(f32)
def onepole(x, tau): a = np.exp(-1 / (SR * tau)); return lfilter([1 - a], [1, -a], x).astype(f32)
def att(x, a=0.004):
    n = min(len(x), int(a * SR)); x = x.copy(); x[:n] *= np.linspace(0, 1, n); return x
def norm(x, peak=1.0): return (x / (np.abs(x).max() + 1e-9) * peak).astype(f32)
def adsr(L, a, r):
    e = np.ones(L, f32); na, nr = min(L, int(a * SR)), min(L, int(r * SR))
    if na: e[:na] = np.linspace(0, 1, na)
    if nr: e[L - nr:] *= np.linspace(1, 0, nr)
    return e


def sweep_noise(fc):
    """Шум, у которого «центр спектра» плывёт по массиву fc (Гц) — для свистов, вжухов и райзеров."""
    L = len(fc); n = noise(L); out = np.zeros(L, f32); lf = np.log(np.maximum(fc, 20))
    for c in np.geomspace(120, 9500, 12):
        w = np.exp(-((lf - np.log(c)) / 0.38) ** 2).astype(f32)
        if w.max() < 1e-3: continue
        out += bpf(n, c / 1.32, min(c * 1.32, SR / 2 - 100)) * w
    return out

# =====================================================================================
# ГОЛОС
# =====================================================================================
voice = np.zeros(N, f32)
for s in secs:
    put(voice, load(f"{D}/voice/sec_{s['i']:02d}.mp3"), s['off'])
voice = hpf(voice, 70)
act = np.abs(voice) > 1e-3
v_rms = float(np.sqrt(np.mean(voice[act] ** 2)))
voice *= 0.1 / v_rms                                  # речь: активный RMS = 0.1 (≈ −20 dBFS)

# =====================================================================================
# МУЗЫКА: 92 BPM, ре мажор, D–Bm–G–A на всех кью — любые переходы между ними гармоничны.
# Своя тема «Ұшу» (4 такта, поступенная, без «фанфарной» кварто-квинты) — у меди в HEROIC/DARK,
# у челесты в SAD/WONDER, у свистульки в FARM.
# =====================================================================================
BPM = 92; beat = 60 / BPM; bar = 4 * beat
nbars = int(DUR / bar) + 2
PROG = [[50, 54, 57], [47, 50, 54], [43, 47, 50], [45, 49, 52]]
MOTIF = [(0, 0, 66, 1.5), (0, 1.5, 67, 0.5), (0, 2, 69, 2), (1, 0, 71, 1), (1, 1, 69, 1), (1, 2, 66, 2),
         (2, 0, 67, 1), (2, 1, 69, 1), (2, 2, 71, 1), (2, 3, 74, 1), (3, 0, 76, 3), (3, 3, 73, 1)]

def pluck(f, L, tau=0.3, nh=6, inh=0.0):
    t = tt(L); x = np.zeros(L)
    for h in range(1, nh + 1):
        fh = f * h * np.sqrt(1 + inh * h * h)
        if fh > SR / 2 - 500: break
        x += np.sin(2 * np.pi * fh * t + h) / h * np.exp(-t / (tau / h ** 0.7))
    return att(x.astype(f32), 0.002)


def bell(f, L, tau=1.6):
    t = tt(L); m = 1.4 * np.exp(-t / 0.5) * np.sin(2 * np.pi * f * 3.5 * t)
    return att((np.sin(2 * np.pi * f * t + m) * np.exp(-t / tau) + 0.25 * np.sin(2 * np.pi * f * 4.2 * t) * np.exp(-t / 0.3)).astype(f32))


def celesta(f, L):
    t = tt(L)
    return att((np.sin(2 * np.pi * f * t) * np.exp(-t / 0.9) + 0.35 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t / 0.18)
                + 0.12 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t / 0.5)).astype(f32))


def kick(L=int(0.45 * SR), f0=130, f1=42, k=28, tau=0.16):
    t = tt(L); f = (f0 - f1) * np.exp(-t * k) + f1
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / tau)
    x[:240] += noise(240) * np.linspace(0.6, 0, 240)
    return att(x.astype(f32), 0.001)


def clap(L=int(0.35 * SR)):
    x = np.zeros(L, f32)
    for d in (0, 0.011, 0.022): i = int(d * SR); x[i:] += noise(L - i) * ex(L - i, 0.012 if d < 0.02 else 0.09)
    return bpf(x, 900, 5200) * 0.8


def hat(L=int(0.08 * SR), tau=0.02): return hpf(noise(L), 7000, 2) * ex(L, tau)


def snare(L=int(0.6 * SR)):
    t = tt(L); body = np.sin(2 * np.pi * 185 * t) * np.exp(-t / 0.07)
    return att((0.7 * body + bpf(noise(L), 1500, 9000) * ex(L, 0.16)).astype(f32), 0.001)


def tom(f=95, L=int(1.0 * SR)):
    t = tt(L); ff = f * (1 + 0.6 * np.exp(-t * 18))
    x = np.sin(2 * np.pi * np.cumsum(ff) / SR) * np.exp(-t / 0.35) + 0.3 * lpf(noise(L), 600) * ex(L, 0.05)
    return att(x.astype(f32), 0.001)


def cymbal(L=int(2.6 * SR)):
    x = hpf(noise(L), 4500, 2) * ex(L, 0.9) + bpf(noise(L), 3000, 8000) * ex(L, 0.25)
    return att(x, 0.002)



def rmsn(x, target=0.1):
    a = np.abs(x) > 1e-4; r = float(np.sqrt(np.mean(x[a] ** 2))) if a.any() else 1
    return (x * (target / r)).astype(f32)



def whoosh(d=0.45, f0=350, f1=4000, pass_by=False):
    L = int(d * SR); u = np.linspace(0, 1, L)
    fc = f0 * (f1 / f0) ** (np.sin(np.pi * u) if pass_by else u)
    return sweep_noise(fc) * (np.sin(np.pi * u) ** 2).astype(f32)


def riser(d):
    L = int(d * SR); u = np.linspace(0, 1, L)
    x = sweep_noise(250 * (9000 / 250) ** u) * (u ** 2.5).astype(f32)
    t = tt(L); f = 110 * 2 ** (2.5 * u)
    x += 0.25 * (np.sin(2 * np.pi * np.cumsum(f) / SR) * (u ** 2) * (0.6 + 0.4 * np.sin(2 * np.pi * (4 + 14 * u) * t))).astype(f32)
    x[-int(0.01 * SR):] *= np.linspace(1, 0, int(0.01 * SR))
    return x


def hit(big=1.0):
    L = int(3.0 * SR); t = tt(L)
    sub = np.sin(2 * np.pi * np.cumsum(55 * np.exp(-t * 2.5) + 32) / SR) * np.exp(-t / 0.8)
    br = sum(saw(midi(n) * (1 + d), t, rng.random()) for n in (33, 40, 45) for d in (-0.006, 0.006))
    braam = lpf(np.tanh(0.8 * br).astype(f32), 600) * ex(L, 0.9) * (1 - np.exp(-t / 0.02)).astype(f32)
    x = 1.0 * sub.astype(f32) + 0.5 * big * braam + 0.35 * cymbal(L) * big + 0.6 * lpf(noise(L), 300) * ex(L, 0.06)
    return att(x.astype(f32), 0.002)


def explosion(L=int(3.6 * SR)):
    t = tt(L)
    sub = np.sin(2 * np.pi * np.cumsum(75 * np.exp(-t * 1.4) + 26) / SR) * np.exp(-t / 1.0)
    body = lpf(noise(L), 1100, 2) * ex(L, 0.5)
    rum = lpf(noise(L), 160, 2) * ex(L, 1.5) * 3.0
    crack = hpf(noise(L), 2500) * ex(L, 0.04)
    deb = np.zeros(L, f32)
    for _ in range(70):
        i = int((0.12 + rng.random() ** 1.6 * 2.6) * SR); l = 600
        if i + l < L: deb[i:i + l] += noise(l) * ex(l, 0.003) * rng.random()
    x = 1.1 * sub.astype(f32) + 0.9 * body + 0.8 * rum + 0.5 * crack + 0.5 * bpf(deb, 1200, 7000)
    return att(np.tanh(1.3 * x).astype(f32), 0.002)


def rumble(d, rise=0.8, fall=1.4):
    L = int(d * SR); t = tt(L)
    x = lpf(noise(L), 110, 2) * 4 + bpf(noise(L), 180, 900) * (0.6 + 0.4 * np.abs(lpf(noise(L), 12))) * 1.2
    cr = np.zeros(L, f32); idx = rng.integers(0, L - 400, int(d * 90))
    for i in idx: cr[i:i + 300] += noise(300) * ex(300, 0.002)
    x += 0.35 * bpf(cr, 800, 5000)
    return (x * adsr(L, rise, fall)).astype(f32)


def cheer(d=3.2, vowel_f=(700, 1150), pitch=(140, 300), n=40, claps=True, contour=None):
    L = int(d * SR); t = tt(L); src = np.zeros(L, f32)
    for _ in range(n):
        f0 = rng.uniform(*pitch); on = rng.uniform(0, 0.35); ln = rng.uniform(0.8, d - on)
        i0, l = int(on * SR), int(ln * SR); tv = t[:l]
        glide = contour(tv / ln) if contour else (1 + 0.25 * np.sin(np.pi * np.minimum(1, tv / ln * 1.4)))
        f = f0 * glide * (1 + 0.02 * np.sin(2 * np.pi * rng.uniform(4, 7) * tv))
        v = saw(1, np.cumsum(f) / SR) * np.sin(np.pi * np.minimum(1, tv / ln)) ** 0.6
        src[i0:i0 + l] += v * rng.uniform(0.4, 1)
    x = bpf(src, vowel_f[0] * 0.75, vowel_f[0] * 1.3) + 0.7 * bpf(src, vowel_f[1] * 0.8, vowel_f[1] * 1.25) + 0.15 * hpf(src, 2500)
    if claps:
        for _ in range(int(d * 45)):
            i = int(rng.uniform(0.1, d - 0.05) * SR); l = 700
            if i + l < L: x[i:i + l] += bpf(noise(l), 900, 3500) * ex(l, 0.008) * rng.uniform(0.5, 1.4) * 6
        for _ in range(2):
            on = rng.uniform(0.2, 1.0); l = int(0.7 * SR); i = int(on * SR)
            if i + l < L:
                tw = tt(l); fw = 2200 + 700 * np.sin(np.pi * tw / 0.7)
                x[i:i + l] += (0.6 * np.sin(2 * np.pi * np.cumsum(fw) / SR) * np.sin(np.pi * tw / 0.7)).astype(f32) * 4
    return (x * adsr(L, 0.25, d * 0.5)).astype(f32)


def laugh(d=1.6, pitch=(150, 260), n=6):
    L = int(d * SR); t = tt(L); x = np.zeros(L, f32)
    for _ in range(n):
        f0 = rng.uniform(*pitch); rate = rng.uniform(4.5, 6.5); on = rng.uniform(0, 0.3)
        g = (np.maximum(0, np.sin(2 * np.pi * rate * (t - on))) ** 2) * (t > on) * np.exp(-np.maximum(0, t - on) / (d * 0.6))
        f = f0 * (1.1 - 0.2 * np.minimum(1, t / d))
        x += (saw(1, np.cumsum(f) / SR) * g * rng.uniform(0.5, 1)).astype(f32)
    return (bpf(x, 500, 1000) + 0.6 * bpf(x, 1000, 1600) + 0.4 * bpf(noise(L) * (np.abs(x) > 0.05), 1500, 4000)).astype(f32)


def crash_metal():
    L = int(1.8 * SR); t = tt(L)
    x = sum(np.sin(2 * np.pi * f * t) * np.exp(-t / dd) for f, dd in ((310, 0.5), (473, 0.4), (821, 0.3), (1307, 0.25), (2190, 0.15)))
    x = x.astype(f32) * 0.5 + lpf(noise(L), 1500) * ex(L, 0.12) * 1.5 + hpf(noise(L), 3000) * ex(L, 0.2) * 0.6
    x += (np.sin(2 * np.pi * 60 * t) * np.exp(-t / 0.15)).astype(f32) * 1.5
    for _ in range(25):
        i = int(rng.uniform(0.1, 1.4) * SR); l = 2000; f = rng.uniform(2000, 6000)
        x[i:i + l] += (np.sin(2 * np.pi * f * tt(l)) * np.exp(-tt(l) / 0.02)).astype(f32) * rng.uniform(0.05, 0.25)
    return att(x, 0.001)


def screech(d=0.9):
    L = int(d * SR); t = tt(L); f = 1150 + 120 * lpf(noise(L), 30) * 8
    x = np.sin(2 * np.pi * np.cumsum(f) / SR).astype(f32) * 0.5 + bpf(noise(L), 900, 2500) * 0.6
    return (x * adsr(L, 0.03, 0.2)).astype(f32)


def glass():
    L = int(1.4 * SR); x = hpf(noise(L), 2500) * ex(L, 0.05) * 2
    x[:300] += noise(300) * 3
    for _ in range(40):
        i = int(rng.uniform(0.02, 1.0) ** 1.5 * SR); l = int(0.15 * SR); f = rng.uniform(3000, 8000)
        if i + l < L: x[i:i + l] += (np.sin(2 * np.pi * f * tt(l)) * np.exp(-tt(l) / rng.uniform(0.02, 0.09))).astype(f32) * rng.uniform(0.1, 0.5)
    return att(x, 0.0005)


def thud(f=75, tau=0.12):
    L = int(0.5 * SR); t = tt(L)
    return att((np.sin(2 * np.pi * f * t * (1 - 0.3 * t)) * np.exp(-t / tau)).astype(f32) + lpf(noise(L), 900) * ex(L, 0.02), 0.001)


def ringtone(d=3.5):
    out = np.zeros(int(d * SR), f32); notes = [84, 88, 91, 88, 84, 88, 91, 96]
    for k in range(int(d / 0.16)):
        n = notes[k % 8]; t0 = k * 0.16 + (0.35 if k >= 8 else 0)
        if t0 > d - 0.2: break
        put(out, pluck(midi(n), int(0.3 * SR), 0.12, 4), t0); put(out, pluck(midi(n) * 3.9, int(0.1 * SR), 0.03, 1), t0, 0.3)
    return out


def vibrate(d=1.2, on=0.4, off=0.25):
    L = int(d * SR); t = tt(L); g = ((t % (on + off)) < on).astype(f32)
    x = lpf(sq(155, t) + 0.5 * sq(310.5, t), 700) * g
    return onepole(x * 1.0, 0.002) + bpf(noise(L), 2000, 6000) * g * 0.08


def cash():
    L = int(1.1 * SR); t = tt(L)
    x = (0.5 * np.sin(2 * np.pi * 2093 * t) * np.exp(-t / 0.35) + 0.35 * np.sin(2 * np.pi * 2637 * t) * np.exp(-t / 0.25)
         + 0.25 * np.sin(2 * np.pi * 3136 * t) * np.exp(-t / 0.2)).astype(f32)
    shift = int(0.07 * SR); x = np.concatenate([np.zeros(shift, f32), x[:-shift]])
    x[:shift] += bpf(noise(shift), 1500, 6000) * np.linspace(1, 0.2, shift) * 0.8
    for k in range(6):
        i = shift + int(rng.uniform(0.05, 0.5) * SR); l = 1500
        x[i:i + l] += (np.sin(2 * np.pi * rng.uniform(3500, 5500) * tt(l)) * np.exp(-tt(l) / 0.015)).astype(f32) * 0.2
    return x


def beep(f=1000, d=0.2):
    L = int(d * SR); t = tt(L)
    return ((np.sin(2 * np.pi * f * t) + 0.2 * sq(f, t)) * adsr(L, 0.005, 0.03)).astype(f32)


def pop():
    L = int(0.12 * SR); t = tt(L); f = 500 + 1400 * t / 0.12
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.04)).astype(f32)


def click(): return bpf(noise(700), 1800, 6000) * ex(700, 0.004)


def ding(n1=88, n2=95):
    out = np.zeros(int(1.0 * SR), f32); put(out, celesta(midi(n1), int(0.9 * SR)), 0); put(out, celesta(midi(n2), int(0.8 * SR)), 0.11)
    return out


def bonk():
    L = int(0.5 * SR); out = np.zeros(L, f32)
    for k, n in enumerate((69, 64)):
        l = int(0.2 * SR); tb = tt(l); put(out, lpf((sq(midi(n), tb) * adsr(l, 0.005, 0.05)).astype(f32), 1800), k * 0.18)
    return out


def pew():
    L = int(0.14 * SR); t = tt(L); f = 1400 * np.exp(-t * 18) + 250
    return (sq(1, np.cumsum(f) / SR) * np.exp(-t / 0.06)).astype(f32)


def chip_jingle():
    out = np.zeros(int(1.2 * SR), f32)
    for k, n in enumerate([72, 76, 79, 84, 79, 84, 88]):
        l = int(0.11 * SR); put(out, (sq(midi(n), tt(l)) * adsr(l, 0.002, 0.02)).astype(f32), k * 0.1)
    return lpf(out, 6000)


def tick(): return bpf(noise(400), 2500, 7000) * ex(400, 0.002) + (np.sin(2 * np.pi * 3200 * tt(400)) * np.exp(-tt(400) / 0.004)).astype(f32) * 0.5


def heartbeat():
    out = np.zeros(int(0.8 * SR), f32); put(out, thud(52, 0.1), 0); put(out, thud(48, 0.12), 0.22, 0.7); return out


def alarm(d):
    L = int(d * SR); t = tt(L); f = np.where((t % 0.8) < 0.4, 660, 550)
    return (lpf(sq(1, np.cumsum(f) / SR), 1500) * (0.7 + 0.3 * np.sin(2 * np.pi * 2.5 * t)) * adsr(L, 0.05, 0.2)).astype(f32)


def crackle(d):
    L = int(d * SR); x = lpf(noise(L), 600) * 0.3
    for _ in range(int(d * 40)):
        i = rng.integers(0, L - 500); x[i:i + 400] += hpf(noise(400), 1500) * ex(400, 0.002) * rng.uniform(0.3, 1.5)
    return (x * adsr(L, 0.1, 0.3)).astype(f32)


def hiss(d): L = int(d * SR); return (hpf(noise(L), 3000) * adsr(L, 0.15, 0.5) * (0.7 + 0.3 * lpf(noise(L), 3) * 10)).astype(f32)


def wind(d):
    L = int(d * SR); g = 0.6 + 0.4 * np.sin(2 * np.pi * 0.25 * tt(L) + rng.random() * 6)
    return (bpf(noise(L), 200, 900) * g * adsr(L, 0.4, 0.6)).astype(f32)


def crickets(d, n=None):
    L = int(d * SR); out = np.zeros(L, f32); t0 = 0.1
    while t0 < d - 0.3:
        for k in range(3):
            l = int(0.035 * SR); tb = tt(l)
            put(out, (np.sin(2 * np.pi * 4600 * tb) * np.sin(np.pi * tb / 0.035)).astype(f32), t0 + k * 0.05)
        t0 += rng.uniform(0.5, 0.9)
        if n == 1: break
    return out


def clank(): return crash_metal()[:int(0.9 * SR)] * adsr(int(0.9 * SR), 0.001, 0.3)


def machine(d):
    out = np.zeros(int(d * SR), f32)
    for k in range(int(d / 0.6)):
        put(out, clank() * 0.4, k * 0.6); put(out, hiss(0.25) * 0.3, k * 0.6 + 0.3)
    return out + lpf(noise(len(out)), 120) * 0.6


def blips(d, dens=4):
    out = np.zeros(int(d * SR), f32)
    for _ in range(int(d * dens)): put(out, beep(rng.choice([1320, 1760, 2093, 2349]), 0.07), rng.uniform(0, d - 0.1), rng.uniform(0.3, 1))
    return out


def sparkle(d=1.0):
    out = np.zeros(int((d + 0.6) * SR), f32)
    for k in range(10): put(out, celesta(midi(84 + [0, 4, 7, 12, 16, 19, 24, 19, 16, 24][k]), int(0.6 * SR)), k * d / 10, 0.5)
    return out


def sting():  # «срочные новости»: медный стаб + литавра
    L = int(1.4 * SR); t = tt(L)
    x = sum(saw(midi(n) * (1 + d), t, rng.random()) for n in (57, 60, 64, 69) for d in (-0.004, 0.004))
    x = lpf(np.tanh(0.6 * x).astype(f32), 2500) * ex(L, 0.35)
    return att(x + tom(70, L) * 1.5, 0.003)


def snore(d):
    L = int(d * SR); t = tt(L); g = np.maximum(0, np.sin(2 * np.pi * 0.45 * t)) ** 3
    return (lpf(noise(L), 350) * (1 + 0.8 * np.sin(2 * np.pi * 28 * t)) * g).astype(f32)


def birds(d):
    out = np.zeros(int(d * SR), f32)
    for _ in range(int(d * 2)):
        l = int(0.12 * SR); tb = tt(l); f = 3000 + 1500 * np.sin(2 * np.pi * 12 * tb)
        put(out, (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tb / 0.12)).astype(f32), rng.uniform(0, d - 0.2))
    return out


def typing(d, rate=11):
    out = np.zeros(int(d * SR), f32); t0 = 0.0
    while t0 < d - 0.05: put(out, click(), t0, rng.uniform(0.5, 1)); t0 += rng.uniform(0.6, 1.4) / rate
    return out


def jingle_keys():
    out = np.zeros(int(0.8 * SR), f32)
    for _ in range(14):
        l = int(0.12 * SR); put(out, (np.sin(2 * np.pi * rng.uniform(3500, 7500) * tt(l)) * np.exp(-tt(l) / 0.03)).astype(f32), rng.uniform(0, 0.6), rng.uniform(0.3, 1))
    return out


def gasp(): return cheer(1.6, (500, 900), (150, 260), 30, False, contour=lambda u: 1.15 - 0.35 * u)


def word_t(sh, stem):
    for rt, w in sh.get('w', []):
        if w.lower().startswith(stem): return sh['t0'] + rt
    return None



def make_pad(cut, bright_oct=True, det=0.0045, shift=0):
    out = np.zeros(N, f32)
    for b in range(nbars):
        t0 = b * bar
        if t0 >= DUR + 1: break
        ch = PROG[b % 4]; L = int((bar + 0.7) * SR); t = tt(L)
        env = np.minimum(1, t / 0.45) * np.clip((bar + 0.7 - t) / 0.7, 0, 1)
        sig = np.zeros(L, f32)
        for n in ch + ([ch[0] + 12] if bright_oct else []):
            for d in (-det, det): sig += saw(midi(n + shift) * (1 + d), t, rng.random())
        put(out, sig * env.astype(f32), t0)
    return lpf(out, cut, 2)


def choir(f, L):
    """«А-а» хора: пилы с вибрато через две форманты."""
    t = tt(L); vib = 1 + 0.005 * np.sin(2 * np.pi * 5.2 * t + rng.random() * 6)
    x = sum(saw(f * (1 + d) * vib, t, rng.random()) for d in (-0.006, 0, 0.006))
    return (bpf(x, 600, 1000) + 0.6 * bpf(x, 1000, 1500) + 0.2 * bpf(x, 2400, 3200)).astype(f32)


def timp(f=55, L=int(1.6 * SR)):
    t = tt(L); ff = f * (1 + 0.15 * np.exp(-t * 30))
    x = np.sin(2 * np.pi * np.cumsum(ff) / SR) * np.exp(-t / 0.55) + 0.4 * np.sin(2 * np.pi * np.cumsum(ff * 1.5) / SR) * np.exp(-t / 0.3)
    return att((x + 0.3 * lpf(noise(L), 400) * np.exp(-t / 0.04)).astype(f32), 0.001)



def guitar(f, L=int(1.6 * SR)):
    """Акустическая гитара (сталь): яркий щипок + октавный обертон корпуса."""
    return (pluck(f, L, 1.0, 10, 0.00012) + 0.25 * pluck(f * 2.003, L, 0.45, 5)).astype(f32)


def theme_line(buf, fn, transpose, every=4, offset=0, g=1.0):
    """Кладёт тему MOTIF функцией fn(f, L) каждые `every` тактов, со сдвигом `offset` тактов."""
    for b0 in range(offset, nbars, every):
        for (db_, pos, n, ln) in MOTIF:
            t0 = (b0 + db_) * bar + pos * beat
            if t0 > DUR + 1: return
            put(buf, fn(midi(n + transpose), ln), t0, g)


pad = make_pad(1300)
pad_dark = make_pad(600, False, shift=-12)
ta = tt(N)

# --- HEROIC: медные аккорды, струнные 16-е, бас 8-ми, большие барабаны, тема у меди, тарелка раз в 4 такта
brass = np.zeros(N, f32); strings = np.zeros(N, f32); bassE = np.zeros(N, f32); drE = np.zeros(N, f32); hornT = np.zeros(N, f32)
BK = kick(int(0.7 * SR), 110, 38, 20, 0.3); CY = cymbal(); SN = snare()
for b in range(nbars):
    t0 = b * bar
    if t0 >= DUR + 1: break
    ch = PROG[b % 4]; L = int((bar + 0.3) * SR); t = tt(L)
    x = np.zeros(L, f32)
    for n in [ch[0] - 12, ch[1] - 12, ch[2] - 12, ch[0]]:
        for d in (-0.005, 0.0, 0.005): x += saw(midi(n) * (1 + d), t, rng.random())
    env = adsr(L, 0.06, 0.3) * (0.75 + 0.25 * ((t % beat) < beat * 0.6)).astype(f32)   # «дышащие» доли
    put(brass, np.tanh(0.5 * x) * env, t0)
    for k in range(16):
        n = [ch[0] + 12, ch[2] + 12, ch[1] + 12, ch[2] + 12][k % 4]
        put(strings, pluck(midi(n), int(0.3 * SR), 0.12, 8), t0 + k * beat / 4, 0.8 if k % 4 == 0 else 0.5)
    for k in range(8):
        Lb = int(beat / 2 * 0.9 * SR); tb = tt(Lb); fb = midi(ch[0] - 24)
        put(bassE, ((np.sin(2 * np.pi * fb * tb) + 0.4 * saw(fb, tb)) * adsr(Lb, 0.004, 0.03)).astype(f32), t0 + k * beat / 2)
    put(drE, BK, t0, 1.0); put(drE, BK, t0 + 2.5 * beat, 0.7)
    put(drE, SN, t0 + beat, 0.6); put(drE, SN, t0 + 3 * beat, 0.7)
    for k in range(8): put(drE, tom(150 if k % 2 else 110, int(0.5 * SR)), t0 + k * beat / 2, 0.18)
    if b % 4 == 0: put(drE, CY, t0, 0.35)
    if b % 4 == 3:
        for q in range(4): put(drE, tom(180 - q * 25, int(0.5 * SR)), t0 + 3 * beat + q * beat / 4, 0.5)


def horn(f, ln):
    L = int((ln * beat + 0.2) * SR); t = tt(L)
    vib = 1 + 0.005 * np.sin(2 * np.pi * 5 * t) * np.minimum(1, t / 0.4)
    x = sum(saw(f * (1 + d) * vib, t, rng.random()) for d in (-0.004, 0.004)) * adsr(L, 0.05, 0.15)
    return np.tanh(1.4 * x).astype(f32)


theme_line(hornT, horn, 0)
brass = lpf(brass, 1500); bassE = lpf(bassE, 400); hornT = lpf(hornT, 2600)

# --- DARK (Зод, Қиямет, гибель Криптона): струнное остинато 8-ми, хор, литавры, тема у низкой меди
lowstr = np.zeros(N, f32); chr_ = np.zeros(N, f32); timps = np.zeros(N, f32); brassM = np.zeros(N, f32)
for b in range(nbars):
    t0 = b * bar
    if t0 >= DUR + 1: break
    ch = PROG[b % 4]
    for k in range(8):
        n = (ch[0] - 12) if k % 4 != 3 else (ch[2] - 12)
        L = int(beat / 2 * 0.85 * SR); t = tt(L); f = midi(n)
        x = sum(saw(f * (1 + d), t, rng.random()) for d in (-0.004, 0.004)) * adsr(L, 0.01, 0.06)
        put(lowstr, x.astype(f32), t0 + k * beat / 2, 1.0 if k % 2 == 0 else 0.7)
    L = int((bar + 0.4) * SR)
    for n in ch: put(chr_, choir(midi(n + 12), L) * adsr(L, 0.5, 0.6), t0, 0.5)
    put(timps, timp(midi(ch[0] - 24)), t0, 1.0)
    if b % 2: put(timps, timp(midi(ch[0] - 24)), t0 + 2.5 * beat, 0.5)
theme_line(brassM, horn, -12)
lowstr = lpf(lowstr, 900); brassM = lpf(brassM, 1500)

# --- SAD: фортепиано-арпеджио, челеста с темой (через раз), виолончель
piano = np.zeros(N, f32); mel_c = np.zeros(N, f32); cello = np.zeros(N, f32)
for b in range(nbars):
    t0 = b * bar
    if t0 >= DUR + 1: break
    ch = PROG[b % 4]
    for k, n in enumerate([ch[0] - 12, ch[0], ch[1], ch[2], ch[0] + 12, ch[2], ch[1], ch[2]]):
        put(piano, pluck(midi(n + 12), int(2.0 * SR), 1.2, 7, 0.0003), t0 + k * beat / 2, 0.75 if k else 1.0)
    L = int((bar + 0.3) * SR); t = tt(L); f = midi(ch[0] - 12)
    vib = 1 + 0.004 * np.sin(2 * np.pi * 4.8 * t)
    put(cello, (sum(saw(f * (1 + d) * vib, t, rng.random()) for d in (-0.003, 0.003)) * adsr(L, 0.4, 0.5)).astype(f32), t0)
theme_line(mel_c, lambda f, ln: celesta(f * 2, int(1.8 * SR)), 0, every=8, offset=4, g=0.8)
cello = lpf(cello, 700)

# --- WONDER (Криптон, космос, Крепость, романтика): светлый пэд, хор, колокольчики-арпеджио, тема у челесты
bellsW = np.zeros(N, f32); themeW = np.zeros(N, f32)
for b in range(nbars):
    t0 = b * bar
    if t0 >= DUR + 1: break
    ch = PROG[b % 4]
    for k, n in enumerate([ch[0] + 12, ch[2] + 12, ch[1] + 24, ch[2] + 12, ch[0] + 24, ch[2] + 24]):
        put(bellsW, bell(midi(n), int(2.4 * SR), 1.4), t0 + k * bar / 6, 0.5 if k else 0.7)
theme_line(themeW, lambda f, ln: celesta(f * 2, int(2.0 * SR)), 0, every=8, g=0.7)
shim = (np.sin(2 * np.pi * midi(81) * ta) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.13 * ta))).astype(f32)

# --- TENSE: остинато 16-ми, низкий дрон, тремоло, редкие литавры
tense = np.zeros(N, f32)
PAT = [38, 38, 45, 38, 38, 39, 38, 45]
for k in range(int(DUR / (beat / 4)) + 8):
    t0 = k * beat / 4; acc = 1.0 if k % 4 == 0 else 0.6
    put(tense, pluck(midi(PAT[k % 8]), int(0.22 * SR), 0.09, 9), t0, 0.55 * acc)
    if k % 2 == 0: put(tense, hpf(noise(500), 3000) * ex(500, 0.003), t0, 0.16)
drone = (np.sin(2 * np.pi * midi(26) * ta) + 0.5 * np.sin(2 * np.pi * midi(33) * ta)) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.11 * ta))
tense += (0.25 * drone).astype(f32)
trem = (np.sin(2 * np.pi * midi(74) * ta) + 0.8 * np.sin(2 * np.pi * midi(75) * ta)) * (0.55 + 0.45 * np.sin(2 * np.pi * 8 * ta))
tense += (0.03 * trem).astype(f32)
for b in range(0, nbars, 2): put(tense, timp(midi(26)), b * bar, 0.7)

# --- MYSTERY (тайна, Лекс): дрон, FM-колокольчики (подвешенная пентатоника), «обратные» вдохи
myst = np.zeros(N, f32)
myst += (0.3 * (np.sin(2 * np.pi * midi(26) * ta) + 0.6 * np.sin(2 * np.pi * midi(38) * ta + 0.5 * np.sin(2 * np.pi * 0.2 * ta)))
         * (0.7 + 0.3 * np.sin(2 * np.pi * 0.07 * ta))).astype(f32)
PENT = [62, 64, 69, 71, 74, 76, 81]
for k in range(int(DUR / beat) + 4):
    if rng.random() < 0.4: put(myst, bell(midi(PENT[rng.integers(len(PENT))] + 12), int(2.8 * SR)), k * beat, 0.18 + 0.12 * rng.random())
for b in range(0, nbars, 2):
    L = int(1.6 * SR); e = (np.linspace(0, 1, L) ** 3).astype(f32)
    put(myst, lpf(noise(L), 1800) * e * 0.25, b * bar + bar - 1.6)

# --- PLAYFUL (Кларк в редакции): пиццикато, лёгкие барабаны, прыгающий бас
pl = np.zeros(N, f32); bassL = np.zeros(N, f32); drL = np.zeros(N, f32)
K, CL, HT = kick(), clap(), hat()
for b in range(nbars):
    t0 = b * bar
    if t0 >= DUR + 1: break
    ch = PROG[b % 4]
    arp = [ch[0] + 12, None, ch[2] + 12, ch[1] + 12, None, ch[2] + 12, ch[0] + 24, None]
    for k, n in enumerate(arp):
        if n: put(pl, pluck(midi(n), int(0.4 * SR), 0.1, 5), t0 + k * beat / 2, 0.9 if k % 2 == 0 else 0.6)
    for pos in (0, 1, 2, 3):
        L = int(0.4 * beat * SR); t = tt(L); f = midi((ch[0] if pos % 2 == 0 else ch[2]) - 24)
        put(bassL, ((np.sin(2 * np.pi * f * t) + 0.3 * saw(f, t)) * adsr(L, 0.005, 0.05)).astype(f32), t0 + pos * beat)
    for k in range(4):
        if k in (0, 2): put(drL, K, t0 + k * beat, 0.8)
        if k in (1, 3): put(drL, CL, t0 + k * beat, 0.4)
        put(drL, HT, t0 + k * beat + beat / 2, 0.3)
bassL = lpf(bassL, 500)

# --- FARM (Канзас): гитарный перебор (бас на долях, верх на слабых), шейкер, тема у свистульки
gtr = np.zeros(N, f32); shk = np.zeros(N, f32); whis = np.zeros(N, f32)
for b in range(nbars):
    t0 = b * bar
    if t0 >= DUR + 1: break
    ch = PROG[b % 4]
    for k in range(8):
        if k % 2 == 0: n = ch[0] - 12 if k % 4 == 0 else ch[2] - 12
        else: n = [ch[1] + 12, ch[2] + 12, ch[0] + 12, ch[2] + 12][k // 2]
        put(gtr, guitar(midi(n)), t0 + k * beat / 2 + rng.uniform(0, 0.01), 1.0 if k % 2 == 0 else 0.6)
    for k in range(8): put(shk, bpf(noise(int(0.09 * SR)), 4000, 9000) * adsr(int(0.09 * SR), 0.03, 0.05), t0 + k * beat / 2, 0.9 if k % 2 else 0.5)


def whistle(f, ln):
    L = int((ln * beat + 0.25) * SR); t = tt(L)
    vib = 1 + 0.008 * np.sin(2 * np.pi * 5.5 * t) * np.minimum(1, t / 0.3)
    ph = np.cumsum(f * vib) / SR
    x = (np.sin(2 * np.pi * ph) + 0.2 * np.sin(4 * np.pi * ph)).astype(f32) + 0.12 * bpf(noise(L), f * 0.8, min(f * 3, 15000))
    return (x * adsr(L, 0.05, 0.15)).astype(f32)


theme_line(whis, whistle, 12, every=8, offset=4)
del ta, drone, trem

cue = {
    'H': (rmsn(bassE) * 0.9 + rmsn(drE) * 1.1, rmsn(brass) * 0.55 + rmsn(strings) * 0.6 + rmsn(hornT) * 0.65 + rmsn(chr_) * 0.25),
    'D': (rmsn(lowstr) * 0.9 + rmsn(timps) * 0.7 + rmsn(pad_dark) * 0.4, rmsn(chr_) * 0.45 + rmsn(brassM) * 0.6 + rmsn(pad) * 0.25),
    'S': (rmsn(cello) * 0.45 + rmsn(pad_dark) * 0.25, rmsn(piano) * 0.75 + rmsn(mel_c) * 0.45 + rmsn(pad) * 0.3),
    'W': (rmsn(pad_dark) * 0.3, rmsn(pad) * 0.55 + rmsn(chr_) * 0.3 + rmsn(bellsW) * 0.55 + rmsn(themeW) * 0.45 + rmsn(shim) * 0.06),
    'T': (rmsn(tense) * 1.0, rmsn(pad_dark) * 0.25),
    'M': (rmsn(myst) * 0.9, rmsn(pad_dark) * 0.2 + rmsn(chr_) * 0.12),
    'P': (rmsn(bassL) * 0.8 + rmsn(drL) * 0.7, rmsn(pl) * 0.8 + rmsn(pad) * 0.3),
    'F': (rmsn(gtr) * 0.55 + rmsn(shk) * 0.25, rmsn(gtr) * 0.5 + rmsn(whis) * 0.4 + rmsn(pad) * 0.25),
}
del pad, pad_dark, lowstr, chr_, timps, brassM, piano, mel_c, cello, brass, strings, bassE, drE, hornT, tense, myst, pl, bassL, drL, bellsW, themeW, shim, gtr, shk, whis

# настроение по кадрам: индекс кадра → кью с начала этого кадра
MOOD = {0: 'H', 7: 'M', 9: 'T', 10: 'W', 12: 'H', 14: 'W', 20: 'T', 21: 'D', 22: 'T', 24: 'D', 29: 'S', 33: 'D',
        34: 'S', 35: 'W', 38: 'T', 40: 'W', 41: 'S', 42: 'F', 47: 'S', 48: 'T', 51: 'S', 54: 'T', 55: 'H', 57: 'S',
        61: 'T', 63: 'S', 64: 'T', 66: 'S', 67: 'M', 70: 'W', 71: 'S', 72: 'H', 77: 'F', 78: 'S', 83: 'W', 88: 'H',
        92: 'W', 94: 'P', 102: 'T', 104: 'H', 109: 'P', 111: 'H', 113: 'P', 116: 'W', 120: 'P', 123: 'M', 126: 'T',
        128: 'M', 132: 'T', 135: 'H', 137: 'D', 141: 'S', 142: 'D', 143: 'H', 148: 'S', 149: 'D', 153: 'H', 154: 'D',
        158: 'S', 166: 'T', 167: 'M', 171: 'W', 174: 'H', 177: 'W', 181: 'F', 184: 'H', 185: 'F', 187: 'H'}
starts = sorted(MOOD)
gains = {m: np.zeros(N, f32) for m in cue}
for k, i0 in enumerate(starts):
    a = shots[i0]['t0'] if i0 else 0.0
    b = shots[starts[k + 1]]['t0'] if k + 1 < len(starts) else DUR + 2
    gains[MOOD[i0]][int(a * SR):int(b * SR)] = 1
sh = lambda i: shots[i]
DIPS = [(sh(8)['t0'], sh(8)['t1'], 0.35),                        # «Сен... адам емессің»
        (sh(80)['t0'], sh(80)['t1'], 0.55),                      # «ештеңе істей алмайсың»
        (sh(157)['t0'], sh(157)['t1'], 0.4),                     # общий удар — место взрыву
        (sh(161)['t0'], sh(161)['t1'], 0.12),                    # «Сол күні Супермен... өледі»
        (sh(173)['t0'], sh(173)['t0'] + 1.25, 0.0)]              # тишина до первого удара сердца
dip = np.ones(N, f32)
for a, b, g in DIPS: dip[int(a * SR):int(b * SR)] = g
dip = onepole(dip, 0.04)
musC = np.zeros(N, f32); musW = np.zeros(N, f32)
LEVEL = {'H': 1.3, 'D': 1.25, 'S': 0.95, 'W': 1.05, 'T': 1.55, 'M': 1.3, 'P': 0.95, 'F': 1.0}
for m, (c, w) in cue.items():
    g = onepole(gains[m], 0.15) * LEVEL[m] * dip
    musC += c * g; musW += w * g
del cue, gains

# =====================================================================================
# SFX (всё процедурное)
# =====================================================================================
sfx = np.zeros(N, f32)
def db(x): return 10 ** (x / 20)
def sfx_at(x, t, gdb=0.0): put(sfx, rmsn(x), t, db(gdb))


def rain_bed(d):
    L = int(d * SR); x = hpf(noise(L), 1800) * 0.6 + bpf(noise(L), 400, 1500) * 0.5
    for _ in range(int(d * 30)):
        i = rng.integers(0, max(1, L - 800)); x[i:i + 600] += bpf(noise(600), 2000, 7000) * ex(600, 0.004) * rng.uniform(0.3, 1.2)
    return (x * adsr(L, 0.3, 0.3)).astype(f32)


def thunder(d=4.5):
    L = int(d * SR); t = tt(L)
    x = lpf(noise(L), 220, 2) * 4 * (np.exp(-t / 1.6) * (0.6 + 0.4 * np.abs(lpf(noise(L), 6)) * 6)).astype(f32)
    x[:int(0.25 * SR)] += hpf(noise(int(0.25 * SR)), 1200) * ex(int(0.25 * SR), 0.05) * 1.5
    return att(x, 0.005)


def flutter(d=1.6, n=14, squeak=True):
    L = int(d * SR); x = np.zeros(L, f32)
    for _ in range(n):
        on = rng.uniform(0, d * 0.5); l = int(rng.uniform(0.5, d - on) * SR); i = int(on * SR); tb = tt(l)
        am = (0.5 + 0.5 * np.sin(2 * np.pi * rng.uniform(11, 17) * tb)) ** 2
        x[i:i + l] += (bpf(noise(l), 300, 2500) * am * np.sin(np.pi * tb / (l / SR)) ** 0.5 * rng.uniform(0.4, 1)).astype(f32)
    if squeak:
        for _ in range(n // 2):
            l = int(0.06 * SR); tb = tt(l); f = rng.uniform(6500, 9500) * (1 - 0.3 * tb / 0.06)
            put(x, (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tb / 0.06)).astype(f32) * 0.35, rng.uniform(0, d - 0.1))
    return x


def punch():
    L = int(0.45 * SR); t = tt(L)
    body = np.sin(2 * np.pi * np.cumsum(90 * np.exp(-t * 9) + 50) / SR) * np.exp(-t / 0.09)
    slap = bpf(noise(L), 900, 4500) * ex(L, 0.012) * 1.4
    x = np.zeros(int(0.65 * SR), f32); put(x, whoosh(0.18, 600, 3000), 0, 0.5); put(x, (body.astype(f32) + slap), 0.16)
    return att(np.tanh(1.6 * x).astype(f32), 0.001)


def bone():
    out = np.zeros(int(1.2 * SR), f32)
    for k in range(5): put(out, hpf(noise(500), 1500) * ex(500, 0.002), 0.02 + k * 0.018 + rng.uniform(0, 0.01), rng.uniform(0.6, 1.2))
    put(out, thud(70, 0.25), 0.0, 1.4); put(out, hit(0.4)[:int(1.1 * SR)], 0.0, 0.6)
    return out


def engine(d, rev=True):
    L = int(d * SR); t = tt(L); u = np.linspace(0, 1, L)
    rpm = 38 + 40 * (np.sin(np.pi * np.minimum(1, u * 1.6)) if rev else 0.3 * np.ones(L))
    ph = np.cumsum(rpm) / SR
    x = lpf((saw(1, ph) + 0.6 * saw(1, ph * 2.01) + 0.3 * sq(1, ph * 0.5)).astype(f32), 900) * 0.8
    x += sweep_noise(600 + 2500 * u) * 0.35 + lpf(noise(L), 160) * 1.2
    return (x * adsr(L, 0.15, 0.4)).astype(f32)


def gunshot():
    L = int(2.4 * SR); t = tt(L)
    x = hpf(noise(L), 800) * ex(L, 0.012) * 3 + lpf(noise(L), 900) * ex(L, 0.08) * 1.5
    x += (np.sin(2 * np.pi * np.cumsum(140 * np.exp(-t * 20) + 45) / SR) * np.exp(-t / 0.15)).astype(f32) * 1.5
    x += lpf(noise(L), 600) * (np.exp(-t / 0.9) * 0.35).astype(f32)                   # хвост в переулке
    return att(np.tanh(1.5 * x).astype(f32), 0.0003)


def steps(d, rate=2.2, run=False):
    out = np.zeros(int(d * SR), f32); t0 = 0.05
    while t0 < d - 0.1:
        put(out, thud(150 if run else 120, 0.03) + bpf(noise(int(0.5 * SR)), 1500, 5000) * ex(int(0.5 * SR), 0.01) * 0.5, t0, rng.uniform(0.7, 1))
        t0 += 1 / rate * rng.uniform(0.9, 1.1)
    return out


def pearl_rain(d=2.6):
    out = np.zeros(int((d + 0.3) * SR), f32)
    for k in range(60):
        tk = 0.35 + (rng.random() ** 1.8) * d
        l = int(0.05 * SR); f = rng.uniform(3200, 6500)
        put(out, (np.sin(2 * np.pi * f * tt(l)) * np.exp(-tt(l) / 0.008)).astype(f32) + hpf(noise(l), 3000) * ex(l, 0.002) * 0.6, tk, rng.uniform(0.3, 1) * (1.2 - tk / d * 0.7))
    return out


def coin_ring(d=2.4):
    L = int(d * SR); t = tt(L); spin = 0.5 + 0.5 * np.sin(2 * np.pi * (8 + 10 * t / d) * t)
    x = sum(np.sin(2 * np.pi * f * t) * np.exp(-t / dd) for f, dd in ((2350, 1.2), (3460, 0.8), (5120, 0.5)))
    x = (x * (0.4 + 0.6 * spin)).astype(f32); x[:300] += noise(300) * 0.8
    return att(x, 0.001)


def snip():
    L = int(0.25 * SR); t = tt(L)
    return att((hpf(noise(L), 2500) * ex(L, 0.004) * 2 + np.sin(2 * np.pi * 4200 * t) * np.exp(-t / 0.02)).astype(f32), 0.0003)


def ticktock(d, per=0.5):
    out = np.zeros(int(d * SR), f32)
    for k in range(int(d / per)):
        l = int(0.05 * SR); f = 2600 if k % 2 == 0 else 2100
        put(out, (np.sin(2 * np.pi * f * tt(l)) * np.exp(-tt(l) / 0.006)).astype(f32) + bpf(noise(l), 2000, 6000) * ex(l, 0.003), k * per)
    return out


def bigbell(n=38):
    L = int(5.0 * SR); t = tt(L); f = midi(n)
    x = sum(g * np.sin(2 * np.pi * f * r * t) * np.exp(-t / dd) for r, g, dd in ((0.5, 0.6, 3.5), (1, 1, 3.0), (1.19, 0.5, 2.0), (1.5, 0.35, 1.6), (2, 0.4, 1.2), (2.74, 0.25, 0.8)))
    return att(x.astype(f32), 0.002)


def siren(d):
    L = int(d * SR); t = tt(L); f = 900 + 300 * np.sin(2 * np.pi * 0.35 * t)
    return (lpf(np.sin(2 * np.pi * np.cumsum(f) / SR).astype(f32), 1600) * adsr(L, 0.8, 0.8)).astype(f32)


def sizzle(d):
    L = int(d * SR); x = hpf(noise(L), 2500) * (0.6 + 0.4 * np.abs(lpf(noise(L), 20)) * 8)
    for _ in range(int(d * 60)):
        i = rng.integers(0, L - 400); x[i:i + 300] += hpf(noise(300), 3000) * ex(300, 0.002) * rng.uniform(0.5, 2)
    return (x * adsr(L, 0.02, d * 0.6)).astype(f32)


def splash():
    L = int(1.6 * SR); t = tt(L)
    x = lpf(noise(L), 2500) * ex(L, 0.25) * 1.5 + bpf(noise(L), 300, 1200) * ex(L, 0.5)
    for _ in range(18):
        l = int(0.08 * SR); tb = tt(l); f0 = rng.uniform(500, 1400)
        put(x, (np.sin(2 * np.pi * np.cumsum(f0 * (1 + 2 * tb / 0.08)) / SR) * np.sin(np.pi * tb / 0.08)).astype(f32) * 0.3, rng.uniform(0.2, 1.4))
    return att(x, 0.002)


def twang():
    L = int(1.0 * SR); t = tt(L); f = 180 * (1 - 0.5 * t / 1.0)
    x = (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.4 * np.sin(4 * np.pi * np.cumsum(f) / SR)) * np.exp(-t / 0.3)
    return att(x.astype(f32) + hpf(noise(L), 2000) * ex(L, 0.01) * 2, 0.0005)


def cape(d=0.8):
    L = int(d * SR); t = tt(L); am = 0.6 + 0.4 * np.sin(2 * np.pi * 7 * t) ** 2
    return (lpf(noise(L), 900) * am * np.sin(np.pi * t / d) ** 1.5).astype(f32)


def zip_line(d=0.9):
    L = int(d * SR); u = np.linspace(0, 1, L)
    x = sweep_noise(900 * (5000 / 900) ** u) * (0.4 + 0.6 * u).astype(f32)
    x = np.concatenate([x, np.zeros(int(0.3 * SR), f32)]); put(x, clank()[:int(0.3 * SR)], d - 0.02, 0.6)
    return x


def eagle_cry():
    L = int(1.1 * SR); t = tt(L); f = 3200 - 1300 * (t / 1.1) ** 0.7 + 120 * np.sin(2 * np.pi * 9 * t)
    ph = np.cumsum(f) / SR
    x = (np.sin(2 * np.pi * ph) + 0.4 * np.sin(4 * np.pi * ph) + 0.15 * np.sin(6 * np.pi * ph)) * adsr(L, 0.04, 0.5)
    return (x.astype(f32) + bpf(noise(L), 2500, 5000) * 0.15 * adsr(L, 0.04, 0.5))


def monitor(d):
    out = np.zeros(int(d * SR), f32)
    for k in range(int(d / 0.9)): put(out, beep(1046, 0.12), 0.2 + k * 0.9)
    return out


def drips(d, dens=1.5):
    out = np.zeros(int(d * SR), f32)
    for _ in range(max(1, int(d * dens))): put(out, celesta(rng.uniform(1300, 2600), int(0.25 * SR)) * ex(int(0.25 * SR), 0.05), rng.uniform(0, d - 0.25))
    return out


def scratch(d):
    out = np.zeros(int(d * SR), f32); t0 = 0
    while t0 < d - 0.15:
        l = int(rng.uniform(0.06, 0.14) * SR); put(out, bpf(noise(l), 2500, 7000) * adsr(l, 0.01, 0.03), t0, rng.uniform(0.5, 1)); t0 += l / SR + rng.uniform(0.02, 0.08)
    return out


def clink():
    out = np.zeros(int(0.6 * SR), f32)
    for k in range(2):
        l = int(0.5 * SR); tb = tt(l); f = rng.uniform(2800, 3600)
        put(out, (np.sin(2 * np.pi * f * tb) * np.exp(-tb / 0.18) + 0.5 * np.sin(2 * np.pi * f * 2.7 * tb) * np.exp(-tb / 0.08)).astype(f32), k * 0.07)
    return out


def murmur(d, n=26, pitch=(110, 230)): return cheer(d, (550, 1100), pitch, n, False) * 0.5


def clunk(): return thud(65, 0.15) + crash_metal()[:int(0.5 * SR)] * 0.25 * adsr(int(0.5 * SR), 0.001, 0.2)



def jet(d):
    L = int(d * SR); u = np.linspace(0, 1, L)
    x = sweep_noise(1800 + 900 * np.sin(np.pi * u)) * 0.8 + lpf(noise(L), 200) * 2.0 + hpf(noise(L), 5000) * 0.25
    return (x * adsr(L, 0.3, 0.5)).astype(f32)


def bubbles(d, dens=14):
    out = np.zeros(int(d * SR), f32)
    for _ in range(int(d * dens)):
        l = int(rng.uniform(0.03, 0.07) * SR); tb = tt(l); f0 = rng.uniform(300, 900)
        put(out, (np.sin(2 * np.pi * np.cumsum(f0 * (1 + 3 * tb / (l / SR))) / SR) * np.sin(np.pi * tb / (l / SR))).astype(f32), rng.uniform(0, d - 0.08), rng.uniform(0.3, 1))
    return out + lpf(noise(len(out)), 250) * 1.5 * adsr(len(out), 0.3, 0.3)


def ping():
    L = int(0.35 * SR); t = tt(L); f = 3800 * np.exp(-t * 3) + 1400
    return att((np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.12)).astype(f32) + hpf(noise(L), 3000) * ex(L, 0.004), 0.0005)


def beam_hum(d):
    L = int(d * SR); t = tt(L)
    x = (saw(110, t) + 0.6 * saw(165.5, t) + 0.3 * saw(220.7, t)) * (0.7 + 0.3 * np.sin(2 * np.pi * 31 * t))
    return (lpf(x.astype(f32), 2200) * 0.6 + sizzle(d) * 0.5) * adsr(L, 0.05, 0.25)


def kr_hum(d):
    L = int(d * SR); t = tt(L)
    x = (np.sin(2 * np.pi * 55 * t) + 0.7 * np.sin(2 * np.pi * 82.6 * t) + 0.25 * np.sin(2 * np.pi * 880 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 6 * t)))
    return (x.astype(f32) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.7 * t)).astype(f32) + crackle(d) * 0.3) * adsr(L, 0.4, 0.5)


def roar(d=1.8):
    L = int(d * SR); t = tt(L); f = 70 + 25 * np.sin(np.pi * t / d)
    x = saw(1, np.cumsum(f) / SR) * (0.7 + 0.3 * np.abs(lpf(noise(L), 30)) * 8)
    x = bpf(np.tanh(2 * x).astype(f32), 120, 1400) + 0.6 * lpf(noise(L), 400) * 2
    return (x * adsr(L, 0.12, d * 0.5)).astype(f32)


def chimes_rise(d):
    out = np.zeros(int((d + 1.2) * SR), f32)
    for k in range(int(d * 10)):
        u = k / (d * 10); n = 74 + int(u * 24) + rng.choice([0, 2, 4, 7])
        put(out, bell(midi(n), int(1.2 * SR), 0.6), k / 10 + rng.uniform(0, 0.04), 0.3 + 0.5 * u)
    return out


def sonic_boom():
    out = np.zeros(int(2.4 * SR), f32); put(out, hit(0.5), 0); put(out, explosion()[:int(1.2 * SR)] * adsr(int(1.2 * SR), 0.001, 0.8), 0.02, 0.6)
    return out


def creak(d=1.2):
    L = int(d * SR); t = tt(L); f = 140 + 60 * np.sin(np.pi * t / d) + 15 * lpf(noise(L), 15) * 6
    x = saw(1, np.cumsum(f) / SR) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 9 * t)))
    return (bpf(x.astype(f32), 300, 2400) * adsr(L, 0.1, 0.3)).astype(f32)


def vortex_hum(d):
    L = int(d * SR); t = tt(L); u = np.linspace(0, 1, L)
    x = sweep_noise(300 + 1200 * (0.5 + 0.5 * np.sin(2 * np.pi * 0.9 * t))) * 0.8
    x += (np.sin(2 * np.pi * 48 * t) + 0.5 * np.sin(2 * np.pi * 71.5 * t)).astype(f32) * 0.8
    x += (0.15 * np.sin(2 * np.pi * (1200 + 300 * np.sin(2 * np.pi * 0.5 * t)) * t)).astype(f32)
    return (x * adsr(L, 0.4, 0.6)).astype(f32)


def city_bed(d):
    L = int(d * SR); x = lpf(noise(L), 140) * 2.5 + bpf(noise(L), 300, 1200) * 0.25 * (0.7 + 0.3 * np.abs(lpf(noise(L), 2)) * 20)
    return (x * adsr(L, 0.3, 0.3)).astype(f32)


def horn_car():
    L = int(0.5 * SR); t = tt(L)
    return (lpf((sq(415, t) + sq(523, t)).astype(f32), 2500) * adsr(L, 0.01, 0.1) * 0.5).astype(f32)


# --- фоновые «подложки» по локациям (тихо)
for sh_ in shots:
    t0, t1, sc = sh_['t0'], sh_['t1'], sh_['scene']; d = t1 - t0 + 0.4; fl = sh_['flags']
    hero = sc == 'hero'
    loc = (sh_.get('bgLoc') or sh_.get('prevLoc')) if hero else sc
    night = 'night' in fl or 'dusk' in fl
    g = -4 if hero else 0
    if 'rain' in fl: sfx_at(rain_bed(d), t0 - 0.2, -21 + g)
    if loc in ('metro', 'planet') and 'ship' not in fl: sfx_at(city_bed(d), t0 - 0.2, -27 + g)
    if loc in ('metro', 'planet') and not night and sh_['i'] % 4 == 1 and not hero: sfx_at(horn_car(), t0 + 0.6 * d, -30)
    if loc == 'metro' and night and sh_['i'] % 3 == 0: sfx_at(siren(min(d, 3.5)), t0 + 0.2, -31)
    if loc == 'roofm': sfx_at(wind(d) * 0.6 + city_bed(d) * 0.5, t0 - 0.2, -27 + g)
    if loc == 'arctic': sfx_at(wind(d), t0 - 0.2, -20 + g)
    if loc == 'fortress': sfx_at(wind(d) * 0.4 + drips(d, 1.2), t0 - 0.2, -27 + g)
    if loc in ('farm', 'barn', 'wedding') and not night: sfx_at(wind(d) * 0.5 + birds(d) * 0.4, t0 - 0.2, -27 + g)
    if loc in ('porch', 'farm', 'crater', 'grave') and night and 'rain' not in fl: sfx_at(crickets(d), t0, -27 + g)
    if loc == 'krypton' and 'shake' not in fl and not hero: sfx_at(lpf(noise(int(d * SR)), 120) * 1.5 + blips(d, 1.5) * 0.3, t0 - 0.2, -28)
    if loc == 'klab' and not hero: sfx_at(blips(d, 2.5) + lpf(noise(int(d * SR)), 110), t0 - 0.2, -29)
    if loc == 'kcouncil' and not hero and d > 1.8: sfx_at(murmur(d, 16, (100, 180)), t0, -28)
    if loc == 'school' and not hero and d > 1.8: sfx_at(murmur(d, 22, (160, 300)), t0, -27)
    if loc == 'newsroom' and not night and not hero and d > 1.8: sfx_at(typing(d) + murmur(d, 12, (110, 220)) * 0.5, t0, -27)
    if loc == 'ruins': sfx_at(crackle(d) + wind(d) * 0.5, t0 - 0.2, -24 + g)
    if loc == 'bridge' and not hero: sfx_at(lpf(noise(int(d * SR)), 700) * (0.6 + 0.4 * np.abs(lpf(noise(int(d * SR)), 3)) * 15), t0 - 0.2, -28)
    if loc in ('space', 'pod') or 'space' in fl: sfx_at(lpf(noise(int(d * SR)), 90) * adsr(int(d * SR), 0.4, 0.4), t0 - 0.2, -30)

# --- события по кадрам
for sh_ in shots:
    t0, t1, sc = sh_['t0'], sh_['t1'], sh_['scene']; d = t1 - t0
    a0 = (sh_['args'] or [''])[0]; fl = sh_['flags']; tags = sh_['sfx']; i = sh_['i']
    ch = sh_['chars']; code = ch[0][0] if ch else ''; expr = ch[0][1] if ch else ''
    p = sh_['pop'] or ''
    if p:
        if p == 'ОЛ ОРАЛДЫ!': sfx_at(cheer(min(d, 3.6), (650, 1100), (150, 300), 50, True), t0 + 0.1, -9)
        elif p == 'ШЫРТ!': sfx_at(snip(), t0 + 0.1, -8); sfx_at(clank()[:int(0.4 * SR)], t0 + 0.12, -16)
        elif p == '2 МАХ': sfx_at(sonic_boom(), t0 + 0.05, -6)
        elif p == 'ГҮРС!': sfx_at(thud(55, 0.3), t0, -4); sfx_at(rumble(1.4, 0.02, 1.0), t0, -10); sfx_at(hit(0.5), t0, -12)
        else: sfx_at(pop(), t0 + 0.12, -18); sfx_at(whoosh(0.25, 1500, 4000), t0, -24)

    if sc == 'title':
        sfx_at(whoosh(0.5, 300, 5000), t0 + 0.05, -10); sfx_at(hit(1.0), t0 + 8 / 24, -3)
        sfx_at(whoosh(1.6, 250, 2500, True), t0 + 0.6, -14); sfx_at(cape(1.2), t0 + 0.9, -18)
    # теги сценария
    if 'quake' in tags: sfx_at(rumble(d + 0.5, 0.3, 1.0), t0, -6); sfx_at(crash_metal(), t0 + 0.4 * d, -16); sfx_at(thud(50, 0.4), t0 + 0.2, -8)
    if 'crash' in tags:
        sfx_at(screech(0.8), t0 + 0.05, -14); sfx_at(crash_metal(), t0 + 0.25, -6)
        sfx_at(splash(), t0 + 0.42 * d, -4); sfx_at(gasp(), t0 + 0.3, -18)
    if 'splash' in tags: sfx_at(whoosh(0.5, 2500, 500), t0 + 0.5, -14); sfx_at(splash(), t0 + 1.05, -5); sfx_at(bubbles(1.2), t0 + 1.2, -18)
    if 'whoosh' in tags: sfx_at(thud(60, 0.2), t0 + 0.35 * d, -8); sfx_at(whoosh(0.8, 250, 4000), t0 + 0.35 * d, -8); sfx_at(rumble(1.0, 0.01, 0.8), t0 + 0.35 * d, -16)
    if 'boom' in tags:
        if sc == 'crater': sfx_at(whoosh(0.9, 3500, 250), t0 - 0.7, -8)
        sfx_at(explosion(), t0 + 0.05, 0)
    if 'alarm' in tags: sfx_at(alarm(d), t0, -17); sfx_at(engine(d + 0.4, False) * 0.7 + jet(d + 0.4), t0, -14)
    if 'rumble' in tags: sfx_at(rumble(d + 0.6, 0.4, 1.2), t0, -7)
    if 'punch' in tags:
        if sc == 'fight': sfx_at(punch(), t0 + 0.02, -5); sfx_at(hit(0.45), t0 + 0.18, -15)
        else:
            for q in (0.3, 0.9): sfx_at(punch(), t0 + q, -9)
    if 'bigboom' in tags: sfx_at(punch(), t0, -4); sfx_at(explosion(), t0 + 0.15, 0); sfx_at(hit(1.0), t0 + 0.15, -4)

    # сцены
    if sc == 'fly':
        kind = a0 or ('sunrise' if 'sunrise' in fl else 'space' if 'space' in fl else 'clouds')
        if kind in ('clouds', 'field', 'sunset', 'city', 'lois', 'chase', 'sunrise', 'ocean'):
            sfx_at(whoosh(min(1.6, d * 0.6), 250, 2500, True), t0 + 0.1, -13); sfx_at(wind(d + 0.3), t0, -21); sfx_at(cape(min(1.2, d * 0.5)), t0 + 0.3, -20)
        if kind == 'chase': sfx_at(whoosh(0.7, 300, 3500, True), t0 + 0.9, -12)
        if kind == 'ocean': sfx_at(hpf(noise(int(d * SR)), 1500) * adsr(int(d * SR), 0.4, 0.4), t0, -26)
        if kind == 'crash': sfx_at(whoosh(0.7, 3000, 400), t0 - 0.1, -10)
        if kind == 'deep': sfx_at(bubbles(d + 0.3), t0, -14); sfx_at(whoosh(0.9, 800, 200), t0 + 0.1, -16)
        if kind == 'jet': sfx_at(jet(d + 0.3), t0, -12); sfx_at(whoosh(1.0, 400, 3000, True), t0 + 0.2, -14)
        if kind == 'space': sfx_at(sparkle(1.2), t0 + 0.4, -24); sfx_at(whoosh(1.4, 200, 1200, True), t0, -20)
        if kind == 'field': sfx_at(whoosh(1.2, 200, 3000), t0, -10)
    if sc == 'hero':
        if 'bullets' in fl:
            for k in range(int((d - 0.2) / 0.13)): sfx_at(gunshot()[:int(0.25 * SR)] * adsr(int(0.25 * SR), 0.0003, 0.1), t0 + 0.05 + k * 0.13, -14)
            for k in range(6): sfx_at(ping(), t0 + 0.25 + k * 0.31 + rng.uniform(0, 0.05), -17)
        if 'heat' in fl and code == 'h': sfx_at(beam_hum(max(0.6, d - 0.35)), t0 + 0.35, -11); sfx_at(crackle(max(0.6, d - 0.6)), t0 + 0.6, -16)
        if 'noise' in fl:
            for k in range(4): sfx_at(heartbeat(), t0 + 0.2 + k * 0.8, -12)
            sfx_at(ticktock(d, 0.25), t0, -16); sfx_at(murmur(d, 26, (120, 260)), t0, -14); sfx_at(typing(d, 16), t0 + 0.3, -18); sfx_at(siren(d), t0 + 0.5, -20)
        if 'heart' in fl:
            for k, q in enumerate((1.2, 2.3, 3.4)):
                if q < d + 0.4: sfx_at(heartbeat(), t0 + q, -3 if k == 0 else -9)
            sfx_at(monitor(d), t0 + 0.6, -20)
        if 'glow' in fl and code == 'h': sfx_at(kr_hum(d + 0.3), t0, -16)
        if 'holo' in fl: sfx_at(blips(d, 3) + lpf(noise(int(d * SR)), 120) * 0.6, t0, -26)
        if expr == 'shock' and code != 'n': sfx_at(hit(0.6), t0, -13); sfx_at(whoosh(0.3, 800, 5000), t0 - 0.2, -18)
        if code == 'x' and expr == 'laugh': sfx_at(laugh(min(d, 2.4), (110, 190), 3), t0 + 0.3, -18)
        if code == 'z' and expr == 'laugh': sfx_at(laugh(min(d, 2.4), (95, 160), 3), t0 + 0.3, -18)
        if i == 104: sfx_at(snip(), t0 + 0.3, -10); sfx_at(cape(0.8), t0 + 0.4, -12)
        if i == 43: sfx_at(clink(), t0 + 0.05, -14); sfx_at(splash()[:int(0.5 * SR)], t0 + 0.5, -16)
    if sc == 'xray': sfx_at(whoosh(0.5, 600, 4000), t0, -18); sfx_at(bpf(noise(int(d * SR)), 1800, 4200) * (0.5 + 0.5 * np.sin(2 * np.pi * 60 * tt(int(d * SR)))).astype(f32) * adsr(int(d * SR), 0.2, 0.3), t0, -28)
    if sc == 'plane':
        k = a0 or ('fire' if 'fire' in fl else 'fly')
        if k == 'fly': sfx_at(jet(d + 0.3), t0, -18)
        if k == 'fire': sfx_at(crackle(d) + jet(d) * 0.6, t0 + 0.3, -16)
        if k == 'fall': sfx_at(whoosh(d, 600, 3000), t0, -14)
        if k == 'catch': sfx_at(jet(d) * 0.5, t0, -18); sfx_at(creak(1.2), t0 + 0.5, -14); sfx_at(thud(60, 0.3), t0 + d - 0.6, -10)
    if sc == 'stone':
        if a0 == 'meteor':
            for k in range(4): sfx_at(whoosh(0.8, 3000, 400), t0 + k * 0.8, -15); sfx_at(thud(55, 0.25), t0 + k * 0.8 + 0.75, -15)
        else: sfx_at(kr_hum(d + 0.3), t0, -15)
        if i == 9: sfx_at(hit(0.6), t0 + 0.2, -12)
    if sc == 'boom': sfx_at(explosion(), t0 + d * 0.55, 0); sfx_at(hit(1.0), t0 + d * 0.55, -4); sfx_at(whoosh(1.0, 300, 3000), t0 + 0.1, -12)
    if sc == 'pod':
        sfx_at(whoosh(1.2, 200, 1500, True), t0 + 0.2, -18)
        if a0 == 'earth': sfx_at(sparkle(1.0), t0 + 0.8, -20)
    if sc == 'globe':
        sfx_at(whoosh(0.9, 300, 2500, True), t0, -16)
        sfx_at(thud(140, 0.05), t0 + 0.95, -14); sfx_at(celesta(midi(86), int(0.5 * SR)), t0 + 0.95, -18)
    if sc == 'crater' and 'pod' in fl: sfx_at(sparkle(1.0), t0 + 0.3, -22)
    if sc == 'farm' and any(c[2] == 'lift' for c in ch): sfx_at(creak(1.4), t0 + 0.3, -14); sfx_at(clank(), t0 + 0.2, -16)
    if sc == 'farm' and 'ball' in fl: sfx_at(thud(110, 0.06), t0 + 0.25, -8); sfx_at(whoosh(1.3, 500, 3500), t0 + 0.3, -10)
    if sc == 'farm' and 'dust' in fl: sfx_at(steps(d, 9, True), t0 + 0.05, -16); sfx_at(wind(d) * 2, t0, -14)
    if sc == 'bus' and a0 == 'push': sfx_at(bubbles(d + 0.3), t0, -14); sfx_at(rumble(d, 0.3, 0.6) * 0.5, t0, -16)
    if sc == 'barn' and 'pod' in fl and 'glow' not in fl: sfx_at(cape(0.7), t0 + 0.2, -14); sfx_at(hit(0.5), t0 + 0.6, -14)
    if sc == 'barn' and 'glow' in fl: sfx_at(sparkle(1.2), t0 + 0.2, -16); sfx_at(choir(midi(62), int(2.5 * SR)) * adsr(int(2.5 * SR), 0.5, 1.0), t0 + 0.4, -20)
    if sc == 'arctic' and 'grow' in fl: sfx_at(rumble(d, 0.5, 1.0), t0 + 0.4, -12); sfx_at(chimes_rise(min(3.0, d - 0.5)), t0 + 0.5, -14)
    if sc == 'arctic' and 'grow' not in fl: sfx_at(steps(min(d, 3.0), 1.6) * 0.6, t0 + 0.5, -22)
    if sc == 'fortress' and 'holo' in fl: sfx_at(blips(d, 3), t0, -24); sfx_at(sparkle(1.0), t0 + 0.2, -20)
    if sc == 'fortress' and 'chamber' in fl: sfx_at(choir(midi(69), int((d + 0.4) * SR)) * adsr(int((d + 0.4) * SR), 0.6, 0.8), t0, -22)
    if i == 88: sfx_at(sparkle(1.2), t0 + 0.4, -16); sfx_at(cape(1.0), t0 + 1.4, -14)
    if sc == 'newsroom' and 'door' in fl: sfx_at(snip(), t0 + 0.35, -8); sfx_at(crash_metal()[:int(0.6 * SR)] * adsr(int(0.6 * SR), 0.001, 0.3), t0 + 0.38, -12); sfx_at(thud(80, 0.2), t0 + 0.4, -8); sfx_at(gasp(), t0 + 0.7, -16)
    if sc == 'news': sfx_at(sting(), t0, -12); sfx_at(whoosh(0.4, 500, 4000), t0 - 0.15, -18)
    if sc == 'paper': sfx_at(whoosh(0.55, 400, 2500), t0, -14); sfx_at(thud(110, 0.06), t0 + 0.55, -12)
    if sc == 'powers':
        for k in range(3): sfx_at(whoosh(0.35, 600, 3500), t0 + k * 0.6 - 0.05, -14); sfx_at(thud(120, 0.05), t0 + k * 0.6 + 0.2, -16)
        sfx_at(crackle(d) * 0.6 + siren(d) * 0.3, t0, -24)
    if sc == 'roofm' and any(c[0] == 'h' for c in ch) and i in (116, 177): sfx_at(whoosh(0.8, 2500, 400), t0 - 0.2, -14); sfx_at(cape(0.9), t0 + 0.3, -16); sfx_at(thud(90, 0.06), t0 + 0.6, -18)
    if sc == 'lex' and 'glow' in fl and i == 132: sfx_at(hit(0.7), t0 + 0.1, -10); sfx_at(kr_hum(d + 0.2), t0, -15)
    if sc == 'lex' and 'glow' in fl and i == 135: sfx_at(kr_hum(d * 0.7), t0, -17); sfx_at(clunk(), t0 + d * 0.7, -8)
    if sc in ('metro', 'zone') and 'ship' in fl: sfx_at(lpf(saw(41, tt(int((d + 0.4) * SR))), 200) * adsr(int((d + 0.4) * SR), 0.5, 0.5), t0 - 0.2, -16)
    if sc == 'zone':
        sfx_at(vortex_hum(d + 0.4), t0, -15)
        if 'ship' in fl: sfx_at(explosion()[:int(2.0 * SR)], t0 + 0.1, -8); sfx_at(whoosh(d, 3000, 150), t0 + 0.3, -12)
        elif expr == 'shock': sfx_at(whoosh(min(d, 2.5), 3500, 150), t0 + 0.2, -10)
    if sc == 'card': sfx_at(whoosh(0.7, 500, 3500, True), t0, -14); sfx_at(hit(1.0), t0 + 0.4, -6); sfx_at(roar(2.0), t0 + 0.5, -10)
    if sc == 'ruins' and code == 'd' and i == 149: sfx_at(roar(2.2), t0 + 0.8, -8)
    if sc == 'ruins' and any(c[2] == 'run' for c in ch): sfx_at(steps(d, 5, True), t0 + 0.05, -16); sfx_at(crash_metal(), t0 + 0.4 * d, -14); sfx_at(gasp(), t0 + 0.2, -16)
    if sc == 'ruins' and i == 152:
        for k in range(5): sfx_at(gunshot()[:int(0.3 * SR)], t0 + 0.3 + k * 0.22, -16); sfx_at(ping(), t0 + 0.4 + k * 0.22, -19)
    if sc == 'ruins' and i == 158: sfx_at(thud(45, 0.5), t0 + 0.3, -3); sfx_at(rumble(1.6, 0.01, 1.2), t0 + 0.3, -10)
    if sc == 'ruins' and i == 159: sfx_at(thud(70, 0.25), t0 + 0.1, -10)
    if sc == 'cape': sfx_at(wind(d + 0.5) * 1.5, t0, -18); sfx_at(cape(1.4), t0 + 0.5, -18)
    if sc == 'grave' and i == 162: sfx_at(bigbell(38), t0 + 0.3, -12); sfx_at(thunder(), t0 + 1.0, -20)
    if sc == 'metro' and i == 166: sfx_at(laugh(min(d, 2.6), (120, 200), 5), t0 + 0.3, -18)
    if sc in ('metro',) and i in (6, 111, 125): sfx_at(cheer(min(d, 3.2), (650, 1100), (150, 300), 36, True), t0 + 0.2, -19)
    if sc == 'lineup':
        for stem in ('киборг', 'жасөспірім', 'жазалаушы', 'инженер'):
            tw = word_t(sh_, stem)
            if tw: sfx_at(whoosh(0.4, 600, 4000), tw - 0.25, -14); sfx_at(hit(0.4), tw, -15)
    if sc == 'sun': sfx_at(ticktock(d, 0.12), t0, -20); sfx_at(whoosh(d, 300, 1500, True), t0, -20)
    if sc == 'fortress' and i == 174: sfx_at(hit(0.6), t0 + 0.1, -12)
    if sc == 'wedding' and i == 181: sfx_at(cheer(min(d, 3.0), (650, 1100), (150, 300), 30, True), t0 + 0.2, -19); sfx_at(bigbell(62), t0 + 0.2, -22)
    if sc == 'photo': sfx_at(celesta(midi(81), int(1.2 * SR)), t0 + 0.2, -22)
    if sc == 'endcard' and sh_['runIdx'] == 0: sfx_at(whoosh(0.5, 300, 5000), t0 - 0.15, -14); sfx_at(hit(0.7), t0 + 0.05, -10); sfx_at(sparkle(1.0), t0 + 3.2, -18)

# CTA: клик по «нравится», по «подписаться» и колокольчик
c0 = secs[tl['cfg']['cta']]['off']
sfx_at(pop(), c0 + 0.35, -14); sfx_at(click(), c0 + 1.5, -10); sfx_at(ding(86, 93), c0 + 1.6, -14)


# райзеры перед кульминациями (кончаются точно в момент удара) и удары
def riser_to(t_hit, d, gdb=-10): sfx_at(riser(d), t_hit - d, gdb)


riser_to(shots[12]['t0'], 1.4, -14)
riser_to(shots[33]['t0'] + (shots[33]['t1'] - shots[33]['t0']) * 0.55, 1.8, -11)
riser_to(shots[105]['t0'], 1.5, -12)
riser_to(shots[143]['t0'], 1.5, -12)
riser_to(shots[157]['t0'], 2.2, -10)
riser_to(shots[176]['t0'], 2.0, -12)
riser_to(shots[189]['t0'], 1.2, -14)
sfx_at(hit(1.0), shots[12]['t0'], -7)          # «Кал-Эл»
sfx_at(hit(0.7), shots[15]['t0'], -11)         # КРИПТОН
sfx_at(hit(0.7), shots[94]['t0'], -12)         # МЕТРОПОЛИС
sfx_at(hit(0.9), shots[105]['t0'], -9)         # первый публичный полёт
sfx_at(hit(0.8), shots[110]['t0'], -10)        # «Супермен»
sfx_at(hit(0.7), shots[124]['t0'], -11)        # Лекс Лютор
sfx_at(hit(0.9), shots[139]['t0'], -10)        # «Мен — генерал Зод»
sfx_at(hit(1.0), shots[176]['t0'], -7)         # «Ол оралды!»

# =====================================================================================
# СВЕДЕНИЕ
# =====================================================================================
# дакинг: огибающая речи с удержанием 0.25 с, атака быстрая, отпуск плавный
venv = maximum_filter1d(np.abs(voice), int(0.25 * SR))
venv = onepole(venv, 0.12)
ref = np.percentile(venv[venv > 1e-3], 50)
venv = np.minimum(1, venv / (ref + 1e-9))
MUS = db(-15); SFXG = db(0)
duck = (1 - 0.6 * venv).astype(f32)                          # ≈ −8 дБ под речью
musC *= MUS * duck; musW *= MUS * duck
sfx_duck = (1 - 0.3 * venv).astype(f32)
sfx *= SFXG * sfx_duck

# псевдостерео для широкого слоя + реверб (разные ИХ слева и справа)
def ir(seed):
    r = np.random.default_rng(seed); L = int(2.6 * SR)
    h = r.standard_normal(L).astype(f32) * np.exp(-np.arange(L) / SR / 0.42).astype(f32)
    h = lpf(h, 5000); h[:int(0.02 * SR)] = 0
    return h / np.sqrt(np.sum(h ** 2))
side = hpf(musW, 250); dl = int(0.011 * SR)
side = 0.45 * (side - np.concatenate([np.zeros(dl, f32), side[:-dl]]))
dryL = musC + musW + side; dryR = musC + musW - side
bus = musC * 0.5 + musW + sfx * 0.25
revL = fftconvolve(bus, ir(1))[:N].astype(f32); revR = fftconvolve(bus, ir(2))[:N].astype(f32)
WET = 0.22
L = voice + dryL + sfx + WET * revL
R = voice + dryR + sfx + WET * revR

# конец: затухание; начало: всё стартует с t=0 (кадр начинается из чёрного 0.35 с)
end = int(DUR * SR); fo = int(2.5 * SR)
for x in (L, R):
    x[end - fo:end] *= np.linspace(1, 0, fo) ** 1.5; x[end:] = 0
st = np.stack([L, R], 1)[:end]

# мягкий пиковый лимитер (look-ahead 5 мс), затем запас под loudnorm
peak = np.abs(st).max(1)
pk = maximum_filter1d(peak, int(0.01 * SR))
thr = np.percentile(np.abs(voice[act[:N]]), 99.5) * 0.92
g = np.minimum(1, thr / np.maximum(pk, 1e-9))
g = minimum_filter1d(g, int(0.01 * SR))
a = np.exp(-1 / (SR * 0.08))
g = np.minimum(g, lfilter([1 - a], [1, -a], g, zi=[g[0] * a])[0])
st = st * g[:, None]
st /= np.abs(st).max() / 0.89
with wave.open(f'{D}/out/mix_raw.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
lim = float((g < 0.98).mean())
print(f'ok {end / SR:.2f}s, limiter active {lim * 100:.1f}% of time')

if os.environ.get('STATS'):
    def rdb(x): return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
    for s in shots:
        a, b = int(s['t0'] * SR), int(s['t1'] * SR)
        print(f"{s['i']:3d} {s['scene']:8s} V{rdb(voice[a:b]):6.1f} M{rdb(dryL[a:b]):6.1f} S{rdb(sfx[a:b]):6.1f}  {' '.join(s['sfx'])}")
