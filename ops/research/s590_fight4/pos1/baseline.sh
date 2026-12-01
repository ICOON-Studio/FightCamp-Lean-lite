#!/bin/sh
set -eu
D=ops/research/s590_fight4/pos1
for seed in 30 31; do
 node proto/twohands/core/fight4_habits.mjs n=80 seed=$seed only=plainOnly > $D/base_s${seed}_l1.txt &
 node proto/twohands/core/fight4_habits.mjs n=80 seed=$seed only=plainOnly opp=level2 > $D/base_s${seed}_l2.txt &
 wait
done
