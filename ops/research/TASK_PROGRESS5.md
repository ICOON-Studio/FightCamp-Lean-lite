# PROGRESS5 - progression round 5: a third family that shows, Heavy hands capped, and an honest read by style (S600)

Kind: probe on the card fight's rules (no rule file edited: dealt lists and card copies set after newGame, as PROGRESS2 / 3 / 4).
Model: claude-opus-5-5.
Discipline: boxing (the card fight, Fight4) - step 2 of the owner's plan (ops/research/PUNCHERS_CHANCE_PLAN_S599.md: the fighter
scale-up; owner S599 "go with your plan").
Why: PROGRESS4 (docs/PROGRESS4_RESULT.md, on main) FAILED on one row only. The stamina step passes on three cards (57.0 / 54.8 /
52.7), Heavy hands +1 damage passes (58.0), Engine +2 passes (56.5), no pair of families is solved (47.3 - 54.5), the control
reproduced (51.2). What is left:
1. SHARP HANDS AS +HIT DOES NOT SHOW: +5 hit 52.7, +8 hit 53.1 (N=20) / 52.3 (N=60), bar 53-60. The straights already hit 74-84%.
   METHOD (CLAUDE.md 8, PROGRESS2 + 3 + 4): NO BIGGER HIT STEP. Sharp hands gets another lever, measured, or it is dropped.
2. HEAVY HANDS RAISES EARLY ENDINGS +7.9 (the stop bar is +5): it needs a cap before it can ship.
3. PROGRESS4'S "BY STYLE" READING DOES NOT HOLD (Claude S600, read in progress4_probe.mjs): `byStyle` is x's man against the whole
   field, so it carries the man's own strength - in the CONTROL row (a lever worth 51.2) it reads silk 61.9 / iron 39.1 / ghost 51.9.
   "Sharp hands hurts iron (42)" is iron's own level, not the upgrade; and each man is n=160, about +/- 8. No style-fit claim from
   PROGRESS4 is carried into the scope. This round measures it properly (see Probe).
Owner S597: "how do we add kickboxing fight next and fix the progression ?", "all of them".

