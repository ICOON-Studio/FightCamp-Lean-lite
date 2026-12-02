# FEINTANY1 - a feint on ANY punch of the combination except the last (the owner's ask, S596): probe, then build

Kind: rules probe + build. Model: claude-opus-5-5. Discipline: boxing (Puncher's Chance, fight4).
Read first: ops/research/WORKER_S566.md, this brief, proto/twohands/core/fight4_rules.mjs (TUNE feint block, lines ~71-77;
the plan check ~150-158; feintPrice), fight4_bots.mjs, scripts/rules/fight4/ (the GDScript port - a rules change has TWO
homes: JS + GDScript, re-dump the fixtures, fight4_rules_match_test at 0), ops/research/FIGHT4_S590.md (how a balance round
is read: styles, both bots, the fixed lines).

## Why (the owner, playing the .exe, 3 Dec)
"why cant i faint any punch ?" - then, after the rules were explained (today only the FIRST punch can be the feint, once a
round, a real punch must follow): "i cant understand the benefits and the disadvantages but i think you should be able to
select fake any punch what do you think ?" Claude's call: yes - any punch except the last, once a round, at least one real
punch after it - IF it passes the probe.

## Do
1. PROBE FIRST (rules only, no UI): TUNE.feintAny 1 = plan.feint is the INDEX of the faked card (0 .. length-2); that card
   is shown and not thrown (costs feintPrice of it), the punches after it get the feint's bite as today (feintOpen /
   feintPen against a slip / roll of the faked punch), a Block of it opens his counter as today (feintPunish).
   What the defender sees stays as today (he answers the shown combination); do NOT add hidden information.
2. Both bots learn it (where a feint pays). Run the S590 round on BOTH bots, 4+ seeds, feintAny 0 v 1:
   styles (out-fighter / pressure / counter), the fixed lines, the feinter's win %, how often a feint is used and WHERE
   (slot 1 / 2 / 3). BARS: styles within 45-55, no fixed line over 60, no single feint slot over 70% of feints (a dead
   choice), the defender's best answer to a shown combination is not a coin flip (report his answer's land % spread).
3. If the bars pass: turn it ON, port to GDScript (scripts/rules/fight4), re-dump, fight4_rules_match_test 0, and in the
   .exe (AFTER TIPS1 lands - Fight4Hand.gd is shared): the Feint card, then click a punch in the combination to mark it
   the fake (FEINT on that slot, the tip says why it cannot be the last). If a bar fails: leave it OFF, write why in plain
   words for the owner (one paragraph), and the smallest change that would pass.

## Feedback loops
The feint feeds the punches after it (their bite) -> more landed -> more damage; it does not feed back into more feints
(feintCap 1 a round caps it). One-rep trial first: one bout each style pair with feintAny 1, read the log, then the round.

## Not allowed
No change to what the defender sees. No other rule touched. No questions. Nothing on his monitors.

## Contract
- OWNS: proto/twohands/core/fight4_rules.mjs (feint block only), fight4_bots.mjs (feint choice), fight4_check.mjs (a check
  for feintAny), scripts/rules/fight4/ (the port), the fixtures, tests/fight4_rules_match_test.gd; after TIPS1:
  scripts/ui/fight4/Fight4Hand.gd (feint slot pick), tests/fight4_screen_test.gd; docs/FEINTANY1_RESULT.md
- RED_TEST: fight4_check -> a feintAny check (red today: plan.feint is only the first card)
- REGRESSION: fight4_check ok, fight4_rules_match_test 0, fight4_screen_test 0

## Prior research
FIGHT4_S590.md; S593/S594 feint rounds (memory project_s593/s594: feint + survival clinch, feinter 52); owner S585 "it is too
much based on luck guessing" (the defender must not be guessing).

## What would a human do?
Try it on the table with the bots before printing the card.

## Prefab check
None (our rules).

## End
docs/FEINTANY1_RESULT.md: the table (feintAny 0 v 1, both bots, every style, the fixed lines, feint slot use), ON or OFF
and why in plain words. Last line `FEINTANY1 DONE`. Commit by pathspec, push, stop.
