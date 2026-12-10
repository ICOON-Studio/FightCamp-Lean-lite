#!/bin/sh
# NWGREY2: wait for the PC (watchdog not RED, RAM at most 80% - the owner plays games here), then run the command. Run from engine/.
while :; do
  WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/wt/nwgrey1/ops/Tools/pc_watchdog.ps1 -Once | head -1)
  RAM=$(echo "$WL" | sed -n 's/.*RAM=\([0-9]*\)%.*/\1/p')
  case "$WL" in *" RED "*) echo "WAIT $WL"; sleep 300; continue;; esac
  if [ -n "$RAM" ] && [ "$RAM" -gt 80 ]; then echo "WAIT RAM $RAM%"; sleep 300; continue; fi
  break
done
exec "$@"
