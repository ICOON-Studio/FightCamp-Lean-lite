#!/bin/sh
# GUARDPOOL1 full instrument on rules_v15g.json (run from proto/mmaduel/engine): sh v15g/final15.sh A|B
# lane A: pairs n=500, seven Read / skill rows n=50, the policies n=50 (+ always Guard), then the v14 control (V14F) pairs n=500 +
#         the seven rows n=50 with the same bots; lane B: the whole fixed grid n=100 a deck (always Guard / always Basic Cover
#         plans included), then the picked plans re-run on fresh seeds n=400 a deck. The watchdog before every batch; RED = wait 5 min.
export MMA_ROWS="${MMA_ROWS:-E:/FightCamp/wt_tmp/GUARDPOOL1}"
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once | head -1); echo "$WL"; case "$WL" in *RED*) sleep 300;; *) break;; esac; done; }
ROWS7=LOOKAHEAD:LOOKAHEAD_NOREAD,LOOKAHEAD_ORACLE:LOOKAHEAD_NOREAD,LOOKAHEAD:GREEDY,LOOKAHEAD_ORACLE:LOOKAHEAD,LOOKAHEAD:LOOKAHEAD_NOREACT,GREEDY:RANDOM,LOOKAHEAD:RANDOM
if [ "$1" = A ]; then
  W; node v15g/run15.mjs pairs --final --n 500 --label FINAL15
  W; node v15g/run15.mjs premium --final --n 50 --label FINAL15 --out prem_FINAL15 --pairs $ROWS7
  W; node v15g/run15.mjs policies --final --n 50 --label FINAL15 --pols HEAD/NEVER/rec4,GREEDY,REACTIVE,LOOKAHEAD,FARM/FIRST/READ,PASSIVE/FIRST/rec4/READ,BODY/GUARD/rec4/READ,MAX/COVER/rec4
  W; node v15g/run15.mjs pairs --arm V14 --n 500 --label V14F
  W; node v15g/run15.mjs premium --arm V14 --n 50 --label V14F --out prem_V14F --pairs $ROWS7
  W; node v15g/run15.mjs policies --arm V14 --n 50 --label V14F --pols HEAD/NEVER/rec4,GREEDY,REACTIVE,LOOKAHEAD,FARM/FIRST/READ,PASSIVE/FIRST/rec4/READ,BODY/GUARD/rec4/READ,MAX/COVER/rec4
else
  W; node v15g/run15.mjs grid --final --n 100 --label FINAL15
  P=$(node v15g/pick_top15.mjs "$MMA_ROWS/grid_FINAL15.jsonl")
  echo "picked $P"
  W; node v15g/run15.mjs top --final --n 400 --base 2 --label FINAL15 --plans "$P"
  W; node v15g/run15.mjs top --arm V14 --n 400 --base 2 --label V14F --plans "$P"
fi
echo "FINAL15 LANE $1 DONE"
