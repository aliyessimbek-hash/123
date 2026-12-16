#!/bin/bash
# Render KazMap №5 (oil) sections from the prebuilt bundle: ./scripts_render_hist03.sh 01 02 05 ...
cd "$(dirname "$0")"; mkdir -p out/hist05
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
for n in "$@"; do
  [ -s out/hist05/Oil5S$n.mp4 ] && [ -z "$FORCE" ] && { echo "SKIP $n"; continue; }
  npx remotion render ${BUNDLE:-out/bundle5} Oil5S$n out/hist05/Oil5S$n.mp4 --browser-executable=$B --concurrency=${CONC:-4} --crf=17 --muted --log=error && echo "OK $n $(date +%T)" || echo "FAIL $n"
done
