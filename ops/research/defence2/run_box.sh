#!/bin/sh
# DEFENCE2 boxing probe, one node at a time, waits while the watchdog is RED
cd /e/FightCamp/wt_tmp/DEFENCE2/core
OUT=/e/FightCamp/wt_tmp/DEFENCE2/box.jsonl
D2="guardZ:1,ansCover:1,rhythmBlock:1"
D1="guardZ:1,ansCover:1"
gate() { while ! powershell -NoProfile -ExecutionPolicy Bypass -File /e/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once >/dev/null 2>&1; do echo "RED wait $(date +%T)"; sleep 300; done; }
r() { gate; echo "RUN $* $(date +%T)"; node def2_probe.mjs out=$OUT "$@" > /dev/null 2>&1 || echo "FAIL $*"; }
for s in 1 2 3 4; do r n=20 seed=$s runs=base name=today; r n=20 seed=$s runs=base name=D2 tune=$D2; done
for s in 1 2; do r n=20 seed=$s runs=base name=D1 tune=$D1; r n=20 seed=$s runs=base name=D2r20 tune=$D2,feintPen:20,rhythmAll:1; done
for s in 1 2; do r n=10 seed=$s runs=ansHigh,ansLow,ansCover,blockFirst,guardHigh,guardLow,guardCover,noGuard,feinter,noFeint name=D2 tune=$D2; done
for s in 1 2; do r n=10 seed=$s runs=ansHigh,ansLow,blockFirst,guardCover,noGuard,feinter,noFeint name=today; done
for s in 1 2; do r n=10 seed=$s runs=think name=today; r n=10 seed=$s runs=think name=D2 tune=$D2; done
echo "ALL DONE $(date +%T)"
