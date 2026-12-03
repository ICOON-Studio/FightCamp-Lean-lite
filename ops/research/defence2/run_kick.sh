#!/bin/sh
# DEFENCE2 kick-deck probe, one node at a time, waits while the watchdog is RED
cd /e/FightCamp/wt_tmp/DEFENCE2/core
OUT=/e/FightCamp/wt_tmp/DEFENCE2/kick.jsonl
K1="guardZ:1,ansCover:1"
K2="guardZ:1,ansCover:1,mergeCheck:0"
gate() { while ! powershell -NoProfile -ExecutionPolicy Bypass -File /e/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once >/dev/null 2>&1; do echo "RED wait $(date +%T)"; sleep 300; done; }
r() { gate; echo "RUN $* $(date +%T)"; node def2m_probe.mjs out=$OUT "$@" > /dev/null 2>&1 || echo "FAIL $*"; }
for s in 1 2 3 4; do r n=10 seed=$s runs=base name=today; r n=10 seed=$s runs=base name=K1 tune=$K1; r n=10 seed=$s runs=base name=K2 tune=$K2; done
for s in 1 2; do r n=10 seed=$s runs=ansHigh,ansLow,ansCover,blockFirst,guardHigh,guardLow,guardLegs,guardCover name=K1 tune=$K1; done
for s in 1 2; do r n=10 seed=$s runs=ansHigh,ansLow,ansCover,ansCheck,blockFirst,guardHigh,guardLow,guardLegs,guardCover name=K2 tune=$K2; done
for s in 1 2; do r n=10 seed=$s runs=ansHigh,ansLow,blockFirst,guardCover name=today; done
for s in 1 2; do r n=10 seed=$s runs=think name=today; r n=10 seed=$s runs=think name=K1 tune=$K1; r n=10 seed=$s runs=think name=K2 tune=$K2; done
echo "ALL DONE $(date +%T)"
