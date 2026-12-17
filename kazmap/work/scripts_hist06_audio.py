"""KazMap Tarih №6 (Second World War: how it started and how it ended) — original music bed + SFX, all synthesised here.

Adapted from the №4 script. Inputs: src/hist6/data/words.json (voice timings) and src/hist6/data/events.json (dumped from the specs
by scripts_hist06_events.tsx). Outputs public/hist6/music.wav (−25 LUFS, ducked ≈ 9 dB under the voice, mids dipped so the
narrator stays on top) and public/hist6/sfx.wav. No samples, no foreign audio, no ElevenLabs.
Music: D-minor cinematic documentary bed — string pads, a sparse felt-piano theme, cello ostinato in the tense parts,
low war drums in the battles, a dombra-like pluck in the Kazakh parts and a soft choir at the turning points.
"""
import json
import os
import subprocess
import wave

import numpy as np

SR = 44100
HERE = os.path.dirname(os.path.abspath(__file__))
W = json.load(open(os.path.join(HERE, "src", "hist6", "data", "words.json")))
EV = json.load(open(os.path.join(HERE, "src", "hist6", "data", "events.json")))
DUR = W["dur"]
N = int(DUR * SR)
rng = np.random.default_rng(11)
F32 = np.float32
BEAT = 60 / 66


def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def fft_lp(x, fc, hi=None):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 / (1 + (f / fc) ** 4)
    if hi:
        X *= 1 / (1 + (hi / np.maximum(f, 1)) ** 4)
    return np.fft.irfft(X, len(x)).astype(F32)


def adsr(n, a, r):
    e = np.ones(n, F32)
    na, nr = int(a * SR), int(r * SR)
    if na:
        e[:na] = np.linspace(0, 1, na)
    if nr:
        e[-nr:] *= np.linspace(1, 0, nr)
    return e


def add(buf, x, at, gain=1.0):
    i = int(at * SR)
    if i >= len(buf) or i + len(x) <= 0:
        return
    s = max(0, -i)
    i = max(0, i)
    j = min(len(buf), i + len(x) - s)
    buf[i:j] += x[s: s + j - i] * gain


def tone(freq, dur, harm=10, roll=1.4, det=(0.0,), vib=0.0):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    out = np.zeros(n)
    for d in det:
        f = freq * (1 + d) * (1 + vib * np.sin(2 * np.pi * 5.2 * tt))
        ph = 2 * np.pi * np.cumsum(f) / SR
        for h in range(1, harm + 1):
            if freq * h > 9000:
                break
            out += np.sin(h * ph + rng.uniform(0, 6.28)) / h ** roll
    return (out / len(det)).astype(F32)


_cache = {}


def cached(key, fn):
    if key not in _cache:
        _cache[key] = fn()
    return _cache[key]


SPAN = 8 * BEAT  # one chord = two bars


def pad(ch):
    def mk():
        seg = sum(tone(mtof(m), SPAN + 2.0, harm=12, roll=1.6, det=(-0.004, 0.0, 0.0045), vib=0.002) for m in ch)
        return fft_lp(seg, 1400) * adsr(int((SPAN + 2.0) * SR), 1.6, 2.0)
    return cached(("pad",) + tuple(ch), mk)


def cello(m):
    return cached(("cello", m), lambda: fft_lp(tone(mtof(m), BEAT * 0.5, harm=14, roll=1.2, det=(-0.003, 0.003)), 1800) * adsr(int(BEAT * 0.5 * SR), 0.02, 0.18))


def harp(m):
    def mk():
        n = int(1.6 * SR)
        tt = np.arange(n) / SR
        return sum(np.sin(2 * np.pi * mtof(m) * h * tt) * np.exp(-tt * (2.5 + h)) / h for h in range(1, 6)).astype(F32)
    return cached(("harp", m), mk)


def pluck(m):
    """dombra-like plucked string (Karplus–Strong), used for the steppe sections"""
    def mk():
        n = int(1.2 * SR)
        p = int(SR / mtof(m))
        buf = rng.uniform(-1, 1, p)
        out = np.zeros(n)
        for i in range(n):
            out[i] = buf[i % p]
            buf[i % p] = 0.5 * (buf[i % p] + buf[(i + 1) % p]) * 0.996
        return (out * np.exp(-np.arange(n) / SR * 2.2)).astype(F32)
    return cached(("pluck", m), mk)


