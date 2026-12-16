#!/usr/bin/env bash
# KazMap №4 (Germany 1871–1945): extra terrain tiles for the west (AWS Terrain Tiles, terrarium; not committed).
set -e; cd "$(dirname "$0")"
get() { # z x0 x1 y0 y1
  mkdir -p tiles$1
  for x in $(seq $2 $3); do for y in $(seq $4 $5); do
    xx=$(( (x % (1<<$1) + (1<<$1)) % (1<<$1) ))
    f=tiles$1/${xx}_${y}.png; [ -s $f ] || curl -s -f --retry 3 -o $f https://s3.amazonaws.com/elevation-tiles-prod/terrarium/$1/$xx/$y.png &
  done; wait; done
}
get 6 24 30 7 31      # Atlantic / Ireland / Morocco edge
get 7 55 79 31 56     # Western Europe, Mediterranean, North Africa
get 8 120 147 76 91   # Channel → Paris → Rhine → Poland
get 8 143 153 100 108 # El Alamein, Qattara
get 8 132 145 88 99   # Italy, Sicily, Tunisia
