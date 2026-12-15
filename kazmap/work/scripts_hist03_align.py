"""Word timings for a TTS chunk without a paid transcription: detected pauses are matched (monotonic DP) to the
punctuation gaps of the known text, then words are spread by length inside each speech run. Good to ~0.2 s."""
import json, re, subprocess, sys
def pauses(mp3, db=-38, d=0.11):
    out = subprocess.run(["ffmpeg", "-nostdin", "-i", mp3, "-af", f"silencedetect=noise={db}dB:d={d}", "-f", "null", "-"], capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", out)]; en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", out)]
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp3], capture_output=True, text=True).stdout)
    if len(en) < len(st): en.append(dur)
    return list(zip(st, en)), dur
def align(text, mp3):
    words = text.split()
    P, dur = pauses(mp3)
    lead = P[0][1] if P and P[0][0] < 0.05 else 0.0
    tail = P[-1][0] if P and P[-1][1] > dur - 0.05 else dur
    mid = [p for p in P if p[0] > lead + 0.05 and p[1] < tail - 0.05]
    wt = [len(re.sub(r"[^\w]", "", w)) + 1.2 for w in words]
    prior = [1.0 if re.search(r"[.?!]$", w) else 0.75 if re.search(r"[,:;]$", w) else 0.6 if i + 1 < len(words) and words[i + 1] in ("—", "-") else 0.04 for i, w in enumerate(words)]
    n, m = len(words) - 1, len(mid)  # gaps 0..n-1 (after word i)
    T = (tail - lead) - sum(e - s for s, e in mid); W = sum(wt)
    cum = [sum(wt[: i + 1]) / W * T for i in range(n)]
    act, acc = [], 0.0
    for s, e in mid: act.append(s - lead - acc); acc += e - s
    INF = 1e9
    # dp[j][i]: best cost having placed first j pauses, last at gap < i
    dp = [[INF] * (n + 1) for _ in range(m + 1)]; bk = [[None] * (n + 1) for _ in range(m + 1)]
    for i in range(n + 1): dp[0][i] = sum(0.35 * prior[k] for k in range(i))
    for j in range(1, m + 1):
        for i in range(1, n + 1):
            best, arg = dp[j][i - 1] + 0.35 * prior[i - 1], ("skipgap", i - 1)  # gap i-1 has no pause
            c = dp[j - 1][i - 1] + abs(cum[i - 1] - act[j - 1]) * 1.6 - 0.9 * prior[i - 1]  # pause j-1 at gap i-1
            if c < best: best, arg = c, ("use", i - 1)
            c2 = dp[j - 1][i] + 1.2  # spurious pause
            if c2 < best: best, arg = c2, ("drop", i)
            dp[j][i], bk[j][i] = best, arg
    gapP = {}
    j, i = m, n
    while j > 0 and i >= 0:
        a = bk[j][i]
        if a is None: break
        if a[0] == "use": gapP[a[1]] = mid[j - 1]; j -= 1; i -= 1
        elif a[0] == "skipgap": i -= 1
        else: j -= 1
    # speech runs
    out, s0, i0 = [], lead, 0
    bounds = sorted(gapP.items()) + [(n, (tail, tail))]
    for g, (ps, pe) in bounds:
        ws = list(range(i0, g + 1)); tot = sum(wt[k] for k in ws); t = s0; span = ps - s0
        for k in ws:
            d = span * wt[k] / tot
            out.append({"text": words[k], "type": "word", "start": round(t + 0.02, 3), "end": round(t + d - 0.03, 3)}); t += d
        s0, i0 = pe, g + 1
    return {"words": out, "approx": True, "pauses_used": len(gapP), "pauses_found": m}
if __name__ == "__main__":
    chunks = json.load(open(sys.argv[1])); base = sys.argv[2]
    for k in sys.argv[3:]:
        r = align(chunks[str(int(k))], f"{base}/raw/R{int(k):02d}.mp3")
        json.dump(r, open(f"{base}/tr/R{int(k):02d}{'.test' if k.startswith('t') else ''}.json", "w"), ensure_ascii=False)
        print(k, len(r["words"]), r["pauses_used"], "/", r["pauses_found"])