def taiko(g=1.0, f0=90, f1=42):
    def mk():
        n = int(1.6 * SR)
        tt = np.arange(n) / SR
        f = f1 + (f0 - f1) * np.exp(-tt * 18)
        body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 3.2)
        hit = fft_lp(rng.normal(0, 1, n), 900) * np.exp(-tt * 40) * 0.6
        return (np.tanh((body + hit) * 1.6) * 0.5).astype(F32)
    return cached(("taiko", f0, f1), mk) * g


def choir(m, dur=6.0):
    def mk():
        n = int(dur * SR)
        tt = np.arange(n) / SR
        out = np.zeros(n)
        f = mtof(m)
        for v in (-0.006, 0.0, 0.005):
            ph = 2 * np.pi * f * (1 + v) * tt + 0.3 * np.sin(2 * np.pi * 5 * tt)
            for h in range(1, 24):
                fh = f * h
                w = np.exp(-((fh - 700) / 260) ** 2) + 0.7 * np.exp(-((fh - 1150) / 300) ** 2) + 0.25 * np.exp(-((fh - 2600) / 500) ** 2) + 0.15 / h
                out += w * np.sin(h * ph)
        return (out / 3).astype(F32) * adsr(n, 0.9, 1.8)
    return cached(("choir", m, dur), mk)



def piano(m):
    """soft felt piano: slightly inharmonic partials, fast decay of the highs, low-passed"""
    def mk():
        n = int(3.2 * SR)
        tt = np.arange(n) / SR
        f = mtof(m)
        out = np.zeros(n)
        for h in range(1, 9):
            fh = f * h * np.sqrt(1 + 0.0004 * h * h)
            if fh > 7000:
                break
            out += np.sin(2 * np.pi * fh * tt + rng.uniform(0, 6.28)) * np.exp(-tt * (0.9 + 0.7 * h)) / h ** 1.1
        att = np.minimum(1, tt / 0.008)
        return fft_lp((out * att).astype(F32), 2600)
    return cached(("piano", m), mk)


MINOR = [[50, 57, 62, 65], [46, 53, 58, 62], [53, 57, 60, 65], [48, 55, 60, 64]]   # i VI III VII
DARK = [[50, 57, 62, 65], [51, 58, 63, 67], [50, 57, 62, 65], [46, 53, 58, 62]]    # i bII i VI (phrygian)
WARM = [[53, 60, 65, 69], [48, 55, 60, 64], [50, 57, 62, 65], [46, 53, 58, 62]]    # F C Dm Bb
# per-section mood: chords, pad gain, drone, cello intensity, war drums, piano, pluck (dombra: Kazakh parts), choir
MOOD = {0: (DARK, 1.0, 1, 0.6, 1, 1, 0, 1), 1: (MINOR, 0.9, 1, 0.4, 0, 1, 0, 0), 2: (MINOR, 0.9, 1, 0.3, 0, 1, 0, 0), 3: (WARM, 0.9, 1, 0.0, 0, 1, 0, 0),
        4: (MINOR, 1.0, 1, 0.5, 0, 1, 0, 0), 5: (WARM, 0.9, 0, 0.0, 0, 1, 0, 0), 6: (DARK, 1.0, 1, 0.6, 0, 1, 0, 0), 7: (DARK, 1.0, 1, 0.8, 1, 0, 0, 0),
        8: (DARK, 1.0, 1, 0.7, 1, 0, 0, 0), 9: (DARK, 1.0, 1, 0.7, 1, 0, 0, 0), 10: (DARK, 1.0, 1, 0.8, 1, 0, 0, 0), 11: (MINOR, 1.0, 1, 0.7, 0, 1, 0, 0),
        12: (DARK, 1.0, 1, 0.8, 0, 0, 0, 0), 13: (DARK, 0.9, 1, 0.3, 0, 1, 0, 0), 14: (DARK, 1.0, 1, 0.9, 1, 0, 0, 0), 15: (DARK, 1.0, 1, 0.9, 1, 0, 0, 0),
        16: (MINOR, 1.0, 1, 0.8, 1, 0, 0, 0), 17: (DARK, 1.0, 1, 0.7, 1, 0, 0, 0), 18: (MINOR, 1.0, 1, 0.6, 0, 1, 0, 0), 19: (DARK, 1.0, 1, 0.9, 1, 0, 0, 1),
        20: (MINOR, 1.0, 1, 0.6, 1, 0, 1, 1), 21: (MINOR, 0.9, 1, 0.3, 0, 1, 1, 0), 22: (DARK, 1.0, 1, 0.8, 1, 0, 0, 0), 23: (MINOR, 1.0, 1, 0.8, 1, 0, 0, 1),
        24: (DARK, 1.0, 1, 0.9, 1, 0, 0, 0), 25: (MINOR, 1.0, 1, 0.8, 1, 0, 0, 0), 26: (DARK, 1.0, 1, 0.8, 1, 0, 0, 0), 27: (WARM, 1.0, 1, 0.7, 1, 0, 1, 1),
        28: (WARM, 0.9, 1, 0.0, 0, 1, 1, 1)}
