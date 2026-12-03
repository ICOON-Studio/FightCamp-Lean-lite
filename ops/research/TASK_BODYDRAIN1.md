# BODYDRAIN1 - body punches take stamina, for every fighter (owner S596): probe, then build

Kind: rules probe (+ the .exe readouts if it passes). Model: claude-opus-5-5. Discipline: boxing (fight4).
START AFTER GUARD2 (same file: fight4_rules.mjs TUNE). Read first: ops/research/WORKER_S566.md, this brief,
ops/research/FIGHT4_S590.md (how a balance round is read), proto/twohands/core/fight4_rules.mjs (bodyDrain ~line 31 and ~210:
today a body CRIT by a PRESSURE fighter takes 3 stamina; hurtBody: a body at half gets 1 less back each exchange ~line 290),
fight4_bots.mjs, scripts/rules/fight4/ (the port: two homes, re-dump the fixtures, fight4_rules_match_test 0).

## Why (the owner, playing the .exe, 3 Dec)
He asked "how to damage his stamina?" and was told no punch takes stamina directly (only the pressure fighter's body crit
does). His answer: "shouldnt there be ? or at lkeast as a critical hit effect or something". He is right in boxing terms: body
shots take the legs and the breath, whoever throws them.

## Do
1. Measure (both bots, 4+ seeds, styles + every pairing + the fixed lines + ending early + body punches' share of punches
   thrown), each against today:
   a. BODY CRIT DRAINS FOR EVERYONE: a body crit takes bodyDrain stamina whatever the style (try 2 and 3); the pressure
      fighter keeps his mark with one more (press +1).
   b. EVERY LANDED BODY PUNCH DRAINS: light 0 / medium 1 / heavy 2 stamina (body crits double), all styles.
   c. a + a HEAD CRIT that rocks: a head crit takes 1 stamina (the legs go) - only if a or b leaves the out-fighter short.
2. BARS: styles within 45-55 on both bots, no pairing over 60, fixed lines under 10%, ending early 25-35%, body punches
   between 20% and 45% of punches thrown (a real choice, not the only one), the "tired" state reached in at least a third of
   bouts but a man at 0 stamina for under 15% of exchanges (no stun-lock).
3. Pick the simplest rule that passes (a before b before c). If none passes: keep today, one plain paragraph for the owner and
   the closest miss with its number.
4. If one passes: ON, port, re-dump, fight4_rules_match_test 0; in the .exe the beat strip says it ("-2 BODY, -1 STAMINA"), the
   card's hover gains a row (DRAINS - 1 stamina on a hit / 3 on a crit) and the stamina chip ticks down with the hit. No new
   panel (HUDFX scope: functional text only).

## Feedback loops
Body punch -> stamina down -> he answers less / throws less -> more of your punches land -> more drain. Caps: stamina floor 0,
+1 back each exchange, the corner between rounds; measured by the "0 stamina under 15% of exchanges" bar. One-rep trial first.

## Not allowed
No other rule touched. No questions. Nothing on his monitors.

## Contract
- OWNS: proto/twohands/core/fight4_rules.mjs (body drain block), fight4_bots.mjs (value of a body punch), fight4_check.mjs,
  scripts/rules/fight4/ (port), the fixtures, tests/fight4_rules_match_test.gd, the beat strip's drain words in
  scripts/ui/fight4/Fight4Beats.gd, docs/BODYDRAIN1_RESULT.md
- RED_TEST: fight4_check -> a body-drain check for a non-pressure fighter (red today)
- REGRESSION: fight4_check ok, fight4_rules_match_test 0, fight4_screen_test 0

## Prior research
FIGHT4_S590.md; BLOOD_CANVAS_STUDY_S392.md (a clean hit lowers regen and the stamina ceiling - a reference game's take).

## What would a human do?
Any coach: "kill the body and the head will follow" - body work takes the legs out of anyone.

## Prefab check
None (our rules).

## End
docs/BODYDRAIN1_RESULT.md (the table, the pick and why, a plain paragraph for the owner). Last line `BODYDRAIN1 DONE`.
Commit by pathspec, push, stop.

## Start now (main session, S596 09:50)
GUARD2 (guardFade 10), FEINTANY2 (feintAny + feintFree) and FIGHT4BAL1's outBody (the out-fighter's Body Cross) are all ON in
the rules and the .exe - measure against THAT baseline. Use FIGHT4BAL1's `plain` control for every fixed / habit line
(ops/research/fight4bal1/probe_tools.patch: a habit's win % beside the same bot with no habit, same dice) - SETUP2 misread a
style rate as a free line without it. SETUP3 runs beside you in a scratch copy (no conflict). `git pull --rebase` (never
--autostash) before you commit; commit only your paths.
