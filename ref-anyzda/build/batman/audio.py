# Звук эпизода «Бэтмен»: голос ElevenLabs (по секциям) + своя процедурная музыка (7 кью на одной
# гармонической сетке ре минора, своя тема «Жарғанат») + процедурные SFX по кадрам. Никакой чужой музыки и сэмплов.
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
rng = np.random.default_rng(1939)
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
# МУЗЫКА: 88 BPM, ре минор, Dm–B♭–Gm–A на всех кью — любые переходы между ними гармоничны.
# Своя тема «Жарғанат» (4 такта) — у медных в DARK/HEROIC, у челесты в SAD, у сыбызгы в ALTAI.
# =====================================================================================
BPM = 88; beat = 60 / BPM; bar = 4 * beat
nbars = int(DUR / bar) + 2
PROG = [[50, 53, 57], [46, 50, 53], [43, 46, 50], [45, 49, 52]]
MOTIF = [(0, 0, 62, 1.5), (0, 1.5, 65, 0.5), (0, 2, 69, 2), (1, 0, 70, 1), (1, 1, 69, 1), (1, 2, 65, 2),
         (2, 0, 67, 1.5), (2, 1.5, 70, 0.5), (2, 2, 74, 2), (3, 0, 73, 3), (3, 3, 69, 1)]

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


def dombra(f, L=int(0.9 * SR)):
    """Домбра: две струны (квинта), щипок с ярким атакующим шумом и быстрым спадом верхов."""
    t = tt(L); x = np.zeros(L)
    for ff, g in ((f, 1.0), (f * 1.5, 0.7)):
        for h in range(1, 9):
            fh = ff * h
            if fh > SR / 2 - 500: break
            x += g * np.sin(2 * np.pi * fh * t + h) / h ** 0.9 * np.exp(-t / (0.5 / h ** 0.8))
    x += 0.15 * hpf(noise(L), 2000) * np.exp(-t / 0.01)
    return att(x.astype(f32), 0.001)


A = {}
pad = make_pad(1300)
pad_dark = make_pad(600, False, shift=-12)

# --- DARK: струнное остинато 8-ми (низ), хор, литавры, медная тема раз в 4 такта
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
for b0 in range(0, nbars, 4):
    for (db_, pos, n, ln) in MOTIF:
        t0 = (b0 + db_) * bar + pos * beat
        if t0 > DUR + 1: break
        L = int((ln * beat + 0.2) * SR); t = tt(L); f = midi(n - 12)
        vib = 1 + 0.005 * np.sin(2 * np.pi * 5 * t) * np.minimum(1, t / 0.4)
        x = sum(saw(f * (1 + d) * vib, t, rng.random()) for d in (-0.004, 0.004)) * adsr(L, 0.07, 0.15)
        put(brassM, np.tanh(1.4 * x).astype(f32), t0)
lowstr = lpf(lowstr, 900); brassM = lpf(brassM, 1600)

# --- SAD: фортепиано-арпеджио, челеста с темой (медленно), мягкий пэд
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
for b0 in range(0, nbars, 8):                                     # тема — через раз, чтобы не надоедала
    for (db_, pos, n, ln) in MOTIF:
        t0 = (b0 + 4 + db_) * bar + pos * beat
        if t0 > DUR + 1: break
        put(mel_c, celesta(midi(n + 12), int(1.8 * SR)), t0, 0.8)
cello = lpf(cello, 700)

