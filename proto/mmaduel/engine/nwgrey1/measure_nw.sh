#!/bin/sh
# NWGREY1 re-fit lanes (KD20's instrument minus the policies rows, which no gate reads), one lane (run from proto/mmaduel/engine):
#   sh nwgrey1/measure_nw.sh a ARM REFIT   pairs n=300 + the three Read rows n=50
#   sh nwgrey1/measure_nw.sh b ARM REFIT   the fixed-plan grid n=25 a deck, the picked plans re-run on fresh seeds n=100 a deck
# REFIT 1 = today's four from their builds, 0 = as written today. The watchdog before every batch; RED = wait 5 min.
export MMA_ROWS="${MMA_ROWS:-E:/FightCamp/wt_tmp/NWGREY1/rows}"
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/wt/nwgrey1/ops/Tools/pc_watchdog.ps1 -Once | head -1); case "$WL" in *" RED "*) echo "$WL"; sleep 300;; *) break;; esac; done; }
M=$1; A=$2; RF=$3; L=nw_$(echo $A | tr '+' '-')_$([ "$RF" = 1 ] && echo builds || echo today)
if [ "$M" = b ]; then
  W; node nwgrey1/run_nw.mjs grid --arm $A --refit $RF --n 25
  P=$(node v15g/pick_top15.mjs "$MMA_ROWS/grid_$L.jsonl"); echo "picked $P"
  W; node nwgrey1/run_nw.mjs top --arm $A --refit $RF --n 100 --seedbase 2 --plans "$P"
else
  W; node nwgrey1/run_nw.mjs pairs --arm $A --refit $RF --n 300
  W; node nwgrey1/run_nw.mjs premium --arm $A --refit $RF --n 50 --out prem_$L
fi
echo "LANE $M $L DONE"
