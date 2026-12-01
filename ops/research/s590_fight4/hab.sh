#!/bin/sh
# S590: habits, 2 seeds, 3 at a time.  sh ops/research/s590_fight4/hab.sh <name> <only=a,b,c> [tune] [extra arg e.g. opp=level2]
cd "$(dirname "$0")/../../.." || exit 1
O=ops/research/s590_fight4
for h in $(echo "$2" | tr ',' ' '); do for s in 30 31; do echo "$h $s"; done; done |
  xargs -P 3 -L 1 sh -c 'node proto/twohands/core/fight4_habits.mjs n=80 seed=$1 only=$0 '"${3:+tune=$3}"' '"$4"' > '"$O"'/h_'"$1"'_$0_s$1.txt 2>&1'
echo HAB_DONE
grep -h "^HABIT" $O/h_$1_*_s*.txt | cut -c1-260