# --- HEROIC: медные аккорды, струнные 16-е, бас 8-ми, большие барабаны, тема у меди, тарелка раз в 4 такта
brass = np.zeros(N, f32); strings = np.zeros(N, f32); bassE = np.zeros(N, f32); drE = np.zeros(N, f32)
BK = kick(int(0.7 * SR), 110, 38, 20, 0.3); CY = cymbal(); SN = snare()
for b in range(nbars):
    t0 = b * bar
    if t0 >= DUR + 1: break
    ch = PROG[b % 4]; L = int((bar + 0.3) * SR); t = tt(L)
    x = np.zeros(L, f32)
    for n in [ch[0] - 12, ch[1] - 12, ch[2] - 12, ch[0]]:
        for d in (-0.005, 0.0, 0.005): x += saw(midi(n) * (1 + d), t, rng.random())
    put(brass, np.tanh(0.5 * x) * adsr(L, 0.09, 0.3), t0)
    for k in range(16):
        n = [ch[0], ch[0] + 12, ch[2], ch[1] + 12][k % 4]
        put(strings, pluck(midi(n), int(0.3 * SR), 0.12, 8), t0 + k * beat / 4, 0.8 if k % 4 == 0 else 0.5)
    for k in range(8):
        Lb = int(beat / 2 * 0.9 * SR); tb = tt(Lb); fb = midi(ch[0] - 24)
        put(bassE, ((np.sin(2 * np.pi * fb * tb) + 0.4 * saw(fb, tb)) * adsr(Lb, 0.004, 0.03)).astype(f32), t0 + k * beat / 2)
    put(drE, BK, t0, 1.0); put(drE, BK, t0 + 1.5 * beat, 0.6); put(drE, BK, t0 + 2 * beat, 0.9)
    put(drE, SN, t0 + beat, 0.6); put(drE, SN, t0 + 3 * beat, 0.7)
    for k in range(8): put(drE, tom(150 if k % 2 else 110, int(0.5 * SR)), t0 + k * beat / 2, 0.2)
    if b % 4 == 0: put(drE, CY, t0, 0.35)
    if b % 4 == 3:
        for q in range(4): put(drE, tom(180 - q * 25, int(0.5 * SR)), t0 + 3 * beat + q * beat / 4, 0.5)
brass = lpf(brass, 1400); bassE = lpf(bassE, 400)

# --- TENSE: остинато 16-ми, низкий дрон, тремоло, тиканье, редкие литавры
tense = np.zeros(N, f32)
PAT = [38, 38, 45, 38, 38, 39, 38, 45]
for k in range(int(DUR / (beat / 4)) + 8):
    t0 = k * beat / 4; acc = 1.0 if k % 4 == 0 else 0.6
    put(tense, pluck(midi(PAT[k % 8]), int(0.22 * SR), 0.09, 9), t0, 0.55 * acc)
    if k % 2 == 0: put(tense, hpf(noise(500), 3000) * ex(500, 0.003), t0, 0.16)
ta = tt(N)
drone = (np.sin(2 * np.pi * midi(26) * ta) + 0.5 * np.sin(2 * np.pi * midi(33) * ta)) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.11 * ta))
tense += (0.25 * drone).astype(f32)
trem = (np.sin(2 * np.pi * midi(74) * ta) + 0.8 * np.sin(2 * np.pi * midi(75) * ta)) * (0.55 + 0.45 * np.sin(2 * np.pi * 8 * ta))
tense += (0.03 * trem).astype(f32)
for b in range(0, nbars, 2): put(tense, timp(midi(26)), b * bar, 0.7)

# --- MYSTERY: дрон, FM-колокольчики (ре-минорная пентатоника), «обратные» вдохи
myst = np.zeros(N, f32)
myst += (0.3 * (np.sin(2 * np.pi * midi(26) * ta) + 0.6 * np.sin(2 * np.pi * midi(38) * ta + 0.5 * np.sin(2 * np.pi * 0.2 * ta)))
         * (0.7 + 0.3 * np.sin(2 * np.pi * 0.07 * ta))).astype(f32)
PENT = [62, 65, 67, 69, 72, 74, 77]
for k in range(int(DUR / beat) + 4):
    if rng.random() < 0.4: put(myst, bell(midi(PENT[rng.integers(len(PENT))] + 12), int(2.8 * SR)), k * beat, 0.18 + 0.12 * rng.random())
for b in range(0, nbars, 2):
    L = int(1.6 * SR); e = (np.linspace(0, 1, L) ** 3).astype(f32)
    put(myst, lpf(noise(L), 1800) * e * 0.25, b * bar + bar - 1.6)

# --- PLAYFUL: пиццикато-«крадущиеся» восьмые, лёгкие барабаны, прыгающий бас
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

