# FEINTANY2 - a fake does not count against the 3-punch limit, so a fake in the middle pays (S596, FEINTANY1's finding)

Kind: rules probe (+ the .exe slot pick if it passes). Model: claude-opus-5-5. Discipline: boxing (fight4).
START AFTER GUARD2 (same file). Read first: ops/research/WORKER_S566.md, this brief, docs/FEINTANY1_RESULT.md WHOLE (the
switch feintAny / plan.fi is built OFF; the fail: the bots fake slot 1 in 80-86% of feints, bar 70), FIGHT4_S590.md,
proto/twohands/core/fight4_rules.mjs (comboMax, the plan check ~150-160, feint block), fight4_bots.mjs, scripts/rules/fight4/.

## Why
The owner (3 Dec): "i think you should be able to select fake any punch". FEINTANY1: a later fake has half the payoff,
because a combination is 3 punches at most and a fake in slot 2 leaves one real punch to cash in. Its smallest fix: the fake
is EXTRA - jab, FAKE cross, hook, uppercut is legal (3 real punches + the fake).

## Do
1. Switch feintFree 1 (with feintAny 1): the faked card does not count against comboMax; at most one fake; the stamina
   price as today (feintPrice); the combination's length cap for the screen = comboMax + 1.
2. The S590 round on BOTH bots, 4+ seeds, against today: styles 45-55, no fixed line over 60, no feint slot over 70% of
   feints, the defender's answer not a coin flip, ending early 25-35%, and the feinter's win % (not over 56).
3. If it passes: ON, port to GDScript, re-dump, fight4_rules_match_test 0; the .exe slot pick (Feint card, then click the
   punch to fake; FEINT on that slot) - in Fight4Hand.gd AFTER TIPS1 lands. If it fails: OFF, one plain paragraph for the
   owner and the closest miss.

## Feedback loops
The fake feeds the punches after it; capped by one fake a combination, feintCap a round, its stamina price. One-rep trial first.

## Not allowed
No other rule touched. No questions. Nothing on his monitors.

## Contract
- OWNS: proto/twohands/core/fight4_rules.mjs (feint block, comboMax check), fight4_bots.mjs (feint choice), fight4_check.mjs,
  scripts/rules/fight4/, the fixtures, tests/fight4_rules_match_test.gd; after TIPS1: scripts/ui/fight4/Fight4Hand.gd,
  tests/fight4_screen_test.gd; docs/FEINTANY2_RESULT.md
- RED_TEST: fight4_check -> a feintFree check (red today)
- REGRESSION: fight4_check ok, fight4_rules_match_test 0, fight4_screen_test 0

## Prior research
FEINTANY1_RESULT.md; S593/S594 feint rounds.

## What would a human do?
A coach: the feint is a shoulder twitch, not a punch - it does not take the place of one.

## Prefab check
None.

## End
docs/FEINTANY2_RESULT.md. Last line `FEINTANY2 DONE`. Commit by pathspec, push, stop.
