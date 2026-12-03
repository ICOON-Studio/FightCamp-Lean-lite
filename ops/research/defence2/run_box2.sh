#!/bin/sh
# DEFENCE2 round 2: a weaker Cover (coverPen 20 / 25) against the cover habit, one node at a time
cd /e/FightCamp/wt_tmp/DEFENCE2/core
OUT=/e/FightCamp/wt_tmp/DEFENCE2/box2.jsonl
gate() { while ! powershell -NoProfile -ExecutionPolicy Bypass -File /e/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once >/dev/null 2>&1; do echo "RED wait $(date +%T)"; sleep 300; done; }
r() { gate; echo "RUN $* $(date +%T)"; node def2_probe.mjs out=$OUT "$@" > /dev/null 2>&1 || echo "FAIL $*"; }
for cp in 20 25; do T="guardZ:1,ansCover:1,rhythmBlock:1,coverPen:$cp"
  for s in 1 2; do r n=20 seed=$s runs=base name=D3c$cp tune=$T; r n=10 seed=$s runs=ansCover,ansHigh,guardCover,guardHigh,feinter,noFeint name=D3c$cp tune=$T; r n=10 seed=$s runs=think name=D3c$cp tune=$T; done; done
echo "ALL DONE $(date +%T)"
