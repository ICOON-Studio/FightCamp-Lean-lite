#!/bin/sh
# READCARD1: the v13 control at the final's scale, with the same bots (run from proto/mmaduel/engine)
W() { powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once | head -1; }
W; node v14/run14.mjs pairs --arm V13 --n 500 --label V13F --out pairs_V13F
W; node v14/run14.mjs premium --arm V13 --n 50 --label V13F --out prem_V13F --pairs LOOKAHEAD:LOOKAHEAD_NOREAD,LOOKAHEAD_ORACLE:LOOKAHEAD_NOREAD,LOOKAHEAD:GREEDY,LOOKAHEAD_ORACLE:LOOKAHEAD,LOOKAHEAD:LOOKAHEAD_NOREACT,GREEDY:RANDOM,LOOKAHEAD:RANDOM
W; node v14/run14.mjs policies --arm V13 --n 50 --label V13F --out policies_V13F
