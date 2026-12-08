#!/bin/sh
# COMEBACK1 instrument for one or more arms on one base (run from proto/mmaduel/engine): sh comeback1/measure_cb.sh v14|v15 ARM [ARM...]
# Per arm: pairs n=300 (LOOKAHEAD v LOOKAHEAD), the three Read / skill rows n=50, the policies n=25, the whole fixed grid n=25 a deck,
# the picked plans re-run on fresh seeds n=100 a deck. READCARD1's / V15MIX1's modes and seed keys at a smaller n (rows in MMA_ROWS).
# The watchdog before every batch; RED = wait 5 min.
export MMA_ROWS="${MMA_ROWS:-E:/FightCamp/wt_tmp/COMEBACK1}"
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once | head -1); echo "$WL"; case "$WL" in *RED*) sleep 300;; *) break;; esac; done; }
B=$1; shift
PICK=v14/pick_top14.mjs; [ "$B" = v15 ] && PICK=v15g/pick_top15.mjs
for A in "$@"; do
  L=${B}_$A
  W; node comeback1/run_cb.mjs pairs --base $B --arm $A --n 300
  W; node comeback1/run_cb.mjs premium --base $B --arm $A --n 50 --out prem_$L
  W; node comeback1/run_cb.mjs policies --base $B --arm $A --n 25
  W; node comeback1/run_cb.mjs grid --base $B --arm $A --n 25
  P=$(node $PICK "$MMA_ROWS/grid_$L.jsonl")
  echo "picked $P"
  W; node comeback1/run_cb.mjs top --base $B --arm $A --n 100 --seedbase 2 --plans "$P"
  echo "ARM $L DONE"
done
echo "LANE $B $* DONE"
