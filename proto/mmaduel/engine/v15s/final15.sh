#!/bin/sh
# SIGNATURE1 full instrument (run from proto/mmaduel/engine): sh v15s/final15.sh A|B   (rows in MMA_ROWS, default E:/FightCamp/wt_tmp/SIGNATURE1)
# A: the final (rules_v15s.json) pairs n=500, seven Read / skill rows n=50, the policies n=50, mirror n=1000 a style; then three meters alone
# B: the whole fixed grid n=50 a deck (+ the METER plans), the picked plans re-run on fresh seeds n=300 a deck; then the fourth meter alone
W() { powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once | head -1; }
ALONE="T+CHOPK+S1"   # arms merge left to right: S1 last, so its numbers win (the final is ALL4+T+CHOPK+S1)
if [ "$1" = A ]; then
  W; node v15s/run15.mjs pairs --final --n 500 --label FINAL15
  W; node v15s/run15.mjs premium --final --n 50 --label FINAL15 --pairs LOOKAHEAD:LOOKAHEAD_NOREAD,LOOKAHEAD_ORACLE:LOOKAHEAD_NOREAD,LOOKAHEAD:GREEDY,LOOKAHEAD_ORACLE:LOOKAHEAD,LOOKAHEAD:LOOKAHEAD_NOREACT,GREEDY:RANDOM,LOOKAHEAD:RANDOM
  W; node v15s/run15.mjs policies --final --n 50 --label FINAL15
  W; node v15s/run15.mjs mirror --final --n 1000 --label FINAL15
  for M in COMBO CHOP CONTROL; do W; SKIP_TOP= NT=60 NM=400 LABEL=ALONE_$M sh v15s/screen15.sh "$M+$ALONE"; done
else
  W; node v15s/run15.mjs grid --final --n 50 --label FINAL15
  P=$(node v14/pick_top14.mjs E:/FightCamp/wt_tmp/SIGNATURE1/grid_FINAL15.jsonl)
  P="$P,METER/FIRST/rec4/READ,METER/FIRST/rec4,METER/BLOCK/rec4"
  echo "picked $P"
  W; node v15s/run15.mjs top --final --n 300 --base 2 --label FINAL15 --plans "$P"
  W; NT=60 NM=400 LABEL=ALONE_THREAT sh v15s/screen15.sh "THREAT+$ALONE"
fi
