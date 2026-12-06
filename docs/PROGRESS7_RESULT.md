# PROGRESS7 result (S603, 6 Dec 2026) - FAILED: the base fight has a dominant fixed plan; the upgrades do not make it worse

PROGRESS7 FAILED: the control (no upgrade) already has a fixed plan over 60%.

## What was run
A real fixed-plan grid search (lead screen 276 leads -> s1b -> coarse grid of leads x 10 answers -> react f/l -> top 5 at n=480 on
fresh seeds), on three rows: no upgrade (the control), Engine +3, Sharp hands (jabpayR); levels 1 and 2. Trials reproduced
PROGRESS6 exactly (59/59/352/4009 and 22/23/355/4033). Full table: docs/progress7/agg.txt; rows docs/progress7/probe.jsonl.

## Verdict
| Row | Level 1 best fixed plan | Level 2 | Gain over the control | Its own edge (PROGRESS6) |
|---|---|---|---|---|
| no upgrade (control) | bjab.bhook.rhook_in + zone answer 72.2% +/- 4.0 | 76.5% +/- 3.8 | - | - |
| Engine +3 | same plan 75.5% +/- 3.8 | 79.2% +/- 3.6 | +3.3 / +2.7 | +6.1 |
| Sharp hands | same plan 75.7% +/- 3.8 | 79.2% +/- 3.6 | +3.5 / +2.7 | +4.6 |

- The UPGRADES pass their own bar: each lifts the best fixed plan by less than its own edge (no upgrade unlocks a new exploit).
- The BASE FIGHT fails: one fixed plan - body jab, body hook, rear hook, step in, answer every lead with the zone guard - wins
  72-77% against the odds bot with no upgrade. The zone answer is the lever (the same lead with no answer: 14.6%; blocking the
  head 52%; zone 60-67% on the coarse grid). Body-first three-punch leads fill the top of every row.

## What it means / next
- Not a progression fault: it is a fight-lock fault. It goes to LOCK2 (the fight lock round 2) as a finding: the zone answer +
  body-first lead is a fixed plan at 72%; the bar is 60%.
- The progression rows can be re-read once LOCK2 has a fix: rerun stage=auto on its switch (the runner and aggregator are ready).
