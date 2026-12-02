#!/bin/sh
# FIGHT4MMA0 tables: sh ops/research/s591_fight4m/run.sh <name> "<tune>" [seeds]  -> 4 seeds x 15 bouts an ordered pair (30 a pairing a seed), the fixed lines; 2 node jobs at a time
cd "$(dirname "$0")/../../../proto/twohands/core" || exit 1
export name="$1" tune="$2" out=../../../ops/research/s591_fight4m
seeds=${3:-"41 42 43 44"}
for s in $seeds; do echo $s; done | xargs -P 2 -I{} sh -c 'node fight4m_sim.mjs n=15 seed=$1 lines=1 tune=$tune > $out/${name}_s$1.txt 2>&1' _ {}
echo "DONE $name"
