# Звук эпизода «Илон Маск»: голос ElevenLabs (по секциям) + своя процедурная музыка (5 кью на одной
# гармонической сетке) + процедурные SFX, привязанные к кадрам. Никакой чужой музыки и сэмплов.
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
rng = np.random.default_rng(2008)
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
# МУЗЫКА: 100 BPM, Am–F–C–G по всем кью — любые переходы между ними гармоничны
# =====================================================================================
BPM = 100; beat = 60 / BPM; bar = 4 * beat
nbars = int(DUR / bar) + 2
PROG = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]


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


def make_pad(cut, bright_oct=True, det=0.0045):
    out = np.zeros(N, f32)
    for b in range(nbars):
        t0 = b * bar
        if t0 >= DUR + 1: break
        ch = PROG[b % 4]; L = int((bar + 0.7) * SR); t = tt(L)
        env = np.minimum(1, t / 0.35) * np.clip((bar + 0.7 - t) / 0.7, 0, 1)
        sig = np.zeros(L, f32)
        for n in ch + ([ch[0] + 12] if bright_oct else []):
            for d in (-det, det): sig += saw(midi(n) * (1 + d), t, rng.random())
        put(out, sig * env.astype(f32), t0)
    return lpf(out, cut, 2)


A = {}
pad = make_pad(1500)
pad_dark = make_pad(700, False)

# --- LIGHT: пицц-арпеджио, бас с синкопой, бочка/хлопок/хэты
pl = np.zeros(N, f32); bassL = np.zeros(N, f32); drL = np.zeros(N, f32)
K, CL, HT, SN = kick(), clap(), hat(), snare()
for b in range(nbars):
    t0 = b * bar
    if t0 >= DUR + 1: break
    ch = PROG[b % 4]
    arp = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 12, ch[0] + 24, ch[2] + 12, ch[1] + 12, ch[2] + 12]
    for k, n in enumerate(arp):
        put(pl, pluck(midi(n), int(0.5 * SR), 0.22, 5), t0 + k * beat / 2, 0.9 if k % 2 == 0 else 0.6)
    for pos, ln in ((0, 1.2), (1.5, 0.45), (2, 1.2), (3.5, 0.45)):
        L = int(ln * beat * SR); t = tt(L); f = midi(ch[0] - 24)
        x = (np.sin(2 * np.pi * f * t) + 0.35 * saw(f, t)) * np.exp(-t / 0.6) * adsr(L, 0.005, 0.04)
        put(bassL, x.astype(f32), t0 + pos * beat)
    for k in range(4):
        put(drL, K, t0 + k * beat, 1.0 if k in (0, 2) else 0.0)
        if k in (1, 3): put(drL, CL, t0 + k * beat, 0.55)
        put(drL, HT, t0 + k * beat + beat / 2, 0.35)
        put(drL, HT, t0 + k * beat, 0.12)
        for q in (0.25, 0.75): put(drL, hat(int(0.04 * SR), 0.01), t0 + (k + q) * beat, 0.08)
    if b % 4 == 3: put(drL, K, t0 + 3.5 * beat, 0.6)
bassL = lpf(bassL, 500)

# --- мелодия-мотив (свой): 4 такта, звучит в WARM (челеста) и EPIC (медь)
MOTIF = [(0, 0, 76, 1.5), (0, 1.5, 74, 0.5), (0, 2, 72, 2), (1, 0, 72, 1), (1, 1, 69, 1), (1, 2, 72, 2),
         (2, 0, 67, 1), (2, 1, 72, 1), (2, 2, 76, 2), (3, 0, 74, 3), (3, 3, 71, 1)]
mel_c = np.zeros(N, f32); mel_b = np.zeros(N, f32); piano = np.zeros(N, f32)
for b0 in range(0, nbars, 4):
    for (db, pos, n, ln) in MOTIF:
        t0 = (b0 + db) * bar + pos * beat
        if t0 > DUR + 1: break
        put(mel_c, celesta(midi(n + 12), int(1.6 * SR)), t0, 0.8)
        L = int((ln * beat + 0.15) * SR); t = tt(L); f = midi(n - 12)
        vib = 1 + 0.006 * np.sin(2 * np.pi * 5.5 * t) * np.minimum(1, t / 0.3)
        x = sum(saw(f * (1 + d) * vib, t, rng.random()) for d in (-0.004, 0.004)) * adsr(L, 0.06, 0.12)
        put(mel_b, np.tanh(1.5 * x).astype(f32), t0)