## Decided by Claude (say so in the result)
1. A BASELINE ROW FIRST: usable v usable on the six ordered pairs of DIFFERENT men only (no mirror: two identical fighters are never
   tested), n=480, at the same N as the rows. It gives each man's own level against the field and this probe's own early-ending
   baseline (PROGRESS4 borrowed 52.5 from PROGRESS3's rows). Every row then prints, per man, the DELTA v that baseline with its
   range, and a style-fit is claimed only when the delta is outside the noise of both rows.
2. SHARP HANDS, two candidate levers, each v no family (bar 53-60) and v Heavy (capped) and Engine +2 (bar 45-55):
   a. "Stinging straights": every straight he holds +1 damage (Jab 3, Body Jab 2, Stiff Jab 3, Cross 5 -> 4 / 3 / 4 / 6).
   b. "The jab pays for itself": a straight that LANDS clean gives 1 stamina back, at most once an exchange (the driver adds it
      after the exchange resolves, capped at his tank; print the stamina it gave a bout, as Engine's row does).
   Keep the ONE that sits in the bar with the smaller rise in early endings; if both sit in it, the one whose pairs are nearer 50.
   If neither does: PROGRESS5 FAILED: Sharp hands, and the scope goes on with a two-family pick (Heavy / Engine) - say so.
3. HEAVY HANDS CAPPED, two candidates v no family (bar 53-60 AND early endings no more than +5 over the baseline row):
   a. +1 damage on the 2-stamina hooks only (Left Hook, Check Hook, Left Body Hook, Right Hook) - the Overhand and the Uppercut,
      the 9-damage cards that end bouts, stay plain.
   b. +1 damage on every hook-line card (the above + Overhand), the Uppercut plain.
   Keep the larger one that passes both bars.
4. The stamina step (-1, floor 1), Engine +2 and the Overhand / Right Hook pick are MEASURED: one control row only (Overhand / Right
   Hook, must reproduce 51.2 within the noise). Do not re-run them.
5. Nothing is built. If every bar passes, update the step sizes in ops/research/PROGRESSION_SCOPE_S597.md section 2b (the stamina
   step, the three families with their final levers) and write the two critic briefs (copy docs/progress2/CRITIC_BRIEF_A.md / _B.md
   with the new steps; DEPTH + BALANCE only, bar 7, NO fun score, the list to 10/10, a drawn 10/10; open with
   ops/research/CRITIC_PACK.md and CRITIC_ACCESS.md) as docs/progress5/CRITIC_BRIEF_A.md / _B.md. Do not run them.

## Probe
Copy proto/twohands/tools/progress4/ to tools/progress5/ (probe, runner, aggregator). New specs: `sting<d>` (straights +d damage),
`jabpay` (driver-side stamina back on a clean landed straight, once an exchange), `heavy2c<d>` (2-stamina hooks), `heavyh<d>`
(hook line). New arg `nomirror=1` for the baseline row. Population as PROGRESS4 (silk / iron / ghost, every ordered pair, corners
swapped every bout; apart from the baseline row the two corners differ only in the one lever - say so in the output). 4 seeds x
120 a row (n=480); a row that lands within 1.5 points of a bar edge is repeated with 4 more seeds (n=960) before its verdict. The
house odds bot at N=20 plans (PROGRESS4 showed N=20 reads 0.8 off N=60). Each (row, seed) its own process, 2 at a time, every row
appended to docs/progress5/probe.jsonl as it lands; long runs from a script that writes to a file. Watchdog before the run; stop
on RED and wait. Two tuning rounds at most, sizes only (+1 / +2 damage on straights; jabpay once an exchange / once a round).

## Feedback loops
- Stinging straights -> more damage from the cards thrown most (about 16 straights a bout) -> more early endings -> shorter bouts
  -> less in-bout growth: the +5 early-ending stop bar applies to it as to Heavy; print rounds a bout.
- The jab pays for itself -> more stamina -> more cards a round -> more straights landed -> more stamina (a loop that feeds
  itself): the cap is "once an exchange" and the tank; print the stamina it gave a bout and the cards a round; if it gives more
  than 6 a bout (Engine +2 gives 3.5) drop to once a round.
- Heavy capped -> fewer early endings -> longer bouts -> more throws of the cheaper cards: print the throws a bout beside PROGRESS4's.
- The baseline row feeds every per-man delta: run it FIRST and print it before any family row.
One-rep trial first (probe=trial: one printed bout of each new row kind, all must end).

## OWNED FILES
proto/twohands/tools/progress5/ (new), docs/progress5/, docs/PROGRESS5_RESULT.md, ops/research/PROGRESSION_SCOPE_S597.md (section 2b
step sizes only, and only on a pass). Nothing in the live rules or pages. Work in E:/FightCamp/Lean (node only); commit by pathspec
(`git commit -- <files>`); push.

## Test command
node proto/twohands/tools/progress5/progress5_probe.mjs probe=trial

## Contract
- OWNS: docs/PROGRESS5_RESULT.md
- RED_TEST: tests/fight4_rules_match_test.gd
- REGRESSION: tests/fight4_rules_match_test.gd
- VISUAL: none
(A probe round: no game file is edited, so the match test only has to stay as it is.)

## Prior research
Followed: docs/PROGRESS4_RESULT.md (its numbers; its by-style reading is NOT followed, see Why 3), docs/PROGRESS3_RESULT.md ("a stat
step on one card is a dead lever, stamina is the lever"), docs/PROGRESS2_RESULT.md, PROGRESSION_SCOPE_S597.md 2b,
DESIGN_PROGRESSION1 (L1 options not power, L3 a step up is a choice). `python ops/Tools/prior_research.py family upgrade straights
stamina early endings` (S600) added nothing measured on a family upgrade in the card fight. Run it again with your own words and
name what it adds.

## What would a human do?
A trainer who builds a boxer's straight hands does not make them land more often than a jab already does; he makes the jab a
punch that costs nothing to throw and stings enough to be respected. A trainer who builds a puncher keeps the big shots what they
are and makes the short hooks hurt.

## Prefab check
PROGRESS4's probe, runner and aggregator (copy them); Engine's driver-side stamina (the pattern for jabpay); the card copies set
after newGame.

## Acceptance
The baseline row printed first; the control row reproduced; every bar, or PROGRESS5 FAILED: <bar> with the table; per-man deltas
with ranges and only the style-fit claims the noise allows; on a pass the scope lines and the two critic briefs; pushed.
`RESULT:` lines. Print PROGRESS5 DONE or PROGRESS5 FAILED: <bar>.
