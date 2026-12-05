#!/usr/bin/env bash
# PROGRESS5 runner: each (row, seed) its own node process, 2 at a time (xargs -P 2: the runner is bash, so 2 node processes at most);
# ONE lines appended to docs/progress5/probe.jsonl as they land (a rerun skips what is there). Waits on a watchdog RED before each job.
#   sh proto/twohands/tools/progress5/progress5_run.sh "<x>:<y>[:nm] <x>:<y> ..." [seeds "1 2 3 4"] [N 20]
cd "$(dirname "$0")/../../../.." || exit 1
OUT=docs/progress5/probe.jsonl; LOG=docs/progress5/runner.log; ROWS="$1"; SEEDS="${2:-1 2 3 4}"; BN="${3:-20}"
mkdir -p docs/progress5; touch "$OUT"
job() { x=$1; y=$2; nm=$3; s=$4; BN=$5
  if grep -q "\"x\":\"$x\",\"y\":\"$y\",\"seed\":$s,.*\"N\":$BN}" "$OUT"; then return; fi
  while ! powershell -NoProfile -ExecutionPolicy Bypass -File ops/Tools/pc_watchdog.ps1 -Once >/dev/null 2>&1; do echo "$(date -Is) watchdog RED: waiting ($x v $y seed $s)" >> "$LOG"; sleep 120; done
  o=$(node proto/twohands/tools/progress5/progress5_probe.mjs probe=one x=$x y=$y seed=$s n=120 N=$BN nomirror=$nm 2>&1); rc=$?
  l=$(printf '%s\n' "$o" | grep '^ONE ' | head -1)
  if [ -n "$l" ]; then printf '%s\n' "$l" >> "$OUT"; echo "$(date -Is) $x v $y seed $s N=$BN: rc $rc row written" >> "$LOG"; else echo "$(date -Is) $x v $y seed $s N=$BN: rc $rc NO ROW $(printf '%s' "$o" | tail -c 300)" >> "$LOG"; fi; }
export -f job; export OUT LOG
echo "$(date -Is) start: rows [$ROWS] seeds [$SEEDS] N=$BN, 2 at a time" >> "$LOG"
for r in $ROWS; do IFS=: read -r x y nm <<< "$r"; for s in $SEEDS; do echo "$x $y ${nm:-0} $s $BN"; done; done | xargs -P 2 -L 1 bash -c 'job "$@"' _
echo "$(date -Is) PROGRESS5 QUEUE DONE (rows [$ROWS] seeds [$SEEDS] N=$BN)" >> "$LOG"
