#!/bin/sh
set -eu
D=ops/research/s590_fight4/pos1
level=$1
opp=''; [ "$level" = 1 ] || opp=opp=level2
for spec in sample=bot.posSample:1 next=bot.posNext:0.75 turn=bot.posTurn:0.5 together=bot.posSample:1,bot.posNext:0.75,bot.posTurn:0.5; do
 name=${spec%%=*}; tune=${spec#*=}
 for seed in 30 31; do
  echo "START $name s$seed l$level habits"
  node proto/twohands/core/fight4_habits.mjs n=80 seed=$seed only=plainOnly $opp tune=$tune > $D/${name}_s${seed}_l${level}_plain.txt
  echo "DONE $name s$seed l$level habits"
 done
done
