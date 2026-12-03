#!/bin/sh
# PLANWATCH5 runner: one world (skill) end to end under round 5 (the habit is a bet). Usage: sh run5.sh <world> <skill> <seedA> <seedB> [P]
# Logs: E:/FightCamp/wt_tmp/PLANWATCH5/<world>_*.log. Every job waits while the PC watchdog reads RED (5 min between looks).
W=$1; SK=$2; SA=$3; SB=$4; P=${5:-3}; D=s596_plan5/$W; LOG=E:/FightCamp/wt_tmp/PLANWATCH5; SIM=proto/twohands/core/plan4_sim.mjs
mkdir -p $LOG
gate() { while ! powershell -NoProfile -ExecutionPolicy Bypass -File ops/Tools/pc_watchdog.ps1 -Once > /dev/null 2>&1; do sleep 300; done; }
export -f gate 2>/dev/null
job() { gate; echo "$(date +%T) START $*" >> $LOG/${W}_jobs.log; node $SIM "$@" tune=skill:$SK dir=$D >> $LOG/${W}_$(echo "$*" | tr ' =,:/' '_____' | cut -c1-60).log 2>&1; echo "$(date +%T) END rc=$? $*" >> $LOG/${W}_jobs.log; }
pjobs() { while read -r line; do while [ "$(jobs -rp | wc -l)" -ge "$P" ]; do sleep 5; done; job $line & done; wait; }
if [ "$ONLY" != ctable ]; then
printf '%s\n' "mode=climb me=silk vs=all" "mode=climb me=iron vs=all" "mode=climb me=ghost vs=all" \
  "mode=climb me=silk vs=silk" "mode=climb me=silk vs=iron" "mode=climb me=silk vs=ghost" "mode=climb me=iron vs=silk" "mode=climb me=iron vs=iron" \
  "mode=climb me=iron vs=ghost" "mode=climb me=ghost vs=silk" "mode=climb me=ghost vs=iron" "mode=climb me=ghost vs=ghost" | pjobs
printf '%s\n' "mode=climb me=silk vs=all extra=1" "mode=climb me=iron vs=all extra=1" "mode=climb me=ghost vs=all extra=1" | pjobs
job mode=meta seed=24 gens=2
fi
printf '%s\n' "mode=ctable src=$D me=silk seed=$SA" "mode=ctable src=$D me=iron seed=$SA" "mode=ctable src=$D me=ghost seed=$SA" \
  "mode=ctable src=$D me=silk seed=$SB" "mode=ctable src=$D me=iron seed=$SB" "mode=ctable src=$D me=ghost seed=$SB" | pjobs
echo "$(date +%T) WORLD $W DONE" >> $LOG/${W}_jobs.log
