#!/bin/sh
# PLANWATCH5: the answer-plan tables of a world. Usage: sh runans.sh <world> <skill> <baseA> <baseB> <seedA> <seedB> [P]
W=$1; SK=$2; BA=$3; BB=$4; SA=$5; SB=$6; P=${7:-3}; D=s596_plan5/$W; LOG=E:/FightCamp/wt_tmp/PLANWATCH5; SIM=proto/twohands/core/plan4_sim.mjs
gate() { while ! powershell -NoProfile -ExecutionPolicy Bypass -File ops/Tools/pc_watchdog.ps1 -Once > /dev/null 2>&1; do sleep 300; done; }
job() { gate; echo "$(date +%T) START $*" >> $LOG/${W}_jobs.log; node $SIM "$@" tune=skill:$SK dir=$D src=$D base=$BA,$BB aw=${AW:-rule} >> $LOG/${W}_$(echo "$*" | tr ' =,:/' '_____' | cut -c1-60).log 2>&1; echo "$(date +%T) END rc=$? $*" >> $LOG/${W}_jobs.log; }
pjobs() { while read -r line; do while [ "$(jobs -rp | wc -l)" -ge "$P" ]; do sleep 5; done; job $line & done; wait; }
printf '%s\n' "mode=atable me=silk seed=$SA" "mode=atable me=iron seed=$SA" "mode=atable me=ghost seed=$SA" | pjobs
printf '%s\n' "mode=atable me=silk seed=$SB" "mode=atable me=iron seed=$SB" "mode=atable me=ghost seed=$SB" | pjobs   # the second table reuses the answers written for the first (answers_<aw>_<me>.json)
echo "$(date +%T) ANSWERS $W DONE" >> $LOG/${W}_jobs.log
