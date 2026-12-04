#!/bin/sh
# MATCH31 final probe: today (0), A, B, C with the round-2 numbers; 4 seeds x 240 bouts (arms R and B), 120 for the degenerate arms;
# 4 jobs at a time, each its own log in E:/FightCamp/wt_tmp/MATCH31/fin_<v>_<seed>.log, then MATCH31_FINAL_DONE.
cd "$(dirname "$0")"
OUT=E:/FightCamp/wt_tmp/MATCH31
for s in 40 41 42 43; do
  echo "fin_0_$s v=0 seed=$s"
  echo "fin_A_$s v=A seed=$s tune=sevenAt:2"
  echo "fin_B_$s v=B seed=$s tune=line:25,strain:4"
  echo "fin_C_$s v=C seed=$s tune=line:26,strain:4,sevenAt:2,bustBonus:30"
done | xargs -P 4 -L 1 sh -c 'T=$0; node probe.mjs n=240 nDeg=120 "$@" > '"$OUT"'/$T.log 2>&1'
echo MATCH31_FINAL_DONE > $OUT/final_done.flag
