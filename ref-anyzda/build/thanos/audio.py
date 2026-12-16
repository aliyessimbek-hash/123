# Звук эпизода «Thanos»: голос ElevenLabs (по секциям) + своя процедурная музыка (8 кью на одной
# гармонической сетке ре минора, своя тема «Ашу») + процедурные SFX по кадрам. Никакой чужой музыки и сэмплов.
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
rng = np.random.default_rng(2018)
CHAPTERS = sorted((secs[int(k)]['off'] - 2.7, secs[int(k)]['off'] - 0.05, v[0], v[1]) for k, v in tl['cfg'].get('chapters', {}).items())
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
# МУЗЫКА: 84 BPM, ре минор, Dm–B♭–Gm–A на всех кью — переходы между кью всегда гармоничны.
# Своя тема «Ашу» (4 такта): нисходящий шаг и подъём к терции — у меди в HEROIC/DARK/ARENA,
# у челесты в SAD/WARM. Никаких чужих мелодий.
# =====================================================================================
BPM = 84; beat = 60 / BPM; bar = 4 * beat
nbars = int(DUR / bar) + 2
PROG = [[50, 53, 57], [46, 50, 53], [43, 46, 50], [45, 49, 52]]
MOTIF = [(0, 0, 62, 1), (0, 1, 65, 1), (0, 2, 64, 2), (1, 0, 62, 1), (1, 1, 57, 1), (1, 2, 58, 2),
         (2, 0, 55, 1), (2, 1, 58, 1), (2, 2, 62, 1), (2, 3, 65, 1), (3, 0, 64, 3), (3, 3, 61, 1)]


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



def braam(d=3.0, root=38, big=1.0):
    """Низкий «брам» медью в ре: квинта + октава, с саб-ударом и хоровым призвуком."""
    L = int(d * SR); t = tt(L)
    br = sum(saw(midi(n) * (1 + dd), t, rng.random()) for n in (root - 12, root - 5, root) for dd in (-0.007, 0, 0.007))
    env = (1 - np.exp(-t / 0.03)) * np.exp(-t / (d * 0.45))
    x = lpf(np.tanh(0.9 * br).astype(f32), 520) * env.astype(f32)
    sub = np.sin(2 * np.pi * np.cumsum(60 * np.exp(-t * 3) + 34) / SR) * np.exp(-t / 0.9)
    x = x + 0.9 * sub.astype(f32) + 0.25 * big * choir(midi(root + 12), L) * env.astype(f32) * 0.4
    return att(x.astype(f32), 0.003)


def horn(f, ln):
    L = int((ln * beat + 0.2) * SR); t = tt(L)
    vib = 1 + 0.005 * np.sin(2 * np.pi * 5 * t) * np.minimum(1, t / 0.4)
    x = sum(saw(f * (1 + d) * vib, t, rng.random()) for d in (-0.004, 0.004)) * adsr(L, 0.05, 0.15)
    return np.tanh(1.4 * x).astype(f32)


MCACHE = f'{D}/out/music_cache.npz'
if os.environ.get('REUSE_MUSIC') and os.path.exists(MCACHE):
    _z = np.load(MCACHE); musC, musW = _z['c'], _z['w']; del _z
