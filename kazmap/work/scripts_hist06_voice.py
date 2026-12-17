"""KazMap Tarih №6 (Second World War) — global voice track + word timings per section.

One ElevenLabs take per section (materials/hist06/raw/R00..R28.mp3); word timings come with the take from ElevenLabs
(materials/hist06/tr/Rxx.json, checked word-for-word against the script: 0 differences apart from dashes).
Output: public/hist6/voice.wav (-16 LUFS), src/hist6/data/words.json {dur, secs:[{sec, s, e, words:[[w,s,e]]}]}
"""
import json, os, subprocess, sys, tempfile
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
MAT = os.path.join(HERE, "materials", "hist06")
SR = 16000

def trimmed(path):
    raw = subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    x = np.frombuffer(raw, dtype=np.float32)
    env = np.abs(x); thr = max(1e-3, np.percentile(env, 99) * 0.03)
    idx = np.where(env > thr)[0]
    a, b = max(0, idx[0] - int(0.04 * SR)), min(len(x), idx[-1] + int(0.12 * SR))
    return a / SR, b / SR

LEAD = 2.0      # map fades in before the first word
SEC_HEAD = 1.1  # camera travels to the new place
SEC_TAIL = 0.9
TAIL = 6.0      # end card
t = 0.0; secs = []; parts = []
N = int(sys.argv[1]) if len(sys.argv) > 1 else len([f for f in os.listdir(os.path.join(MAT, 'raw')) if f.startswith('R')])
TAIL = float(sys.argv[2]) if len(sys.argv) > 2 else TAIL
for i in range(N):
    cid = f"R{i:02d}"; p = os.path.join(MAT, "raw", cid + ".mp3")
    s0 = t; t += LEAD if i == 0 else SEC_HEAD
    a, b = trimmed(p)
    ws = [w for w in json.load(open(os.path.join(MAT, "tr", cid + ".json")))["words"] if w["type"] == "word" and w["text"] not in ("—", "–", "-")]
    words = [[w["text"], round(t + max(0, w["start"] - a), 3), round(t + max(0, w["end"] - a), 3)] for w in ws]
    parts.append((t, p, a, b)); t += b - a
    t += SEC_TAIL if i < N - 1 else TAIL
    secs.append({"sec": i, "s": round(s0, 3), "e": round(t, 3), "words": words})
    print(f"sec {i:2d} {s0:7.2f} → {t:7.2f} ({t - s0:5.1f}s)")
dur = round(t, 2)
json.dump({"dur": dur, "secs": secs}, open(os.path.join(HERE, "src", "hist6", "data", "words.json"), "w"), ensure_ascii=False, separators=(",", ":"))
print("total", dur, f"({dur / 60:.2f} min)")
inputs, fl = [], []
for k, (st, p, a, b) in enumerate(parts):
    inputs += ["-i", p]
    fl.append(f"[{k}:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,aresample=44100,adelay={int(st*1000)}|{int(st*1000)}[a{k}]")
fl.append("".join(f"[a{k}]" for k in range(len(parts))) + f"amix=inputs={len(parts)}:normalize=0,apad=whole_dur={dur},loudnorm=I=-16:TP=-2:LRA=7[o]")
dst = os.path.join(HERE, "public", "hist6", "voice.wav")
subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", *inputs, "-filter_complex", ";".join(fl), "-map", "[o]", "-ac", "1", "-ar", "44100", "-y", dst], check=True)
print("voice", dst)
