#!/usr/bin/env bash
# Fetch open map data for the history-map channel (not committed: re-run to rebuild).
# Elevation: AWS Terrain Tiles (terrarium, open data). Vectors: Natural Earth (public domain).
set -e
cd "$(dirname "$0")"
mkdir -p tiles7 ne
for x in $(seq 64 94); do for y in $(seq 42 57); do
  f=tiles7/${x}_${y}.png; [ -s $f ] || curl -s -f -o $f https://s3.amazonaws.com/elevation-tiles-prod/terrarium/7/$x/$y.png &
done; wait; done
for n in ne_10m_land ne_10m_lakes ne_10m_rivers_lake_centerlines ne_50m_land; do
  [ -s ne/$n.geojson ] || curl -s -f -o ne/$n.geojson https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/$n.geojson
done
G=https://raw.githubusercontent.com/google/fonts/main/ofl/montserrat
mkdir -p fonts; [ -s fonts/Montserrat.ttf ] || curl -sL -f -o fonts/Montserrat.ttf "$G/Montserrat%5Bwght%5D.ttf"
[ -s fonts/Montserrat-Italic.ttf ] || curl -sL -f -o fonts/Montserrat-Italic.ttf "$G/Montserrat-Italic%5Bwght%5D.ttf"
echo FETCHED $(ls tiles7 | wc -l) tiles
