#!/bin/sh
# CLINCH1B STOP arm: the clinch of cards only (content_cardsonly.json, band hidden): the one-rep trial, then pairs n=300 + the premiums n=50
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/wt/clinch1/ops/Tools/pc_watchdog.ps1 -Once | head -1); R=$(echo "$WL" | sed -n 's/.*RAM=\([0-9]*\)%.*/\1/p'); case "$WL" in *RED*) echo "WAIT $WL"; sleep 300;; *) if [ "${R:-99}" -ge 80 ]; then echo "WAIT RAM $R"; sleep 120; else break; fi;; esac; done; }
export MMA_ROWS=E:/FightCamp/wt_tmp/CLINCH1B/rows
cd E:/FightCamp/wt/clinch1/proto/mmaduel/engine/
export CL_CONTENT=clinch1/content_cardsonly.json
W; node clinch1/run_cl.mjs onerep --arm ON --n 50 --label cl_CO --rules '{"clinchBand":1}'
W; node clinch1/run_cl.mjs pairs --arm ON --n 300 --label cl_CO --rules '{"clinchBand":1}'
W; node clinch1/run_cl.mjs premium --arm ON --n 50 --label cl_CO --rules '{"clinchBand":1}' --pairs LOOKAHEAD:LOOKAHEAD_NOREAD,LOOKAHEAD_ORACLE:LOOKAHEAD_NOREAD,LOOKAHEAD:GREEDY,LOOKAHEAD:LOOKAHEAD_CLBLIND --out prem_cl_CO
echo LANE_CO_DONE
