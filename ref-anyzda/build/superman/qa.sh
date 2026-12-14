#!/bin/bash
# Кадры-миниатюры каждого шота → контактные листы out/qa/sheet_*.jpg   (FRAC — доля длины шота; ONLY="i,j" — только эти шоты)
set -e
D=$(cd "$(dirname "$0")" && pwd); E=$D/../../../engine
FRAC=${FRAC:-0.6}
TIMES=$(python3 -c "
import json;tl=json.load(open('$D/out/timeline.json'))
only=[int(x) for x in '${ONLY:-}'.split(',') if x]
print(','.join('%.2f'%(s['t0']+$FRAC*(s['t1']-s['t0'])) for s in tl['shots'] if not only or s['i'] in only))")
OUT=$D/out/${QA:-qa}
rm -rf $OUT && mkdir -p $OUT
cd $E && PRE=$D/out/tl.js STILLS="$TIMES" node render.js scenes/bm_land.js,scenes/sm_core.js,scenes/sm_world.js,scenes/sm_ui.js $OUT/st
cd $OUT && ls st/*.jpg | split -l 16 - grp_
i=0; for g in grp_*; do montage $(cat $g) -tile 4x4 -geometry 480x270+4+4 -background '#222' sheet_$i.jpg; i=$((i+1)); done
rm grp_*; ls
