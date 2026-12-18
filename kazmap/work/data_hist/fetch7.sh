#!/usr/bin/env bash
# 1916 episode: z8 terrain for Central Asia (Turgai → Zhetysu → Tian Shan → Fergana). AWS Terrain Tiles, terrarium, open data; not committed.
cd "$(dirname "$0")"
get() { mkdir -p tiles$1
  for x in $(seq $2 $3); do for y in $(seq $4 $5); do
    xx=$(( (x % (1<<$1) + (1<<$1)) % (1<<$1) ))
    f=tiles$1/${xx}_${y}.png; [ -s $f ] || curl -s -f --retry 3 -o $f https://s3.amazonaws.com/elevation-tiles-prod/terrarium/$1/$xx/$y.png &
  done; wait; done; }
get 8 160 195 76 103
get 7 76 99 36 55
get 6 36 51 16 31
echo DONE; ls tiles8 | wc -l
