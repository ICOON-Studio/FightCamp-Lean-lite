#!/bin/sh
# TOURNEY1 instrument, one lane (run from proto/mmaduel/engine): sh tourney1/measure_t1.sh screen|full v15 ARM [ARM...]
# screen: pairs n=300 (LOOKAHEAD v LOOKAHEAD) + the three Read / skill rows n=50. full: + policies n=25, the whole fixed grid n=25 a
# deck, the picked plans re-run on fresh seeds n=100 a deck. The watchdog before every batch; RED = wait 5 min.
export MMA_ROWS="${MMA_ROWS:-E:/FightCamp/wt_tmp/TOURNEY1/rows}"
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once | head -1); case "$WL" in *RED*) echo "$WL"; sleep 300;; *) break;; esac; done; }
M=$1; B=$2; shift 2
PICK=v14/pick_top14.mjs; [ "$B" = v15 ] && PICK=v15g/pick_top15.mjs
for A in "$@"; do
  L=${B}_$(echo $A | tr '+' '-')
  [ "$M" = full ] || { W; node tourney1/run_t1.mjs pairs --base $B --arm $A --n 300; W; node tourney1/run_t1.mjs premium --base $B --arm $A --n 50 --out prem_$L; }
  if [ "$M" = full ]; then
    W; node tourney1/run_t1.mjs policies --base $B --arm $A --n 25
    W; node tourney1/run_t1.mjs grid --base $B --arm $A --n 25
    P=$(node $PICK "$MMA_ROWS/grid_$L.jsonl"); echo "picked $P"
    W; node tourney1/run_t1.mjs top --base $B --arm $A --n 100 --seedbase 2 --plans "$P"
  fi
  echo "ARM $M $L DONE"
done
echo "LANE $M $B $* DONE"
