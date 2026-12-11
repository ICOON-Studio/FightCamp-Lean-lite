#!/bin/sh
# GUARDCOST1 lane (copied from ruleideas1/lane.sh, S616): runs the queue file $1 line by line (each line one shell command, run from proto/mmaduel/engine), the watchdog and
# 3 GB of free RAM before each line (S615 rule; RED or under 3 GB free: wait 2 min); a line END stops the lane. Rows: E:/FightCamp/wt_tmp/GUARDCOST1/rows.
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once | head -1); FREE=$(powershell -NoProfile -Command "[int]((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1048576*10)"); case "$WL" in *RED*) echo "WAIT $WL"; sleep 120;; *) if [ "${FREE:-0}" -lt 30 ]; then echo "WAIT FREE ${FREE}"; sleep 120; else break; fi;; esac; done; }
export MMA_ROWS=E:/FightCamp/wt_tmp/GUARDCOST1/rows
cd E:/FightCamp/Lean/proto/mmaduel/engine
Q=$1
while :; do
  L=$(head -1 "$Q")
  if [ -z "$L" ]; then sleep 30; continue; fi
  sed -i '1d' "$Q"
  if [ "$L" = "END" ]; then break; fi
  W; echo "RUN $(date +%H:%M) $L"; eval "$L"; echo "RC $? $(date +%H:%M)"
done
echo LANE_DONE $Q
