#!/bin/sh
# CLINCH1B step 1: the thinking premium, band hidden (clinchBand 1) - LOOKAHEAD v LOOKAHEAD_CLBLIND, n=50 x 16 = 800 bouts
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/wt/clinch1/ops/Tools/pc_watchdog.ps1 -Once | head -1); R=$(echo "$WL" | sed -n 's/.*RAM=\([0-9]*\)%.*/\1/p'); case "$WL" in *RED*) echo "WAIT $WL"; sleep 300;; *) if [ "${R:-99}" -ge 80 ]; then echo "WAIT RAM $R"; sleep 120; else break; fi;; esac; done; }
export MMA_ROWS=E:/FightCamp/wt_tmp/CLINCH1B/rows
cd E:/FightCamp/wt/clinch1/proto/mmaduel/engine/
W; node clinch1/run_cl.mjs premium --arm ON --n 50 --label clB --rules '{"clinchBand":1}' --pairs LOOKAHEAD:LOOKAHEAD_CLBLIND --out premB_clB
echo LANE_B1_DONE
