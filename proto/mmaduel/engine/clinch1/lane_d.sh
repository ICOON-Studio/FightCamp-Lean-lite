#!/bin/sh
# CLINCH1 critics round 2 (content_r4.json until it replaces content_clinch1.json): pairs n=300 + premiums n=50 incl. the clinch-blind bot
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/wt/clinch1/ops/Tools/pc_watchdog.ps1 -Once | head -1); R=$(echo "$WL" | sed -n 's/.*RAM=\([0-9]*\)%.*/\1/p'); case "$WL" in *RED*) echo "WAIT $WL"; sleep 120;; *) if [ "${R:-99}" -ge 80 ]; then echo "WAIT RAM $R"; sleep 120; else break; fi;; esac; done; }
export MMA_ROWS=E:/FightCamp/wt_tmp/CLINCH1/rows
# (run with CL_CONTENT=clinch1/content_r4.json, which became content_clinch1.json at the end of S612: no override needed now)
cd E:/FightCamp/wt/clinch1/proto/mmaduel/engine
W; node clinch1/run_cl.mjs pairs --arm ON --n 300 --label cl_ON2
W; node clinch1/run_cl.mjs premium --arm ON --n 50 --label cl_ON2 --pairs LOOKAHEAD:LOOKAHEAD_NOREAD,LOOKAHEAD_ORACLE:LOOKAHEAD_NOREAD,LOOKAHEAD:GREEDY,LOOKAHEAD:LOOKAHEAD_CLBLIND --out prem_cl_ON2
echo LANE_D_DONE
