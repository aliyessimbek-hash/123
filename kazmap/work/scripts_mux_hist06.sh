#!/bin/bash
# KazMap 06: concat sections, mix voice + music + SFX, master to −14 LUFS (gain + 4× oversampled limiter, TP ≈ −1.5).
# usage: scripts_mux_hist06.sh <first> <last> <outfile>
set -e
cd "$(dirname "$0")"
O=out/hist06; H=public/hist6; A=${1:-0}; B=${2:-0}; DST=${3:-$O/final.mp4}
: > $O/list.txt
for k in $(seq $A $B); do echo "file '$(printf Hist6S%02d.mp4 $k)'" >> $O/list.txt; done
ffmpeg -nostdin -loglevel error -y -f concat -safe 0 -i $O/list.txt -c copy $O/video.mp4
ffmpeg -nostdin -loglevel error -y -i $H/voice.wav -i $H/music.wav -i $H/sfx.wav \
  -filter_complex "[0]volume=0dB[v];[1]volume=-6dB[m];[2]volume=-5dB[s];[v][m][s]amix=inputs=3:normalize=0:duration=first" -ar 48000 -c:a pcm_f32le $O/mix.wav
GAIN=0
for it in 1 2 3 4; do
  ffmpeg -nostdin -loglevel error -y -i $O/mix.wav -af "volume=${GAIN}dB,aresample=192000,alimiter=limit=0.84:attack=1:release=50:level=false,aresample=48000" -c:a pcm_f32le $O/master.wav
  I=$(ffmpeg -nostdin -i $O/master.wav -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
  echo "pass $it gain=$GAIN I=$I"
  GAIN=$(python3 -c "d=-14-($I); print(round($GAIN+d,2)) if abs(d)>0.15 else print('ok')")
  [ "$GAIN" = ok ] && break
done
ffmpeg -nostdin -loglevel error -y -i $O/video.mp4 -i $O/master.wav -map 0:v -map 1:a \
  -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest "$DST"
ls -la "$DST"
