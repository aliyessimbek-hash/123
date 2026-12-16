#!/bin/bash
# Oil/China (№5): join the 40 rendered sections, lay the quiet synthesised music bed under them (no voice: the author narrates),
# and encode the deliverables:
#   final.mp4 — 1080p30 H.264 2-pass sized for sending (≤ ~390 MiB), AAC 160k music bed at −27 LUFS
#   web.mp4   — smaller 2-pass copy for the download page (≤ ~175 MiB)
#   music.mp3 — the music bed alone (same level), for re-mixing in an editor
set -e
cd "$(dirname "$0")"
O=out/hist05
: > $O/list.txt
for k in $(seq 0 39); do echo "file '$(printf Oil5S%02d.mp4 $k)'" >> $O/list.txt; done
ffmpeg -nostdin -loglevel error -y -f concat -safe 0 -i $O/list.txt -c copy $O/video.mp4
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/video.mp4)
echo "video $D s"
ffmpeg -nostdin -loglevel error -y -i $O/music.wav -c:a libmp3lame -b:a 256k $O/music.mp3
enc() { # <video kbps> <audio kbps> <dst>
  ffmpeg -nostdin -loglevel error -y -i $O/video.mp4 -c:v libx264 -preset medium -b:v ${1}k -pass 1 -passlogfile $O/x264 -an -f null /dev/null
  ffmpeg -nostdin -loglevel error -y -i $O/video.mp4 -i $O/music.wav -map 0:v -map 1:a -c:v libx264 -preset medium -b:v ${1}k -maxrate $((${1} * 2))k -bufsize $((${1} * 4))k \
    -pass 2 -passlogfile $O/x264 -pix_fmt yuv420p -c:a aac -b:a ${2}k -ar 48000 -movflags +faststart -shortest "$3"
  ls -la "$3"
}
enc 2150 160 $O/final.mp4
enc 880 128 $O/web.mp4