for b in range(nbars):
    t0 = b * bar
    if t0 >= DUR + 1: break
    ch = PROG[b % 4]
    for k, n in enumerate([ch[0] - 12, ch[0], ch[1], ch[2], ch[1], ch[2], ch[0] + 12, ch[2]]):
        put(piano, pluck(midi(n), int(1.8 * SR), 1.0, 7, 0.0003), t0 + k * beat / 2, 0.7 if k else 1.0)
mel_b = lpf(mel_b, 1800)

# --- TENSE: остинато 16-ми, низкий дрон, тиканье, литавры, высокий тремоло-кластер
tense = np.zeros(N, f32)
PAT = [45, 45, 52, 45, 45, 46, 45, 52]
for k in range(int(DUR / (beat / 4)) + 8):
    t0 = k * beat / 4; acc = 1.0 if k % 4 == 0 else 0.6
    put(tense, pluck(midi(PAT[k % 8]), int(0.22 * SR), 0.09, 9), t0, 0.55 * acc)
    if k % 2 == 0: put(tense, hpf(noise(500), 3000) * ex(500, 0.003), t0, 0.18)
ta = tt(N)
drone = (np.sin(2 * np.pi * midi(33) * ta) + 0.5 * np.sin(2 * np.pi * midi(40) * ta)) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.11 * ta))
tense += (0.25 * drone).astype(f32)
trem = (np.sin(2 * np.pi * midi(76) * ta) + 0.8 * np.sin(2 * np.pi * midi(77) * ta)) * (0.55 + 0.45 * np.sin(2 * np.pi * 8 * ta))
tense += (0.035 * trem).astype(f32)
for b in range(0, nbars, 2): put(tense, tom(62, int(1.6 * SR)), b * bar, 0.6)
for b in range(1, nbars, 2): put(tense, tom(62, int(1.2 * SR)), b * bar + 2.5 * beat, 0.3)

# --- EPIC: медные аккорды, струнное остинато 8-ми, бас 8-ми, большие барабаны, тарелка раз в 4 такта
brass = np.zeros(N, f32); strings = np.zeros(N, f32); bassE = np.zeros(N, f32); drE = np.zeros(N, f32)
BK = kick(int(0.7 * SR), 110, 38, 20, 0.3); CY = cymbal()
for b in range(nbars):
    t0 = b * bar
    if t0 >= DUR + 1: break
    ch = PROG[b % 4]; L = int((bar + 0.3) * SR); t = tt(L)
    x = np.zeros(L, f32)
    for n in [ch[0] - 12, ch[1] - 12, ch[2] - 12, ch[0]]:
        for d in (-0.005, 0.0, 0.005): x += saw(midi(n) * (1 + d), t, rng.random())
    put(brass, np.tanh(0.5 * x) * adsr(L, 0.09, 0.3), t0)
    for k in range(8):
        n = [ch[0], ch[2], ch[1] + 12, ch[2]][k % 4]
        put(strings, pluck(midi(n), int(0.4 * SR), 0.16, 8), t0 + k * beat / 2, 0.8 if k % 2 == 0 else 0.55)
        Lb = int(beat / 2 * 0.9 * SR); tb = tt(Lb); fb = midi(ch[0] - 24)
        put(bassE, ((np.sin(2 * np.pi * fb * tb) + 0.4 * saw(fb, tb)) * adsr(Lb, 0.004, 0.03)).astype(f32), t0 + k * beat / 2)
    put(drE, BK, t0, 1.0); put(drE, BK, t0 + 1.5 * beat, 0.6); put(drE, BK, t0 + 2 * beat, 0.9)
    put(drE, SN, t0 + beat, 0.6); put(drE, SN, t0 + 3 * beat, 0.7)
    for k in range(8): put(drE, tom(150 if k % 2 else 110, int(0.5 * SR)), t0 + k * beat / 2, 0.22)
    if b % 4 == 0: put(drE, CY, t0, 0.35)
    if b % 4 == 3:
        for q in range(4): put(drE, tom(180 - q * 25, int(0.5 * SR)), t0 + 3 * beat + q * beat / 4, 0.5)