else:
    pad = make_pad(1100)
    pad_dark = make_pad(520, False, shift=-12)
    ta = tt(N)

    # --- HEROIC / БОЙ: медные аккорды, струнное остинато 16-х, бас 8-х, «тайко» и тарелки, тема у валторн
    brass = np.zeros(N, f32); strings = np.zeros(N, f32); bassE = np.zeros(N, f32); drE = np.zeros(N, f32); hornT = np.zeros(N, f32)
    BK = kick(int(0.8 * SR), 95, 34, 18, 0.35); CY = cymbal(); SN = snare()
    for b in range(nbars):
        t0 = b * bar
        if t0 >= DUR + 1: break
        ch = PROG[b % 4]; L = int((bar + 0.3) * SR); t = tt(L)
        x = np.zeros(L, f32)
        for n in [ch[0] - 24, ch[0] - 12, ch[1] - 12, ch[2] - 12]:
            for d in (-0.005, 0.0, 0.005): x += saw(midi(n) * (1 + d), t, rng.random())
        env = adsr(L, 0.05, 0.3) * (0.7 + 0.3 * ((t % beat) < beat * 0.55)).astype(f32)
        put(brass, np.tanh(0.55 * x) * env, t0)
        for k in range(16):
            n = [ch[0], ch[0], ch[2], ch[0], ch[1], ch[0], ch[2], ch[1]][k % 8]
            put(strings, pluck(midi(n), int(0.28 * SR), 0.1, 8), t0 + k * beat / 4, 0.9 if k % 4 == 0 else 0.55)
        for k in range(8):
            Lb = int(beat / 2 * 0.9 * SR); tb = tt(Lb); fb = midi(ch[0] - 24)
            put(bassE, ((np.sin(2 * np.pi * fb * tb) + 0.45 * saw(fb, tb)) * adsr(Lb, 0.004, 0.03)).astype(f32), t0 + k * beat / 2)
        # «тайко»: тяжёлые удары на 1, 2.5, 3.5 + россыпь малых
        put(drE, BK, t0, 1.0); put(drE, tom(70, int(1.0 * SR)), t0 + 1.5 * beat, 0.8); put(drE, BK, t0 + 2.5 * beat, 0.75)
        put(drE, SN, t0 + beat, 0.45); put(drE, SN, t0 + 3 * beat, 0.6)
        for k in range(8): put(drE, tom(130 if k % 2 else 95, int(0.5 * SR)), t0 + k * beat / 2, 0.16)
        if b % 4 == 0: put(drE, CY, t0, 0.35)
        if b % 4 == 3:
            for q in range(6): put(drE, tom(160 - q * 18, int(0.5 * SR)), t0 + 2.5 * beat + q * beat / 4, 0.45 + q * 0.06)
    theme_line(hornT, horn, 0)
    brass = lpf(brass, 1300); bassE = lpf(bassE, 380); hornT = lpf(hornT, 2400)

    # --- DARK: низкое струнное остинато, хор, литавры, тема у низкой меди
    lowstr = np.zeros(N, f32); chr_ = np.zeros(N, f32); timps = np.zeros(N, f32); brassM = np.zeros(N, f32)
    for b in range(nbars):
        t0 = b * bar
        if t0 >= DUR + 1: break
        ch = PROG[b % 4]
        for k in range(8):
            n = (ch[0] - 12) if k % 4 != 3 else (ch[1] - 12)
            L = int(beat / 2 * 0.85 * SR); t = tt(L); f = midi(n)
            x = sum(saw(f * (1 + d), t, rng.random()) for d in (-0.004, 0.004)) * adsr(L, 0.01, 0.06)
            put(lowstr, x.astype(f32), t0 + k * beat / 2, 1.0 if k % 2 == 0 else 0.65)
        L = int((bar + 0.4) * SR)
        for n in ch: put(chr_, choir(midi(n + 12), L) * adsr(L, 0.5, 0.6), t0, 0.5)
        put(timps, timp(midi(ch[0] - 24)), t0, 1.0)
        if b % 2: put(timps, timp(midi(ch[0] - 24)), t0 + 2.5 * beat, 0.5)
    theme_line(brassM, horn, -12)
    lowstr = lpf(lowstr, 850); brassM = lpf(brassM, 1300)

    # --- SAD: фортепиано-арпеджио, челеста с темой, виолончель
    piano = np.zeros(N, f32); mel_c = np.zeros(N, f32); cello = np.zeros(N, f32)
    for b in range(nbars):
        t0 = b * bar
        if t0 >= DUR + 1: break
        ch = PROG[b % 4]
        for k, n in enumerate([ch[0] - 12, ch[0], ch[1], ch[2], ch[0] + 12, ch[2], ch[1], ch[2]]):
            put(piano, pluck(midi(n + 12), int(2.2 * SR), 1.3, 7, 0.0003), t0 + k * beat / 2, 0.75 if k else 1.0)
        L = int((bar + 0.3) * SR); t = tt(L); f = midi(ch[0] - 12)
        vib = 1 + 0.004 * np.sin(2 * np.pi * 4.8 * t)
        put(cello, (sum(saw(f * (1 + d) * vib, t, rng.random()) for d in (-0.003, 0.003)) * adsr(L, 0.4, 0.5)).astype(f32), t0)
    theme_line(mel_c, lambda f, ln: celesta(f * 2, int(1.8 * SR)), 0, every=8, offset=4, g=0.8)
    cello = lpf(cello, 650)

    # --- WARM (Бетти, парк, финал): светлый пэд, колокольчики, тема у челесты
    bellsW = np.zeros(N, f32); themeW = np.zeros(N, f32)
    for b in range(nbars):
        t0 = b * bar
        if t0 >= DUR + 1: break
        ch = PROG[b % 4]
        for k, n in enumerate([ch[0] + 12, ch[2] + 12, ch[1] + 24, ch[2] + 12, ch[0] + 24, ch[2] + 24]):
            put(bellsW, bell(midi(n), int(2.4 * SR), 1.4), t0 + k * bar / 6, 0.5 if k else 0.7)
    theme_line(themeW, lambda f, ln: celesta(f * 2, int(2.0 * SR)), 0, every=8, g=0.7)
    shim = (np.sin(2 * np.pi * midi(81) * ta) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.13 * ta))).astype(f32)

    # --- TENSE (охота, сынақ, погоня): остинато 16-х во фригийском ре, низкий дрон, тремоло, пульс
    tense = np.zeros(N, f32)
    PAT = [38, 38, 45, 38, 38, 39, 38, 46]
    for k in range(int(DUR / (beat / 4)) + 8):
        t0 = k * beat / 4; acc = 1.0 if k % 4 == 0 else 0.6
        put(tense, pluck(midi(PAT[k % 8]), int(0.22 * SR), 0.09, 9), t0, 0.55 * acc)
        if k % 2 == 0: put(tense, hpf(noise(500), 3000) * ex(500, 0.003), t0, 0.16)
        if k % 4 == 0: put(tense, kick(int(0.4 * SR), 80, 40, 25, 0.12), t0, 0.35)
    drone = (np.sin(2 * np.pi * midi(26) * ta) + 0.5 * np.sin(2 * np.pi * midi(33) * ta)) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.11 * ta))
    tense += (0.25 * drone).astype(f32)
    trem = (np.sin(2 * np.pi * midi(74) * ta) + 0.8 * np.sin(2 * np.pi * midi(75) * ta)) * (0.55 + 0.45 * np.sin(2 * np.pi * 8 * ta))
    tense += (0.03 * trem).astype(f32)
    for b in range(0, nbars, 2): put(tense, timp(midi(26)), b * bar, 0.7)

    # --- MYSTERY (гамма, сана, тайна): дрон, FM-колокольчики, «вдохи» перед тактом
    myst = np.zeros(N, f32)
    myst += (0.3 * (np.sin(2 * np.pi * midi(26) * ta) + 0.6 * np.sin(2 * np.pi * midi(38) * ta + 0.5 * np.sin(2 * np.pi * 0.2 * ta)))
             * (0.7 + 0.3 * np.sin(2 * np.pi * 0.07 * ta))).astype(f32)
    PENT = [62, 65, 67, 69, 72, 74, 77]
    for k in range(int(DUR / beat) + 4):
        if rng.random() < 0.4: put(myst, bell(midi(PENT[rng.integers(len(PENT))] + 12), int(2.8 * SR)), k * beat, 0.18 + 0.12 * rng.random())
    for b in range(0, nbars, 2):
        L = int(1.6 * SR); e = (np.linspace(0, 1, L) ** 3).astype(f32)
        put(myst, lpf(noise(L), 1800) * e * 0.25, b * bar + bar - 1.6)

    # --- ARENA (чужая планета): «племенные» барабаны в 7/8-подобном рисунке, дрон, хор
    arena_dr = np.zeros(N, f32)
    APAT = [1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1]
    for k in range(int(DUR / (beat / 4)) + 8):
        t0 = k * beat / 4
        if APAT[k % 16]: put(arena_dr, tom(85 if k % 8 == 0 else 120 + 25 * (k % 3), int(0.6 * SR)), t0, 1.0 if k % 8 == 0 else 0.6)
        if k % 8 == 4: put(arena_dr, clap(), t0, 0.35)
    arena_dr += (0.2 * np.sin(2 * np.pi * midi(26) * ta) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.3 * ta))).astype(f32)

    # --- LIGHT (CTA, кафе, «чуклс»): пиццикато, лёгкие барабаны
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
    del ta, drone, trem

    cue = {
        'H': (rmsn(bassE) * 0.9 + rmsn(drE) * 1.15, rmsn(brass) * 0.6 + rmsn(strings) * 0.6 + rmsn(hornT) * 0.65 + rmsn(chr_) * 0.25),
        'D': (rmsn(lowstr) * 0.9 + rmsn(timps) * 0.7 + rmsn(pad_dark) * 0.45, rmsn(chr_) * 0.45 + rmsn(brassM) * 0.6 + rmsn(pad) * 0.2),
        'S': (rmsn(cello) * 0.45 + rmsn(pad_dark) * 0.25, rmsn(piano) * 0.75 + rmsn(mel_c) * 0.45 + rmsn(pad) * 0.3),
        'W': (rmsn(pad_dark) * 0.3, rmsn(pad) * 0.55 + rmsn(chr_) * 0.25 + rmsn(bellsW) * 0.55 + rmsn(themeW) * 0.45 + rmsn(shim) * 0.06),
        'T': (rmsn(tense) * 1.0, rmsn(pad_dark) * 0.25),
        'M': (rmsn(myst) * 0.9, rmsn(pad_dark) * 0.2 + rmsn(chr_) * 0.12),
        'A': (rmsn(arena_dr) * 1.0 + rmsn(lowstr) * 0.4, rmsn(chr_) * 0.45 + rmsn(brassM) * 0.5),
        'P': (rmsn(bassL) * 0.8 + rmsn(drL) * 0.7, rmsn(pl) * 0.8 + rmsn(pad) * 0.3),
    }
    del pad, pad_dark, lowstr, chr_, timps, brassM, piano, mel_c, cello, brass, strings, bassE, drE, hornT, tense, myst, pl, bassL, drL, bellsW, themeW, shim, arena_dr

    # настроение по кадрам: индекс кадра → кью с начала этого кадра
    MOOD = {0: 'D', 1: 'T', 5: 'A', 7: 'S', 9: 'M', 11: 'H', 13: 'M', 14: 'W', 16: 'S', 19: 'W', 21: 'M',
            23: 'T', 26: 'D', 31: 'T', 33: 'S', 38: 'D', 41: 'D', 43: 'A', 45: 'T', 46: 'M',
            48: 'T', 51: 'S', 53: 'M', 55: 'S', 56: 'D', 59: 'T', 62: 'S', 65: 'P', 67: 'M',
            68: 'M', 72: 'H', 73: 'A', 77: 'S', 78: 'H', 79: 'A', 82: 'H', 84: 'T', 86: 'A', 88: 'M', 90: 'H', 91: 'A',
            92: 'M', 94: 'T', 96: 'S', 98: 'M', 100: 'S', 105: 'D', 106: 'S', 108: 'T', 109: 'A', 112: 'D', 114: 'S', 115: 'H',
            116: 'T', 117: 'A', 120: 'D', 121: 'H', 123: 'A', 125: 'D', 126: 'D', 127: 'S', 134: 'W', 137: 'S', 139: 'T',
            141: 'D', 142: 'S', 143: 'M', 145: 'H', 146: 'A', 148: 'D', 149: 'S', 153: 'W'}
    starts = sorted(MOOD)
    gains = {m: np.zeros(N, f32) for m in cue}
    for k, i0 in enumerate(starts):
        a = shots[i0]['t0'] if i0 else 0.0
        b = shots[starts[k + 1]]['t0'] if k + 1 < len(starts) else DUR + 2
        gains[MOOD[i0]][int(a * SR):int(b * SR)] = 1
    sh = lambda i: shots[i]
    mid = lambda i, q: sh(i)['t0'] + (sh(i)['t1'] - sh(i)['t0']) * q
    sh = lambda i: shots[i]
    DIPS = [(sh(9)['t0'], sh(10)['t1'], 0.45),                       # қара экран, жазу машинкасы
            (sh(5)['t0'] - 0.5, sh(5)['t0'] + 0.3, 0.1),              # тизер: шерту алдындағы тыныштық
            (sh(105)['t0'], sh(105)['t1'], 0.35),                    # Вормир: соңғы қадам
            (sh(126)['t0'] - 0.8, sh(126)['t0'] + 0.5, 0.0),          # шерту алдындағы тыныштық
            (sh(148)['t0'] - 0.5, sh(148)['t0'] + 0.5, 0.1)]          # Темір адамның шертуі
    for k, (a, b, n, ti) in enumerate(CHAPTERS):
        DIPS.append((a, a + 0.25, 0.0))                             # обрыв музыки на карточке главы, потом брам
    dip = np.ones(N, f32)
    for a, b, g in DIPS: dip[int(a * SR):int(b * SR)] = g
    dip = onepole(dip, 0.04)
    musC = np.zeros(N, f32); musW = np.zeros(N, f32)
    LEVEL = {'H': 1.3, 'D': 1.25, 'S': 0.95, 'W': 1.05, 'T': 1.5, 'M': 1.3, 'A': 1.35, 'P': 0.9}
    for m, (c, w) in cue.items():
        g = onepole(gains[m], 0.15) * LEVEL[m] * dip
        musC += c * g; musW += w * g
    del cue, gains
    np.savez(MCACHE, c=musC, w=musW)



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