# --- ALTAI: домбыра (квинты, ритм «та-тата»), сыбызғы с темой, рамочный барабан, ветер
dom = np.zeros(N, f32); syb = np.zeros(N, f32); dau = np.zeros(N, f32)
for b in range(nbars):
    t0 = b * bar
    if t0 >= DUR + 1: break
    root = PROG[b % 4][0]
    for k in range(4):
        for q, g in ((0, 1.0), (0.5, 0.6), (0.75, 0.7)):
            put(dom, dombra(midi(root - 12)), t0 + (k + q) * beat, g * (1.0 if k % 2 == 0 else 0.85))
        put(dau, thud(95, 0.09), t0 + k * beat, 0.8 if k % 2 == 0 else 0.4)
for b0 in range(0, nbars, 4):
    for (db_, pos, n, ln) in MOTIF:
        t0 = (b0 + db_) * bar + pos * beat
        if t0 > DUR + 1: break
        L = int((ln * beat + 0.25) * SR); t = tt(L); f = midi(n + 12)
        vib = 1 + 0.008 * np.sin(2 * np.pi * 5.5 * t) * np.minimum(1, t / 0.3)
        x = np.sin(2 * np.pi * np.cumsum(f * vib) / SR) + 0.25 * np.sin(4 * np.pi * np.cumsum(f * vib) / SR)
        x = x.astype(f32) + 0.18 * bpf(noise(L), f * 0.8, min(f * 3, 15000))
        put(syb, (x * adsr(L, 0.05, 0.15)).astype(f32), t0)
del ta, drone, trem


# сборка кью: (центр — бас/барабаны/дрон, широкий — пэды/арпы/колокольчики)
cue = {
    'D': (rmsn(lowstr) * 0.9 + rmsn(timps) * 0.7 + rmsn(pad_dark) * 0.4, rmsn(chr_) * 0.45 + rmsn(brassM) * 0.6 + rmsn(pad) * 0.25),
    'S': (rmsn(cello) * 0.45 + rmsn(pad_dark) * 0.25, rmsn(piano) * 0.75 + rmsn(mel_c) * 0.45 + rmsn(pad) * 0.3),
    'H': (rmsn(bassE) * 0.9 + rmsn(drE) * 1.1, rmsn(brass) * 0.6 + rmsn(strings) * 0.6 + rmsn(brassM) * 0.55 + rmsn(chr_) * 0.3),
    'T': (rmsn(tense) * 1.0, rmsn(pad_dark) * 0.25),
    'M': (rmsn(myst) * 0.9, rmsn(pad_dark) * 0.2 + rmsn(chr_) * 0.12),
    'P': (rmsn(bassL) * 0.8 + rmsn(drL) * 0.7, rmsn(pl) * 0.8 + rmsn(pad) * 0.3),
    'K': (rmsn(dom) * 0.95 + rmsn(dau) * 0.5, rmsn(syb) * 0.55 + rmsn(pad) * 0.25),
}
del pad, pad_dark, lowstr, chr_, timps, brassM, piano, mel_c, cello, brass, strings, bassE, drE, tense, myst, pl, bassL, drL, dom, syb, dau

# настроение по кадрам: индекс кадра → кью с начала этого кадра
MOOD = {0: 'D', 4: 'S', 5: 'T', 7: 'H', 9: 'M', 10: 'T', 11: 'D', 16: 'D', 18: 'S', 26: 'P', 28: 'T', 31: 'S',
        38: 'T', 44: 'S', 58: 'D', 63: 'M', 69: 'D', 76: 'M', 82: 'K', 90: 'T', 94: 'D', 95: 'S', 99: 'D', 101: 'P',
        103: 'D', 104: 'T', 107: 'S', 109: 'H', 112: 'M', 115: 'D', 118: 'P', 120: 'H', 124: 'T', 125: 'H', 129: 'M',
        132: 'H', 140: 'P', 143: 'D', 144: 'P', 146: 'H', 147: 'P', 149: 'T', 153: 'M', 156: 'T', 158: 'M', 160: 'D',
        162: 'P', 164: 'S', 168: 'H', 170: 'P', 172: 'T', 175: 'S', 176: 'P', 181: 'T', 182: 'P', 184: 'S', 186: 'T',
        187: 'S', 188: 'M', 189: 'T', 192: 'S', 193: 'D', 199: 'T', 208: 'S', 214: 'D', 215: 'H', 220: 'M', 226: 'T',
        232: 'H', 233: 'M', 234: 'S', 238: 'D', 240: 'S', 244: 'H', 245: 'S', 253: 'H', 254: 'D'}
