#!/bin/sh
# S585: core3 candidates on FOUR seeds a bot (80 bouts a style = +-11 points; 320 = +-5.5). Skips a finished run.
#   sh ops/research/s585_core3/run_round.sh "<cand> <cand> ..." [jobs=5]     cand = base | a tune string (kdWin:3,moExch:1)
# Files: c3_<N200|d>_s<seed>_<cand>.txt; the table: python ops/research/s585_core3/table.py
# NEVER edit core3_rules.mjs / core3_bots.mjs / core3_sim.mjs while a round runs (each run is a new node process).
cd /e/FightCamp/Lean
O=ops/research/s585_core3
: > $O/jobs_round.txt
for c in $1; do
  t=$c; [ "$c" = base ] && t=shapeShow:1
  n=$(echo $c | tr ".:," "___")
  for s in ${SN:-420 421 422 423}; do grep -q "^pairs:" $O/c3_N200_s${s}_$n.txt 2>/dev/null || echo "N200 20 $s N=200 $t $n"; done
  for s in ${SD:-410 411 412 413}; do grep -q "^pairs:" $O/c3_d_s${s}_$n.txt 2>/dev/null || echo "d 30 $s lines=${LINES:-0} $t $n"; done
done >> $O/jobs_round.txt
wc -l < $O/jobs_round.txt
cat $O/jobs_round.txt | xargs -P ${2:-5} -L 1 sh -c 'node proto/twohands/core/core3_sim.mjs n=$1 seed=$2 reveal=1 show=one lines=0 $3 tune=$4 > ops/research/s585_core3/c3_$0_s$2_$5.txt 2>&1'
echo ROUND_DONE
python $O/table.py
