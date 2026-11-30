#!/bin/sh
# S584: candidates on FOUR seeds a bot (80 bouts a style = +-11 points; 320 = +-5.5). Skips a run whose file already has a result.
#   sh ops/research/s584_core2/run_round.sh "<cand> <cand> ..." [jobs=5]     cand = base | a tune string (handsBusy:1,busyVs:1)
# Files: silk_<N200|d>_s<seed>_<cand>.txt; the table: python ops/research/s584_core2/table.py
cd /e/FightCamp/Lean
O=ops/research/s584_core2
for s in 320 321; do [ -f $O/silk_N200_s${s}_base.txt ] || cp ops/research/s583_core2/iron_N200_s${s}_base.txt $O/silk_N200_s${s}_base.txt; done
for s in 310 311; do [ -f $O/silk_d_s${s}_base.txt ] || cp ops/research/s583_core2/iron_d_s${s}_base.txt $O/silk_d_s${s}_base.txt; done
: > $O/jobs_round.txt
for c in $1; do
  t=$c; [ "$c" = base ] && t=coverLate:1
  n=$(echo $c | tr ".:," "___")
  for s in ${SN:-320 321 322 323}; do grep -q "win %" $O/silk_N200_s${s}_$n.txt 2>/dev/null || echo "N200 20 $s N=200 $t $n"; done
  for s in ${SD:-310 311 312 313}; do grep -q "win %" $O/silk_d_s${s}_$n.txt 2>/dev/null || echo "d 30 $s lines=0 $t $n"; done
done >> $O/jobs_round.txt
wc -l < $O/jobs_round.txt
cat $O/jobs_round.txt | xargs -P ${2:-5} -L 1 sh -c 'node proto/twohands/core/core2_sim.mjs n=$1 seed=$2 reveal=1 show=one lines=0 $3 tune=$4 > ops/research/s584_core2/silk_$0_s$2_$5.txt 2>&1'
echo ROUND_DONE
python $O/table.py
