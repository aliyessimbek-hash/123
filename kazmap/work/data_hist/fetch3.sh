#!/usr/bin/env bash
# KazMap №3 (1941–1945): open map data (not committed). AWS Terrain Tiles (terrarium), Natural Earth, historical-basemaps (GPL-3.0), Montserrat (OFL).
cd "$(dirname "$0")"
get() { mkdir -p tiles$1; for x in $(seq $2 $3); do for y in $(seq $4 $5); do
  f=tiles$1/${x}_${y}.png; [ -s $f ] || curl -s -f --retry 3 -o $f https://s3.amazonaws.com/elevation-tiles-prod/terrarium/$1/$x/$y.png &
  done; wait; done; }
mkdir -p ne hb fonts
for n in ne_10m_land ne_10m_lakes ne_50m_admin_0_countries ne_10m_rivers_lake_centerlines; do
  [ -s ne/$n.geojson ] || curl -s -f -o ne/$n.geojson https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/$n.geojson; done
for y in 1938 1945; do [ -s hb/world_$y.geojson ] || curl -s -f -o hb/world_$y.geojson https://raw.githubusercontent.com/aourednik/historical-basemaps/master/geojson/world_$y.geojson; done
G=https://raw.githubusercontent.com/google/fonts/main/ofl/montserrat
[ -s fonts/Montserrat.ttf ] || curl -sL -f -o fonts/Montserrat.ttf "$G/Montserrat%5Bwght%5D.ttf"
[ -s fonts/Montserrat-Italic.ttf ] || curl -sL -f -o fonts/Montserrat-Italic.ttf "$G/Montserrat-Italic%5Bwght%5D.ttf"
get 6 26 51 11 28
get 7 64 87 34 48
get 8 146 163 71 92
get 8 132 140 79 87
echo FETCHED $(ls tiles6 | wc -l) $(ls tiles7 | wc -l) $(ls tiles8 | wc -l)
