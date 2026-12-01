#!/bin/sh
# S588 fight4 (copy of s587_fight4/round.sh, files land here): one full round against the bars - 4 seeds on both bots (level 1 = weighs the shown odds, level 2 = two-step),
# the fixed lines + the thinking premium + the one-roll test on the level-1 files.
#   [SEEDS="30 31 32 33"] sh ops/research/s587_fight4/round.sh <name> [tune] [jobs=3]
# Files: r_<name>_L<level>_s<seed>.txt ; table: python ops/research/s587_fight4/table.py <name>
# NEVER edit fight4_rules.mjs / fight4_bots.mjs / fight4_sim.mjs while a round runs.
cd "$(dirname "$0")/../../.." || exit 1
O=ops/research/s588_fight4
for s in ${SEEDS:-30 31 32 33}; do
  echo "1 $s lines=1 think=1 flip=1"
  echo "2 $s lines=0 think=0 flip=0"
done | xargs -P ${3:-3} -L 1 sh -c 'node proto/twohands/core/fight4_sim.mjs n=30 seed=$1 level=$0 $2 $3 $4 tune='"$2"' > '"$O"'/r_'"$1"'_L$0_s$1.txt 2>&1'
echo ROUND_DONE
python $O/table.py "$1"
