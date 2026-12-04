#!/bin/sh
# MATCH32 control arms: today (0), F (today + flat +15% leader damage), T (today + A's trade filter) - arms R and B, 4 seeds x 120 bouts;
# today's depth meter (arm M, 6 bouts a seed). At most 3 node jobs here (the 4th slot is the trial / the B2 run). Logs: E:/FightCamp/wt_tmp/MATCH32/ctl_*.log
cd "$(dirname "$0")"
OUT=E:/FightCamp/wt_tmp/MATCH32
for s in 40 41 42 43; do
  echo "ctl_0_$s v=0 seed=$s arms=R,B"
  echo "ctl_F_$s v=F seed=$s arms=R,B"
  echo "ctl_T_$s v=T seed=$s arms=R,B"
  echo "ctl_M0_$s v=0 seed=$s arms=M nMeter=6 every=4"
done | xargs -P ${JOBS:-3} -L 1 sh -c 'T=$0; node probe.mjs n=120 "$@" > '"$OUT"'/$T.log 2>&1'
echo MATCH32_CONTROLS_DONE > $OUT/controls_done.flag
