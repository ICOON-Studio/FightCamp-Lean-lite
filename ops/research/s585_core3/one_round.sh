#!/bin/sh
# S585: core3 as ONE step (no shape reveal, no second pass: reveal=0) - candidates on N seeds a bot, fixed lines on the default bot.
#   [SN="420 421"] [SD="410 411"] sh ops/research/s585_core3/one_round.sh "<cand> <cand>" [jobs=5]    cand = base | a tune string
# Files: c3_<N200|d>_s<seed>_one_<cand>.txt ; table: python ops/research/s585_core3/table.py one_ ; lines: grep -h "^LINE" on the d files.
# NEVER edit core3_rules.mjs / core3_bots.mjs / core3_sim.mjs while a round runs.
cd "$(dirname "$0")/../../.." || exit 1
O=ops/research/s585_core3
for c in $1; do
  t=$c; [ "$c" = base ] && t=shapeShow:1
  n=one_$(echo $c | tr ".:," "___")
  for s in ${SN:-420 421 422 423}; do grep -q "^pairs:" $O/c3_N200_s${s}_$n.txt 2>/dev/null || echo "N200 20 $s N=200 lines=0 $t $n"; done
  for s in ${SD:-410 411 412 413}; do grep -q "^pairs:" $O/c3_d_s${s}_$n.txt 2>/dev/null || echo "d 30 $s N=90 lines=1 $t $n"; done
done > $O/jobs_one.txt
wc -l < $O/jobs_one.txt
cat $O/jobs_one.txt | xargs -P ${2:-5} -L 1 sh -c 'node proto/twohands/core/core3_sim.mjs n=$1 seed=$2 reveal=0 $3 $4 tune=$5 > ops/research/s585_core3/c3_$0_s$2_$6.txt 2>&1'
echo ONE_ROUND_DONE
python $O/table.py one_
for c in $1; do n=one_$(echo $c | tr ".:," "___"); echo "LINES $n: $(grep -h '^LINE' $O/c3_d_s*_$n.txt | sed 's/ of 135 v the fair bot//;s/LINE //;s/: wins//' | awk '{a[$1]=a[$1]" "$2} END {for (k in a) printf "%s%s | ", k, a[k]}')"; done
