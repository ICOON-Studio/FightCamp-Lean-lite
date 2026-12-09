#!/bin/sh
# KD20 instrument (= cage1/measure_c1.sh on LIVE 1.9 + a knockdown arm), one lane (run from proto/mmaduel/engine):
#   sh kd20/measure_k20.sh a ARM   pairs n=300 (LOOKAHEAD v LOOKAHEAD, 16 pairings, seats as TOURNEY1) + the three Read / skill rows n=50
#   sh kd20/measure_k20.sh b ARM   policies n=25, the whole fixed-plan grid n=25 a deck, the picked plans re-run on fresh seeds n=100 a deck
# The watchdog before every batch; RED = wait 5 min. Tables: MMA_ROWS=... node kd20/tables_k20.mjs k20_CTL,k20_BRM
export MMA_ROWS="${MMA_ROWS:-E:/FightCamp/wt_tmp/KD20/rows}"
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once | head -1); case "$WL" in *RED*) echo "$WL"; sleep 300;; *) break;; esac; done; }
M=$1; A=$2; L=k20_$(echo $A | tr '+' '-')
if [ "$M" = b ]; then
  W; node kd20/run_k20.mjs policies --arm $A --n 25
  W; node kd20/run_k20.mjs grid --arm $A --n 25
  P=$(node v15g/pick_top15.mjs "$MMA_ROWS/grid_$L.jsonl"); echo "picked $P"
  W; node kd20/run_k20.mjs top --arm $A --n 100 --seedbase 2 --plans "$P"
else
  W; node kd20/run_k20.mjs pairs --arm $A --n 300
  W; node kd20/run_k20.mjs premium --arm $A --n 50 --out prem_$L
fi
echo "LANE $M $L DONE"
