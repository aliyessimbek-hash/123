#!/bin/bash
# Кадры-миниатюры каждого шота (середина) → контактные листы out/qa/sheet_*.jpg
set -e
D=$(cd "$(dirname "$0")" && pwd); E=$D/../../../engine
FRAC=${FRAC:-0.6}
TIMES=$(python3 -c "
import json;tl=json.load(open('$D/out/timeline.json'))
print(','.join('%.2f'%(s['t0']+$FRAC*(s['t1']-s['t0'])) for s in tl['shots']))")
rm -rf $D/out/qa && mkdir -p $D/out/qa
cd $E && PRE=$D/out/tl.js STILLS="$TIMES" node render.js scenes/episode.js,scenes/musk.js $D/out/qa/st
cd $D/out/qa && ls st/*.jpg | split -l 16 - grp_
i=0; for g in grp_*; do montage $(cat $g) -tile 4x4 -geometry 480x270+4+4 -background '#222' sheet_$i.jpg; i=$((i+1)); done
rm grp_*; ls
