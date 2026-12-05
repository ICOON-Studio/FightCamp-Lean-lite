#!/usr/bin/env bash
# KICKBAL1 runner: two lanes (2 node processes at most), the PC watchdog before each job; one job = one probe row.
# usage: sh docs/kickbal1/run.sh <laneA.txt> <laneB.txt>   (a line: label|probe args)
cd "$(dirname "$0")/../.." || exit 1
mkdir -p docs/kickbal1/runs
lane() { while IFS='|' read -r label args; do [ -z "$label" ] && continue
    until powershell -NoProfile -ExecutionPolicy Bypass -File ops/Tools/pc_watchdog.ps1 -Once >/dev/null 2>&1; do echo "$(date +%T) $label waits: watchdog RED" >> docs/kickbal1/runner.log; sleep 60; done
    node proto/twohands/tools/kickbal1/kickbal1_probe.mjs $args name=$label out=docs/kickbal1/runs/$label.jsonl > docs/kickbal1/runs/$label.log 2>&1
    echo "$(date +%T) $label rc=$?" >> docs/kickbal1/runner.log; done < "$1"; }
lane "$1" & lane "$2" & wait
echo "$(date +%T) LANES DONE $1 $2" >> docs/kickbal1/runner.log
