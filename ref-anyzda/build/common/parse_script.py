# SCRIPT.md → shots.json + sections.json.  python3 parse_script.py <build_dir>
import json, re, sys
D = sys.argv[1]
shots, secs = [], []
cur = None; tag = None
for line in open(f'{D}/SCRIPT.md', encoding='utf-8'):
    line = line.rstrip('\n')
    if line.startswith('## '):
        h = line[3:]
        gap = re.search(r'\|gap=([\d.]+)', h); au = re.search(r'\{([^}]+)\}', h); bd = re.search(r'\|b=([^|{]*)', h)
        label = re.sub(r'\s*(\{[^}]*\}|\|gap=[\d.]+|\|b=[^|{]*)', '', h).strip()
        cur = dict(sec=label, atag=au.group(1) if au else None, gap=float(gap.group(1)) if gap else None, shots=[], text='',
                   badge=bd.group(1).strip() if bd else None)
        secs.append(cur); continue
    if cur is None: continue
    if line.startswith('> '):
        tag = line[2:].strip(); continue
    if line.strip() and tag is not None:
        shots.append(dict(tag=tag, sec=cur['sec'], text=line.strip())); cur['shots'].append(len(shots) - 1); tag = None
for s in secs:
    s['text'] = ' '.join(shots[i]['text'] for i in s['shots'])
    s['voice'] = (f"[{s['atag']}] " if s['atag'] else '') + s['text'].replace('*', '')
json.dump(shots, open(f'{D}/shots.json', 'w'), ensure_ascii=False, indent=0)
json.dump(secs, open(f'{D}/sections.json', 'w'), ensure_ascii=False, indent=0)
tot = sum(len(s['voice']) for s in secs)
for i, s in enumerate(secs): print(i, len(s['shots']), len(s['voice']), s['sec'])
print('shots', len(shots), 'voice chars', tot, 'words', sum(len(s['text'].split()) for s in secs))
