#!/bin/sh
# FIVEFIX1 item 4 instrument, one lane (run from proto/mmaduel/engine): sh fivefix1/measure_f1.sh ARM [ARM...]
# TOURNEY1's screen: pairs n=300 (LOOKAHEAD v LOOKAHEAD) + the three Read / skill rows n=50, base TEST 1.5 + the arm (T16 = TEST 1.6
# as played). The watchdog before every batch; RED = wait 5 min. Tables: MMA_ROWS=... node tourney1/tables_t1.mjs v15_T16,...
export MMA_ROWS="${MMA_ROWS:-E:/FightCamp/wt_tmp/FIVEFIX1/rows}"
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once | head -1); case "$WL" in *RED*) echo "$WL"; sleep 300;; *) break;; esac; done; }
for A in "$@"; do
  L=v15_$(echo $A | tr '+' '-')
  W; node fivefix1/run_f1.mjs pairs --base v15 --arm $A --n 300
  W; node fivefix1/run_f1.mjs premium --base v15 --arm $A --n 50 --out prem_$L
  echo "ARM $L DONE"
done
echo "LANE $* DONE"
