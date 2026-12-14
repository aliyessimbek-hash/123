# Вертикальный Shorts (1080×1920) из кульминации на часовой башне: python3 short.py → out/short_tower.mp4
import json, os, re, subprocess
D = os.path.dirname(os.path.abspath(__file__)); O = f'{D}/out'
tl = json.load(open(f'{O}/timeline.json')); S = tl['shots']
fr = lambda x: round(x * 24) / 24
SEG = [(fr(S[221]['t0']), fr(S[221]['t1'])), (fr(S[226]['t0']), fr(S[239]['t1']))]   # угроза Джокера → башня, бомба, «ешқашан өлтірмейсің»
def pt(s):
    h, m, r = s.split(':'); sec, ms = r.split(','); return int(h) * 3600 + int(m) * 60 + int(sec) + int(ms) / 1000
cues = []
for blk in open(f'{O}/subs_kk.srt').read().strip().split('\n\n'):
    ln = blk.split('\n'); a, b = [pt(x) for x in ln[1].split(' --> ')]; cues.append((a, b, ' '.join(ln[2:])))
out, off = [], 0.0
for s0, s1 in SEG:
    for a, b, txt in cues:
        if b <= s0 or a >= s1: continue
        out.append((max(a, s0) - s0 + off, min(b, s1) - s0 + off, txt))
    off += s1 - s0
TOT = off
def at(x): return f'{int(x // 3600)}:{int(x // 60 % 60):02d}:{x % 60:05.2f}'
def wrap(t, n=24):
    w, ls, cur = t.split(), [], ''
    for x in w:
        if cur and len(cur) + 1 + len(x) > n: ls.append(cur); cur = x
        else: cur = (cur + ' ' + x).strip()
    ls.append(cur); return '\\N'.join(ls)
ass = ["[Script Info]", "ScriptType: v4.00+", "PlayResX: 1080", "PlayResY: 1920", "WrapStyle: 2", "",
       "[V4+ Styles]",
       "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
       "Style: Sub,Inter Display Black,72,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,1,0,0,0,100,100,0,0,1,7,3,8,60,60,1330,1",
       "Style: Top,Inter Display Black,88,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,1,0,0,0,100,100,0,0,1,9,4,8,40,40,250,1",
       "Style: Top2,Inter Display Black,124,&H003CE2FF,&H00FFFFFF,&H00000000,&H64000000,1,0,0,0,100,100,0,0,1,11,5,8,40,40,360,1",
       "Style: Cta,Inter Display Black,46,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,1,0,0,0,100,100,0,0,1,5,2,8,40,40,540,1", "",
       "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
ass.append(f"Dialogue: 0,{at(0)},{at(TOT)},Top,,0,0,0,,БЭТМЕННІҢ")
ass.append(f"Dialogue: 0,{at(0)},{at(TOT)},Top2,,0,0,0,,{{\\fad(0,0)}}1 ЕРЕЖЕСІ")
ass.append(f"Dialogue: 0,{at(0)},{at(TOT)},Cta,,0,0,0,,ТОЛЫҚ ВИДЕО — АРНАДА")
for a, b, txt in out:
    hl = re.sub(r'(\$?\d[\d ,.]*\d|\b\d\b)', r'{\\c&H3CE2FF&}\1{\\c&HFFFFFF&}', txt)
    ass.append(f"Dialogue: 1,{at(a)},{at(b)},Sub,,0,0,0,,{wrap(hl) if '{' not in hl else wrap(txt)}")
open(f'{O}/short.ass', 'w').write('\n'.join(ass) + '\n')
(a0, a1), (b0, b1) = SEG
fc = (f"[0:v]trim={a0}:{a1},setpts=PTS-STARTPTS[va];[0:v]trim={b0}:{b1},setpts=PTS-STARTPTS[vb];[va][vb]concat=n=2:v=1:a=0,split[v1][v2];"
      f"[0:a]atrim={a0}:{a1},asetpts=PTS-STARTPTS,afade=t=out:st={a1 - a0 - 0.08}:d=0.08[aa];"
      f"[0:a]atrim={b0}:{b1},asetpts=PTS-STARTPTS,afade=t=in:d=0.08,afade=t=out:st={b1 - b0 - 1.2}:d=1.2[ab];[aa][ab]concat=n=2:v=0:a=1[a];"
      f"[v1]scale=-2:1920,crop=1080:1920,boxblur=28:2,eq=brightness=-0.22:saturation=1.2[bg];"
      f"[v2]scale=1080:-2[fg];[bg][fg]overlay=0:660,ass={O}/short.ass[v]")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{O}/final.mp4', '-filter_complex', fc, '-map', '[v]', '-map', '[a]',
                '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', '24',
                '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', f'{O}/short_tower.mp4'], check=True)
print('short', round(TOT, 2), 's,', len(out), 'subs')
