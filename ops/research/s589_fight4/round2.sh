#!/bin/sh
# S589 fight4: round.sh with a choice of bots. LEVELS="2" = the two-step bot only (4 seeds, no lines / think / flip).
#   [SEEDS="30 31 32 33"] [LEVELS="1 2"] sh ops/research/s589_fight4/round2.sh <name> [tune] [jobs=3]
# NEVER edit fight4_rules.mjs / fight4_bots.mjs / fight4_sim.mjs while a round runs (a new default; a new OFF switch is safe).
cd "$(dirname "$0")/../../.." || exit 1
O=ops/research/s589_fight4
for s in ${SEEDS:-30 31 32 33}; do for l in ${LEVELS:-1 2}; do
  if [ "$l" = 1 ]; then echo "1 $s lines=1 think=1 flip=1"; else echo "2 $s lines=0 think=0 flip=0"; fi
done; done | xargs -P ${3:-3} -L 1 sh -c 'node proto/twohands/core/fight4_sim.mjs n=30 seed=$1 level=$0 $2 $3 $4 tune='"$2"' > '"$O"'/r_'"$1"'_L$0_s$1.txt 2>&1'
echo ROUND_DONE
python $O/table.py "$1"
