#!/bin/sh
# PLANWATCH6 runner: the tables of one world (round 5's plans and prepared answers, from s596_plan5/<src>) re-played at a fixed habit tilt.
# Usage: sh runtilt.sh <world> <skill> <tilt> <src> <seedA,seedB> <nT> [P] [me list]
# The plans are NOT re-climbed: the meta (meta_pop_s24) and the answers (answers_climb_*.json) are round 5's; only the bouts are re-played.
# Logs: E:/FightCamp/wt_tmp/PLANWATCH6/. Every job waits while the PC watchdog reads RED.
W=$1; SK=$2; TI=$3; SRC=s596_plan5/$4; SEEDS=$5; NT=$6; P=${7:-4}; MES=${8:-silk iron ghost}; D=s596_plan6/$W; LOG=E:/FightCamp/wt_tmp/PLANWATCH6; SIM=proto/twohands/core/plan4_sim.mjs
mkdir -p $LOG ops/research/$D; cp ops/research/$SRC/answers_climb_*.json ops/research/$D/
BASE=$(ls ops/research/$SRC/table_ans_climb_silk_s*.json | sed 's/.*_s\([0-9]*\)\.json/\1/' | head -2 | tr '\n' ',' | sed 's/,$//')
gate() { while ! powershell -NoProfile -ExecutionPolicy Bypass -File ops/Tools/pc_watchdog.ps1 -Once > /dev/null 2>&1; do sleep 300; done; }
job() { gate; echo "$(date +%T) START $*" >> $LOG/${W}_jobs.log; node $SIM "$@" tune=skill:$SK,tiltK:0,tilt:$TI dir=$D src=$SRC nT=$NT >> $LOG/${W}_$(echo "$*" | tr ' =,:/' '_____' | cut -c1-60).log 2>&1; echo "$(date +%T) END rc=$? $*" >> $LOG/${W}_jobs.log; }
pjobs() { while read -r line; do while [ "$(jobs -rp | wc -l)" -ge "$P" ]; do sleep 5; done; job $line & done; wait; }
for s in $(echo $SEEDS | tr ',' ' '); do for me in $MES; do echo "mode=ctable me=$me seed=$s"; done; done | pjobs
for s in $(echo $SEEDS | tr ',' ' '); do for me in $MES; do echo "mode=atable me=$me seed=$s base=$BASE aw=climb"; done; done | pjobs
echo "$(date +%T) WORLD $W DONE" >> $LOG/${W}_jobs.log