DEFAULT = (MINOR, 1.0, 1, 0.7, 0, 0, 0, 0)
SECS = {s["sec"]: s for s in W["secs"]}
EVS = {s["sec"]: s for s in EV}
music = np.zeros(N, F32)

def snare_roll(d):
    n = int(d * SR); out = np.zeros(n, F32); x = 0.0
    while x < d - 0.05:
        m = int(0.06 * SR); tt = np.arange(m) / SR
        hit = fft_lp(rng.normal(0, 1, m), 6000, 1500) * np.exp(-tt * 45)
        add(out, hit.astype(F32), x, 0.25 + 0.75 * x / d); x += 0.055
    return out

for k, s in SECS.items():
    S, E = s["s"], s["e"]
    L = E - S + 1.6
    n = int(L * SR)
    seg = np.zeros(n, F32)
    chords, pg, drone, cel, drums, hp, pl, ch = MOOD.get(k, DEFAULT)
    env = adsr(n, 1.2 if k else 0.8, 1.6)
    tloc = np.arange(n) / SR
    if drone:
        d = np.sin(2 * np.pi * mtof(26) * tloc) + 0.6 * np.sin(2 * np.pi * mtof(33) * tloc) + 0.25 * np.sin(2 * np.pi * mtof(38) * tloc)
        seg += (np.tanh(1.4 * d) * 0.16).astype(F32)
    x, i = 0.0, 0
    while x < L:
        add(seg, pad(chords[i % len(chords)]), x, 0.07 * pg); x += SPAN; i += 1
    if cel:
        pat = [38, 38, 45, 38, 41, 38, 45, 41]
        x, i = 0.0, 0
        while x < L - 0.5:
            add(seg, cello(pat[i % 8]), x, 0.09 * cel * min(1.0, 0.4 + x / 16)); x += BEAT / 2; i += 1
    if drums:  # slow war drum: one low hit per bar, from the invasion on
        x, j = 3.4, 0
        while x < L - 4.0:
            add(seg, taiko(0.8 if j % 2 == 0 else 0.55, 80, 38), x); x += 2 * BEAT; j += 1
    if hp:  # sparse piano theme: chord tones an octave up, one note every other beat, with rests
        x, i = 1.0, 0
        while x < L - 3:
            c = chords[int(x // SPAN) % len(chords)]
            seq = [c[1] + 12, c[2] + 12, c[3] + 12, None, c[2] + 12, c[3] + 12, c[1] + 24, None]
            m = seq[i % 8]
            if m is not None:
                add(seg, piano(m), x, 0.11 if i % 4 == 0 else 0.08)
            x += BEAT; i += 1
    if pl:
        pat = [(50, 0), (57, 0.75), (62, 1.0), (60, 1.5), (57, 2.25), (55, 2.5), (57, 3.0)]
        x = 0.4
        while x < L - 2:
            for m, o in pat: add(seg, pluck(m), x + o * BEAT, 0.16)
            x += 4 * BEAT
    if ch:  # choir swell into the final question of the hook
        at = L - 9.0 if k == 0 else (L - 12.0 if k == 28 else 2.0)
        for m in (50, 57, 62, 65): add(seg, choir(m, 7.0), max(0, at), 0.03)
    add(music, seg * env, S - (1.2 if k else 0))

# ducking under the voice (−9 dB while words are spoken)
act = np.zeros(N, F32)
for s in W["secs"]:
    for w in s["words"]: act[int(w[1] * SR): int((w[2] + 0.12) * SR)] = 1
kk = int(0.4 * SR)
cs = np.concatenate([[0], np.cumsum(act, dtype=np.float64)])
idx = np.arange(N); lo, hi = np.clip(idx - kk // 2, 0, N), np.clip(idx + kk // 2, 0, N)
act = ((cs[hi] - cs[lo]) / kk).astype(F32)
music *= (1 - (1 - 10 ** (-9 / 20)) * np.clip(act * 1.5, 0, 1)).astype(F32)
fade = np.ones(N, F32); fade[: int(0.8 * SR)] = np.linspace(0, 1, int(0.8 * SR)); fade[-int(2.0 * SR):] = np.linspace(1, 0, int(2.0 * SR))
music *= fade

# ---------------- SFX (all synthesised here) ----------------
sfx = np.zeros(N, F32)

def soft_whoosh(d=1.2):
    n = int(d * SR); tt = np.arange(n) / SR
    return fft_lp(rng.normal(0, 1, n), 1200, 150) * (np.sin(np.pi * tt / d) ** 2).astype(F32)

def thump():
    n = int(0.7 * SR); tt = np.arange(n) / SR
    f = 45 + 70 * np.exp(-tt * 25)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 6) * 0.8).astype(F32)

def click():
    n = int(0.05 * SR); tt = np.arange(n) / SR
    return (fft_lp(rng.normal(0, 1, n), 7000, 2000) * np.exp(-tt * 140) * 0.6 + np.sin(2 * np.pi * 1900 * tt) * np.exp(-tt * 90) * 0.3).astype(F32)

def pop():
    n = int(0.12 * SR); tt = np.arange(n) / SR
    f = 900 * np.exp(-tt * 30) + 300
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 40) * 0.6).astype(F32)