# ----------------------------- звуки Халка -----------------------------
def add(*xs):
    L = max(len(x) for x in xs); out = np.zeros(L, f32)
    for x in xs: out[:len(x)] += x
    return out


def hroar(d=2.0, f0=72, dark=1.0):
    """Рёв: пила с «дрожащим» тоном через форманты «а-а» + хрип (AM 35–55 Гц) + саб + сатурация."""
    L = int(d * SR); t = tt(L); u = t / d
    f = f0 * (0.85 + 0.35 * np.sin(np.pi * np.minimum(1, u * 1.3)) ** 0.7) * (1 + 0.03 * lpf(noise(L), 12) * 8)
    ph = np.cumsum(f) / SR
    src = saw(1, ph) + 0.6 * saw(1, ph * 1.006) + 0.4 * saw(1, ph * 0.5)
    rasp = 0.55 + 0.45 * np.sin(2 * np.pi * np.cumsum(35 + 20 * u) / SR) * (0.6 + 0.4 * np.abs(lpf(noise(L), 40)) * 6)
    x = src * rasp.astype(f32)
    x = bpf(x, 500 * dark, 900 * dark) * 1.3 + bpf(x, 1000 * dark, 1500 * dark) * 0.8 + bpf(x, 2300, 3200) * 0.25 + lpf(x, 220) * 0.8
    x = x + bpf(noise(L), 600, 2600) * rasp.astype(f32) * 0.35
    x = np.tanh(2.2 * x).astype(f32)
    sub = (np.sin(2 * np.pi * np.cumsum(f * 0.5) / SR) * 0.5).astype(f32)
    return ((x + sub) * adsr(L, 0.12, d * 0.45)).astype(f32)


