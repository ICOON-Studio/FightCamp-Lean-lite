#!/bin/bash
# DEFENCE6: after queue A, run B then C (one runner at a time: 2 node processes at most)
D=/e/FightCamp/wt_tmp/defence6; R=/e/FightCamp/Lean/ops/research/defence6
while ! grep -q "ALL DONE" $D/runnerA.log 2>/dev/null; do sleep 30; done
bash $R/runner.sh $R/queueB.txt $D/rowsB.jsonl $D/runnerB.log
bash $R/runner.sh $R/queueC.txt $D/rowsC.jsonl $D/runnerC.log
echo CHAIN DONE