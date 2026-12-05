# LOCK1AP - LOCK1A's three passing switches, ported to both homes (S600)

Task: ops/research/TASK_LOCK1AP.md. Branch `lock1ap` off origin/main 94eb59c81, worktree E:/FightCamp/wt/match32. Not merged.
Source: docs/LOCK1A_RESULT.md, patch docs/lock1a/scratch.patch (`git apply --check` clean on origin/main).

## What is ON now (both homes)
- **clinch2 60**: his second hold of a round holds at 60% (the warned hold stays holdAfterWarn 60).
- **clinchUp 25** (new): a hold against a lead whose first card is an Uppercut or a Left Body Hook is 25 lower (floor 5%). A
  feinted first card counts (it is the shown card).
- **BOT.reserve 6** (new, house bot only): it does not lead a combination that leaves it under 6 stamina, under 6 with the lead
  it takes the breath, a press that would leave it under 6 banks - unless the other man is hurt or 2 exchanges are left.
- Kept in the code at 0 (both homes, walked by the switches fixture): clinchRise, gasOne, critCap, critCapBW.
- Dropped: the probe's `LOCK` hook (leadFilter / log). `planCost` stays (the reserve needs it).

## Files
- JS: proto/twohands/core/fight4_rules.mjs (patch + clinch2 60, clinchUp 25), fight4_bots.mjs (patch, reserve 6, LOCK
  removed, the copied comment on reserveFree replaced), fight4_check.mjs (the clinch2 / holdAfterWarn checks pin their own
  base, now that clinch2 is ON; one new clinchUp check).
- Page (step 2): proto/twohands/fight4.html showed the flat `TUNE.clinch` (80%) on the Clinch option (tip, card, and the
  hurt-window card) - wrong for the second hold since before this task, and blind to clinchUp. It now reads `clinchP(f, G)`, the
  rules' own number. 4 lines.
- GDScript: F4Pure.gd (clinch_up_hit, clinch_p, clinch_cost_of, gas_extra - pure helpers, 77 lines), F4Core.gd (clinch_p hands
  to F4Pure with an optional G; answers() prices trade / clinch through gas_extra / clinch_cost_of; the critCap block in odds;
  498 lines), F4Rules.gd (hurt-window clinch cost), F4Clinch.gd (clinch_p with G + the clinch_up stat), F4Bot.gd (reserve_free,
  plan_cost, lock_plans before the plan sample, the press filter in choose_react; 418 lines), F4Data.gd (clinch2 60, the five
  LOCK1A keys, BOT.reserve 6).
- Fixtures: `node proto/twohands/tools/fight4_dump.mjs` (every set), then switches.json again with
  `switches=<the SWITCHES list>,clinchRise:1,gasOne:1,critCap:20,critCapBW:1` so the four OFF switches walk the port too (a plain
  re-dump drops those four again - the dump tool is not mine). tests/data/fightnet1_*.json remade
  (`f4_two_bots.mjs base=spawn seed=4242 save=tests/data`).
- proto/twohands/version.js: 0.600.8.

## Step 4 - the combined row on the PORTED JS (not the scratch copy)
`LOCK1A_CORE=<worktree>/proto/twohands/core node proto/twohands/tools/lock1a/lock1a_probe.mjs n=20 seed=S runs=R name=P`,
rows one / clSmart@one / two@one, seeds 1-4 (480 bouts a row), 2 node processes at most, the watchdog before each pair
(docs/lock1ap/run.sh, runner.log, probe.jsonl). One-rep trial first (seed 1, 60 bouts, docs/lock1ap/trial.log): budgeted clinch 31.7.
Population: Silk (out-boxer), Iron (pressure), Ghost (counter) in all six ordered pairings, corners alternating.

