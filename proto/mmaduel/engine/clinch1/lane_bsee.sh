#!/bin/sh
# CLINCH1B (critic B's ask): what the band gives away in the clinch - LOOKAHEAD_BANDSEE (sees STRIKE / GRAPPLE) v LOOKAHEAD (band hidden), 800 bouts
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/wt/clinch1/ops/Tools/pc_watchdog.ps1 -Once | head -1); R=$(echo "$WL" | sed -n 's/.*RAM=\([0-9]*\)%.*/\1/p'); case "$WL" in *RED*) echo "WAIT $WL"; sleep 300;; *) if [ "${R:-99}" -ge 80 ]; then echo "WAIT RAM $R"; sleep 120; else break; fi;; esac; done; }
export MMA_ROWS=E:/FightCamp/wt_tmp/CLINCH1B/rows
cd E:/FightCamp/wt/clinch1/proto/mmaduel/engine/
W; node clinch1/run_cl.mjs premium --arm ON --n 50 --label clB --rules '{"clinchBand":1}' --pairs LOOKAHEAD_BANDSEE:LOOKAHEAD --out premS_clB
echo LANE_SEE_DONE