starts = sorted(MOOD)
gains = {m: np.zeros(N, f32) for m in cue}
for k, i0 in enumerate(starts):
    a = shots[i0]['t0'] if i0 else 0.0
    b = shots[starts[k + 1]]['t0'] if k + 1 < len(starts) else DUR + 2
    gains[MOOD[i0]][int(a * SR):int(b * SR)] = 1
# провалы/паузы музыки: (t0, t1, уровень)
sh = lambda i: shots[i]
DIPS = [(sh(14)['t0'], sh(16)['t0'], 0.45),                      # клиффхэнгер на чёрном
        (sh(43)['t0'], sh(43)['t1'], 0.0),                       # «Екі дауыс. Екі жарқыл.» — тишина, только выстрелы
        (sh(49)['t0'], sh(49)['t1'], 0.3),                       # «дейін» / «кейін»
        (sh(124)['t0'] + 0.2, sh(124)['t1'], 0.15),              # «Кенет барлық шам сөнеді»
        (sh(152)['t0'], sh(152)['t1'], 0.4),                     # «Сен оны өлді деп ойлайсың»
        (sh(207)['t0'], sh(207)['t1'], 0.0),                     # «Омыртқаң сынады»
        (sh(230)['t0'], sh(230)['t1'], 0.35)]                    # бомба: один пульс
dip = np.ones(N, f32)
for a, b, g in DIPS: dip[int(a * SR):int(b * SR)] = g
dip = onepole(dip, 0.04)
musC = np.zeros(N, f32); musW = np.zeros(N, f32)
LEVEL = {'D': 1.25, 'S': 0.95, 'H': 1.35, 'T': 1.6, 'M': 1.3, 'P': 0.95, 'K': 1.1}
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
    rpm = 38 + (40 * (np.sin(np.pi * np.minimum(1, u * 1.6)) if rev else 0.3))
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


def joker_laugh(d=2.2): return laugh(d, (170, 260), 2) + laugh(d, (240, 330), 1) * 0.5


# --- фоновые «подложки» по локациям (тихо): строим сразу на длину кадра
for sh_ in shots:
    t0, t1, sc = sh_['t0'], sh_['t1'], sh_['scene']; d = t1 - t0 + 0.4; fl = sh_['flags']
    loc = sh_.get('bgLoc') if sc == 'hero' else sc
    if 'rain' in fl: sfx_at(rain_bed(d), t0 - 0.2, -21 if sc != 'hero' else -24)
    if loc in ('city', 'alley') and 'night' in fl or loc in ('alley',): sfx_at(lpf(noise(int(d * SR)), 140) * adsr(int(d * SR), 0.3, 0.3), t0 - 0.2, -27)
    if loc in ('roof', 'tower', 'arkham', 'mountain'): sfx_at(wind(d), t0 - 0.2, -26 if sc == 'hero' else -23)
    if loc == 'cave' and sc != 'hero': sfx_at(drips(d) + bpf(noise(int(d * SR)), 300, 1400) * 0.25 * adsr(int(d * SR), 0.3, 0.3), t0 - 0.2, -26)
    if loc == 'well' and sc != 'hero': sfx_at(drips(d, 2.5), t0, -24)
    if loc == 'altai' and sc != 'hero': sfx_at(wind(d) + birds(d) * 0.4, t0 - 0.2, -27)
    if loc == 'gala' and sc != 'hero' and d > 1.8: sfx_at(murmur(d), t0, -25)
    if loc == 'court' and sc != 'hero' and d > 1.8: sfx_at(murmur(d, 18, (100, 180)), t0, -27)
    if loc == 'hospital' and sc != 'hero': sfx_at(monitor(d), t0, -25)
    if loc == 'chem' and sc != 'hero': sfx_at(lpf(noise(int(d * SR)), 120) * 1.5 + hiss(d) * 0.15, t0 - 0.2, -25)
    if loc == 'circus' and sc != 'hero' and sh_['i'] < 164 and d > 1.8: sfx_at(cheer(d, (650, 1100), (150, 300), 30, True), t0, -24)
    if loc == 'tower' and 'night' in fl and sc != 'hero': sfx_at(ticktock(d), t0, -24)
    if loc in ('city',) and 'night' in fl and sh_['i'] % 3 == 0: sfx_at(siren(min(d, 3.5)), t0 + 0.2, -30)

