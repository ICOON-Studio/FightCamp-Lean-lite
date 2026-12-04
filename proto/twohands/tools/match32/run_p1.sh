#!/bin/sh
# MATCH32: the bust-price pick at full size - B2 with bustBonus 0 and bustPrice 1 (the lead + a paid counter), arms R and B, 4 seeds x 120.
# ONE job at a time (the owner is playing: ArcheAge on the PC); the watchdog before each seed, RED = wait 5 minutes and look again.
cd "$(dirname "$0")"
OUT=E:/FightCamp/wt_tmp/MATCH32
for s in 40 41 42 43; do
  while ! powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once > /dev/null 2>&1; do echo "RED before seed $s, waiting 5 min"; sleep 300; done
  node probe.mjs n=120 v=B2 seed=$s arms=R,B tune=bustBonus:0,bustPrice:1 > $OUT/fp1_$s.log 2>&1
done
echo MATCH32_P1_DONE > $OUT/p1_done.flag
