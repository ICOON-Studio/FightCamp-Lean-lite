#!/bin/sh
# DEADTURN2 instrument, one lane (run from proto/mmaduel/engine): sh deadturn2/measure_d2.sh screen|full ARM [ARM...]
# screen: pairs n=300 (LOOKAHEAD v LOOKAHEAD, 16 pairings, seats as TOURNEY1) + the three Read / skill rows n=50.
# full: + policies n=25, the whole fixed-plan grid n=25 a deck, the picked plans re-run on fresh seeds n=100 a deck.
# The watchdog before every batch; RED = wait 5 min. Tables: MMA_ROWS=... node deadturn2/tables_d2.mjs d2_CTL,d2_X
export MMA_ROWS="${MMA_ROWS:-E:/FightCamp/wt_tmp/DEADTURN2/rows}"
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once | head -1); case "$WL" in *RED*) echo "$WL"; sleep 300;; *) break;; esac; done; }
M=$1; shift
for A in "$@"; do
  L=d2_$(echo $A | tr '+' '-')
  if [ "$M" = full ]; then
    W; node deadturn2/run_d2.mjs policies --arm $A --n 25
    W; node deadturn2/run_d2.mjs grid --arm $A --n 25
    P=$(node v15g/pick_top15.mjs "$MMA_ROWS/grid_$L.jsonl"); echo "picked $P"
    W; node deadturn2/run_d2.mjs top --arm $A --n 100 --seedbase 2 --plans "$P"
  else
    W; node deadturn2/run_d2.mjs pairs --arm $A --n 300
    W; node deadturn2/run_d2.mjs premium --arm $A --n 50 --out prem_$L
  fi
  echo "ARM $M $L DONE"
done
echo "LANE $M $* DONE"
