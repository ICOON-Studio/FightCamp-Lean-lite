#!/bin/sh
# READCARD1 full instrument on rules_v14.json (run from proto/mmaduel/engine): sh v14/final14.sh A|B
# lane A: pairs n=500, seven Read / skill rows n=50, the policies n=50, then the slots 3 arm (pairs n=500, Read rows n=50)
# lane B: the whole fixed grid n=100 a deck, then the picked plans re-run on fresh seeds n=400 a deck (+ slots 3 at n=200)
W() { powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once | head -1; }
if [ "$1" = A ]; then
  W; node v14/run14.mjs pairs --final --n 500 --label FINAL14
  W; node v14/run14.mjs premium --final --n 50 --label FINAL14 --pairs LOOKAHEAD:LOOKAHEAD_NOREAD,LOOKAHEAD_ORACLE:LOOKAHEAD_NOREAD,LOOKAHEAD:GREEDY,LOOKAHEAD_ORACLE:LOOKAHEAD,LOOKAHEAD:LOOKAHEAD_NOREACT,GREEDY:RANDOM,LOOKAHEAD:RANDOM
  W; node v14/run14.mjs policies --final --n 50 --label FINAL14
  W; node v14/run14.mjs pairs --final --n 500 --label FINAL14_S3 --extra '{"slots":3}'
  W; node v14/run14.mjs premium --final --n 50 --label FINAL14_S3 --extra '{"slots":3}'
else
  W; node v14/run14.mjs grid --final --n 100 --label FINAL14
  P=$(node v14/pick_top14.mjs E:/FightCamp/wt_tmp/READCARD1/grid_FINAL14.jsonl)
  echo "picked $P"
  W; node v14/run14.mjs top --final --n 400 --base 2 --label FINAL14 --plans "$P"
  W; node v14/run14.mjs top --final --n 200 --base 2 --label FINAL14_S3 --plans "$P" --extra '{"slots":3}'
fi
