#!/bin/sh
# CLINCH1B STOP arm: the fixed plans CLINCH1 picked + the clinch abusers, n=50 a deck, cards only (lane b)
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/wt/clinch1/ops/Tools/pc_watchdog.ps1 -Once | head -1); R=$(echo "$WL" | sed -n 's/.*RAM=\([0-9]*\)%.*/\1/p'); case "$WL" in *RED*) echo "WAIT $WL"; sleep 300;; *) if [ "${R:-99}" -ge 80 ]; then echo "WAIT RAM $R"; sleep 120; else break; fi;; esac; done; }
export MMA_ROWS=E:/FightCamp/wt_tmp/CLINCH1B/rows
cd E:/FightCamp/wt/clinch1/proto/mmaduel/engine/
export CL_CONTENT=clinch1/content_cardsonly.json
W; node clinch1/run_cl.mjs top --arm ON --n 50 --seedbase 3 --label cl_CO --rules '{"clinchBand":1}' --plans 'CL_ELBOW/FIRST/rec4/READ,CL_KNEE/BLOCK/rec4/READ,CL_CLINCH/FIRST/rec4,CL_BREAK/FIRST/rec4,HEAD/GUARD/rec4,MAX/COVER/rec4' --out top_cl_CO_b
echo LANE_TOP_b_DONE