def boom(dist=1.0):
    """distant artillery: low thud + long rumbling tail, darker with distance"""
    n = int(3.0 * SR); tt = np.arange(n) / SR
    nz = rng.normal(0, 1, n)
    body = fft_lp(nz, 220 / dist, 25) * np.exp(-tt * 2.2) * 1.6
    crack = fft_lp(nz, 2500 / dist, 300) * np.exp(-tt * 30) * 0.5
    sub = np.sin(2 * np.pi * np.cumsum(38 + 30 * np.exp(-tt * 9)) / SR) * np.exp(-tt * 3.5)
    return np.tanh((body + crack + sub) * 0.9).astype(F32) * 0.6

def rumble(d):
    """tank column under an arrow: low engine drone + track clatter"""
    n = int(d * SR); tt = np.arange(n) / SR
    eng = (np.sin(2 * np.pi * 34 * tt) + 0.5 * np.sin(2 * np.pi * 68 * tt + 1) + 0.3 * np.sin(2 * np.pi * 101 * tt)) * (0.8 + 0.2 * np.sin(2 * np.pi * 7.5 * tt))
    clat = fft_lp(rng.normal(0, 1, n), 2400, 600) * (0.5 + 0.5 * (np.sin(2 * np.pi * 11 * tt) > 0.3))
    return ((eng * 0.35 + clat * 0.12) * adsr(n, 0.5, 0.8)).astype(F32)

def flag_flap(d=1.6):
    n = int(d * SR); tt = np.arange(n) / SR
    mod = (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 3.1 * tt))) ** 3
    return (fft_lp(rng.normal(0, 1, n), 2500, 400) * mod * adsr(n, 0.2, 0.5) * 0.6).astype(F32)

def ping():
    """sonar / radar blip: soft sine with a short echo"""
    n = int(1.4 * SR); tt = np.arange(n) / SR
    x = np.sin(2 * np.pi * 1320 * tt) * np.exp(-tt * 9) + 0.35 * np.sin(2 * np.pi * 1320 * np.maximum(tt - 0.38, 0)) * np.exp(-np.maximum(tt - 0.38, 0) * 9) * (tt > 0.38)
    return (x * 0.35).astype(F32)

