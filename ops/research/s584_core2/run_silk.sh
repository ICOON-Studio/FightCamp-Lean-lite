#!/bin/sh
# S584 IRON2BOT: the read-out (why_*.txt) says the OUT-FIGHTER is the weak one on the stronger bot (Silk 31% v Iron, 30-39%
# v Ghost; Iron v Ghost even). One rule switch at a time, shape mode, both bots, the S583 seeds (base = s583_core2/iron_*_base.txt).
#   sh ops/research/s584_core2/run_silk.sh "<cand> <cand> ..."   (cand = tune string, e.g. handsBusy:1 or handsBusy:1,pivot:1)
cd /e/FightCamp/Lean
O=ops/research/s584_core2
: > $O/jobs_silk.txt
for c in ${1:-handsBusy:1 jabStop:1 jabStop:2 pivot:1}; do
  for s in 320 321; do echo "N200 20 $s N=200 $c"; done
  for s in 310 311; do echo "d 30 $s lines=0 $c"; done
done >> $O/jobs_silk.txt
cat $O/jobs_silk.txt | xargs -P 4 -L 1 sh -c 'node proto/twohands/core/core2_sim.mjs n=$1 seed=$2 reveal=1 show=one lines=0 $3 tune=$4 > ops/research/s584_core2/silk_$0_s$2_$(echo $4 | tr ".:," "___").txt 2>&1'
echo SILK_DONE
for f in $O/silk_*.txt; do echo "$f $(sed -n 2p $f)"; done