brass = lpf(brass, 1400); bassE = lpf(bassE, 400)

# --- MYSTERY: дрон, FM-колокольчики по пентатонике, «обратные» вдохи
myst = np.zeros(N, f32)
myst += (0.3 * (np.sin(2 * np.pi * midi(33) * ta) + 0.6 * np.sin(2 * np.pi * midi(45) * ta + 0.5 * np.sin(2 * np.pi * 0.2 * ta)))
         * (0.7 + 0.3 * np.sin(2 * np.pi * 0.07 * ta))).astype(f32)
PENT = [69, 72, 74, 76, 79, 81, 84]
for k in range(int(DUR / beat) + 4):
    if rng.random() < 0.4: put(myst, bell(midi(PENT[rng.integers(len(PENT))]), int(2.8 * SR)), k * beat, 0.18 + 0.12 * rng.random())
for b in range(0, nbars, 2):
    L = int(1.6 * SR); e = (np.linspace(0, 1, L) ** 3).astype(f32)
    put(myst, lpf(noise(L), 1800) * e * 0.25, b * bar + bar - 1.6)
del ta, drone, trem


def rmsn(x, target=0.1):
    a = np.abs(x) > 1e-4; r = float(np.sqrt(np.mean(x[a] ** 2))) if a.any() else 1
    return (x * (target / r)).astype(f32)


# сборка кью: (центр — бас/бочка/дрон, широкий — пэды/арпы/колокольчики)
cue = {
    'L': (rmsn(bassL) * 0.9 + rmsn(drL) * 0.9, rmsn(pad) * 0.45 + rmsn(pl) * 0.75),
    'W': (rmsn(bassL) * 0.0 + rmsn(pad_dark) * 0.3, rmsn(pad) * 0.4 + rmsn(piano) * 0.6 + rmsn(mel_c) * 0.55),
    'T': (rmsn(tense) * 1.0, rmsn(pad_dark) * 0.25),
    'E': (rmsn(bassE) * 0.9 + rmsn(drE) * 1.1, rmsn(brass) * 0.6 + rmsn(strings) * 0.6 + rmsn(mel_b) * 0.5 + rmsn(pad) * 0.3),
    'M': (rmsn(myst) * 0.9, rmsn(pad_dark) * 0.2),
}
del pad, pad_dark, pl, bassL, drL, mel_c, mel_b, piano, tense, brass, strings, bassE, drE, myst

# настроение по кадрам: индекс кадра → кью с начала этого кадра
MOOD = {0: 'T', 8: 'E', 9: 'M', 11: 'L', 17: 'W', 21: 'L', 30: 'W', 31: 'L', 50: 'M', 51: 'W', 52: 'L', 55: 'W', 59: 'L',
        62: 'T', 73: 'W', 74: 'T', 80: 'E', 81: 'T', 84: 'E', 94: 'W', 98: 'L', 100: 'L', 105: 'E', 111: 'W', 114: 'M', 118: 'W'}
starts = sorted(MOOD)
gains = {m: np.zeros(N, f32) for m in cue}
for k, i0 in enumerate(starts):
    a = shots[i0]['t0'] if i0 else 0.0
    b = shots[starts[k + 1]]['t0'] if k + 1 < len(starts) else DUR + 2
    gains[MOOD[i0]][int(a * SR):int(b * SR)] = 1
# провалы/паузы музыки: (t0, t1, уровень)
sh = lambda i: shots[i]
DIPS = [(sh(43)['t0'], sh(43)['t1'], 0.12),                       # «Сақтандырусыз.» — комичная пауза
        (sh(103)['t0'] + 0.15, sh(103)['t1'], 0.0),                # стекло треснуло — тишина
        (sh(104)['t0'], sh(104)['t1'], 0.0),                       # «Бүкіл әлемнің көзінше» — неловкая тишина
        (sh(77)['t0'], sh(80)['t0'], 0.45),                        # обратный отсчёт: только пульс + райзер
        (sh(72)['t0'], sh(72)['t1'], 0.6),
        (sh(6)['t0'] + 0.3, sh(7)['t0'], 0.35)]                    # «сен бәрін жоғалтасың» — затихание
