# Таймлайн: озвучка по секциям → время каждого шота.  python3 timeline.py <build_dir>
# Теги шота: scene.frame  код[:эмоция][/поза][@наряд]  "арг"  !поп  ~sfx  флаги
import json, re, shlex, subprocess, os, sys, difflib
import numpy as np
D = os.path.abspath(sys.argv[1])
shots = json.load(open(f'{D}/shots.json')); secs = json.load(open(f'{D}/sections.json'))
EP = json.load(open(f'{D}/ep.json')) if os.path.exists(f'{D}/ep.json') else {}
SR = 48000
GAPD = EP.get('gap_default', 0.45); GAP = {}
for i, s in enumerate(secs):
    if s.get('gap') is not None: GAP[i] = s['gap']
GAP.update({int(k): v for k, v in EP.get('gap', {}).items()})
LEAD = EP.get('lead', 0.35); TAIL = EP.get('tail', 4.5)
OVR = {int(k): v for k, v in EP.get('ovr', {}).items()}
FLAGS = {'shake', 'flash', 'night', 'bandage', 'dirty', 'couch', 'throw', 'crack', 'rocket'} | set(EP.get('flags', []))
UI_SCENES = {'title', 'black', 'num', 'phone', 'laptop', 'chart', 'news', 'notice', 'timer', 'endcard', 'rocket', 'space',
             'globe', 'retro', 'icons', 'car', 'date', 'count', 'house', 'grid', 'hero'} | set(EP.get('ui_scenes', []))
CHARS = EP.get('chars', 'hgndaezstkbrv')

def load(i):
    p = f'{D}/voice/sec_{i:02d}.mp3'
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768

def parse(tag):
    toks = shlex.split(tag)
    sc, _, fr = toks[0].partition('.')
    d = dict(scene=sc, fr=fr or 'w', chars=[], args=[], pop=None, flags=[], sfx=[])
    if d['fr'] == 'night': d['fr'] = 'w'; d['flags'].append('night')
    for tk in toks[1:]:
        if tk.startswith('!'): d['pop'] = tk[1:]
        elif tk.startswith('~'): d['sfx'].append(tk[1:])
        elif tk in FLAGS: d['flags'].append(tk)
        elif re.fullmatch(r'[' + CHARS + r'](:\w+)?(/\w+)?(@\w+)?', tk):
            m = re.fullmatch(r'([a-z])(?::(\w+))?(?:/(\w+))?(?:@(\w+))?', tk)
            d['chars'].append([m.group(1), m.group(2) or 'neutral', m.group(3) or '', m.group(4) or ''])
        else: d['args'].append(tk)
    return d

SAY = EP.get('say', {})
def say_tok(tk):
    m = re.fullmatch(r'([«"(]*)(.*?)([»"),.:;!?…]*)', tk.replace('*', ''))
    return m.group(1) + SAY.get(m.group(2), m.group(2)) + m.group(3)
nz = lambda w: re.sub(r'[^\w]', '', w.lower())
out = []; secinfo = []; t = LEAD
for i, sec in enumerate(secs):
    x = load(i); dur = len(x) / SR
    w = json.load(open(f'{D}/voice/sec_{i:02d}.json')).get('words') or []
    words = [q for q in w if not re.fullmatch(r'\[.*\]', q['text'])]
    toks = sec['text'].split(); idxs = sec['shots']
    # выравнивание токенов сценария на слова ElevenLabs (difflib, на случай расхождений)
    A = []; AO = []
    for kk, q in enumerate(toks):
        for sp in say_tok(q).split(): A.append(nz(sp)); AO.append(kk)
    B = [nz(q['text']) for q in words]
    tmap = {}
    for blk in difflib.SequenceMatcher(None, A, B, autojunk=False).get_matching_blocks():
        for q in range(blk.size):
            o = AO[blk.a + q]; ws, we = words[blk.b + q]['start'], words[blk.b + q]['end']
            tmap[o] = (min(ws, tmap[o][0]), max(we, tmap[o][1])) if o in tmap else (ws, we)
    keys = sorted(tmap)
    def at(k):
        if k in tmap: return tmap[k][0]
        lo = max([q for q in keys if q < k], default=None); hi = min([q for q in keys if q > k], default=None)
        if lo is None: return tmap[hi][0] if hi is not None else 0
        if hi is None: return tmap[lo][1]
        return tmap[lo][0] + (tmap[hi][0] - tmap[lo][0]) * (k - lo) / (hi - lo)
    starts = []; k = 0; wk = []
    for j in idxs:
        n = len(shots[j]['text'].split()); starts.append(at(k)); wk.append(list(range(k, k + n))); k += n
    mode = f'words {len(tmap)}/{len(toks)}'
    if i in OVR: starts = list(OVR[i]); mode = 'ovr'
    starts[0] = 0
    for q in range(1, len(starts)): starts[q] = max(starts[q], starts[q - 1] + 0.5)
    for q, j in enumerate(idxs):
        d = parse(shots[j]['tag']); t0 = round(t + starts[q] - (0.08 if q else 0.12), 3)
        d.update(i=j, sec=i, text=shots[j]['text'], t0=t0, badge=sec.get('badge'))
        d['w'] = [[round(t + at(kk) - t0, 3), toks[kk]] for kk in wk[q]]
        d['vend'] = round(t + (tmap[wk[q][-1]][1] if wk[q][-1] in tmap else at(wk[q][-1]) + 0.3) - t0, 3)
        out.append(d)
    secinfo.append(dict(i=i, off=round(t, 3), dur=round(dur, 3), mode=mode))
    t += dur + GAP.get(i, GAPD)
duration = round(t - GAP.get(len(secs) - 1, GAPD) + TAIL, 3)
out[0]['t0'] = 0
for k, d in enumerate(out): d['t1'] = out[k + 1]['t0'] if k + 1 < len(out) else duration
prev = 'room'
for k, d in enumerate(out):
    same = k > 0 and out[k - 1]['scene'] == d['scene'] and out[k - 1]['scene'] in ('title', 'endcard', 'chart')
    d['run0'] = out[k - 1]['run0'] if same else d['t0']; d['runIdx'] = out[k - 1]['runIdx'] + 1 if same else 0
    d['prevLoc'] = prev
    if d['scene'] not in UI_SCENES: prev = d['scene']
# фон для крупных планов: ближайшая локация в той же секции (сначала назад, потом вперёд)
SKIPLOC = UI_SCENES | {'hero'}
for k, d in enumerate(out):
    if d['scene'] != 'hero': continue
    loc = None
    for rng in (range(k - 1, -1, -1), range(k + 1, len(out))):
        for j in rng:
            if out[j]['sec'] != d['sec']: break
            if out[j]['scene'] not in SKIPLOC: loc = out[j]['scene']; break
        if loc: break
    d['bgLoc'] = loc
tl = dict(duration=duration, shots=out, sections=secinfo, cfg=EP.get('cfg', {}))
json.dump(tl, open(f'{D}/out/timeline.json', 'w'), ensure_ascii=False, indent=0)
open(f'{D}/out/tl.js', 'w').write('window.TL=' + json.dumps(tl, ensure_ascii=False) + ';\n')
print('duration', duration, 'shots', len(out))
for s in secinfo: print(s)
lens = [d['t1'] - d['t0'] for d in out]; print('mean shot', round(np.mean(lens), 2), 'min', round(min(lens), 2), 'max', round(max(lens), 2))
for d in out:
    if d['t1'] - d['t0'] < 1.0: print('SHORT', d['i'], round(d['t1'] - d['t0'], 2), d['scene'], d['text'][:40])
