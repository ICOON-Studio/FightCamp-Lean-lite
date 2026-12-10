#!/bin/sh
# CLINCH1 full instrument, lane a: pairs n=300 + premium n=50 (incl. LOOKAHEAD v LOOKAHEAD_CLBLIND), the watchdog + RAM < 80 before each batch
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/wt/clinch1/ops/Tools/pc_watchdog.ps1 -Once | head -1); R=$(echo "$WL" | sed -n 's/.*RAM=\([0-9]*\)%.*/\1/p'); case "$WL" in *RED*) echo "WAIT $WL"; sleep 120;; *) if [ "${R:-99}" -ge 80 ]; then echo "WAIT RAM $R"; sleep 120; else break; fi;; esac; done; }
export MMA_ROWS=E:/FightCamp/wt_tmp/CLINCH1/rows
cd E:/FightCamp/wt/clinch1/proto/mmaduel/engine
W; node clinch1/run_cl.mjs pairs --arm ON --n 300
W; node clinch1/run_cl.mjs premium --arm ON --n 50 --pairs LOOKAHEAD:LOOKAHEAD_NOREAD,LOOKAHEAD_ORACLE:LOOKAHEAD_NOREAD,LOOKAHEAD:GREEDY,LOOKAHEAD:LOOKAHEAD_CLBLIND --out prem_cl_ON
echo LANE_A_DONE
