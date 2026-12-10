#!/bin/sh
# ANSWERROW1 step 2: the one-rep trial (50 bouts Boxer v Kickboxer, LOOKAHEAD v LOOKAHEAD, KD20's seeds) per arm, 2 lanes.
cd "$(dirname "$0")/.."
W() { while :; do WL=$(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once | head -1); case "$WL" in *RED*) echo "$WL"; sleep 300;; *) break;; esac; done; }
lane() { for A in "$@"; do W; node answerrow1/run_ar1.mjs onerep --arm $A --n 50 2>&1 | grep -E "^(SPLIT|KD|AR|ONEREP)"; done; }
lane CTL CTL+TR CTL+AR+TR CTL+AR+TR+BA CTL+AR+D2 CTL+RS FLR+BRE FLR+BRE+TR FLR+BRE+AR+TR FLR+BRE+AR+TR+BA FLR+BRE+AR+D2 FLR+BRE+RS BRM BRM+TR BRM+AR+TR BRM+AR+TR+BA BRM+AR+D2 BRM+RS > E:/FightCamp/wt_tmp/ANSWERROW1/onerep_a.txt &
lane CTL+AR CTL+BA CTL+AR+BA CTL+D2 CTL+RB CTL+AR+RS FLR+BRE+AR FLR+BRE+BA FLR+BRE+AR+BA FLR+BRE+D2 FLR+BRE+RB FLR+BRE+AR+RS BRM+AR BRM+BA BRM+AR+BA BRM+D2 BRM+RB BRM+AR+RS > E:/FightCamp/wt_tmp/ANSWERROW1/onerep_b.txt
wait
cat E:/FightCamp/wt_tmp/ANSWERROW1/onerep_a.txt E:/FightCamp/wt_tmp/ANSWERROW1/onerep_b.txt
