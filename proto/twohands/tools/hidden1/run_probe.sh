#!/bin/sh
# HIDDEN1 probe runner: 4 versions x 4 seeds, 2 jobs at a time (S597 decision), each job writes its own log.
# Resumable: a log that already holds an arm's RESULT line keeps it; only the missing arms run (appended).
cd "$(dirname "$0")"
OUT=E:/FightCamp/wt_tmp/HIDDEN1
for show in 0 1 2 3; do for seed in 30 31 32 33; do
  f=$OUT/probe_s${show}_seed${seed}.log; miss=""
  for arm in R B N; do grep -q "\"arm\":\"$arm\"" "$f" 2>/dev/null || miss="$miss,$arm"; done
  miss=${miss#,}; [ -n "$miss" ] && echo "$show $seed $miss"
done; done | xargs -P 2 -L 1 sh -c 'node probe.mjs show=$0 seed=$1 n=240 arms=$2 >> '"$OUT"'/probe_s$0_seed$1.log 2>&1'
echo HIDDEN1_PROBE_ALL_DONE > $OUT/probe_done.flag