def grunt(d=0.6, f0=95): return hroar(d, f0)


def rotor(d, rate=17.0, sputter=False):
    L = int(d * SR); t = tt(L)
    ph = (t * rate) % 1.0
    pulse = np.exp(-ph / 0.18)
    if sputter: pulse *= (0.5 + 0.5 * (np.sin(2 * np.pi * 1.7 * t) > -0.3))
    x = lpf(noise(L), 700) * pulse.astype(f32) * 1.4 + (np.sin(2 * np.pi * 60 * t) * 0.3).astype(f32) + hpf(noise(L), 3000) * 0.08
    x += (saw(410, t) * 0.04).astype(f32)                                       # турбина
    return (x * adsr(L, 0.3, 0.3)).astype(f32)


def cannon():
    out = np.zeros(int(2.6 * SR), f32)
    put(out, explosion()[:int(2.4 * SR)] * adsr(int(2.4 * SR), 0.001, 1.2), 0, 0.9); put(out, thud(45, 0.3), 0, 1.4)
    put(out, hpf(noise(int(0.08 * SR)), 1500) * ex(int(0.08 * SR), 0.01), 0, 2.0)
    return out


def ricochet():
    L = int(0.9 * SR); t = tt(L); f = 2600 * np.exp(-t * 2.2) + 700
    x = (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.35)).astype(f32) * 0.6
    out = np.zeros(int(1.2 * SR), f32); put(out, crash_metal()[:int(0.6 * SR)] * adsr(int(0.6 * SR), 0.001, 0.3), 0, 0.8)
    put(out, thud(70, 0.15), 0, 1.2); put(out, x, 0.04)
    return out


