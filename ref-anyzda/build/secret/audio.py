# Звук эпизода: голос (ElevenLabs, по секциям) + своя процедурная музыка (2 кью) + процедурные SFX.
# Никакой чужой музыки: всё синтезируется здесь. python3 audio.py → out/mix.wav
import json, subprocess, os
import numpy as np
D = os.path.dirname(os.path.abspath(__file__))
SR = 48000
tl = json.load(open(f'{D}/out/timeline.json'))
N = int(tl['duration'] * SR) + SR
rng = np.random.default_rng(7)

def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768

def put(buf, x, t, g=1.0):
    i = int(t * SR); j = min(len(buf), i + len(x))
    if j > i: buf[i:j] += x[:j - i] * g

# ---------- голос ----------
voice = np.zeros(N, np.float32)
for s in tl['sections']:
    put(voice, load(f"{D}/voice/sec_{s['i']:02d}.mp3"), s['off'])

# ---------- музыка ----------
BPM = 100; beat = 60 / BPM; bar = 4 * beat
t_all = np.arange(N) / SR
def midi(n): return 440 * 2 ** ((n - 69) / 12)
def env_exp(n, tau): return np.exp(-np.arange(n) / SR / tau).astype(np.float32)
def lp(x, a):  # однополюсный ФНЧ
    y = np.empty_like(x); acc = 0.0
    # векторно через lfilter-эквивалент
    from scipy.signal import lfilter
    return lfilter([1 - a], [1, -a], x).astype(np.float32)

light = np.zeros(N, np.float32); tense = np.zeros(N, np.float32); drums = np.zeros(N, np.float32)
prog = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]  # Am F C G
nbars = int(tl['duration'] / bar) + 2
# пэд
for b in range(nbars):
    ch = prog[b % 4]; n0 = int(b * bar * SR); n1 = min(N, int((b + 1) * bar * SR))
    if n0 >= N: break
    tt = np.arange(n1 - n0) / SR
    a = np.minimum(1, tt / 0.4) * np.minimum(1, (bar - tt) / 0.3)
    sig = np.zeros_like(tt)
    for n in ch:
        f = midi(n)
        for h, g in ((1, 1), (2, 0.35), (3, 0.15)):
            sig += g * np.sin(2 * np.pi * f * h * tt + h) * (1 + 0.003 * np.sin(2 * np.pi * 0.3 * tt))
    light[n0:n1] += (0.05 * a * sig).astype(np.float32)
    # бас
    for k in (0, 2):
        i0 = n0 + int(k * beat * SR); L = int(beat * 1.6 * SR)
        if i0 + L < N:
            tb = np.arange(L) / SR
            light[i0:i0 + L] += (0.16 * np.sin(2 * np.pi * midi(ch[0] - 24) * tb) * env_exp(L, 0.5)).astype(np.float32)
    # пиццикато-арпеджио восьмыми
    arp = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 12, ch[0] + 24, ch[2] + 12, ch[1] + 12, ch[2] + 12]
    for k, n in enumerate(arp):
        i0 = n0 + int(k * beat / 2 * SR); L = int(0.35 * SR)
        if i0 + L < N:
            tp = np.arange(L) / SR; f = midi(n)
            light[i0:i0 + L] += (0.07 * (np.sin(2 * np.pi * f * tp) + 0.3 * np.sin(4 * np.pi * f * tp)) * env_exp(L, 0.09)).astype(np.float32)
    # ударные: мягкая бочка 1/3, шейкер на офбитах
    for k in range(4):
        i0 = n0 + int(k * beat * SR)
        if k in (0, 2) and i0 + 9000 < N:
            tk = np.arange(9000) / SR; f = 110 * np.exp(-tk * 30) + 45
            drums[i0:i0 + 9000] += (0.35 * np.sin(2 * np.pi * np.cumsum(f) / SR) * env_exp(9000, 0.08)).astype(np.float32)
        j0 = i0 + int(beat / 2 * SR)
        if j0 + 3000 < N:
            drums[j0:j0 + 3000] += (0.05 * rng.standard_normal(3000) * env_exp(3000, 0.015)).astype(np.float32)