| Bar | LOCK1A D2 (scratch) | LOCK1AP (ported) | |
|---|---|---|---|
| budgeted clinch v the house bot (<=45) | 35.6 | **35.6** (seeds 32.5 / 43.3 / 30.0 / 36.7) | PASS |
| house bot at <=1 stamina (<20% of exchanges) | 8.6 | **8.6** | PASS |
| thinking premium (two-step v one-step) | 56.0 +/-4.4 | **56.0** (seeds 53.3 / 55.8 / 62.5 / 52.5) | PASS |
| styles, one-step | 46.3 / 51.3 / 52.5 | 46.3 / 51.3 / 52.5 | same |
| pairings S-I / S-G / I-G | 50.0 / 42.5 / 52.5 | 50.0 / 42.5 / 52.5 | same |
| ending early | 29.2 | 29.2 | same |
| lone jabs from a man under 3, a bout | 1.84 | 1.84 | same |
| clinch share of the bots' answers | 3.2 | 3.2 | same |
| crit-decided | 48.3 | 48.3 | same |
The port reproduces LOCK1A's D2 row to the decimal on the same seeds: the dropped hook and the cleanup changed nothing.

## Tests
- RED first: the new fixtures against main's scripts/rules/fight4 (the six files put back from origin/main, then restored):
  `FIGHT4_RULES_MATCH failures=41` (`TUNE.clinch2: JS 60, GDScript 0`, clinchRise / clinchUp missing, the clinch rolls differ).
- fight4_screen_test control arm: main's 19 files put back in this worktree, same command: **failures=9** - the same art /
  font checks (look B, HOLO x2, hover help, frames not found, runs played, exchange flow, USED, punches full) and ~23k
  `'hinting' on a null instance` font errors from Fight4Screen.gd:93/97. Ours: failures=9, the same nine. Not this change (this
  worktree lacks the fonts / frame pictures the screen loads); it needs a run in the main checkout before the merge.
- fight4_watch_test control arm on main: `FAIL tests/data was made with other rules (kick keys)` - red on main; green after the
  remake. Its STOP line is the test's own tampered-bout case. Its font SCRIPT ERRORs are the same worktree font issue.

RESULT: node proto/twohands/core/fight4_check.mjs -> FIGHT4_CHECK ok=157 bad=0
RESULT: tests/fight4_rules_match_test.gd -> FIGHT4_RULES_MATCH failures=0 bouts=83 lines=15206
RESULT: tests/fight4_rules_edge_test.gd -> FIGHT4_RULES_EDGE failures=0 bouts=58 hands=2 lines=6512
RESULT: tests/fight4_bot_match_test.gd -> FIGHT4_BOT_MATCH failures=0 bouts=37 decisions=2455 (791 s)
RESULT: tests/fight4_watch_test.gd -> FIGHT4_WATCH ok beats=179 same_result=true (rc 0; red on main: data made with other rules)
RESULT: tests/file_limits_test.gd -> FILE_LIMITS failures=0
RESULT: tests/fight4_screen_test.gd -> FIGHT4_SCREEN failures=9 (rc 1) - the same 9 on main's code in this worktree (control arm); art / font, not rules
RESULT: lock1a_probe.mjs on the ported JS, 4 seeds x 3 rows -> LOCK1AP PROBE DONE; budgeted clinch 35.6, bot st<=1 8.6%, premium 56.0

## Left for others (not my files)
- **.exe Clinch option**: scripts/ui/fight4/Fight4Answer.gd:152/156/202/204 call `C.clinch_p(T, f)` without G, so the .exe card
  shows clinch2's 60 but not clinchUp's -25. Fix: `C.clinch_p(T, f, G)` (the screen's G) - CARDFACE6B owns that file now.
- proto/twohands/site/f4_server.mjs:125 (the brother's server) words the clinch as `R.clinchP(f)` - same: pass G.
- lock1a_probe.mjs's reader rows (upRead / upRead1) and `probe=trial` use the LOCK hook; they still run on the scratch core (its
  default LOCK1A_CORE), not on the game's core.

LOCK1AP DONE
