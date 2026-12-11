#!/bin/sh
# CLINCH1B control: the same 800 seeds with the band shown (CLINCH1's final design as merged)
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/wt/clinch1/ops/Tools/pc_watchdog.ps1 -Once | head -1); R=$(echo "$WL" | sed -n 's/.*RAM=\([0-9]*\)%.*/\1/p'); case "$WL" in *RED*) echo "WAIT $WL"; sleep 300;; *) if [ "${R:-99}" -ge 80 ]; then echo "WAIT RAM $R"; sleep 120; else break; fi;; esac; done; }
export MMA_ROWS=E:/FightCamp/wt_tmp/CLINCH1B/rows
cd E:/FightCamp/wt/clinch1/proto/mmaduel/engine/
W; node clinch1/run_cl.mjs premium --arm ON --n 50 --label cl_ON2 --pairs LOOKAHEAD:LOOKAHEAD_CLBLIND --out premB_cl_ON2
echo LANE_B0_DONE
