# GUARD2 - a leader's Guard that is less restrictive than "2 punches at most" (owner S596): probe, then build

Kind: rules probe (+ the .exe if it passes). Model: claude-opus-5-5. Discipline: boxing (fight4).
START AFTER FEINTANY1 (both edit fight4_rules.mjs TUNE). Read first: ops/research/WORKER_S566.md, this brief,
ops/research/FIGHT4_S590.md section 2 (the Guard round), proto/twohands/core/fight4_rules.mjs (leadGuard, guardW, guardCost,
guardHit, guardP; the plan check ~line 155; the leader's guard v a trade ~line 196), fight4_bots.mjs, scripts/rules/fight4/ (the
port: a rules change has TWO homes, re-dump the fixtures, fight4_rules_match_test 0).

## Why (the owner, playing the .exe, 3 Dec)
"are you sure this is right ? a gurd can be used with 2punches at most ? why ? it is so restrictive isnt it ?"
The S590 reason: with no limit the out-fighter's Guard made his lead safe from Iron's Trade (Silk v Iron 61-62%, bar 60); the
Guard worked by deterrence (it stopped 0.0-0.1 trades a bout, but Iron stopped trading into it). guardP 2 brought it to 55.
It was the cheapest lever, not the most boxing-true one. Two others were cut on a screen only (guardHit 10: 57.2) or on the
stronger bot (guardCost 2: 61.2).

## Do
1. Measure, the S590 way (both bots, 4+ seeds, styles + every pairing + the fixed lines + ending early), each against today
   (guardP 2) and against no limit:
   a. LEAD HAND ONLY: with the Guard up the rear hand stays home - any number of LEAD-HAND punches (Jab, Stiff Jab, Body Jab,
      Left Hook, Check Hook, Left Body Hook), no rear-hand punch (Cross, Overhand, Uppercut, Right Hook, Body Cross). New card
      field `hand: 'lead'|'rear'`; switch guardLead 1.
   b. guardHit 10 on the full round (his own punches 10 worse with one hand home), no punch limit.
   c. A Guard that weakens with each punch: guardFade N = the guard's stop chance falls N points for each punch in the
      combination after the first (no limit).
2. BARS (S590's): styles within 45-55 on both bots, no pairing over 60 (Silk v Iron the one to watch), fixed lines under 10%,
   the Guard played at least once a bout (a live card), ending early within 25-35%.
3. Pick the least restrictive rule that passes (a before b before c, if more than one passes - a is how a boxer explains it).
   If none passes, keep guardP 2 and write the owner one plain paragraph: why, and the closest miss with its number.
4. If one passes: turn it ON, port to GDScript, re-dump, fight4_rules_match_test 0; in the .exe the grey card's reason line
   follows the rule (e.g. "Guard up: lead hand only - no Cross") and fight4_screen_test stays 0. Do not touch the tooltip
   panel (TIPS1 owns it); only the reason string.

## Feedback loops
The Guard protects the lead -> fewer trades -> the leader keeps the lead more. Cap: one Guard a combination, its stamina cost;
the measured pairing bar. One-rep trial (one bout each style pair) first.

## Not allowed
No other rule touched. No questions. Nothing on his monitors.

## Contract
- OWNS: proto/twohands/core/fight4_rules.mjs (guard block + card `hand` field), fight4_bots.mjs (guard choice), fight4_check.mjs
  (a guard check), scripts/rules/fight4/ (port), the fixtures, tests/fight4_rules_match_test.gd, the Guard's grey reason
  string in scripts/ui/fight4/Fight4Hand.gd, docs/GUARD2_RESULT.md
- RED_TEST: fight4_check -> a check for the chosen rule (red today)
- REGRESSION: fight4_check ok, fight4_rules_match_test 0, fight4_screen_test 0

## Prior research
FIGHT4_S590.md section 2; S589 leadGuard on the owner's word.

## What would a human do?
Ask a coach: "hands up" means the rear hand stays home, so you work behind the jab - not "two punches and stop".

## Prefab check
None (our rules).

## End
docs/GUARD2_RESULT.md (the table, the pick and why, a plain paragraph for the owner). Last line `GUARD2 DONE`.
Commit by pathspec, push, stop.
