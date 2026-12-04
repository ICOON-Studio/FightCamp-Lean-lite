#!/bin/sh
# PLANWATCH6 queue runner: every line of the queue file is one table job "<world> <skill> <tilt> <src> <seed> <me> <ctable|atable> <nT>".
# The plans are round 5's (s596_plan5/<src>: meta_pop_s24 + answers_climb_*.json); only the bouts are re-played at the tilt (tiltK 0 = a fixed tilt).
# Parallel: 1 job while the owner's game (ArcheAge) runs, else CAP (default 3). Every job waits while the PC watchdog reads RED.
Q=$1; LOG=E:/FightCamp/wt_tmp/PLANWATCH6; SIM=proto/twohands/core/plan4_sim.mjs; mkdir -p $LOG
gate() { while ! powershell -NoProfile -ExecutionPolicy Bypass -File ops/Tools/pc_watchdog.ps1 -Once > /dev/null 2>&1; do sleep 300; done; }
cap() { if tasklist 2>/dev/null | grep -qi archeage; then echo 1; else echo ${CAP:-3}; fi; }
job() { W=$1; SK=$2; TI=$3; SRC=s596_plan5/$4; S=$5; ME=$6; K=$7; NT=$8; D=s596_plan6/$W; mkdir -p ops/research/$D; [ -f ops/research/$D/answers_climb_$ME.json ] || cp ops/research/$SRC/answers_climb_$ME.json ops/research/$D/
  BASE=$(ls ops/research/$SRC/table_ans_climb_silk_s*.json | sed 's/.*_s\([0-9]*\)\.json/\1/' | head -2 | tr '\n' ',' | sed 's/,$//')
  gate; echo "$(date +%T) START $*" >> $LOG/queue_jobs.log
  node $SIM mode=$K me=$ME seed=$S base=$BASE aw=climb tune=skill:$SK,tiltK:0,tilt:$TI dir=$D src=$SRC nT=$NT > $LOG/${W}_${K}_${ME}_${S}.log 2>&1
  echo "$(date +%T) END rc=$? $*" >> $LOG/queue_jobs.log; }
while read -r line; do [ -z "$line" ] && continue; while [ "$(jobs -rp | wc -l)" -ge "$(cap)" ]; do sleep 20; done; job $line & sleep 2; done < $Q
wait; echo "$(date +%T) QUEUE $Q DONE" >> $LOG/queue_jobs.log
