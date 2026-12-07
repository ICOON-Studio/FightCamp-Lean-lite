#!/bin/sh
# V15MIX1 screening driver (run from proto/mmaduel/engine): sh v15/screen15.sh <part> ARM [ARM...]
# part all | play (pairs + Read rows + plans) | mirror. Per arm: pairs 16 x n=150, Read rows 3 x 16 x n=50, the screening plans
# (READCARD1's + always Guard / always Basic Cover + max the meter) 4 x n=100 v LOOKAHEAD, mirror 4 x n=400.
# The watchdog before every batch; RED = wait 5 min.
export MMA_ROWS="${MMA_ROWS:-E:/FightCamp/wt_tmp/V15MIX1}"
PLANS="${PLANS:-TD/FIRST/rec4/READ,BODY/FIRST/rec4/READ,SUB/FIRST/rec4/READ,FEINT/FIRST/rec4/READ,SETUP/FIRST/rec4/READ,MAX/FIRST/rec4/READ,HEAD/FIRST/rec4/READ,CLINCH/FIRST/rec4/READ,BODY/FIRST/rec4,PASSIVE/FIRST/rec4/READ,FARM/FIRST/READ,LOOKAHEAD,GREEDY,MAX/GUARD/rec4,BODY/GUARD/rec4,TD/GUARD/rec4,SUB/GUARD/rec4,BODY/GUARD/rec4/READ,MAX/COVER/rec4,BODY/COVER/rec4,TD/COVER/rec4,BODY/COVER/rec4/READ,METER/FIRST/rec4/READ,METER/FIRST/rec4}"
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once | head -1); echo "$WL"; case "$WL" in *RED*) sleep 300;; *) break;; esac; done; }
P="$1"; shift
for A in "$@"; do
  L="${LABEL:-$A}"
  if [ "$P" != mirror ]; then
    W; node v15/run15.mjs pairs --arm "$A" --n "${NP:-150}" --label "$L" --out "spairs_$L" || echo "FAIL pairs $A"
    W; node v15/run15.mjs premium --arm "$A" --n "${NR:-50}" --label "$L" --out "prem_$L" || echo "FAIL premium $A"
    W; node v15/run15.mjs top --arm "$A" --n "${NT:-100}" --label "$L" --out "stop_$L" --plans "$PLANS" || echo "FAIL top $A"
  fi
  if [ "$P" != play ]; then W; node v15/run15.mjs mirror --arm "$A" --n "${NM:-400}" --label "$L" || echo "FAIL mirror $A"; fi
  echo "SCREENED $P $A"
done
