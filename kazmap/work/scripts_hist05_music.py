"""Oil/China episode (№5) — original background music, synthesised here from sine/saw tones and noise.

No samples, no foreign audio, no ElevenLabs: the result carries no third-party rights, so YouTube Content ID has nothing
to match. The author narrates over the video, so this is a quiet, steady bed without ducking: warm pads, a soft
kalimba-like arpeggio, a gentle sub-bass pulse and (only in the tense parts) a muffled heartbeat kick.

Blocks follow the story (section numbers from src/hist5/data/words.json), crossfaded over 4 s; the mids are dipped (−4 dB around 650 Hz) to leave room for the voice:
  0–3 hook (tension) · 4–12 the oil economy (curious) · 13–26 how China did it (mystery) ·
  27–34 why (thoughtful) · 35–39 what changes + outro (warm).
Output: out/hist05/music.wav (stereo, 44.1 kHz, loudness-normalised to the level given on the command line, default −20 LUFS).
"""
import json
import os
import subprocess
import sys
import wave

import numpy as np

SR = 44100
HERE = os.path.dirname(os.path.abspath(__file__))
W = json.load(open(os.path.join(HERE, "src", "hist5", "data", "words.json")))
DUR = W["dur"]
N = int(DUR * SR)
F32 = np.float32
rng = np.random.default_rng(5)
BPM = 84
BEAT = 60 / BPM
SPAN = 8 * BEAT  # one chord = two bars
LUFS = float(sys.argv[1]) if len(sys.argv) > 1 else -20.0


def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def lp(x, fc, hp=None):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 / (1 + (f / fc) ** 4)
    if hp:
        X *= 1 / (1 + (hp / np.maximum(f, 1)) ** 4)
    return np.fft.irfft(X, len(x)).astype(F32)


def env(n, a, r):
    e = np.ones(n, F32)
    na, nr = int(a * SR), int(r * SR)
    if na:
        e[:na] = np.linspace(0, 1, na) ** 1.5
    if nr:
        e[-nr:] *= np.linspace(1, 0, nr) ** 1.5
    return e


def add(buf, x, at, g=1.0):
    """buf: (2, N); x: (2, n) or (n,)"""
    if x.ndim == 1:
        x = np.stack([x, x])
    i = int(at * SR)
    if i >= buf.shape[1] or i + x.shape[1] <= 0:
        return
    s = max(0, -i)
    i = max(0, i)
    j = min(buf.shape[1], i + x.shape[1] - s)
    buf[:, i:j] += x[:, s: s + j - i] * g


_c = {}


def cached(key, fn):
    if key not in _c:
        _c[key] = fn()
    return _c[key]


def saw(freq, dur, det, harm=14, roll=1.25):
    n = int(dur * SR)
    t = np.arange(n) / SR
    out = np.zeros(n)
    for h in range(1, harm + 1):
        if freq * h > 7000:
            break
        out += np.sin(2 * np.pi * freq * (1 + det) * h * t + rng.uniform(0, 6.28)) / h ** roll
    return out


def pad(ch):
    def mk():
        L = sum(saw(mtof(m), SPAN + 2.5, -0.0035) + 0.7 * saw(mtof(m), SPAN + 2.5, 0.002) for m in ch)
        R = sum(saw(mtof(m), SPAN + 2.5, 0.0035) + 0.7 * saw(mtof(m), SPAN + 2.5, -0.0015) for m in ch)
        e = env(len(L), 1.8, 2.4)
        return np.stack([lp(L, 1100, 90) * e, lp(R, 1100, 90) * e])
    return cached(("pad",) + tuple(ch), mk)


def kalimba(m):
    def mk():
        n = int(1.8 * SR)
        t = np.arange(n) / SR
        f = mtof(m)
        x = np.sin(2 * np.pi * f * t) * np.exp(-t * 3.2) + 0.28 * np.sin(2 * np.pi * f * 4.02 * t) * np.exp(-t * 11) + 0.1 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 6)
        x *= np.minimum(1, t / 0.004)
        return lp(x.astype(F32), 4200)
    return cached(("k", m), mk)


def sub(m, dur):
    def mk():
        n = int(dur * SR)
        t = np.arange(n) / SR
        x = np.sin(2 * np.pi * mtof(m) * t) + 0.25 * np.sin(2 * np.pi * mtof(m) * 2 * t)
        return (x * np.minimum(1, t / 0.03) * np.exp(-t * 2.2)).astype(F32)
    return cached(("s", m, dur), mk)


def heart():
    def mk():
        n = int(0.5 * SR)
        t = np.arange(n) / SR
        f = 48 + 60 * np.exp(-t * 30)
        return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)).astype(F32)
    return cached("h", mk)


def shaker():
    def mk():
        n = int(0.09 * SR)
        t = np.arange(n) / SR
        return lp(rng.normal(0, 1, n).astype(F32), 9000, 4500) * np.exp(-t * 60).astype(F32)
    return cached("sh", mk)


