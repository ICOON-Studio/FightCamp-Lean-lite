#!/bin/sh
# MATCH31 round 1 (screen): 1 seed x 60 bouts an arm, today + A + B + C + the line at 25; 3 jobs at a time, each its own log.
cd "$(dirname "$0")"
OUT=E:/FightCamp/wt_tmp/MATCH31
printf '%s\n' "v=0 tag=r1_0" "v=A tag=r1_A" "v=B tag=r1_B" "v=C tag=r1_C" "v=B tune=line:25 tag=r1_B25" "v=C tune=line:25 tag=r1_C25" | xargs -P 3 -I{} sh -c 'set -- {}; T=${@: -1}; T=${T#tag=}; node probe.mjs seed=30 n=60 nDeg=60 $(echo {} | sed "s/ tag=.*//") > '"$OUT"'/$T.log 2>&1'
echo MATCH31_SCREEN_DONE > $OUT/screen_done.flag