def rip(d=0.6):
    out = np.zeros(int(d * SR), f32); t0 = 0
    while t0 < d - 0.05:
        l = int(rng.uniform(0.02, 0.05) * SR); put(out, bpf(noise(l), 1200, 6000) * adsr(l, 0.003, 0.01), t0, rng.uniform(0.5, 1)); t0 += rng.uniform(0.01, 0.04)
    return out * adsr(len(out), 0.05, 0.1)


def impact(big=1.0):
    """Удар кулаком о землю: саб-тук + взрыв + брам + обломки."""
    out = np.zeros(int(4.0 * SR), f32)
    put(out, thud(40, 0.5), 0, 2.0); put(out, explosion()[:int(3.5 * SR)], 0.01, 0.7 * big)
    put(out, braam(3.5, 26, big), 0.0, 0.8); put(out, rumble(2.5, 0.01, 2.0), 0.05, 0.5)
    return out


def stomp():
    out = np.zeros(int(0.8 * SR), f32); put(out, thud(42, 0.35), 0, 1.5); put(out, lpf(noise(int(0.6 * SR)), 300) * ex(int(0.6 * SR), 0.08), 0); return out


def static(d):
    L = int(d * SR); t = tt(L)
    return (hpf(noise(L), 1500) * 0.35 + (np.sin(2 * np.pi * 60 * t) * 0.15).astype(f32) + bpf(noise(L), 900, 3000) * (np.sin(2 * np.pi * 0.8 * t) > 0.9).astype(f32) * 0.6) * adsr(L, 0.05, 0.1)


def paper():
    L = int(0.35 * SR)
    return att(bpf(noise(L), 600, 5000) * ex(L, 0.05) * 1.2 + thud(140, 0.03)[:L] * 0.6, 0.001)


def tinnitus(d):
    L = int(d * SR); t = tt(L)
    return (np.sin(2 * np.pi * 3900 * t) * adsr(L, 0.6, d * 0.6)).astype(f32)


def truck_horn(d=1.2):
    L = int(d * SR); t = tt(L)
    x = sum(saw(f, t) for f in (155, 196, 233))
    return (lpf(x.astype(f32), 1800) * adsr(L, 0.02, 0.15)).astype(f32)


def car_alarm(d):
    L = int(d * SR); t = tt(L); f = np.where((t * 2.5) % 1 < 0.5, 1100, 850)
    return (lpf(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)).astype(f32), 2500) * adsr(L, 0.05, 0.3)).astype(f32)


def mind_drone(d):
    L = int(d * SR); t = tt(L)
    x = np.sin(2 * np.pi * 49 * t) + 0.6 * np.sin(2 * np.pi * 73.5 * t + 0.4 * np.sin(2 * np.pi * 0.3 * t)) + 0.2 * np.sin(2 * np.pi * 1176 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.5 * t))
    return (x.astype(f32) * adsr(L, 0.6, 0.6)).astype(f32)


def type_clicks(sh_, txt):
    """Печатная машинка синхронно с UI.black: буква k появляется в lt = 0.1 + k/len·dur."""
    n = len(txt); dur = min(1.6, max(0.6, n * 0.045)); t0 = sh_['t0']
    for k, chx in enumerate(txt):
        if chx in ' .…': continue
        sfx_at(add(tick(), click() * 0.5), t0 + 0.1 + k / n * dur, -22 + rng.uniform(-2, 2))


def heart_seq(t0, d, start=0.85, end=0.42, g=-6):
    tq, k = t0 + 0.3, 0
    while tq < t0 + d - 0.2:
        u = (tq - t0) / max(d, 0.1); sfx_at(heartbeat(), tq, g - (0 if k == 0 else 3)); tq += lerp_(start, end, u); k += 1


def lerp_(a, b, u): return a + (b - a) * min(1, max(0, u))


# ----------------------------- Танос дыбыстары -----------------------------
def fsnap():
    """Саусақ шерту: құрғақ шырт + қысқа шу."""
    out = np.zeros(int(0.4 * SR), f32)
    put(out, hpf(noise(int(0.03 * SR)), 1800) * ex(int(0.03 * SR), 0.006), 0, 1.0)
    put(out, bpf(noise(int(0.08 * SR)), 900, 3500) * ex(int(0.08 * SR), 0.015), 0.004, 0.6)
    return out
