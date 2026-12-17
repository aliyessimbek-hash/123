#!/bin/bash
# Render KazMap №6 sections from the prebuilt bundle: ./scripts_render_hist06.sh 01 02 05 ...
cd "$(dirname "$0")"; mkdir -p out/hist06
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
for n in "$@"; do
  npx remotion render ${BUNDLE:-out/bundle6} Hist6S$n out/hist06/Hist6S$n.mp4 --browser-executable=$B --concurrency=${CONC:-4} --crf=17 --muted --log=error && echo "OK $n $(date +%T)" || echo "FAIL $n"
done
