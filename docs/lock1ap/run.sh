cd /e/FightCamp/wt/match32
export LOCK1A_CORE=E:/FightCamp/wt/match32/proto/twohands/core
for row in one clSmart@one two@one; do
 for pair in "1 2" "3 4"; do
  until powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once >/dev/null 2>&1; do echo "RED wait"; sleep 300; done
  for s in $pair; do node proto/twohands/tools/lock1a/lock1a_probe.mjs n=20 seed=$s runs=$row name=P out=docs/lock1ap/probe.jsonl > docs/lock1ap/run_${row/@/-at-}_s$s.log 2>&1 & done
  wait
  echo "$(date +%T) done $row $pair"
 done
done
echo LOCK1AP PROBE DONE