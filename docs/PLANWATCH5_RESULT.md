# PLANWATCH5 result - answer plans that are a bet (S596)

Brief: `ops/research/TASK_PLANWATCH5.md` (PLANWATCH4 open question 1). Map: `ops/research/PLANWATCH1_MAP.md`, section "Round 5".
Greybox (node; fight4 untouched): `proto/twohands/core/plan4_rules.mjs` - `ROUND5` (switch `bet`), `DEFS5`, `betDef`, `answerPlan`, `betAgainst`,
`HOLE`; `plan4_sim.mjs` - `r5` (default on; `r5=0` = round 4), modes `spec` (specificity) and `atable` (the answer columns; `aw=climb` = the
camp prepares each answer by a climb against the one plan it read), options `ans=climb` (tables + answer columns) and `fold=1` (decide on
the mean of the other tables, score on the held-out one); `plan4_check.mjs` (11 new lines). Runs: `ops/research/s596_plan5/` (`k50`, `k75`,
`k90` = the rebuilt worlds: 15 climbs, 2 meta generations, tables, answers; `spec/`, `career/`, `trial/`; `r4spec/` = the instrument on
round 4's tables). Runners: `run5.sh`, `runans.sh`, `runans2.sh` there; logs in E:/FightCamp/wt_tmp/PLANWATCH5/.

Checks: `PLAN4_CHECK ok=81 bad=0`. The round-5 lines run against the round-4 rules give `ok=70 bad=1` ("r5 rules exist": no DEFS5 there):
red there, green here. `FIGHT4_CHECK ok=141 bad=0` (GUARD2 grew it from 128 while I ran; its tree edits to fight4_rules.mjs were in place, the
same for every table of a world).

## For the owner, in plain words
A young fighter now goes into a fight with a habit per range that is a real guess: block low, block high, slip or roll. Guess right
and he takes little, guess wrong and he walks into it. A camp that has watched your fighter prepares a plan against the plan it saw.
That prepared plan is strong against what it saw and weaker against your others. So for a novice, outguessing the other camp now
pays: changing your plan by opponent beats repeating one plan by 11 points over a 15-fight career, and reading what they will
prepare beats repeating by about 29. No single plan wins more than 45%. As the fighter matures he thinks for himself and the guessing
fades: at 0.75 and 0.9 experience a prepared answer is no sharper than a good general plan, and reading pays about 10 and then nothing.
Two numbers are off target, and I have not forced them. A good plan is worth 17 points over a random one for a novice (target ~21) and
12 for a veteran (target under 10). Ghost's plans matter least.

## How it was measured
- **The rule** (`bet`): a range's habit is committed before the punch (DEFS5). The two reading habits are off the menu. Old plans' rows
  are played as the commonest guess (`block` -> Block high, `read` -> Slip, Roll at Close), and every plan of rounds 5's worlds was
  climbed fresh under the rule. The fighter's look-ahead (skill x (1 - tilt) of his answers) is unchanged.
- **The worlds** (fresh, under round 5): per skill 0.5 / 0.75 / 0.9, the 15 climbed plans (9 pairings, v all, v all + climbed), 2 meta
  generations -> 10 plans a style (`meta_pop_s24`), then tables of real bouts: my 16 plans (10 meta + 6 random) x his 10 meta plans, 30
  bouts a cell, both corners (0.5: seeds 51, 52, 57, 58; 0.75: 53, 54 (+59, 60 without answers); 0.9: 55, 56 (+61, 62 without answers)).
- **The prepared answer** (`answerPlan` + a climb): for each of my 16 plans and each style, his camp starts from its best plan in general
  and the rule-written draft (each range's habit bet on my range's opener, each lead opening into my habit's hole), and climbs 60 steps,
  16 bouts a step, against my one plan (training seeds 7000+, never a table's). The answers join the tables as 16 more columns (fresh
  dice, the same seeds' second block). The rule-written draft alone made things WORSE for the camp (specificity -5.9 at 0.5: my plan did
  better against it than against his best plan): writing the habit to match the opener is not how this fight is won; the climb finds
  what is.
- **Specificity**: on the held-out table, my plan v his best plan in general MINUS my plan v the answer his scout picks after reading it
  right (the answer that beats my plan best among his 26 columns, picked on the other tables). The bet's price: my OTHER plans v that
  answer minus v his best plan. At 0.5 picked on 3 tables (90 bouts a cell) and scored on the 4th, all 4 ways. At 0.75 / 0.9 the answer
  climbs ran about 10 times slower (the look-ahead answers most punches), so those two worlds have answers on 2 tables and are read
  one-on-one: that method reads low (the same 0.5 world reads 6.9 one-on-one, 10.0 by folds).
- **The career**: PLANWATCH4's set-up (15 bouts, random styles, 4,000 careers a corner, every AI corner scouting the last 3 bouts, right
  4 in 5, writing its best plan in general with no report) with the answers in the field. Corners decide on the deciding tables, bouts
  are scored on the held-out one.

## One-rep trial (read by hand first)
`s596_plan5/trial/trial_s1.txt` (two bouts, 0.5): Silk's Jab and move answers Block high at Long (its old "block"), Slip at Mid, ties up at
Close; Iron's Overhand bomber Block high / trades; the answers follow the committed habits. `trial/ctrial_silk_s1.txt` (a 15-bout career,
real bouts, the answers in the field): the repeater (silk_all_x every bout) is met from bout 2 by "climbed v silk_silk" and "climbed v
gen1 silk" (answers prepared for plans close to his), and by "climbed v random 6" when the scout misread (4 in 5); real bouts: repeater
6 of 15, mix by style 10 of 15, reader 9 of 15 (table 31 / 51 / 67). No bug found by reading.

