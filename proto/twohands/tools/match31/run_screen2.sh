#!/bin/sh
# MATCH31 round 2 (screen): seed 31 x 60 bouts an arm - the 7 at Close too, busts more often, early endings back to today's.
cd "$(dirname "$0")"
OUT=E:/FightCamp/wt_tmp/MATCH31
printf '%s\n' "r2_A2 v=A tune=sevenAt:2" "r2_B2 v=B tune=line:25,strain:4" "r2_B3 v=B tune=line:24,strain:3,bustBonus:25" "r2_C2 v=C tune=line:25,strain:4,sevenAt:2,bustBonus:30" "r2_C3 v=C tune=line:26,strain:4,sevenAt:2,bustBonus:30" | xargs -P 3 -L 1 sh -c 'T=$0; node probe.mjs seed=31 n=60 nDeg=60 "$@" > '"$OUT"'/$T.log 2>&1'
echo MATCH31_SCREEN2_DONE > $OUT/screen2_done.flag
