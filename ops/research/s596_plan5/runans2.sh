#!/bin/sh
# PLANWATCH5: the second answer table of k75 / k90, each job as soon as that fighter's answers exist (answers_climb_<me>.json). P=2.
LOG=E:/FightCamp/wt_tmp/PLANWATCH5; SIM=proto/twohands/core/plan4_sim.mjs; P=2
gate() { while ! powershell -NoProfile -ExecutionPolicy Bypass -File ops/Tools/pc_watchdog.ps1 -Once > /dev/null 2>&1; do sleep 300; done; }
job() { W=$1; SK=$2; ME=$3; S=$4; BA=$5; BB=$6; D=s596_plan5/$W
  while [ ! -f ops/research/$D/answers_climb_$ME.json ]; do sleep 60; done; gate
  echo "$(date +%T) START mode=atable me=$ME seed=$S" >> $LOG/${W}_jobs.log
  node $SIM mode=atable me=$ME seed=$S tune=skill:$SK dir=$D src=$D base=$BA,$BB aw=climb >> $LOG/${W}_atable2_$ME_$S.log 2>&1
  echo "$(date +%T) END rc=$? mode=atable me=$ME seed=$S" >> $LOG/${W}_jobs.log; }
while read -r line; do while [ "$(jobs -rp | wc -l)" -ge "$P" ]; do sleep 5; done; job $line & done <<EOF
k75 0.75 silk 54 53 54
k75 0.75 iron 54 53 54
k90 0.9 iron 56 55 56
k75 0.75 ghost 54 53 54
k90 0.9 silk 56 55 56
k90 0.9 ghost 56 55 56
EOF
wait
echo "$(date +%T) SECOND TABLES DONE" >> $LOG/k90_jobs.log
