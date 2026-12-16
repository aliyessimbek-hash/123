#!/usr/bin/env bash
# Oil/China episode: world terrain pyramid (AWS Terrain Tiles, terrarium, open data; not committed).
cd "$(dirname "$0")"
get() { mkdir -p tiles$1
  for x in $(seq $2 $3); do for y in $(seq $4 $5); do
    xx=$(( (x % (1<<$1) + (1<<$1)) % (1<<$1) ))
    f=tiles$1/${xx}_${y}.png; [ -s $f ] || curl -s -f --retry 3 -o $f https://s3.amazonaws.com/elevation-tiles-prod/terrarium/$1/$xx/$y.png &
  done; wait; done; }
get 4 0 15 0 15
get 5 0 31 2 29
get 6 28 58 17 34      # Europe → Middle East → China → SE Asia
get 6 9 20 21 26       # USA
get 7 80 86 51 56      # Persian Gulf, Hormuz, Red Sea coast pipelines
get 7 97 102 60 65     # Malacca
get 7 104 108 53 57    # Taiwan Strait
get 8 166 170 107 110  # Hormuz close-up

# aligned blocks (4×4 source tiles per output tile)
get 6 24 63 12 35
get 6 8 23 20 27
get 7 80 87 48 59
get 7 96 103 60 67
get 7 104 111 52 59
get 8 164 171 104 111
echo DONE; for d in tiles4 tiles5 tiles6 tiles7 tiles8; do echo $d $(ls $d | wc -l); done
