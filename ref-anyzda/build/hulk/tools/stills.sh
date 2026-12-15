#!/bin/bash
# usage: stills.sh outdir "t1,t2,..."
cd /home/user/123/engine
PRE=/home/user/123/ref-anyzda/build/hulk/out/tl.js STILLS="$2" node render.js scenes/hk_core.js,scenes/hk_world.js,scenes/hk_ui.js "$1"
