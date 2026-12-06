#!/usr/bin/env bash
# SYNERGY1B runner: each job its own node process, 2 at a time; a job whose output file exists is skipped (a rerun picks up where it stopped).
#   bash proto/twohands/tools/synergy1b_run.sh "arm:off grid:off arm:A grid:A ..." [n 420] [N 20]
cd "$(dirname "$0")/../../.." || exit 1
JOBS="$1"; NB="${2:-420}"; BN="${3:-20}"; LOG=docs/synergy1b/runner.log; mkdir -p docs/synergy1b
job() { kind=$1; spec=$2; f="docs/synergy1b/${kind}_$(printf '%s' "$spec" | tr '@,=.' '____').json"
  if [ -s "$f" ]; then return; fi; s=$(date +%s)
  o=$(node proto/twohands/tools/synergy1b_probe.mjs probe=$kind arm=$spec n=$NB N=$BN 2>&1); rc=$?
  echo "$(date -Is) $kind $spec rc $rc $(( $(date +%s) - s ))s $( [ -s "$f" ] && echo written || printf 'NO FILE %s' "$(printf '%s' "$o" | tail -c 300)")" >> "$LOG"; }
export -f job; export NB BN LOG
echo "$(date -Is) start [$JOBS] n=$NB N=$BN" >> "$LOG"
for j in $JOBS; do echo "${j%%:*} ${j#*:}"; done | xargs -P 2 -L 1 bash -c 'job "$@"' _
echo "$(date -Is) SYNERGY1B QUEUE DONE [$JOBS]" >> "$LOG"
