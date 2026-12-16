#!/bin/bash
# usage: ./qa_some.sh "16,49,51" → out/qa2 (+ sheet out/sheets/q.jpg)
B=/home/user/123/ref-anyzda/build/thanos
TS=$(python3 -c "import json;tl=json.load(open('$B/out/timeline.json'));print(','.join(str(round(tl['shots'][i]['t0']+0.62*(tl['shots'][i]['t1']-tl['shots'][i]['t0']),2)) for i in [$1]))")
cd /home/user/123/engine && rm -rf $B/out/qa2 && STILLS="$TS" PRE=$B/out/tl.js node render.js scenes/tn_core.js,scenes/hk_world.js,scenes/tn_world.js,scenes/tn_ui.js $B/out/qa2
cd $B/out && python3 - "$1" <<'PY'
import subprocess,sys,glob
L=sorted(glob.glob('qa2/*.jpg'));ids=sys.argv[1].split(',')
for k in range(0,len(L),16):
    ch=L[k:k+16];n=len(ch);args=[]
    for f in ch: args+=['-i',f]
    fl=''.join(f'[{i}:v]scale=480:270,drawtext=text={ids[k+i]}:x=8:y=8:fontsize=28:fontcolor=yellow:box=1:boxcolor=black[v{i}];' for i in range(n))
    lay='|'.join(f'{(i%4)*480}_{(i//4)*270}' for i in range(n))
    fl+=''.join(f'[v{i}]' for i in range(n))+(f'xstack=inputs={n}:layout={lay}:fill=black' if n>1 else 'null')
    subprocess.run(['ffmpeg','-v','error','-y']+args+['-filter_complex',fl,f'sheets/q{k//16}.jpg'],check=True)
PY
