#!/bin/sh
# S588 fight4: one habit (or a few) against candidate rule switches, one after another (a single low-priority process).
#   sh ops/research/s589_fight4/habit_try.sh <habits> <seed> <n> <name=tune> ...     files: h_<name>_s<seed>.txt
cd "$(dirname "$0")/../../.." || exit 1
H=$1; S=$2; N=$3; shift 3
for a in "$@"; do n=${a%%=*}; t=${a#*=}; node proto/twohands/core/fight4_habits.mjs n=$N seed=$S only=$H tune=$t > ops/research/s589_fight4/h_${n}_s$S.txt 2>&1; echo "== $n ($t)"; grep '^HABIT' ops/research/s589_fight4/h_${n}_s$S.txt | cut -c1-230; done
echo HABIT_TRY_DONE
