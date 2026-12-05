#!/bin/bash
# DEFENCE6 queue runner (from DEFENCE5's): one job line = "<script> <args>". At most 2 node processes (two other probes run and the owner may be playing); 1 when RAM >= 95%. Waits 5 min on a watchdog RED.
cd /e/FightCamp/wt_tmp/defence6/core
Q=$1; OUT=$2; LOG=$3
gate() { while :; do V=$(powershell -NoProfile -ExecutionPolicy Bypass -File /e/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once 2>&1); rc=$?; if [ $rc -ne 0 ]; then echo "RED wait $(date +%T): $(echo "$V" | head -1)" >> $LOG; sleep 300; continue; fi; MAX=2; if echo "$V" | grep -q "RAM=9[5-9]"; then MAX=1; fi; return; done; }
while IFS= read -r line; do line=${line%$'\r'}; [ -z "$line" ] && continue; case "$line" in \#*) continue;; esac
  while :; do gate; [ $(jobs -rp | wc -l) -lt $MAX ] && break; sleep 20; done
  echo "RUN [max $MAX] $line $(date +%T)" >> $LOG
  ( node $line out=$OUT > /dev/null 2>&1 || echo "FAIL $line" >> $LOG ) &
  sleep 5
done < $Q
wait
echo "ALL DONE $(date +%T)" >> $LOG
