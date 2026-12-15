#!/usr/bin/env bash
# KazMap №2 (Russia): terrain tiles for the z6/z7/z8 pyramid (AWS Terrain Tiles, terrarium; not committed).
set -e; cd "$(dirname "$0")"
get() { # z x0 x1 y0 y1
  mkdir -p tiles$1
  for x in $(seq $2 $3); do for y in $(seq $4 $5); do
    xx=$(( (x % (1<<$1) + (1<<$1)) % (1<<$1) ))
    f=tiles$1/${xx}_${y}.png; [ -s $f ] || curl -s -f --retry 3 -o $f https://s3.amazonaws.com/elevation-tiles-prod/terrarium/$1/$xx/$y.png &
  done; wait; done
}
get 6 29 67 7 29
get 7 63 97 29 51
get 8 140 152 70 81   # Baltic
get 8 143 158 85 100  # Ukraine, Crimea, Black Sea, Bosporus, Aegean
get 8 152 156 73 78   # Moscow
get 8 211 223 94 104  # Liaodong, Korea, Tsushima

get 8 140 159 72 99   # one block: Baltic → Moscow → Black Sea → Aegean
get 6 28 55 28 39     # south: Africa, Indian Ocean, Malacca (2nd Pacific squadron route to Tsushima)
get 6 64 75 4 23     # Alaska (lon 180–225), sold in 1867