def wind(d):
    n = int(d * SR); tt = np.arange(n) / SR
    mod = (0.6 + 0.4 * np.sin(2 * np.pi * 0.23 * tt) * np.sin(2 * np.pi * 0.07 * tt + 1)).astype(F32)
    return fft_lp(rng.normal(0, 1, n), 700, 120) * mod * adsr(n, 1.0, 1.5) * 0.5

last_small = -9.0
for s in EV:
    for e in s["els"]:
        a, kind = e["a"], e["k"]
        if kind == "full":
            add(sfx, soft_whoosh(1.4), a - 0.3, 0.3)
        elif kind == "card":
            add(sfx, soft_whoosh(0.8), a - 0.15, 0.35)
        elif kind == "big":
            add(sfx, thump(), a, 0.4)
        elif kind == "arrow":
            d = max(0.8, e.get("d") or 1.2)
            add(sfx, soft_whoosh(min(2.0, d + 0.4)), a, 0.4)
            add(sfx, rumble(d + 1.4), a, 0.35)
        elif kind == "reg" and e.get("d"):
            add(sfx, soft_whoosh(min(2.4, e["d"])), a, 0.4)
        elif kind == "icon" and e.get("g") in ("unit", "armor"):
            add(sfx, thump(), a, 0.25)
        elif kind == "icon" and e.get("g") in ("radar", "sub"):
            add(sfx, ping(), a, 0.22)
        elif kind == "icon" and e.get("g") == "fire":
            add(sfx, boom(1.5), a + 0.1, 0.28)
        elif kind == "icon" and e.get("g") == "cannon":
            add(sfx, boom(1.0), a + 0.1, 0.5); add(sfx, boom(1.3), a + 1.3, 0.35)
        elif kind == "icon" and e.get("g") == "battle":
            add(sfx, boom(1.4), a + 0.2, 0.3)
        elif kind == "icon" and e.get("g") == "plane":
            add(sfx, soft_whoosh(1.6), a, 0.35)
        elif kind == "icon" and e.get("g") == "flag":
            add(sfx, flag_flap(), a, 0.4)
        elif kind == "front" and (e.get("d") or 0) >= 1.5:
            add(sfx, soft_whoosh(e["d"]), a, 0.3)
        elif kind in ("plate", "chip", "icon", "pulse"):
            if a - last_small > 0.35:
                add(sfx, pop() if kind in ("plate", "chip") else click(), a, 0.3); last_small = a
# hook: low wind under the ruined Berlin photo; Poland (sec 14) and Barbarossa (sec 19): distant guns on the first arrows
for s in EV:
    if s["sec"] == 0:
        add(sfx, wind(s["shots"][-1] - s["shots"][0] + 6), 0.0, 0.25)
    if s["sec"] in (14, 19):
        arr = [e["a"] for e in s["els"] if e["k"] == "arrow"]
        if arr:
            for j, dt in enumerate([-0.4, 0.7, 1.9, 3.3]):
                add(sfx, boom(1.2 + 0.3 * (j % 2)), arr[0] + dt, 0.4 if j < 2 else 0.28)
for s in EV:
    for t0 in s["dates"][1:]: add(sfx, click(), t0, 0.3)
    for t0 in s["shots"][1:]: add(sfx, soft_whoosh(1.6), t0 - 0.2, 0.3)

def save(name, x, lufs):
    raw = os.path.join(HERE, "out", name + "_raw.wav")
    with wave.open(raw, "w") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(x / (np.abs(x).max() + 1e-9) * 0.9, -1, 1) * 32767).astype(np.int16).tobytes())
    dst = os.path.join(HERE, "public", "hist6", name + ".wav")
    af = (f"equalizer=f=1400:t=q:w=1.2:g=-4,equalizer=f=3000:t=q:w=1:g=-2,loudnorm=I={lufs}:TP=-3:LRA=11" if name == "music" else f"loudnorm=I={lufs}:TP=-3:LRA=11")
    subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-i", raw, "-af", af, "-ar", "44100", "-y", dst], check=True)
    os.remove(raw); print(name, dst)

save("music", music, -25)
save("sfx", sfx, -29)