## (1) + (2) SPECIFICITY (bar 8+)
| Skill | Round 4 (r4 tables) | Bets only (round 5, no prepared answer) | **Bets + the prepared answer** | The plan he plays by style | The bet's price |
|---|---|---|---|---|---|
| 0.5 | 0.2 | 5.2 | **10.0 PASS** (6.9 read one-on-one) | 21.3 | 9.1 |
| 0.75 | -2.9 | 1.6 (folds) | -0.4 (one-on-one) | 2.9 | 8.1 |
| 0.9 | -2.6 | -0.6 (folds) | -2.6 (one-on-one) | -0.5 | 3.9 |

Per pairing at 0.5 (`spec/spec_k50climb_fold_s1.txt`): Silk v Silk 10.5, v Iron 20.9, v Ghost 13.2; Iron 5.5 / 11.3 / 9.0; Ghost 1.0 /
12.8 / 5.6. Against Silk the answers are least specific (Silk's plans lead with the body jab almost everywhere, so his plans look alike).

## (3) BAR B - the mixer beats the repeater by 10+ over the career at 0.5
| Skill | Repeat | Mix by style | Mix of 3 | Reads the scout | Random | **Mix by style - repeat** | Reads the scout - repeat |
|---|---|---|---|---|---|---|---|
| 0.5 | 27.8 | 39.1 | 35.1 | 56.8 | 22.5 | **11.3 PASS** (Silk 8.7, Iron 20.1, Ghost 5.2) | 29.0 |
| 0.5, bets only | 42.6 | 48.6 | 41.4 | 57.6 | 24.5 | 6.0 | 15.0 |
| 0.75 | 39.9 | 43.9 | 42.5 | 49.5 | 29.8 | 3.9 | 9.6 |
| 0.9 | 45.2 | 46.7 | 42.7 | 43.1 | 34.3 | 1.5 | -2.1 |

The levers at 0.5 (`career/career_k50lev_s73.txt`, one at a time): memory 1 + always read right 16.2, read right always 12.8, memory 5
10.9, read right 0.6 9.5, scouting from bout 6 8.4. The default stays memory 3, right 4 in 5, from bout 1.
Note: with the prepared answers every corner that does not read the scout wins under 50% (repeat 28, mix by style 39): an AI camp
that prepares is a stronger opponent. How often it prepares (or how well) is the difficulty knob of a career.

## (4) BAR A - no single plan over 60% across the career
| Skill | Best single plan, picked on the deciding tables, scored on the held-out | With no prepared answers |
|---|---|---|
| 0.5 | **45.2 PASS** (silk_all) | **63.9 FAIL** (silk_all_x) |
| 0.75 | **55.4 PASS** (silk_all_x) | - |
| 0.9 | 51.2 | - |

The bet without the prepared answer brings a solved Silk plan back: his best plan commits its habits where the meta's plans punch,
and no plan in the meta is written against it. The answer is what closes it.

## (5) THE PREMIUM - near 21 at 0.5, under ~10 at 0.9 (mix by style - random, scouting on)
| Skill | Premium (scouted) | Unscouted | Per style (scouted) |
|---|---|---|---|
| 0.5 | **16.7** (below 21) | 22.4 | Silk 21.3, Iron 20.6, Ghost 8.1 |
| 0.75 | 14.1 | 17.7 | Silk 24.5, Iron -0.3, Ghost 18.1 |
| 0.9 | **12.4** (over 10) | 11.5 | Silk 17.3, Iron 11.0, Ghost 9.0 |

Not passed on either end, and not tuned (the brief: no forced tune). Why it moved: at 0.5 a good plan is now read and answered harder than
a random one (the scout has an answer for each); at 0.9 the rebuilt meta's plans are further apart than round 4's (unscouted 11.5 v 11.1
then, scouted 12.4 v 9.2), and a random plan is now answered too. The lever that set the premium in round 3 (the tilt by experience) is
untouched here.

## Feedback loops
- **Scout reads -> prepares -> player changes plan -> scout reads again.** Caps: memory 3 bouts, one prepared answer a bout, read right 4 in
  5. Measured: memory 1-5 and strength 0.6-1.0 move bar B 8.4-16.2; reading the scout pays 29 at 0.5 and nothing at 0.9. The loop pays for a
  novice and dies with experience; it does not run away (the best corner, the reader, averages 57 at 0.5; Silk's reader 68).
- **Experience x bet.** The habit's weight (tilt) caps it: specificity 10 -> about 0 by 0.75.
- One-rep trial first (above); fresh seeds for every table and every answer climb; decisions never scored on their own table.

## Dead parts (round 5)
1. "Block where it goes" and "Slip straights, roll hooks" as plan habits: they read the punch, so nothing could be specific against them.
2. The rule-written answer (habit = the read opener's kind, lead into the read habit's hole) on its own: -5.9 specificity.
3. Bets without prepared answers: bar A fails (63.9).

## What is still not right
- The premium: 16.7 at 0.5 (target ~21), 12.4 at 0.9 (target under 10).
- Style balance over a career: Ghost is the weakest (mix by style 33 at 0.5; premium 8.1); Silk's plans lead with the body jab almost
  everywhere (the meta's best: silk_silk 75.9% in `k50/meta_s24.txt`); the body jab item stays on the fight4 balance list.
- 0.75 / 0.9 specificity and careers read one-on-one (2 tables), which reads low; the 0.5 conclusion does not depend on them.

## Open questions, a recommendation each
1. **Adopt round 5 (bets + the camp's prepared answer) as the plan design for the critics.** Recommend yes: it is the first round that
   passes specificity, bar A and bar B together at 0.5, and it fades with experience as the owner's idea asks.
2. **The premium off target at both ends.** Recommend a separate small probe on the tilt by experience (round 3's lever) under round 5,
   not a tune here: e.g. tilt 0.65 at 0.5 and 0.15 at 0.9, measured on these worlds.
3. **What the scouting screen shows.** Recommend: their last 3 plans AND what they have seen of yours (your last 3), because reading what
   they will prepare is now worth 29 points to a novice. The AI's preparation (how often, how well) is the difficulty setting.
4. **Ghost** - a fight4 / plan balance item (his plans matter least and his career is the weakest), with Silk's body jab.
5. **The critics** - `ops/research/PLANCRIT2_BRIEF.md` (rounds 3-5 together, balance + depth only, no fun score).

PLANWATCH5 DONE