dip = np.ones(N, f32)
for a, b, g in DIPS: dip[int(a * SR):int(b * SR)] = g
dip = onepole(dip, 0.04)
musC = np.zeros(N, f32); musW = np.zeros(N, f32)
LEVEL = {'L': 1.0, 'W': 0.95, 'T': 1.7, 'E': 1.35, 'M': 1.3}
for m, (c, w) in cue.items():
    g = onepole(gains[m], 0.12) * LEVEL[m] * dip
    musC += c * g; musW += w * g
del cue, gains

# =====================================================================================
# SFX
# =====================================================================================
sfx = np.zeros(N, f32)
def db(x): return 10 ** (x / 20)
def sfx_at(x, t, gdb=0.0): put(sfx, rmsn(x), t, db(gdb))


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


# --- расстановка по кадрам
for sh in shots:
    t0, t1, sc = sh['t0'], sh['t1'], sh['scene']; d = t1 - t0
    a0 = (sh['args'] or [''])[0]; fl = sh['flags']; tags = sh['sfx']
    ch = sh['chars']; expr = ch[0][1] if ch else ''
    imp = clamp(d * 0.42, 0.9, 1.6) if sc == 'rocket' and a0 == 'fail' else 0.0
    if sh['pop']: sfx_at(pop(), t0 + 0.12 + imp, -16)

    if sc == 'title':
        sfx_at(whoosh(0.5, 300, 5000), t0 + 0.05, -10); sfx_at(hit(1.0), t0 + 8 / 24, -3)
        sfx_at(rumble(2.4, 0.6, 1.0), t0, -16)
    if sc == 'rocket':
        if a0 == 'fail':
            sfx_at(rumble(imp + 0.1, 0.15, 0.05), t0, -8)
            sfx_at(explosion(), t0 + imp, -2)
            sfx_at(hit(0.6), t0 + imp, -6)
        elif a0 == 'launch':
            L = d + (3.0 if d > 3 else 1.0)
            sfx_at(thud(45, 0.4), t0 + 0.3, -4)
            sfx_at(rumble(L, 0.7, 1.4 if d > 3 else 0.8), t0 + 0.25, -5 if d > 3 else -7)
            if d > 3: sfx_at(hit(1.2), t0 + 0.3, -2)
        elif a0 == 'pad':
            if 'night' in fl: sfx_at(wind(d) + crickets(d) * 0.5, t0, -22)
            else: sfx_at(wind(d), t0, -22)
        elif a0 == 'ascent': sfx_at(rumble(d + 0.3, 0.05, 0.3), t0, -10)
        elif a0 == 'orbit':
            sfx_at(clank(), t0 + 0.25, -10); sfx_at(hiss(0.6), t0 + 0.3, -18); sfx_at(hit(1.0), t0, -4)
        elif a0 == 'land':
            sfx_at(thud(60, 0.2), t0 + 0.15, -8); sfx_at(thud(55, 0.2), t0 + 0.38, -10)
            sfx_at(rumble(d + 0.1, 1.2, 0.05), t0, -6)
        elif a0 == 'landed':
            sfx_at(thud(50, 0.3), t0, -4); sfx_at(hiss(1.5), t0 + 0.05, -16); sfx_at(hit(1.0), t0, -4)
        elif a0 == 'catch': sfx_at(rumble(d + 0.1, 0.4, 0.05), t0, -6)
        elif a0 == 'caught':
            sfx_at(crash_metal(), t0 + 0.02, -6); sfx_at(hiss(1.5), t0 + 0.1, -16); sfx_at(hit(1.0), t0, -4)
    if 'boom' in tags and sc != 'rocket': sfx_at(explosion(), t0, 0)
    if 'cheer' in tags:
        sfx_at(cheer(min(4.0, d + 1.5)), t0 + 0.3, -9 if sc == 'control' else -11)
        if sc in ('control',): sfx_at(sparkle(1.0), t0 + 0.2, -20)
    if 'crash' in tags:
        if sc == 'car':
            sfx_at(screech(1.0), t0, -12); sfx_at(crash_metal(), t0 + 1.05, -4); sfx_at(explosion()[:int(2 * SR)], t0 + 1.1, -6)
        else:
            for k, q in enumerate((0, 0.2, 0.42, 0.68)): sfx_at(thud(90 - k * 8, 0.1), t0 + q, -8)
            sfx_at(crash_metal(), t0 + 0.9, -10)
    if 'crack' in tags:
        sfx_at(glass(), t0 + 0.15, -3); sfx_at(thud(120, 0.06), t0 + 0.55, -14); sfx_at(thud(120, 0.05), t0 + 0.9, -17)
        sfx_at(gasp(), t0 + 0.35, -12)
    if 'ring' in tags: sfx_at(ringtone(min(3.6, d)), t0 + 0.05, -12); sfx_at(vibrate(min(3.6, d), 0.6, 0.4), t0 + 0.05, -22)
    if 'buzz' in tags: sfx_at(vibrate(1.3), t0 + 0.05, -12); sfx_at(ding(84, 91), t0 + 1.4, -16)
    if 'cash' in tags: sfx_at(cash(), t0 + 0.75, -10)
    if 'beep' in tags:
        last = a0 == '1'
        sfx_at(beep(1320 if last else 880, 0.35 if last else 0.18), t0 + 0.03, -12); sfx_at(heartbeat(), t0 + 0.05, -8)

    if sc == 'hero' and expr == 'shock': sfx_at(hit(0.7), t0, -11); sfx_at(whoosh(0.3, 800, 5000), t0 - 0.2, -18)
    if sc == 'black':
        cps = max(16, len(a0) / max(0.5, d * 0.75))
        for k, c in enumerate(a0):
            if c != ' ': sfx_at(click(), t0 + 0.1 + k / cps, -28 + 4 * rng.random())
        if sh['runIdx'] == 0: sfx_at(hit(0.5), t0, -10)
    if sc == 'globe':
        sfx_at(whoosh(0.9, 300, 2500, True), t0, -16)
        if a0 != 'ОҢТҮСТІК АФРИКА': sfx_at(whoosh(0.8, 600, 3500, True), t0 + 0.1, -18)
        sfx_at(thud(140, 0.05), t0 + 0.95, -14); sfx_at(celesta(midi(91), int(0.5 * SR)), t0 + 0.95, -18)
    if sc == 'date': sfx_at(whoosh(0.3, 2000, 600), t0, -18); sfx_at(thud(95, 0.08), t0 + 0.3, -12)
    if sc == 'num':
        m = __import__('re').search(r'\d[\d ]*\d', a0)
        if m and int(m.group().replace(' ', '')) > 9:
            for k in range(14): sfx_at(tick(), t0 + 0.8 * (1 - (1 - k / 14) ** (1 / 3)), -24)
        if 'ЕҢ БАЙ' in a0: sfx_at(hit(1.0), t0, -4); sfx_at(sparkle(1.2), t0 + 0.2, -16)
    if sc == 'news': sfx_at(sting(), t0, -12); sfx_at(whoosh(0.4, 500, 4000), t0 - 0.15, -18)
    if sc == 'phone':
        if 'ҚАЛДЫҒЫ' in a0: sfx_at(vibrate(0.4, 0.15, 0.1), t0, -16); sfx_at(bonk(), t0 + 0.3, -16)
        elif 'PAYPAL' in a0 or 'ДОСЫМ' in a0: sfx_at(ding(), t0 + 0.15, -14)
    if sc == 'factory':
        if expr == 'sad': sfx_at(alarm(d), t0, -22)
        else: sfx_at(machine(d), t0, -22)
    if sc == 'mill': sfx_at(crackle(d) + hiss(d) * 0.4, t0, -22)
    if sc == 'retro':
        for k in range(int(d / 0.28)): sfx_at(pew(), t0 + 0.2 + k * 0.28, -22)
        sfx_at(chip_jingle(), t0 + 0.1, -18)
    if sc == 'icons':
        for stem in ('интернет', 'ғарыш', 'таза'):
            tw = word_t(sh, stem)
            if tw: sfx_at(pop(), tw - 0.1, -14); sfx_at(celesta(midi(88), int(0.5 * SR)), tw - 0.08, -20)
    if sc == 'class': sfx_at(laugh(1.8, (220, 380), 7), t0 + 0.4, -16)
    if sc == 'meeting' and sh['runIdx'] == 0:
        tw = word_t(sh, 'күліп')
        sfx_at(laugh(1.8, (100, 170), 4), (tw or t0 + 1.0) - 0.05, -14)
    if sc == 'plane': sfx_at(lpf(noise(int(d * SR)), 180) * adsr(int(d * SR), 0.2, 0.3), t0, -22)
    if sc == 'startup':
        if 'couch' in fl: sfx_at(snore(d), t0 + 0.2, -20)
        if 'night' in fl: sfx_at(typing(d), t0, -20)
    if sc == 'laptop':
        if 'xls' in a0: sfx_at(typing(d, 14), t0, -20)
        else: sfx_at(click(), t0 + 0.3, -14)
    if sc == 'car' and a0 == 'buy': sfx_at(jingle_keys(), t0 + 0.3, -16); sfx_at(sparkle(0.8), t0 + 0.1, -18)
    if sc == 'stage':
        if 'throw' in fl:
            k0 = t0 + 0.3; sfx_at(whoosh(max(0.6, d - 0.5), 400, 1800, True), k0, -14)
        elif not tags: sfx_at(cheer(d, (600, 1000), (120, 220), 25, False) * 0.4, t0, -22)
    if sc == 'hero' and sh['i'] == 104: sfx_at(crickets(1.2, 1), t0 + 0.35, -18)   # неловкая тишина
    if sc == 'control' and not tags: sfx_at(blips(d, 3), t0, -24)
    if sc == 'house':
        for q in (0.25, 0.75, 1.25): sfx_at(thud(110, 0.06) + bpf(noise(int(0.5 * SR)), 300, 3000) * ex(int(0.5 * SR), 0.02), t0 + q, -12)
    if sc == 'grid':
        for k in range(int(d / 0.12)): sfx_at(tick(), t0 + k * 0.12, -24)
    if sc == 'space':
        sfx_at(whoosh(0.6, 200, 1500), t0 - 0.1, -20)
        if a0 in ('mars', 'marsland'): sfx_at(wind(d), t0, -22)
        if a0 == 'carc': sfx_at(blips(d, 2), t0, -24)
        if a0 == 'starlink': sfx_at(blips(d, 5), t0, -22)
    if sc == 'aul': sfx_at(cheer(d, (700, 1200), (220, 400), 18, True) * 0.6, t0 + 0.2, -16); sfx_at(birds(d), t0, -24)
    if sc == 'school' and expr == 'sad' and 'shake' not in fl: sfx_at(laugh(min(d, 1.8), (240, 400), 3), t0 + 0.5, -22)
    if sc == 'kidroom' and 'night' in fl and sh['sec'] == 4: sfx_at(crickets(d), t0, -26)
    if sc == 'endcard' and sh['runIdx'] == 0: sfx_at(whoosh(0.5, 300, 5000), t0 - 0.15, -14); sfx_at(sparkle(1.0), t0 + 0.1, -18)

# райзеры перед кульминациями (кончаются точно в момент удара)
def riser_to(t_hit, d, gdb=-10): sfx_at(riser(d), t_hit - d, gdb)
riser_to(shots[8]['t0'], 1.1, -14)
riser_to(shots[80]['t0'] + 0.3, 2.9, -8)
riser_to(shots[84]['t0'], 1.5, -12)
riser_to(shots[93]['t0'], 2.2, -12)
riser_to(shots[110]['t0'], 2.4, -12)
sfx_at(hit(1.0), shots[8]['t0'], -9)          # «сен тарихты өзгертесің»
sfx_at(hit(0.8), shots[11]['t0'], -8)         # «Сенің атың — Илон Маск»
sfx_at(hit(0.6), shots[50]['t0'], -10)        # «ең ақылсыз шешім»
sfx_at(hit(0.6), shots[114]['t0'], -12)       # Марс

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