# --- события по кадрам
for sh_ in shots:
    t0, t1, sc = sh_['t0'], sh_['t1'], sh_['scene']; d = t1 - t0
    a0 = (sh_['args'] or [''])[0]; fl = sh_['flags']; tags = sh_['sfx']; i = sh_['i']
    ch = sh_['chars']; expr = ch[0][1] if ch else ''
    if sh_['pop']:
        ono = sh_['pop'].endswith('!') or sh_['pop'][:4] in ('ТАРС', 'БАМ!', 'ГҮРС', 'ШАРТ')
        if ono: sfx_at(punch(), t0 - 0.05, -10)
        else: sfx_at(pop(), t0 + 0.12, -18); sfx_at(whoosh(0.25, 1500, 4000), t0, -24)

    if sc == 'title':
        sfx_at(whoosh(0.5, 300, 5000), t0 + 0.05, -10); sfx_at(hit(1.0), t0 + 8 / 24, -3)
        sfx_at(thunder(), t0 + 0.1, -10); sfx_at(flutter(2.0, 12), t0 + 0.4, -20)
    if 'punch' in tags:
        if sc == 'fight': sfx_at(punch(), t0 + 0.02, -5); sfx_at(hit(0.4), t0 + 0.18, -16)
        else:
            for q in (0.3, 0.9, 1.4)[: 2 if d < 2.5 else 3]: sfx_at(punch(), t0 + q, -9)
    if 'bats' in tags or ('bats' in fl and sc not in ('hero',)): sfx_at(flutter(min(3.0, d + 0.5), 16), t0 + 0.05, -12 if 'bats' in tags else -18)
    if 'crack' in tags:
        if sc == 'black': sfx_at(bone(), t0 + 0.05, -3); sfx_at(hit(0.8), t0 + 0.05, -6)
        else: sfx_at(bone(), t0 + 0.5, -5); sfx_at(hit(0.7), t0 + 0.5, -8)
    if 'engine' in tags: sfx_at(engine(d + 0.6), t0 - 0.1, -9); sfx_at(whoosh(0.9, 300, 2500, True), t0 + 0.3, -16)
    if 'crash' in tags:
        if sc == 'car': sfx_at(screech(1.0), t0, -12); sfx_at(crash_metal(), t0 + 0.45, -4); sfx_at(explosion()[:int(1.6 * SR)], t0 + 0.5, -10)
        else: sfx_at(whoosh(0.7, 2500, 300), t0 + 0.3, -12); sfx_at(thud(60, 0.2), t0 + 1.0, -6); sfx_at(drips(0.6, 6), t0 + 1.1, -16)
    if 'glass' in tags: sfx_at(glass(), t0 + 0.3, -5)
    if 'splash' in tags:
        if sc == 'court': sfx_at(splash()[:int(0.5 * SR)], t0 + 0.4, -12); sfx_at(sizzle(1.6), t0 + 0.5, -12); sfx_at(gasp(), t0 + 0.6, -16)
        else: sfx_at(splash(), t0 + 0.25, -5); sfx_at(sizzle(1.5), t0 + 0.6, -16)
    if 'snap' in tags:
        if sc == 'circus': sfx_at(twang(), t0 + 0.2, -6); sfx_at(gasp(), t0 + 0.35, -10)
        else: sfx_at(snip(), t0 + 0.2, -8); sfx_at(hiss(1.2), t0 + 0.25, -14)
    if 'step' in tags: sfx_at(steps(d, 1.8), t0 + 0.2, -14)
    if 'shot' in tags:
        for q in (0.05, 0.75): sfx_at(gunshot(), t0 + q, 0)
    if 'pearls' in tags: sfx_at(twang()[:int(0.2 * SR)], t0 + 0.05, -16); sfx_at(pearl_rain(min(3.0, d)), t0, -9)
    if 'reveal' in tags: sfx_at(hit(0.9), t0, -6); sfx_at(sparkle(1.0), t0 + 0.1, -18)
    if 'alarm' in tags: sfx_at(alarm(d), t0, -18)
    if 'boom' in tags: sfx_at(explosion(), t0 + 0.05, 0)
    if 'zip' in tags: sfx_at(zip_line(0.8), t0 + 0.05, -8); sfx_at(cape(0.9), t0 + 0.2, -14)

    if sc == 'pearls' and 'pearls' not in tags: sfx_at(pearl_rain(min(3.0, d)), t0, -12)
    if sc == 'hero' and expr == 'shock': sfx_at(hit(0.6), t0, -12); sfx_at(whoosh(0.3, 800, 5000), t0 - 0.2, -18)
    if sc == 'hero' and ch and ch[0][0] == 'j' and expr == 'laugh': sfx_at(joker_laugh(min(2.4, d)), t0 + 0.2, -21)
    if sc == 'black':
        if a0 and not 'ДЕЙІН' in a0:
            n = len(a0); dur = clamp(n * 0.045, 0.6, 1.6)
            for k, c in enumerate(a0):
                if c != ' ': sfx_at(click(), t0 + 0.1 + dur * k / n, -28 + 4 * rng.random())
        if 'ДЕЙІН' in a0:
            for stem in ('дейін', 'кейін'):
                tw = word_t(sh_, stem)
                if tw: sfx_at(hit(0.5), tw - 0.05, -10)
        if sh_['runIdx'] == 0 and i in (14, 49): sfx_at(hit(0.5), t0, -10)
    if sc == 'globe':
        sfx_at(whoosh(0.9, 300, 2500, True), t0, -16)
        sfx_at(thud(140, 0.05), t0 + 0.95, -14); sfx_at(celesta(midi(86), int(0.5 * SR)), t0 + 0.95, -18)
    if sc == 'num': sfx_at(hit(0.6), t0 + 0.2, -8)
    if sc == 'news': sfx_at(sting(), t0, -12); sfx_at(whoosh(0.4, 500, 4000), t0 - 0.15, -18)
    if sc == 'paper': sfx_at(whoosh(0.55, 400, 2500), t0, -14); sfx_at(thud(110, 0.06), t0 + 0.55, -12)
    if sc == 'signal': sfx_at(clunk(), t0 + 0.05, -10); sfx_at(lpf(sq(60, tt(int(d * SR))) * 0.5, 300) * adsr(int(d * SR), 0.2, 0.4), t0 + 0.1, -26); sfx_at(hit(0.6), t0 + 0.5, -12)
    if sc == 'notebook': sfx_at(scratch(1.4), t0 + 0.25, -20)
    if sc == 'blueprint': sfx_at(scratch(1.6) * 0.6 + blips(1.6, 3), t0 + 0.1, -22)
    if sc == 'card': sfx_at(whoosh(0.7, 500, 3500, True), t0, -14); sfx_at(joker_laugh(1.8), t0 + 0.6, -18)
    if sc == 'coin': sfx_at(coin_ring(min(2.6, d)), t0 + 0.05, -10)
    if sc == 'board': sfx_at(thud(120, 0.04), t0 + 0.05, -16); sfx_at(whoosh(0.45, 400, 1800), t0, -22)
    if sc == 'clock':
        sfx_at(ticktock(2.4, 0.4), t0, -12)
        for k in range(4): sfx_at(beep(1800, 0.1), t0 + k * 0.625, -18)
        sfx_at(snip(), t0 + 2.4, -4); sfx_at(hit(0.8), t0 + 2.4, -6)
    if sc == 'photo': sfx_at(celesta(midi(81), int(1.2 * SR)), t0 + 0.2, -22)
    if sc == 'car' and 'crash' not in tags and 'engine' not in tags: sfx_at(engine(d + 0.4, False), t0, -12)
    if sc == 'city' and 'car' in fl: sfx_at(engine(d + 0.4), t0, -10)
    if sc == 'city' and any(c[2] == 'run' for c in ch): sfx_at(steps(d, 5, True), t0 + 0.05, -16)
    if sc == 'roof' and any(c[2] == 'crouch' for c in ch): sfx_at(cape(1.2), t0 + 0.3, -20)
    if i == 131: sfx_at(cape(1.0), t0 + 0.3, -10); sfx_at(whoosh(0.6, 400, 1500), t0 + 0.2, -18)
    if sc == 'altai' and i in (84, 87): sfx_at(eagle_cry(), t0 + 0.5, -14)
    if i == 82: sfx_at(eagle_cry(), t0 + 1.0, -16)
    if sc == 'gala' and sh_['runIdx'] == 0: sfx_at(clink(), t0 + 0.6, -18)
    if sc == 'manor' and i == 96: sfx_at(thud(70, 0.3) + crash_metal()[:int(0.5 * SR)] * 0.1, t0 + 0.4, -14)
    if i == 157: sfx_at(laugh(min(d, 3), (180, 320), 8), t0 + 0.2, -18)
    if i == 226: sfx_at(bigbell(38), t0 + 0.3, -8)
    if i == 231: sfx_at(whoosh(1.0, 2500, 300), t0 + 0.1, -10); sfx_at(joker_laugh(1.4), t0 + 0.1, -18)
    if i == 216: sfx_at(cape(1.2), t0 + 0.1, -12)
    if i == 215: sfx_at(steps(d, 1.4), t0 + 0.4, -18)
    if sc == 'endcard' and sh_['runIdx'] == 0: sfx_at(whoosh(0.5, 300, 5000), t0 - 0.15, -14); sfx_at(hit(0.7), t0 + 0.05, -10); sfx_at(sparkle(1.0), t0 + 3.2, -18)

