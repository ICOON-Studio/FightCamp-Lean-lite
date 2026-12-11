#!/bin/sh
# CLINCH1B: the Read premium with / without the hidden band (LOOKAHEAD v LOOKAHEAD_NOREAD, 800 bouts, the same seeds) - critic A's first ask
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/wt/clinch1/ops/Tools/pc_watchdog.ps1 -Once | head -1); R=$(echo "$WL" | sed -n 's/.*RAM=\([0-9]*\)%.*/\1/p'); case "$WL" in *RED*) echo "WAIT $WL"; sleep 300;; *) if [ "${R:-99}" -ge 80 ]; then echo "WAIT RAM $R"; sleep 120; else break; fi;; esac; done; }
export MMA_ROWS=E:/FightCamp/wt_tmp/CLINCH1B/rows
cd E:/FightCamp/wt/clinch1/proto/mmaduel/engine/
W; node clinch1/run_cl.mjs premium --arm ON --n 50 --label clB --rules '{"clinchBand":1}' --pairs LOOKAHEAD:LOOKAHEAD_NOREAD --out premR_clB
echo LANE_R_clB_DONE
