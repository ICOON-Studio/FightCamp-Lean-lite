#!/bin/sh
# CLINCH1 full instrument, lane b: policies n=25, the whole fixed-plan grid n=25 a deck (incl. the CL_ abusers), the picked plans + the best CL_ plan of each kind re-run n=100
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/wt/clinch1/ops/Tools/pc_watchdog.ps1 -Once | head -1); R=$(echo "$WL" | sed -n 's/.*RAM=\([0-9]*\)%.*/\1/p'); case "$WL" in *RED*) echo "WAIT $WL"; sleep 120;; *) if [ "${R:-99}" -ge 80 ]; then echo "WAIT RAM $R"; sleep 120; else break; fi;; esac; done; }
export MMA_ROWS=E:/FightCamp/wt_tmp/CLINCH1/rows
cd E:/FightCamp/wt/clinch1/proto/mmaduel/engine
W; node clinch1/run_cl.mjs policies --arm ON --n 25
W; node clinch1/run_cl.mjs grid --arm ON --n 25
P=$(node v15g/pick_top15.mjs "$MMA_ROWS/grid_cl_ON.jsonl"); P2=$(node clinch1/pick_cl.mjs "$MMA_ROWS/grid_cl_ON.jsonl" "$P"); echo "picked $P2"
W; node clinch1/run_cl.mjs top --arm ON --n 100 --seedbase 2 --plans "$P2"
echo LANE_B_DONE