def snap_big():
    """Шерту + дүмпу + жаңғырық + ащы сыңғыр (ғалам дірілдейді)."""
    out = np.zeros(int(4.5 * SR), f32)
    put(out, fsnap(), 0, 1.0); put(out, thud(48, 0.35), 0.02, 1.2)
    put(out, lpf(noise(int(3.5 * SR)), 300) * ex(int(3.5 * SR), 0.9), 0.03, 0.5)
    put(out, tinnitus(3.0) * 0.25, 0.1, 1.0); put(out, sparkle(2.0) * 0.5, 0.15, 1.0)
    return out
def stone_hum(d, f=110):
    L = int(d * SR); t = tt(L)
    x = (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.5 * t) + 0.25 * np.sin(2 * np.pi * f * 2.01 * t)) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.7 * t))
    return (x * adsr(L, 0.3, 0.4)).astype(f32)
def ash(d):
    """Шаңға айналу: жұмсақ сусылдаған құм."""
    L = int(d * SR); t = tt(L)
    return (bpf(noise(L), 1500, 7000) * (0.4 + 0.6 * np.clip(t / max(d * 0.4, 0.1), 0, 1)) * adsr(L, 0.2, 0.8) * 0.8).astype(f32)
def ship_bed(d): return lpf(noise(int(d * SR)), 120) * 1.2 + machine(d) * 0.15
STONE_F = {'power': 82, 'space': 147, 'reality': 98, 'soul': 131, 'time': 165, 'mind': 196}
def lt0_(sh_): return sh_['t1'] - sh_['t0']
BGL = {1: 'ship', 4: 'wakanda', 7: 'vormir', 11: 'ship', 12: 'ship', 76: 'space', 128: 'amber', 129: 'amber', 143: 'space', 144: 'space', 147: 'wakanda', 150: 'space', 151: 'titan'}
# --- фондық «төсеніштер»
for sh_ in shots:
    t0, t1, sc = sh_['t0'], sh_['t1'], sh_['scene']; d = t1 - t0 + 0.4; fl = sh_['flags']; i = sh_['i']
    hero = sc == 'hero'
    loc = (BGL.get(i) or sh_.get('prevLoc') or 'space') if hero else sc
    g = -4 if hero else 0
    if loc == 'titan':
        sfx_at(wind(d) * 0.5, t0 - 0.2, -30 + g)
        sfx_at(crickets(d) if 'dusk' in fl else birds(d), t0 - 0.2, -31 + g)
    if loc == 'council': sfx_at(murmur(d, 16, (110, 220)), t0, -31 + g)
    if loc == 'ruins': sfx_at(wind(d), t0 - 0.2, -24 + g)
    if loc in ('ship', 'asgard', 'space'): sfx_at(ship_bed(d), t0 - 0.2, -28 + g)
    if loc == 'zeh': sfx_at(murmur(d, 30, (140, 300)) + wind(d) * 0.4, t0 - 0.2, -27 + g)
    if loc == 'xandar': sfx_at(rumble(d) * 0.6 + (crackle(d) if 'fire' in fl else 0), t0 - 0.2, -25 + g)
    if loc == 'knowhere': sfx_at(murmur(d, 20, (110, 220)) + drips(d) * 0.4, t0 - 0.2, -29 + g)
    if loc == 'vormir': sfx_at(wind(d) * 1.2, t0 - 0.2, -22 + g)
    if loc == 'wakanda': sfx_at(wind(d) * 0.6 + (birds(d) * 0.4 if 'dusk' not in fl else 0), t0 - 0.2, -28 + g)
    if loc == 'garden': sfx_at(crickets(d) if 'dusk' in fl else birds(d), t0 - 0.2, -29 + g)
    if loc == 'amber': sfx_at(stone_hum(d, 131) * 0.4, t0 - 0.2, -30 + g)
