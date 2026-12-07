#!/bin/sh
# SIGNATURE1 screening driver (run from proto/mmaduel/engine): sh v15s/screen15.sh ARM [ARM...]
# per arm: pairs 16 x n=150, Read rows 3 x 16 x n=50, the screening plans 4 x n=100 v LOOKAHEAD, mirror 4 x n=400. EXTRA = --extra JSON.
PLANS="${PLANS:-TD/FIRST/rec4/READ,BODY/FIRST/rec4/READ,SUB/FIRST/rec4/READ,FEINT/FIRST/rec4/READ,SETUP/FIRST/rec4/READ,MAX/FIRST/rec4/READ,HEAD/FIRST/rec4/READ,CLINCH/FIRST/rec4/READ,BODY/FIRST/rec4,PASSIVE/FIRST/rec4/READ,FARM/FIRST/READ,METER/FIRST/rec4/READ,METER/FIRST/rec4,LOOKAHEAD,GREEDY}"
for A in "$@"; do
  powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once | head -1
  L="${LABEL:-$A}"
  node v15s/run15.mjs pairs --arm "$A" --n "${NP:-150}" --label "$L" --out "spairs_$L" ${EXTRA:+--extra "$EXTRA"} || echo "FAIL pairs $A"
  node v15s/run15.mjs premium --arm "$A" --n "${NR:-50}" --label "$L" --out "prem_$L" ${EXTRA:+--extra "$EXTRA"} || echo "FAIL premium $A"
  [ -n "$SKIP_TOP" ] || node v15s/run15.mjs top --arm "$A" --n "${NT:-100}" --label "$L" --out "stop_$L" --plans "$PLANS" ${EXTRA:+--extra "$EXTRA"} || echo "FAIL top $A"
  node v15s/run15.mjs mirror --arm "$A" --n "${NM:-400}" --label "$L" ${EXTRA:+--extra "$EXTRA"} || echo "FAIL mirror $A"
done