light = lp(light, 0.55)
# напряжённый кью: педаль D, пульс 16-ми, тиканье, высокий тремоло
L16 = beat / 4
for k in range(int(tl['duration'] / L16) + 1):
    i0 = int(k * L16 * SR); L = int(L16 * SR)
    if i0 + L >= N: break
    tp = np.arange(L) / SR; acc = 1.0 if k % 4 == 0 else 0.55
    tense[i0:i0 + L] += (0.12 * acc * np.sign(np.sin(2 * np.pi * midi(38) * tp)) * env_exp(L, 0.06)).astype(np.float32)
    if k % 2 == 0 and i0 + 600 < N: tense[i0:i0 + 600] += (0.05 * rng.standard_normal(600) * env_exp(600, 0.003)).astype(np.float32)
tense = lp(tense, 0.85)
hi = 0.025 * np.sin(2 * np.pi * midi(74) * t_all) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * t_all)) + 0.02 * np.sin(2 * np.pi * midi(77) * t_all)
tense += hi.astype(np.float32)
for b in range(0, nbars, 2):  # низкий удар раз в 2 такта
    i0 = int(b * bar * SR); L = int(1.5 * SR)
    if i0 + L < N:
        tb = np.arange(L) / SR; tense[i0:i0 + L] += (0.3 * np.sin(2 * np.pi * 50 * tb * (1 - 0.2 * tb)) * env_exp(L, 0.4)).astype(np.float32)

# микширование кью по секциям: 'L' светлый с ударными, 'W' тёплый без ударных, 'T' напряжённый
mood = {0: 'L', 1: 'L', 2: 'T', 3: 'L', 4: 'L', 5: 'L', 6: 'W', 7: 'L', 8: 'W', 9: 'T', 10: 'T', 11: 'T', 12: 'L', 13: 'W',
        14: 'W', 15: 'T', 16: 'T', 17: 'L', 18: 'L', 19: 'W', 20: 'T', 21: 'L'}
gL = np.zeros(N, np.float32); gT = np.zeros(N, np.float32); gD = np.zeros(N, np.float32)
secs = tl['sections']
for k, s in enumerate(secs):
    a = int(max(0, s['off'] - 0.3) * SR); b = int((secs[k + 1]['off'] - 0.3) * SR) if k + 1 < len(secs) else N
    m = mood[s['i']]
    gL[a:b] = 1 if m in 'LW' else 0; gD[a:b] = 1 if m == 'L' else 0; gT[a:b] = 1 if m == 'T' else 0
sm = lambda g: lp(g, 0.99995)  # плавные кроссфейды ~0.4 с
music = light * sm(gL) + drums * sm(gD) * 0.8 + tense * sm(gT)

# ---------- SFX ----------
sfx = np.zeros(N, np.float32)
def pop():
    L = int(0.12 * SR); tp = np.arange(L) / SR; f = 500 + 1400 * tp / 0.12
    return (0.35 * np.sin(2 * np.pi * np.cumsum(f) / SR) * env_exp(L, 0.04)).astype(np.float32)
def whoosh(d=0.35):
    L = int(d * SR); x = rng.standard_normal(L).astype(np.float32); x = lp(x, 0.9)
    e = np.sin(np.pi * np.arange(L) / L) ** 2; return (0.5 * x * e).astype(np.float32)
def click():
    L = 900; return (0.25 * rng.standard_normal(L) * env_exp(L, 0.004)).astype(np.float32)
def ding():
    L = int(0.8 * SR); tp = np.arange(L) / SR
    return (0.18 * (np.sin(2 * np.pi * 1318 * tp) + 0.6 * np.sin(2 * np.pi * 1760 * tp)) * env_exp(L, 0.25)).astype(np.float32)