# --- кадр оқиғалары
for sh_ in shots:
    t0, t1, sc = sh_['t0'], sh_['t1'], sh_['scene']; d = t1 - t0
    args = sh_['args'] or []; fl = sh_['flags']; tags = sh_['sfx']; i = sh_['i']
    k = args[0] if args else ''
    p = sh_['pop'] or ''
    if p and sc == 'hero': sfx_at(whoosh(0.35, 500, 4000), t0 - 0.05, -18); sfx_at(braam(2.5, 38, 0.6), t0 + 0.12, -12)
    if 'whoosh' in tags: sfx_at(whoosh(0.4, 400, 4000), t0 - 0.1, -16)
    if sc == 'hero' and 'glow' in fl: sfx_at(stone_hum(d + 0.3, 98) * 0.6, t0, -26)
    if sc == 'title':
        sfx_at(riser(0.55), t0, -16); sfx_at(braam(3.0, 36, 1.0), t0 + 0.55, -4); sfx_at(stone_hum(2.5, 98), t0 + 0.6, -20)
    if sc == 'black': type_clicks(sh_, k)
    if sc == 'gauntlet':
        if k == 'burnt':
            sfx_at(thud(60, 0.3), t0, -12); sfx_at(sizzle(min(d, 3.0)), t0 + 0.1, -16); sfx_at(crackle(min(d, 4.0)), t0 + 0.3, -20)
        elif k == 'empty':
            sfx_at(whoosh(0.5, 300, 3000), t0, -16)
            for j in range(6):
                a = t0 + 1.2 + j * 0.55; sfx_at(whoosh(0.3, 600, 5000), a, -22); sfx_at(add(clink(), ding(84 + j, 91 + j) * 0.6), a + 0.35, -16)
            if d > 4.6: sfx_at(braam(3.0, 38, 0.8), t0 + 4.6, -8)
        else:
            sfx_at(stone_hum(d + 0.3, 98), t0, -20); sfx_at(sparkle(1.4), t0 + 0.3, -16)
    if sc == 'fleet':
        if k == 'earth':
            sfx_at(vortex_hum(d), t0, -18); sfx_at(rumble(min(d, 3.0)), t0, -16)
            for j in range(3): sfx_at(jet(1.6) * 0.5, t0 + 1.0 + j * 0.8, -24)
        elif sh_['sec'] == 13:
            sfx_at(ship_bed(d), t0, -24); sfx_at(explosion(), t0 + 1.2, -8); sfx_at(braam(3.0, 33, 0.8), t0 + 1.25, -12)
        else:
            sfx_at(rumble(d + 0.5), t0 - 0.2, -16); sfx_at(jet(min(d, 3.0)) * 0.5, t0 + 0.3, -24); sfx_at(braam(3.0, 36, 0.7), t0 + 0.2, -12)
    if sc == 'snap':
        ts = min(0.7, d * 0.4)
        sfx_at(snap_big(), t0 + ts, -3); sfx_at(braam(3.2, 33, 1.0), t0 + ts + 0.05, -8)
    if sc == 'dust':
        for j in range(4): sfx_at(ash(2.2), t0 + 0.3 + j * 0.45, -20)
        sfx_at(lpf(noise(int((d + 0.4) * SR)), 200) * adsr(int((d + 0.4) * SR), 0.5, 0.8), t0, -26)
    if sc == 'planet':
        sfx_at(whoosh(0.5, 300, 3000), t0, -16)
        if k == 'dead': sfx_at(wind(d + 0.4), t0, -18); sfx_at(braam(3.0, 33, 0.6), t0 + 0.6, -14)
        else:
            for j in range(4): sfx_at(tick(), t0 + 0.5 + j * 0.3, -18)
            sfx_at(ping(), t0 + 1.8, -16)
    if sc == 'map': sfx_at(whoosh(0.5, 300, 3000), t0, -16); sfx_at(ping(), t0 + 0.6, -16); sfx_at(jet(min(d, 3.0)) * 0.6, t0 + 1.0, -24); sfx_at(ping(), t0 + d - 0.6, -16)
    if sc == 'knife': sfx_at(clink(), t0 + 0.4, -12); sfx_at(twang(), t0 + 0.8, -18); sfx_at(sparkle(1.0), t0 + 1.4, -20)
    if sc == 'stones':
        if k == 'six': sfx_at(braam(3.0, 38, 0.8), t0 + 0.1, -10); sfx_at(sparkle(2.0), t0 + 0.2, -14)
        elif k == 'names':
            w = [x for x in (sh_.get('w') or []) if x[1].strip()]
            for j, (rel, tok) in enumerate(w[:6]): sfx_at(ding(84 + 2 * j, 91 + 2 * j), t0 + rel, -18)
        else: sfx_at(chimes_rise(min(d, 3.0)), t0 + 0.2, -16); sfx_at(stone_hum(d, 82) * 0.6, t0, -24)
    if sc == 'forge':
        for j in range(3): sfx_at(add(clank(), thud(70, 0.15)), t0 + 0.5 + j * 0.9, -10 - j * 2)
        sfx_at(sizzle(min(d, 3.0)), t0 + 0.6, -20); sfx_at(rumble(d), t0, -20)
    if sc == 'stone':
        sfx_at(stone_hum(d + 0.3, STONE_F.get(k, 110)), t0, -18); sfx_at(whoosh(0.4, 500, 4000), t0 - 0.05, -16)
        if k == 'mind' and 'жой' in sh_['text']:
            sfx_at(glass(), t0 + 1.2, -10); sfx_at(sparkle(1.6), t0 + 1.3, -16)
        else:
            fly0 = d * 0.55
            sfx_at(whoosh(0.5, 400, 5000), t0 + fly0, -16); sfx_at(add(clink(), thud(80, 0.12)), t0 + fly0 + 0.6, -10)
            sfx_at(ding(86, 93), t0 + fly0 + 0.62, -14)
        if k == 'power': sfx_at(impact(0.8), t0 + 0.05, -10)
        if k == 'time': sfx_at(ticktock(min(d, 3.0)), t0, -18)
    if sc == 'fight':
        if k == 'hulk':
            sfx_at(steps(0.9, 4, True), t0, -18); sfx_at(hroar(1.0), t0 + 0.1, -14)
            sfx_at(punch(), t0 + 0.9, -4); sfx_at(impact(1.2), t0 + 0.9, -8); sfx_at(thud(55, 0.3), t0 + 2.1, -10)
        elif k == 'heroes':
            for j in range(3): sfx_at(beam_hum(0.8) * 0.8, t0 + 0.4 + j * 1.0, -18); sfx_at(punch(), t0 + 0.9 + j * 1.0, -12)
        else:
            sfx_at(cheer(min(d + 0.3, 6.0), (500, 900), (90, 200), 60, False), t0, -16)
            for j in range(3): sfx_at(explosion()[:int(1.5 * SR)] * 0.6, t0 + 0.4 + j * 1.1, -14)
    if sc == 'axe':
        if sh_['sec'] == 19:
            sfx_at(whoosh(1.0, 200, 2000), t0 + 0.2, -16); sfx_at(thunder(3.0), t0 + 1.2, -10)
        else:
            hit_ = d * 0.55
            sfx_at(thunder(3.5), t0, -12); sfx_at(whoosh(0.8, 300, 4000, True), t0 + hit_ - 0.6, -12)
            sfx_at(impact(1.2), t0 + hit_, -6); sfx_at(braam(3.0, 36, 0.8), t0 + hit_ + 0.05, -10)
    if sc == 'fall':
        sfx_at(whoosh(d, 2000, 300), t0, -14); sfx_at(wind(d + 0.5), t0, -16); sfx_at(braam(3.0, 33, 0.5), t0 + d * 0.6, -14)
    if sc == 'soul':
        sfx_at(chimes_rise(min(d, 3.0)), t0 + 0.1, -16); sfx_at(stone_hum(d + 0.3, 131) * 0.6, t0, -24)
        if not k: sfx_at(splash() * 0.4, t0 + 0.1, -22)
    if sc == 'xandar' and k == 'fleet': sfx_at(jet(d) * 0.6, t0, -18); sfx_at(explosion()[:int(1.5 * SR)], t0 + d * 0.6, -16)
    if sc == 'xandar' and 'smoke' in fl: sfx_at(crash_metal() * 0.5, t0 + 1.0, -18); sfx_at(rumble(d), t0, -14)
    if sc == 'knowhere' and i == 94: sfx_at(add(clink(), thud(90, 0.1)), t0 + 1.6, -14)
    if sc == 'vormir' and i == 99: sfx_at(braam(3.0, 33, 0.5), t0 + 0.4, -16)
    if sc == 'hero' and i == 124: sfx_at(impact(1.0), t0 + 0.2, -10); sfx_at(thud(50, 0.3), t0 + 0.25, -10)
    if sc == 'garden' and i == 139: sfx_at(steps(2.0, 2.2), t0 + 0.4, -20)
    if sc == 'endcard' and i == 153:
        sfx_at(whoosh(0.5, 300, 5000), t0 - 0.15, -14); sfx_at(braam(3.0, 38, 0.7), t0 + 0.05, -8); sfx_at(sparkle(1.0), t0 + 3.2, -18)
