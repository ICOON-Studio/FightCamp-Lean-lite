#!/bin/sh
# S590: Arena's FIGHT4THINK2 read again on today's rules (movement cards, range rule, bot gen / trust, leader's Guard).
#   sh ops/research/s590_fight4/think4x.sh <name>=<tune|-> ...   (4x deep bot, seeds 30-33, 3 at a time)
cd "$(dirname "$0")/../../.." || exit 1
O=ops/research/s590_fight4
for a in "$@"; do n=${a%%=*}; t=${a#*=}; for s in 30 31 32 33; do echo "$n $s $t"; done; done |
  xargs -P 3 -L 1 sh -c 'T=""; [ "$2" != "-" ] && T="tune=$2"; node proto/twohands/core/fight4_think.mjs n=10 seed=$1 deepN=96 deepK=24 $T > '"$O"'/t_$0_s$1.txt 2>&1'
echo THINK_DONE
grep -H "THINK" $O/t_*_s*.txt
