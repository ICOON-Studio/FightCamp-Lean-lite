#!/bin/sh
# S590: one pairing only, the one-step bot, 4 seeds, 60 bouts a seed - a quick screen before a full round2.sh.
#   [IDS=silk,iron] [LEVEL=1] sh ops/research/s590_fight4/pair.sh <name>=<tune|-> ...
cd "$(dirname "$0")/../../.." || exit 1
O=ops/research/s590_fight4
for a in "$@"; do n=${a%%=*}; t=${a#*=}; for s in 30 31 32 33; do echo "$n $s $t"; done; done |
  xargs -P 3 -L 1 sh -c 'T=""; [ "$2" != "-" ] && T="tune=$2"; node proto/twohands/core/fight4_sim.mjs n=30 seed=$1 level='"${LEVEL:-1}"' lines=0 ids='"${IDS:-silk,iron}"' $T > '"$O"'/p_$0_s$1.txt 2>&1'
echo PAIR_DONE
for a in "$@"; do n=${a%%=*}; printf "%s: " "$n"; grep -h "^pairs" $O/p_${n}_s*.txt | sed 's/pairs: //' | tr '\n' ' '; printf " | guard: "; grep -h "leader's guard" $O/p_${n}_s*.txt | sed 's/.*played //' | tr '\n' ' '; echo; done
