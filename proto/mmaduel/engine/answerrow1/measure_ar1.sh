#!/bin/sh
# ANSWERROW1 step 3: KD20's instrument per arm (lane a: pairs n=300 + premium n=50; lane b: policies n=25, the fixed-plan grid n=25 a deck,
# the picked plans re-run n=100 on fresh seeds), at most 2 node lanes: two workers pull jobs from QUEUE (one line "a ARM" or "b ARM").
# When both lanes of an arm are in: its tables (docs/answerrow1/arms/<label>.md + .json), then its grid / top rows are deleted (disk:
# E: is AMBER) - the pick and every number are in the tables. Append "a ARM" / "b ARM" lines to QUEUE to add arms while it runs.
#   sh answerrow1/measure_ar1.sh      (from proto/mmaduel/engine)
export MMA_ROWS="${MMA_ROWS:-E:/FightCamp/wt_tmp/ANSWERROW1/rows}"
Q=E:/FightCamp/wt_tmp/ANSWERROW1/QUEUE; LOCK=E:/FightCamp/wt_tmp/ANSWERROW1/qlock; OUT=E:/FightCamp/wt/answerrow1/docs/answerrow1/arms
mkdir -p "$MMA_ROWS" "$OUT"
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once | head -1); case "$WL" in *RED*) echo "$WL"; sleep 300;; *) break;; esac; done; }
pop() { while ! mkdir "$LOCK" 2>/dev/null; do sleep 1; done; J=$(head -1 "$Q" 2>/dev/null); [ -n "$J" ] && sed -i 1d "$Q"; rmdir "$LOCK"; echo "$J"; }
post() { A=$1; L=ar1_$(echo $A | tr '+' '-')
  if [ -f "$MMA_ROWS/done_a_$L" ] && [ -f "$MMA_ROWS/done_b_$L" ] && mkdir "$MMA_ROWS/post_$L" 2>/dev/null; then
    node answerrow1/tables_ar1.mjs $L --json "$OUT" > "$OUT/$L.md" 2>&1 && grep "^RESULT" "$OUT/$L.md" && rm -f "$MMA_ROWS/grid_$L.jsonl" "$MMA_ROWS/top_$L.jsonl"
  fi; }
worker() { while :; do J=$(pop); [ -z "$J" ] && break; M=${J%% *}; A=${J#* }; L=ar1_$(echo $A | tr '+' '-'); echo "$(date +%T) w$1 START $J"
  if [ "$M" = b ]; then
    W; node answerrow1/run_ar1.mjs policies --arm $A --n 25 | tail -1
    W; node answerrow1/run_ar1.mjs grid --arm $A --n 25 | tail -1
    P=$(node v15g/pick_top15.mjs "$MMA_ROWS/grid_$L.jsonl"); echo "picked $L $P"; echo "$P" > "$MMA_ROWS/pick_$L.txt"
    W; node answerrow1/run_ar1.mjs top --arm $A --n 100 --seedbase 2 --plans "$P" | tail -1
  else
    W; node answerrow1/run_ar1.mjs pairs --arm $A --n 300 | tail -1
    W; node answerrow1/run_ar1.mjs premium --arm $A --n 50 --out prem_$L | tail -1
  fi
  touch "$MMA_ROWS/done_${M}_$L"; echo "$(date +%T) w$1 DONE $J"; post $A; done; }
worker 1 & worker 2; wait; echo "QUEUE EMPTY"
