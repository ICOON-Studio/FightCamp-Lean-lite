#!/bin/sh
# GUARDPOOL1 screening driver: sh v15g/screen15.sh ARM [ARM...]  (run from proto/mmaduel/engine)
# per arm: pairs 16 x n=150, Read rows 3 x 16 x n=50, the screening plans (READCARD1's 13 + always Guard / always Basic Cover) 4 x n=100
# v LOOKAHEAD. Env EXTRA = --extra JSON, LABEL = row label. The watchdog before every batch; RED = wait 5 min.
export MMA_ROWS="${MMA_ROWS:-E:/FightCamp/wt_tmp/GUARDPOOL1}"
PLANS="${PLANS:-TD/FIRST/rec4/READ,BODY/FIRST/rec4/READ,SUB/FIRST/rec4/READ,FEINT/FIRST/rec4/READ,SETUP/FIRST/rec4/READ,MAX/FIRST/rec4/READ,HEAD/FIRST/rec4/READ,CLINCH/FIRST/rec4/READ,BODY/FIRST/rec4,PASSIVE/FIRST/rec4/READ,FARM/FIRST/READ,LOOKAHEAD,GREEDY,MAX/GUARD/rec4,HEAD/GUARD/rec4,BODY/GUARD/rec4,TD/GUARD/rec4,SUB/GUARD/rec4,BODY/GUARD/rec4/READ,HEAD/GUARD/rec4/READ,MAX/COVER/rec4,BODY/COVER/rec4,TD/COVER/rec4,BODY/COVER/rec4/READ}"
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once | head -1); echo "$WL"; case "$WL" in *RED*) sleep 300;; *) break;; esac; done; }
for A in "$@"; do
  L="${LABEL:-$A}"
  W; node v15g/run15.mjs pairs --arm "$A" --n "${NP:-150}" --label "$L" --out "spairs_$L" ${EXTRA:+--extra "$EXTRA"} || echo "FAIL pairs $A"
  W; node v15g/run15.mjs premium --arm "$A" --n "${NR:-50}" --label "$L" --out "prem_$L" ${EXTRA:+--extra "$EXTRA"} || echo "FAIL premium $A"
  W; node v15g/run15.mjs top --arm "$A" --n "${NT:-100}" --label "$L" --out "stop_$L" --plans "$PLANS" ${EXTRA:+--extra "$EXTRA"} || echo "FAIL top $A"
  echo "SCREENED $A"
done
