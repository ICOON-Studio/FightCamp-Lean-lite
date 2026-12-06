#!/usr/bin/env bash
# SYNERGY2B runner: each job its own node process, 2 at a time (brief: at most 2 node processes); the PC watchdog before each job (RED = wait);
# a job whose output file exists is skipped (a rerun resumes).
#   bash proto/twohands/tools/synergy2b/synergy2b_run.sh "answer:C@coSide=25:1 answer:C@coSide=25:2 arm:C@coSide=25 grid:C@coSide=25 seed2:..."
#   answer:<spec>:<lv>[:seed]   arm:<spec>   seed2:<spec> (the arm on seed 2)   grid:<spec>
cd "$(dirname "$0")/../../../.." || exit 1
JOBS="$1"; LOG=docs/synergy2b/runner.log; mkdir -p docs/synergy2b
job() { IFS=: read -r kind spec lv sd <<< "$1"; seed=${sd:-1}; t=$(printf '%s' "$spec" | tr '@,=.+' '_____'); sfx=""; [ "$seed" -gt 1 ] && sfx="_seed$seed"
  case $kind in answer) f="docs/synergy2b/answer_${t}_lv${lv}${sfx}.json"; a="probe=answer arm=$spec lv=$lv seed=$seed";;
    arm) f="docs/synergy2b/arm_${t}.json"; a="probe=arm arm=$spec";; seed2) f="docs/synergy2b/arm_${t}_seed2.json"; a="probe=arm arm=$spec seed=2";;
    grid) f="docs/synergy2b/grid_${t}.json"; a="probe=grid arm=$spec";; *) echo "bad job $1" >> "$LOG"; return;; esac
  if [ -s "$f" ]; then return; fi
  until powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once > /dev/null 2>&1; do echo "$(date -Is) RED, waiting: $1" >> "$LOG"; sleep 60; done
  s=$(date +%s); o=$(node proto/twohands/tools/synergy2b/synergy2b_probe.mjs $a 2>&1); rc=$?
  echo "$(date -Is) $1 rc $rc $(( $(date +%s) - s ))s $( [ -s "$f" ] && echo written || printf 'NO FILE %s' "$(printf '%s' "$o" | tail -c 300)")" >> "$LOG"; }
export -f job; export LOG
echo "$(date -Is) start [$JOBS]" >> "$LOG"
for j in $JOBS; do echo "$j"; done | xargs -P 2 -L 1 bash -c 'job "$@"' _
echo "$(date -Is) SYNERGY2B QUEUE DONE [$JOBS]" >> "$LOG"