def buzz():
    L = int(0.7 * SR); tp = np.arange(L) / SR; gate = ((tp % 0.35) < 0.22).astype(np.float32)
    return (0.25 * np.sign(np.sin(2 * np.pi * 160 * tp)) * gate).astype(np.float32) * 0.6
def cash():
    L = int(0.9 * SR); tp = np.arange(L) / SR
    x = 0.2 * np.sin(2 * np.pi * 2093 * tp) * env_exp(L, 0.3) + 0.15 * np.sin(2 * np.pi * 2637 * tp) * env_exp(L, 0.2)
    x[:int(0.05 * SR)] += 0.3 * rng.standard_normal(int(0.05 * SR)) * env_exp(int(0.05 * SR), 0.01)
    return x.astype(np.float32)
def knock():
    L = int(0.25 * SR); tp = np.arange(L) / SR
    return (0.6 * np.sin(2 * np.pi * 180 * tp) * env_exp(L, 0.03) + 0.2 * rng.standard_normal(L) * env_exp(L, 0.01)).astype(np.float32)
def boom():
    L = int(1.6 * SR); tp = np.arange(L) / SR
    return (0.6 * np.sin(2 * np.pi * (60 - 20 * tp) * tp) * env_exp(L, 0.5)).astype(np.float32)

P, WH, CL, DI, BZ, CA, KN, BO = pop(), whoosh(), click(), ding(), buzz(), cash(), knock(), boom()
for sh in tl['shots']:
    t0, t1 = sh['t0'], sh['t1']
    if sh['pop']: put(sfx, P, t0 + 0.12)
    sc = sh['scene']
    if sc == 'title' and sh['runIdx'] == 0: put(sfx, WH, t0 + 8 / 24 - 0.2)
    if sc == 'black':
        txt = sh['args'][0]; cps = max(16, len(txt) / max(0.5, (t1 - t0) * 0.75)); n = len(txt)
        for k in range(n):
            if txt[k] != ' ': put(sfx, CL, t0 + 0.1 + k / cps, 0.6 + 0.4 * rng.random())
    if sc == 'phone':
        put(sfx, BZ if ('БЕЛГІСІЗ' in sh['args'][0] or 'діріл' in sh['text']) else DI, t0 + 0.08)
    if sc == 'num' and any(c in sh['args'][0] for c in '$₸'): put(sfx, CA, t0 + 0.05)
    if sc == 'num' and 'САТЫЛДЫ' in sh['args'][0]: [put(sfx, KN, t0 + 0.05 + k * 0.28) for k in range(3)]
    if sc in ('timer', 'notice', 'endcard') and sh['runIdx'] == 0: put(sfx, WH, t0)
    if sc == 'hero' and sh['chars'] and sh['chars'][0][1] == 'shock': put(sfx, BO, t0, 0.7)
    if sc == 'chart': put(sfx, WH, t0, 0.6)

# ---------- сведение ----------
def rms(x): return float(np.sqrt(np.mean(x[np.abs(x) > 1e-4] ** 2) + 1e-12))
vr = rms(voice)
# дакинг: огибающая голоса
venv = lp(np.abs(voice), 0.9995); venv = np.minimum(1, venv / (np.percentile(venv[venv > 1e-4], 60) + 1e-9))
music *= (vr / rms(music)) * 10 ** (-19 / 20)         # музыка ≈ −19 дБ под голосом
music *= (1 - 0.45 * venv)                              # + ещё ≈ −5 дБ во время речи
sfx *= (vr / (rms(sfx) + 1e-9)) * 10 ** (-12 / 20)
mix = voice + music + sfx
# начало и конец
fade = np.ones(N, np.float32); fo = int(1.5 * SR); end = int(tl['duration'] * SR)
fade[end - fo:end] = np.linspace(1, 0, fo); fade[end:] = 0
mix *= fade
mix /= max(1e-9, np.abs(mix).max()) / 0.9
st = np.stack([mix, mix], 1)
import wave
with wave.open(f'{D}/out/mix_raw.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st[:end] * 32767).astype(np.int16).tobytes())
print('ok', end / SR)
