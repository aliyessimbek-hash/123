"""KazMap №7: Kazakh subtitles from the ElevenLabs word timings (src/hist7/data/words.json) -> out/hist07/subs_kk.srt.
Cues: at most 2 lines of ~42 chars, at most 6 s, split after sentence punctuation."""
import json, re
W = json.load(open('src/hist7/data/words.json'))
words = [w for s in W['secs'] for w in s['words']]
def ts(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"
def lines(txt, n=42):
    if len(txt) <= n: return txt
    ws = txt.split(' '); best = None
    for i in range(1, len(ws)):
        a, b = ' '.join(ws[:i]), ' '.join(ws[i:])
        d = max(len(a), len(b)) + (30 if ws[i-1][-1:].isdigit() else 0)
        if best is None or d < best[0]: best = (d, a + '\n' + b)
    return best[1]
# --- spoken numbers -> digits (the voice script spells numbers out) ---
UN = {'бір':1,'екі':2,'үш':3,'төрт':4,'бес':5,'алты':6,'жеті':7,'сегіз':8,'тоғыз':9}
TE = {'он':10,'жиырма':20,'отыз':30,'қырық':40,'елу':50,'алпыс':60,'жетпіс':70,'сексен':80,'тоқсан':90}
BIG = {'жүз':100,'мың':1000,'миллион':1000000}
FORMS = {**{k: k for k in list(UN) + list(TE) + list(BIG)}, 'алт': 'алты', 'жет': 'жеті', 'қырқ': 'қырық', 'жиырмас': 'жиырма'}
ORD = r'(?:ыншы|інші|нші|ншы)'
CASE = r'(?:сында|сінде|ында|інде|сына|сіне|ына|іне|сын|сін|ын|ін|сы|сі|ы|і|нан|нен|дан|ден|тан|тен|ға|ге|қа|ке|да|де|та|те|дай|дей|тай|тей)'
RX = re.compile(r'^(' + '|'.join(sorted(FORMS, key=len, reverse=True)) + r')(' + ORD + r')?(' + CASE + r')?$')
MONTHS = ('қаңтар','ақпан','наурыз','сәуір','мамыр','маусым','шілде','тамыз','қыркүйек','қазан','қараша','желтоқсан')
NUMISH = ('даған', 'деген', 'неше')
def parse(tok):
    t = tok.lower().strip('«»",.!?:;—')
    if any(x in t for x in NUMISH): return None
    m = RX.match(t)
    if not m: return None
    st, o, c = m.group(1), m.group(2), m.group(3)
    if st in ('алт', 'жет', 'қырқ', 'жиырмас') and not o: return None
    if not o and c and st in ('он', 'бір', 'бес', 'жеті', 'алты', 'үш', 'екі', 'төрт'):  # оны, оның, бірі, бесті ... are not numbers here
        if c not in ('нан', 'нен', 'ға', 'ге', 'қа', 'ке', 'дан', 'ден', 'тан', 'тен'): return None
    return FORMS[st], (o or '') + (c or '')
def value(stems):
    total, cur = 0, 0
    for st in stems:
        if st in UN: cur += UN[st]
        elif st in TE: cur += TE[st]
        elif st == 'жүз': cur = (cur or 1) * 100
        else: total += (cur or 1) * BIG[st]; cur = 0
    return total + cur
def fmt(n):
    return f"{n:,}".replace(',', '\u00a0') if n >= 10000 else str(n)
def numerify(ws):
    out, i = [], 0
    while i < len(ws):
        j, stems, last = i, [], None
        while j < len(ws):
            p = parse(ws[j][0])
            if not p: break
            stems.append(p[0]); last = p[1]; j += 1
            if p[1]: break
        if not stems: out.append(ws[i]); i += 1; continue
        nxt = ws[j][0].lower() if j < len(ws) else ''
        ctx = nxt.startswith(('жыл','пайыз','сағат','минут')) or nxt.startswith(MONTHS)
        n = value(stems); ordn = bool(re.match(ORD, last or ''))
        prv = ws[i-1][0].lower() if i else ''
        if not (len(stems) >= 2 or n >= 10 or (ctx and ordn) or nxt.startswith(('пайыз', 'минут'))) or nxt.startswith('жақ') \
           or any(x in nxt for x in NUMISH) or any(x in prv for x in NUMISH):
            out.extend(ws[i:j]); i = j; continue
        tail = ws[j-1][0]; punct = ''.join(c for c in tail[::-1] if c in ',.!?:;»')[::-1]
        suf = last or ''
        if suf.startswith(('ыншы','інші','нші','ншы')):
            word = fmt(n) if ctx else fmt(n) + '-ші'
        elif suf: word = fmt(n) + '-' + suf
        else: word = fmt(n)
        out.append([word + punct, ws[i][1], ws[j-1][2]]); i = j
    return out
words = numerify(words)
cues, cur = [], []
def ends(x): return x[0].rstrip('»"').endswith(('.', '!', '?', ':', ';'))
for wi, w in enumerate(words):
    cur.append(w)
    txt = ' '.join(x[0] for x in cur)
    end_sent = w[0].rstrip('»"').endswith(('.', '!', '?', ':', ';'))
    if w[0][:1].isdigit() and not end_sent: continue  # never end a cue on a bare number (keep «6 қазанда» together)
    soon = any(ends(x) for x in words[wi + 1: wi + 3]) and len(txt) < 86  # don't leave a 1–2 word orphan before the full stop
    if end_sent or (len(txt) > 70 and not soon) or cur[-1][2] - cur[0][1] > 5.5 or (w[0].endswith(',') and len(txt) > 40):
        cues.append(cur); cur = []
if cur: cues.append(cur)
out = []
for i, c in enumerate(cues, 1):
    a = c[0][1]; b = c[-1][2]
    if i < len(cues): b = min(b + 0.25, cues[i][0][1] - 0.02)
    out.append(f"{i}\n{ts(a)} --> {ts(b)}\n{lines(' '.join(x[0] for x in c))}\n")
FIX = [('жарты 1\xa0000\xa0000-ға', 'жарты миллионға'), ('40\xa0000\xa0000 десятинадан', '40 миллион десятинадан')]
txt = '\n'.join(out)
for a, b in FIX: txt = txt.replace(a, b)
open('out/hist07/subs_kk.srt', 'w').write(txt)
print(len(cues), 'cues')