# CTA: клик по «нравится», по «подписаться» и колокольчик
c0 = secs[21]['off']
sfx_at(pop(), c0 + 0.35, -14); sfx_at(click(), c0 + 1.5, -10); sfx_at(ding(86, 93), c0 + 1.6, -14)

# гром в грозовых кадрах (не поверх слов-ударов)
for i in (1, 44, 50, 96): sfx_at(thunder(), shots[i]['t0'] + 0.3, -15)

# райзеры перед кульминациями (кончаются точно в момент удара)
def riser_to(t_hit, d, gdb=-10): sfx_at(riser(d), t_hit - d, gdb)
riser_to(shots[7]['t0'], 1.2, -14)
riser_to(shots[16]['t0'], 1.6, -12)
riser_to(shots[120]['t0'], 1.5, -12)
riser_to(shots[122]['t0'], 2.0, -11)
riser_to(shots[216]['t0'], 2.2, -10)
riser_to(shots[253]['t0'], 2.0, -12)
riser_to(shots[254]['t0'], 1.2, -14)
sfx_at(hit(1.0), shots[16]['t0'], -7)          # «Сенің атың — Брюс Уэйн»
sfx_at(hit(0.8), shots[122]['t0'], -8)         # «нағыз бірінші түнің»
sfx_at(hit(0.8), shots[155]['t0'], -8)         # карта «ДЖОКЕР»
sfx_at(hit(0.9), shots[205]['t0'], -9)         # Бейн
sfx_at(hit(1.0), shots[216]['t0'], -6)         # «Бэтмен қайта оралады»
sfx_at(hit(0.8), shots[253]['t0'], -10)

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
