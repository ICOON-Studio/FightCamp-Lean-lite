# SYNERGY1B - the first synergy set as SWITCHES in the card-fight rules, with tests and a probe (S601; Arena; JavaScript only)

Repo: ICOON-Studio/FightCamp-Lean-lite, branch main. Work on your own arena/ branch, open a PR, never merge.
Kind: rules code + tests + a measurement. Node only: do NOT try to run Godot, do not touch any .gd file.
Owner (5 Dec, asked "Card synergies: build the first set (The Opening, Make Him Pay, The Jab Clock), tested first, then yours to
play?"): "Yes, build the first set".

## Read first (all in the repo)
- docs/SYNERGY1_SHORTLIST.md section "FIRST - one set, one resource (marks)": ideas A THE OPENING, B MAKE HIM PAY, C THE JAB
  CLOCK. That text is the spec; where it gives a number, use it as the first size.
- proto/twohands/core/fight4_rules.mjs (the rules; TUNE holds every switch; `cd: 0` = cooldowns are OFF today), the house bots
  beside it, and proto/twohands/tools/progress2_probe.mjs + progress2_agg.mjs (how a probe plays seeded bouts and reads bars).
- docs/PROGRESS5_RESULT.md: on today's rules every edge ends fights early 10-16 points more often. Expect it.

## Build
1. Three switches in TUNE, ALL DEFAULT 0 (with 0, every seeded bout log is byte-identical to today: prove it with a zero-diff
   test over at least 200 seeded bouts across the three styles):
   - `syMarks`: A - marks on him from set-up punches (the sources the shortlist names), capped, cashed in for a SURE crit;
     when it is on, the flat "+10 crit" links the shortlist says become mark sources are OFF (no double pay).
   - `syPay`: B - a clean defence (a slip or roll that makes him miss, as the shortlist says) gives the DEFENDER a mark.
   - `syClock`: C - cooldowns ON (`cd: 1`) and a landed light punch takes 1 off one cooling card; the house bots must put a
     price on a card that will sit out (the shortlist says why), or the arm measures nothing.
2. Every new number is a TUNE field with a comment. No rule reads a constant from anywhere else. No file over 500 lines: put
   the new code in proto/twohands/core/fight4_synergy.mjs and call it from the rules.
3. The bout log says each mark gained, each mark spent and each cooldown cut, as its own event (the screen will draw from it).

## Tests (node, no framework beyond what the repo uses)
proto/twohands/tools/synergy1b_test.mjs: zero-diff with switches off; marks never above the cap; a sure crit spends the marks;
no mark source also pays the old +10; B pays only the defender and only on a clean miss; C never brings a cooldown below 0 and
the bot's price is read; same seed = same bout with each switch on. Print `SYNERGY1B_TEST PASS n=<count>` or the failing line.
NEVER delete, skip or loosen an existing test to go green: if one fails, say which and why in the PR.

## Probe
proto/twohands/tools/synergy1b_probe.mjs, output to a FILE (docs/synergy1b/probe.json + a table in the result page). Arms: off,
each switch alone, each pair, all three. Population printed in the output: the three styles each way, both bot levels, 400+
seeded bouts an arm; the two men are never identical. Report per arm: style win shares, bouts ending early (%), mean rounds,
marks earned / spent per bout, sure crits per bout, share of bouts decided by a sure crit, cooldown cuts per bout.
BARS (a bar I write by hand has passed a broken build twice, so:) for every arm also run a GRID SEARCH for the best FIXED plan
(one lead combination + one answer, held all bout) against the house bot; an arm FAILS if any fixed plan wins over 60%, if
early endings move more than 5 points from the off arm, or if a style leaves 45-55. If an arm fails, try at most three smaller
sizes of its own numbers and report each; do not tune anything else to rescue it.

## Feedback loops
Marks -> sure crit -> damage -> a hurt man is easier to hit -> more marks: capped by the mark cap and by marks being spent on
the crit. B feeds the man who is behind: cap = one mark per exchange from defence. C: lights cut cooldowns -> more heavies ->
more damage: cap = 1 cut per exchange. One-rep trial first: 20 bouts of the all-on arm, read one bout log by eye, then the rest.

## Result
docs/SYNERGY1B_RESULT.md in plain words: what each switch does, the table, which arms pass every bar, which you would switch on
and at what size, what the screen must show (events only, no sentences). `RESULT:` lines for the test and the probe.

## Contract
OWNS: proto/twohands/core/fight4_synergy.mjs, proto/twohands/core/fight4_rules.mjs, proto/twohands/core/fight4_bots.mjs,
proto/twohands/tools/synergy1b_*, docs/SYNERGY1B_RESULT.md, docs/synergy1b/**.
RED_TEST: proto/twohands/tools/synergy1b_test.mjs (each switch does its effect when on; red on main, where the switches do not exist).
REGRESSION: `node proto/twohands/core/fight4_check.mjs` passes unchanged; every switch 0 = main's bouts byte for byte (synergy1b_zero.mjs).
VISUAL: none (rules only).
