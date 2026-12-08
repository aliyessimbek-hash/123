# Сборка таймлайна: озвучка по секциям → время каждого шота. python3 timeline.py
import json, re, shlex, subprocess, os
import numpy as np
D = os.path.dirname(os.path.abspath(__file__))
shots = json.load(open(f'{D}/shots.json')); secs = json.load(open(f'{D}/sections.json'))
SR = 48000
GAP = {2: 0.9, 11: 0.6, 12: 0.5, 19: 0.8, 20: 1.1}   # пауза ПОСЛЕ секции i (по умолч. 0.45)
LEAD = 0.35; TAIL = 4.5

def load(i):
    p = f'{D}/voice/sec_{i:02d}.mp3'
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768

def onsets(x):
    hop = SR // 100; n = len(x) // hop
    rms = np.sqrt((x[:n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12); db = 20 * np.log10(rms)
    sp = db > max(-42, db.max() - 38)
    on = []; sil = 0
    for k in range(n):
        if not sp[k]: sil += 1
        else:
            if sil >= 12 or k == 0: on.append(k / 100)
            sil = 0
    return sp, on

def parse(tag):
    toks = shlex.split(tag)
    sc, _, fr = toks[0].partition('.')
    d = dict(scene=sc, fr=fr or 'w', chars=[], args=[], pop=None)
    for tk in toks[1:]:
        if tk.startswith('!'): d['pop'] = tk[1:]
        elif re.fullmatch(r'[hgndaezstk](:\w+)?', tk):
            c, _, e = tk.partition(':'); d['chars'].append([c, e or 'neutral'])
        else: d['args'].append(tk)
    return d

out = []; secinfo = []; t = LEAD; audio = []
for i, sec in enumerate(secs):
    x = load(i); dur = len(x) / SR
    jf = f'{D}/voice/sec_{i:02d}.json'
    words = None
    if os.path.exists(jf):
        w = json.load(open(jf)).get('words') or []
        w = [q for q in w if not re.fullmatch(r'\[.*\]', q['text'])]
        if w: words = w
    toks = sec['text'].split()
    idxs = sec['shots']; starts = []
    if words and len(words) == len(toks):
        k = 0
        for j in idxs:
            starts.append(words[k]['start']); k += len(shots[j]['text'].split())
        mode = 'words'
    else:
        sp, on = onsets(x); cum = np.cumsum(sp) / 100; tot = cum[-1]
        L = len(sec['text']); c = 0
        for j in idxs:
            f = c / L; target = np.searchsorted(cum, f * tot) / 100
            near = [o for o in on if abs(o - target) < 0.8]
            starts.append(min(near, key=lambda o: abs(o - target)) if near and c > 0 else (0 if c == 0 else target))
            c += len(shots[j]['text']) + 1
        mode = 'snap'
    starts[0] = 0
    for k in range(1, len(starts)): starts[k] = max(starts[k], starts[k - 1] + 0.5)
    for k, j in enumerate(idxs):
        d = parse(shots[j]['tag']); d.update(i=j, sec=i, text=shots[j]['text'], t0=round(t + starts[k] - (0.08 if k else 0.12), 3))
        out.append(d)
    secinfo.append(dict(i=i, off=round(t, 3), dur=round(dur, 3), mode=mode))
    audio.append((t, i))
    t += dur + GAP.get(i, 0.45)
duration = round(t - GAP.get(len(secs) - 1, 0.45) + TAIL, 3)
out[0]['t0'] = 0
for k, d in enumerate(out): d['t1'] = out[k + 1]['t0'] if k + 1 < len(out) else duration
# серии одинаковых сцен (для непрерывности анимаций)
for k, d in enumerate(out):
    same = k > 0 and out[k - 1]['scene'] == d['scene'] and out[k - 1]['scene'] in ('title', 'endcard', 'chart')
    d['run0'] = out[k - 1]['run0'] if same else d['t0']; d['runIdx'] = out[k - 1]['runIdx'] + 1 if same else 0
tl = dict(duration=duration, shots=out, sections=secinfo)
json.dump(tl, open(f'{D}/out/timeline.json', 'w'), ensure_ascii=False, indent=0)
open(f'{D}/out/tl.js', 'w').write('window.TL=' + json.dumps(tl, ensure_ascii=False) + ';\n')
print('duration', duration, 'shots', len(out))
for s in secinfo: print(s)
lens = [d['t1'] - d['t0'] for d in out]; print('mean shot', round(np.mean(lens), 2), 'min', round(min(lens), 2), 'max', round(max(lens), 2))
