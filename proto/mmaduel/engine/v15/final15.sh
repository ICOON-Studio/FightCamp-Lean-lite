#!/bin/sh
# V15MIX1 full instrument on rules_v15.json (run from proto/mmaduel/engine): sh v15/final15.sh A|B   (rows in MMA_ROWS)
# A: pairs n=500, seven Read / skill rows n=50, the policies n=50 (+ always Guard, always Basic Cover, max the meter), the mirror n=1000
#    a style + the meters-off control mirror on the same seeds n=1000 (CTLF = this file's Guard and patches, every meter off)
# B: the whole fixed grid n=50 a deck (v12's + farm + always Guard / Basic Cover + max the meter), the picked plans re-run on fresh
#    seeds n=300 a deck. The watchdog before every batch; RED = wait 5 min.
export MMA_ROWS="${MMA_ROWS:-E:/FightCamp/wt_tmp/V15MIX1}"
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once | head -1); echo "$WL"; case "$WL" in *RED*) sleep 300;; *) break;; esac; done; }
ROWS7=LOOKAHEAD:LOOKAHEAD_NOREAD,LOOKAHEAD_ORACLE:LOOKAHEAD_NOREAD,LOOKAHEAD:GREEDY,LOOKAHEAD_ORACLE:LOOKAHEAD,LOOKAHEAD:LOOKAHEAD_NOREACT,GREEDY:RANDOM,LOOKAHEAD:RANDOM
OFF='{"sigCombo":0,"sigChop":0,"sigControl":0,"sigThreat":0}'
if [ "$1" = A ]; then
  W; node v15/run15.mjs pairs --final --n 500 --label FINALV15
  W; node v15/run15.mjs premium --final --n 50 --label FINALV15 --out prem_FINALV15 --pairs $ROWS7
  W; node v15/run15.mjs policies --final --n 50 --label FINALV15
  W; node v15/run15.mjs mirror --final --n 1000 --label FINALV15
  W; node v15/run15.mjs mirror --final --n 1000 --label CTLF --extra "$OFF"
else
  W; node v15/run15.mjs grid --final --n 50 --label FINALV15
  P=$(node v15g/pick_top15.mjs "$MMA_ROWS/grid_FINALV15.jsonl")
  P="$P,METER/FIRST/rec4/READ,METER/FIRST/rec4"
  echo "picked $P"
  W; node v15/run15.mjs top --final --n 300 --base 2 --label FINALV15 --plans "$P"
fi
echo "FINALV15 LANE $1 DONE"
