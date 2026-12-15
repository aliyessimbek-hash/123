#!/bin/bash
# Громкость −14 LUFS / TP −1.5 (двухпроходный loudnorm, linear) и сборка out/final.mp4
set -e
O=$(cd "$(dirname "$0")" && pwd)/out
J=$(ffmpeg -hide_banner -i $O/mix_raw.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i $O/mix_raw.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=48000" -ar 48000 $O/mix.wav
# true-peak: полоса до 15.5 кГц, лимитер с 4× передискретизацией (AAC иначе даёт +1…2 дБ интерсэмпловых пиков)
ffmpeg -v error -y -i $O/mix.wav -af "lowpass=f=15500:poles=2,aresample=192000,alimiter=limit=0.75:attack=0.5:release=40:level=false,aresample=48000" -ar 48000 -c:a pcm_s16le $O/mix_tp.wav
# видео: лёгкое киношное зерно (временной шум) + x264 slow/animation
ffmpeg -v error -y -i $O/video_noaudio.mp4 -i $O/mix_tp.wav -map 0:v -map 1:a -vf "noise=alls=${GRAIN:-3}:allf=t,format=yuv420p" -c:v libx264 -preset slow -tune animation -crf ${CRF:-20} -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart $O/final.mp4
ffmpeg -hide_banner -i $O/final.mp4 -nostats -af ebur128=peak=true -f null - 2>&1 | sed -n '/Summary/,$p' | grep -E "I:|Peak:"
