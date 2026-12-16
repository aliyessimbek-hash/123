"""Oil/China episode (no narration from us): the author reads materials/hist05/script.txt on camera in exactly 22:41.
We estimate when each word is spoken (syllable-proportional with punctuation pauses, scaled to the real length),
so the engine's cues land near the author's words. Output: src/hist5/data/words.json in the engine's format."""
import json, re, os
HERE = os.path.dirname(os.path.abspath(__file__))
TOTAL = 22 * 60 + 41
LEAD, TAIL = 0.8, 1.6
V = set("аәеиоөуұүыіэюяёaeiouy")
def syl(w):
    d = re.sub(r"[^\d]", "", w)
    if d:  # spoken number, roughly two syllables per digit, "миллион"-style words are separate tokens
        return max(2, int(len(d) * 2.1))
    n = sum(1 for c in w.lower() if c in V)
    return max(1, n)
txt = open(f"{HERE}/materials/hist05/script.txt").read()
secs = []
for block in re.split(r"^## ", txt, flags=re.M)[1:]:
    k, body = block.split("\n", 1)
    paras = [p.strip() for p in body.strip().split("\n") if p.strip()]
    secs.append((int(k), paras))
units = []  # (sec, word, syllables, pause_after)
for k, paras in secs:
    for pi, p in enumerate(paras):
        ws = p.split()
        for wi, w in enumerate(ws):
            pause = 0.0
            if re.search(r"[.!?…»]$", w) and re.search(r"[.!?…]", w[-2:]): pause = 0.42
            elif re.search(r"[,:;]$", w) or w in ("—", "–"): pause = 0.16
            if wi == len(ws) - 1: pause = max(pause, 0.7)
            if wi == len(ws) - 1 and pi == len(paras) - 1: pause = 0.95
            units.append([k, w, syl(w) if w not in ("—", "–") else 0, pause])
S = sum(u[2] for u in units); P = sum(u[3] for u in units)
rate = (TOTAL - LEAD - TAIL - P) / S
print(f"words {len(units)} syllables {S} pauses {P:.1f}s → {1/rate:.2f} syl/s")
t = LEAD; out = {}
for k, w, s, p in units:
    d = s * rate
    if w in ("—", "–"): t += p; continue
    out.setdefault(k, []).append([w, round(t, 3), round(t + d, 3)])
    t += d + p
ks = sorted(out)
res = []
for i, k in enumerate(ks):
    s0 = 0.0 if i == 0 else round((out[ks[i - 1]][-1][2] + out[k][0][1]) / 2, 3)
    e0 = TOTAL if i == len(ks) - 1 else round((out[k][-1][2] + out[ks[i + 1]][0][1]) / 2, 3)
    # sections start on a frame boundary
    s0 = round(s0 * 30) / 30; e0 = round(e0 * 30) / 30
    res.append({"sec": k, "s": s0, "e": e0, "words": out[k]})
json.dump({"dur": TOTAL, "secs": res}, open(f"{HERE}/src/hist5/data/words.json", "w"), ensure_ascii=False)
for r in res: print(r["sec"], f'{int(r["s"]//60)}:{r["s"]%60:04.1f}', round(r["e"] - r["s"], 1), len(r["words"]))
