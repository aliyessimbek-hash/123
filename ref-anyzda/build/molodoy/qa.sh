#!/bin/bash
# QA: one still per shot (or given times) → out/qa
B=/home/user/123/ref-anyzda/build/molodoy
cd /home/user/123/engine
TS=${1:-$(python3 -c "import json;tl=json.load(open('$B/out/timeline.json'));print(','.join(str(round(d['t0']+0.62*(d['t1']-d['t0']),2)) for d in tl['shots']))")}
rm -rf $B/out/qa; STILLS="$TS" PRE=$B/out/tl.js node render.js scenes/mo_core.js,scenes/hk_world.js,scenes/mo_world.js,scenes/mo_ui.js $B/out/qa
