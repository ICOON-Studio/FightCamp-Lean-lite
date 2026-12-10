#!/bin/sh
# CLINCH1 critics round 2: policies n=25, the grid n=25, the picked plans + the best CL_ of each kind n=100
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/wt/clinch1/ops/Tools/pc_watchdog.ps1 -Once | head -1); R=$(echo "$WL" | sed -n 's/.*RAM=\([0-9]*\)%.*/\1/p'); case "$WL" in *RED*) echo "WAIT $WL"; sleep 120;; *) if [ "${R:-99}" -ge 80 ]; then echo "WAIT RAM $R"; sleep 120; else break; fi;; esac; done; }
export MMA_ROWS=E:/FightCamp/wt_tmp/CLINCH1/rows
# (run with CL_CONTENT=clinch1/content_r4.json, which became content_clinch1.json at the end of S612: no override needed now)
cd E:/FightCamp/wt/clinch1/proto/mmaduel/engine
W; node clinch1/run_cl.mjs policies --arm ON --n 25 --label cl_ON2
W; node clinch1/run_cl.mjs grid --arm ON --n 25 --label cl_ON2
P=$(node v15g/pick_top15.mjs "$MMA_ROWS/grid_cl_ON2.jsonl"); P2=$(node clinch1/pick_cl.mjs "$MMA_ROWS/grid_cl_ON2.jsonl" "$P"); echo "picked $P2"
W; node clinch1/run_cl.mjs top --arm ON --n 100 --seedbase 2 --plans "$P2" --label cl_ON2
echo LANE_E_DONE