# chord sets (MIDI): A minor family, modal and calm
TENSE = [[45, 57, 60, 64], [41, 57, 60, 65], [43, 55, 59, 62], [40, 56, 59, 64]]      # Am F G E
CURIOUS = [[45, 57, 60, 64, 71], [41, 57, 60, 64], [48, 55, 60, 64], [43, 55, 59, 62]]  # Am(add9) Fmaj7 C G
MYSTERY = [[45, 57, 60, 64], [46, 58, 62, 65], [45, 57, 60, 64], [43, 55, 58, 62]]    # Am Bb Am Gm (phrygian colour)
THINK = [[41, 57, 60, 64], [43, 55, 59, 62], [45, 57, 60, 64], [45, 57, 60, 64, 67]]  # Fmaj7 G Am Am7
WARM = [[41, 57, 60, 65], [48, 55, 60, 64], [43, 55, 59, 62], [45, 57, 60, 64]]       # F C G Am
# block: (first section, chords, pad gain, arp gain, arp density, sub gain, heartbeat, shaker)
BLOCKS = [(0, TENSE, 1.0, 0.55, 2, 0.9, 1, 0), (4, CURIOUS, 0.9, 0.8, 2, 0.8, 0, 1), (13, MYSTERY, 1.0, 0.6, 1, 0.9, 1, 0),
          (27, THINK, 0.9, 0.7, 1, 0.7, 0, 0), (35, WARM, 0.95, 0.85, 2, 0.8, 0, 1)]
SEC = {s["sec"]: s for s in W["secs"]}
starts = [SEC[b[0]]["s"] for b in BLOCKS] + [DUR]
music = np.zeros((2, N), F32)
ARP = [0, 2, 1, 3, 2, 1, 3, 2]  # index into chord tones above the root

for bi, (k0, chords, pg, ag, dens, sg, hb, sh) in enumerate(BLOCKS):
    a, b = starts[bi], starts[bi + 1]
    a0, L = max(0.0, a - 2.0), (b - max(0.0, a - 2.0)) + 4.0
    n = int(L * SR)
    seg = np.zeros((2, n), F32)
    x, i = 0.0, 0
    while x < L:
        ch = chords[i % len(chords)]
        add(seg, pad(ch), x, 0.05 * pg)
        # sub pulse on the root, once per beat, octave below
        for q in range(8):
            add(seg, sub(ch[0] - 12 if ch[0] > 40 else ch[0], BEAT * 0.95), x + q * BEAT, 0.16 * sg * (1.0 if q % 2 == 0 else 0.6))
        # kalimba arpeggio, panned left/right alternately
        steps = 16 if dens == 2 else 8
        for q in range(steps):
            tones = ch[1:]
            m = tones[ARP[q % 8] % len(tones)] + 12
            pan = 0.35 if q % 2 else -0.35
            note = kalimba(m)
            st = np.stack([note * (1 - pan), note * (1 + pan)]) * 0.5
            add(seg, st, x + q * (8 * BEAT / steps), 0.06 * ag * (1.0 if q % 4 == 0 else 0.7))
        if hb:  # muffled heartbeat: two soft thumps per bar
            for q in (0, 4):
                add(seg, heart(), x + q * BEAT, 0.22)
                add(seg, heart(), x + q * BEAT + 0.28, 0.13)
        if sh:
            for q in range(16):
                add(seg, shaker(), x + q * BEAT / 2, 0.012 * (1.0 if q % 2 else 0.55))
        x += SPAN
        i += 1
    e = env(n, 4.0 if bi else 2.5, 4.0)
    add(music, seg * e, a0)

# gentle overall shape: fade in, long fade out under the outro's black frame
fade = np.ones(N, F32)
fade[: int(1.5 * SR)] = np.linspace(0, 1, int(1.5 * SR))
fade[-int(4.0 * SR):] = np.linspace(1, 0, int(4.0 * SR)) ** 1.3
music *= fade

os.makedirs(os.path.join(HERE, "out", "hist05"), exist_ok=True)
raw = os.path.join(HERE, "out", "hist05", "music_raw.wav")
pk = np.abs(music).max() + 1e-9
inter = (np.clip(music.T / pk * 0.9, -1, 1) * 32767).astype(np.int16)
with wave.open(raw, "w") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes(inter.tobytes())
dst = os.path.join(HERE, "out", "hist05", "music.wav")
subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-i", raw, "-af", f"highpass=f=35,equalizer=f=650:t=o:w=1.6:g=-4,equalizer=f=2500:t=o:w=1.2:g=-2,loudnorm=I={LUFS}:TP=-2:LRA=11", "-ar", "44100", "-y", dst], check=True)
os.remove(raw)
print("music", dst, f"{DUR:.1f}s", f"{LUFS} LUFS")
