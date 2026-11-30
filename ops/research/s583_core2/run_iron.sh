#!/bin/sh
# S583: with punch-then-guard ON the pressure fighter is 56-64% on the stronger bot (N=200). One lever at a time, shape
# mode, both bots; kd = the knockdown probe (a heavy punch landing on a punching man), for information.
cd /e/FightCamp/Lean
O=ops/research/s583_core2
: > $O/jobs_iron.txt
for c in base iron.cardio:3 iron.speed:4 walkin.cost:4 iron.chin:6 kd:1; do
  t=$c; [ "$c" = base ] && t=coverLate:1
  for s in 320 321; do echo "N200 20 $s N=200 $t $c"; done
  for s in 310 311; do echo "d 30 $s lines=0 $t $c"; done
done >> $O/jobs_iron.txt
cat $O/jobs_iron.txt | xargs -P 4 -L 1 sh -c 'node proto/twohands/core/core2_sim.mjs n=$1 seed=$2 reveal=1 show=one lines=0 $3 tune=$4 > ops/research/s583_core2/iron_$0_s$2_$(echo $5 | tr ".:" "__").txt 2>&1'
echo IRON_DONE
