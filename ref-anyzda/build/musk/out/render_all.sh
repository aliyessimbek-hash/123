#!/bin/bash
cd /home/user/123/engine
D=$(python3 -c "import json;print(json.load(open('/home/user/123/ref-anyzda/build/musk/out/timeline.json'))['duration'])")
N=4; pids=()
for k in $(seq 0 $((N-1))); do
  a=$(python3 -c "print(round($D*$k/$N/ (1/24))*(1/24))"); b=$(python3 -c "print(round($D*($k+1)/$N/(1/24))*(1/24))")
  PRE=/home/user/123/ref-anyzda/build/musk/out/tl.js node render.js scenes/episode.js,scenes/musk.js /home/user/123/ref-anyzda/build/musk/out/parts/p$k.mp4 --from $a --to $b > /home/user/123/ref-anyzda/build/musk/out/parts/p$k.log 2>&1 &
  pids+=($!)
done
wait ${pids[@]}
printf "file 'p0.mp4'\nfile 'p1.mp4'\nfile 'p2.mp4'\nfile 'p3.mp4'\n" > /home/user/123/ref-anyzda/build/musk/out/parts/list.txt
ffmpeg -v error -y -f concat -safe 0 -i /home/user/123/ref-anyzda/build/musk/out/parts/list.txt -c copy /home/user/123/ref-anyzda/build/musk/out/video_noaudio.mp4
echo DONE
