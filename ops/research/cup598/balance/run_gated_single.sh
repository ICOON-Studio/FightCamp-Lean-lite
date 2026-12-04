#!/bin/sh
# CUP598 balance probes, one at a time, each only when the watchdog is not RED (the owner may be playing)
cd "$(dirname "$0")/../../../.."
while IFS= read -r job; do
  out=$(echo "$job" | sed 's/.*> \([^ ]*\) 2>&1.*/\1/')
  if [ -f "$out" ] && grep -q "bouts=" "$out"; then continue; fi
  until powershell -NoProfile -ExecutionPolicy Bypass -File ops/Tools/pc_watchdog.ps1 -Once > /dev/null 2>&1; do sleep 120; done
  sh -c "$job"
  echo "done $out"
done < ops/research/cup598/balance/jobs_single.txt
echo BALANCE_ALL_DONE
