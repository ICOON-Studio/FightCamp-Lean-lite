#!/bin/bash
# OVERHAND1: after the men's batches (ALL DONE in m/progress.txt), the film runs and the women's batches.
while ! grep -q "ALL DONE" E:/FightCamp/wt_tmp/OVERHAND1/m/progress.txt 2>/dev/null; do sleep 20; done
bash E:/FightCamp/wt/overhand1b/ops/Tools/cascadeur/overhand1/run_batches.sh E:/FightCamp/wt_tmp/OVERHAND1/more_batches.tsv E:/FightCamp/wt_tmp/OVERHAND1/x
