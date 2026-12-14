#!/bin/bash
B=/home/user/123/ref-anyzda/build/superman
cd /home/user/123/engine
D=$(python3 -c "import json;print(json.load(open('$B/out/timeline.json'))['duration'])")
N=4; pids=()
for k in $(seq 0 $((N-1))); do
  a=$(python3 -c "print(round($D*$k/$N/ (1/24))*(1/24))"); b=$(python3 -c "print(round($D*($k+1)/$N/(1/24))*(1/24))")
  PRE=$B/out/tl.js node render.js scenes/bm_land.js,scenes/sm_core.js,scenes/sm_world.js,scenes/sm_ui.js $B/out/parts/p$k.mp4 --from $a --to $b > $B/out/parts/p$k.log 2>&1 &
  pids+=($!)
done
wait ${pids[@]}
printf "file 'p0.mp4'\nfile 'p1.mp4'\nfile 'p2.mp4'\nfile 'p3.mp4'\n" > $B/out/parts/list.txt
ffmpeg -v error -y -f concat -safe 0 -i $B/out/parts/list.txt -c copy $B/out/video_noaudio.mp4
echo DONE
