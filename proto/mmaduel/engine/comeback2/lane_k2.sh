#!/bin/sh
# COMEBACK2 lane (run from proto/mmaduel/engine): sh comeback2/lane_k2.sh <mode> <base> <n> ARM [ARM...]
#   mode screen: pairs at n into spairs_<base>_<ARM>;  mode full: pairs n=300, premium n=50, policies n=25 (+ grid n=25 and the
#   picked plans n=100 when GRID=1, else the top plans PLANS=... re-run n=100).  The watchdog before every batch; RED = wait 5 min.
export MMA_ROWS="${MMA_ROWS:-E:/FightCamp/wt_tmp/COMEBACK2}"
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once | head -1); case "$WL" in *RED*) echo "$WL"; sleep 300;; *) break;; esac; done; }
M=$1; B=$2; N=$3; shift 3
PICK=v14/pick_top14.mjs; [ "$B" = v15 ] && PICK=v15g/pick_top15.mjs
for A in "$@"; do
  L=${B}_$A
  if [ "$M" = screen ]; then W; node comeback2/run_k2.mjs pairs --base $B --arm $A --n $N --out spairs_$L | tail -1; continue; fi
  W; node comeback2/run_k2.mjs pairs --base $B --arm $A --n 300 | tail -1
  W; node comeback2/run_k2.mjs premium --base $B --arm $A --n 50 --out prem_$L | tail -1
  W; node comeback2/run_k2.mjs policies --base $B --arm $A --n 25 | tail -1
  if [ "$GRID" = 1 ]; then
    W; node comeback2/run_k2.mjs grid --base $B --arm $A --n 25 | tail -1
    P=$(node $PICK "$MMA_ROWS/grid_$L.jsonl"); echo "picked $L $P"
  else P="$PLANS"; fi
  W; node comeback2/run_k2.mjs top --base $B --arm $A --n 100 --seedbase 2 --plans "$P" | tail -1
  echo "ARM $L DONE"
done
echo "LANE $M $B $* DONE"
