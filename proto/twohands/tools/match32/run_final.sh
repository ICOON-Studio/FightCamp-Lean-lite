#!/bin/sh
# MATCH32 final probe of B2 (go on / stand): 4 seeds; arms R,B (120 bouts a seed), D,G,S8 and S12,S16,S20 (60 a seed), M (the meter, 6 a seed).
# PART=1 runs the R,B jobs, PART=2 the rest; JOBS = node jobs at once (at most 4 with the controls). Logs E:/FightCamp/wt_tmp/MATCH32/fin_*.log
cd "$(dirname "$0")"
OUT=E:/FightCamp/wt_tmp/MATCH32
for s in 40 41 42 43; do
  if [ "${PART:-1}" = 1 ]; then echo "fin_RB_$s v=B2 seed=$s arms=R,B"; else
  echo "fin_DG_$s v=B2 seed=$s arms=D,G,S8"
  echo "fin_SS_$s v=B2 seed=$s arms=S12,S16,S20"
  echo "fin_M_$s v=B2 seed=$s arms=M nMeter=6 every=4"; fi
done | xargs -P ${JOBS:-1} -L 1 sh -c 'T=$0; node probe.mjs n=120 nDeg=60 "$@" > '"$OUT"'/$T.log 2>&1'
echo MATCH32_FINAL_DONE > $OUT/final${PART:-1}_done.flag
