# Субтитры из таймингов слов ElevenLabs: python3 srt.py → out/subs_kk.srt
import json, os, re
D = os.path.dirname(os.path.abspath(__file__))
tl = json.load(open(f'{D}/out/timeline.json'))
words = []
for s in tl['sections']:
    for w in json.load(open(f"{D}/voice/sec_{s['i']:02d}.json"))['words']:
        if w.get('type', 'word') != 'word' or re.fullmatch(r'\[.*\]', w['text'].strip()): continue
        words.append([w['text'].strip(), s['off'] + w['start'], s['off'] + w['end']])
cues, cur = [], []
def flush():
    if cur: cues.append([cur[0][1], cur[-1][2], ' '.join(x[0] for x in cur)])
    cur.clear()
for i, w in enumerate(words):
    if cur:
        txt = ' '.join(x[0] for x in cur)
        gap = w[1] - cur[-1][2]
        end_sent = re.search(r'[.!?…]»?$', cur[-1][0]) is not None
        rest = ''
        for x in words[i:]:
            rest += ' ' + x[0]
            if re.search(r'[.!?…]»?$', x[0]): break
        fits = len(txt) + len(rest) <= 46
        soft = (re.search(r'[,:;—]$', cur[-1][0]) is not None) and not fits
        if gap > 0.6 or end_sent or (len(txt) + 1 + len(w[0]) > 42 and not (re.search(r'[.!?…]»?$', w[0]) and len(txt) + 1 + len(w[0]) <= 52)) or w[2] - cur[0][1] > 3.6 or (soft and len(txt) > 22):
            flush()
    cur.append(w)
flush()
def ts(x):
    ms = int(round(x * 1000)); return f'{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}'
out = []
for k, (a, b, txt) in enumerate(cues):
    nb = cues[k + 1][0] if k + 1 < len(cues) else b + 1
    b = min(max(b + 0.25, a + 0.9), nb - 0.04)
    out.append(f'{k + 1}\n{ts(a)} --> {ts(b)}\n{txt}\n')
open(f'{D}/out/subs_kk.srt', 'w').write('\n'.join(out))
print(len(cues), 'cues, max len', max(len(c[2]) for c in cues))