# CTA: «ұнайды», «жазылу», қоңырау
c0 = secs[tl['cfg']['cta']]['off']
sfx_at(pop(), c0 + 0.35, -14); sfx_at(click(), c0 + 1.5, -10); sfx_at(ding(86, 93), c0 + 1.6, -14)
# тарау карточкалары
for (a, b, n, ti) in CHAPTERS:
    sfx_at(whoosh(0.7, 300, 3500, True), a - 0.15, -12); sfx_at(braam(3.0, 38), a + 0.2, -5)
    sfx_at(lpf(noise(int(2.6 * SR)), 90) * adsr(int(2.6 * SR), 0.3, 0.6), a, -20)
    sfx_at(riser(1.0), b - 1.0, -18)
def riser_to(t_hit, d, gdb=-10): sfx_at(riser(d), t_hit - d, gdb)
riser_to(shots[5]['t0'] + 0.7, 1.6, -10)
riser_to(shots[126]['t0'] + 0.7, 2.4, -9)
riser_to(shots[86]['t0'] + 0.9, 1.2, -13)
riser_to(shots[123]['t0'] + 1.0, 1.4, -13)
sfx_at(braam(3.0, 33, 0.8), shots[11]['t0'] + 0.2, -10)   # «Танос»
sfx_at(braam(3.0, 33, 0.7), shots[34]['t0'] + 0.3, -14)   # өлі Титан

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
sfx_duck = (1 - 0.45 * venv).astype(f32)
sfx *= SFXG * sfx_duck
# правило канала: SFX никогда не громче голоса. Кратковременный RMS эффектов (50 мс) ограничен
# 0.9 × активного RMS речи вне речи и 0.45 × под речью.
s_env = np.sqrt(onepole(sfx ** 2, 0.05) + 1e-12)
cap = (0.09 * (1 - 0.5 * venv)).astype(f32)
g_s = np.minimum(1, cap / s_env)
g_s = minimum_filter1d(g_s, int(0.03 * SR)); g_s = onepole(g_s, 0.02)
sfx *= g_s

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

