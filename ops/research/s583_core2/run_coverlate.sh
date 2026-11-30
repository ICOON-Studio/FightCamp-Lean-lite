#!/bin/sh
# S583: PUNCH, THEN GUARD = the guard goes up after your punch (TUNE.coverLate). Off v on, shape mode (one beat shown),
# on TWO bots: the default and the stronger one (N=200). 4 jobs at a time, low priority (the sim sets it).
cd /e/FightCamp/Lean
O=ops/research/s583_core2
run() { node proto/twohands/core/core2_sim.mjs n=$2 seed=$3 reveal=1 show=one $4 tune=coverLate:$5 > $O/coverlate_$1_s$3_$5.txt 2>&1; }
for s in 310 311 312; do for v in 0 1; do echo "d 30 $s lines=1 $v"; done; done > $O/jobs.txt
for s in 320 321; do for v in 0 1; do echo "N200 20 $s N=200 $v"; done; done >> $O/jobs.txt
export -f run 2>/dev/null
cat $O/jobs.txt | xargs -P 4 -L 1 sh -c 'node proto/twohands/core/core2_sim.mjs n=$1 seed=$2 reveal=1 show=one $3 tune=coverLate:$4 > ops/research/s583_core2/coverlate_$0_s$2_$4.txt 2>&1'
echo COVERLATE_DONE
