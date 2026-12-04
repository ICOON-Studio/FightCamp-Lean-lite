#!/bin/bash
# DEFENCE4 queue runner: one job line = "<script> <args>". Waits on RED; 1 job at a time while ArcheAge (the owner) is in the watchdog's top list, else up to 3.
cd /e/FightCamp/wt_tmp/DEFENCE4/core
Q=$1; OUT=$2; LOG=$3
gate() { while :; do V=$(powershell -NoProfile -ExecutionPolicy Bypass -File /e/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once 2>&1); rc=$?; if [ $rc -ne 0 ]; then echo "RED wait $(date +%T)" >> $LOG; sleep 300; continue; fi; if echo "$V" | grep -qi archeage; then MAX=1; else MAX=3; fi; if echo "$V" | grep -q "RAM=9[5-9]"; then MAX=2; fi; return; done; }
while IFS= read -r line; do [ -z "$line" ] && continue; case "$line" in \#*) continue;; esac
  while :; do gate; [ $(jobs -rp | wc -l) -lt $MAX ] && break; sleep 20; done
  echo "RUN [max $MAX] $line $(date +%T)" >> $LOG
  ( node $line out=$OUT > /dev/null 2>&1 || echo "FAIL $line" >> $LOG ) &
  sleep 5
done < $Q
wait
echo "ALL DONE $(date +%T)" >> $LOG
