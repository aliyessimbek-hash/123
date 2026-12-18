#!/bin/bash
# Render KazMap №7 sections from the prebuilt bundle: ./scripts_render_hist07.sh 01 02 05 ...
cd "$(dirname "$0")"; mkdir -p out/hist07
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
for n in "$@"; do
  npx remotion render ${BUNDLE:-out/bundle7} Hist7S$n out/hist07/Hist7S$n.mp4 --browser-executable=$B --concurrency=${CONC:-4} --crf=17 --muted --log=error && echo "OK $n $(date +%T)" || echo "FAIL $n"
done
