# PLANWATCH1 result - the plan per range, the watched fight, the corner's calls, the big moments (S594)

Brief: `ops/research/TASK_PLANWATCH1.md`. Map: `ops/research/PLANWATCH1_MAP.md`. Greybox (node, new files only):
`proto/twohands/core/plan4_rules.mjs` (plan, follower, calls, moments, reads), `plan4_sim.mjs` (every table below),
`plan4_check.mjs` (`PLAN4_CHECK ok=37 bad=0`). Run outputs: `ops/research/s594_plan4/*.txt`.
fight4's rules decided every exchange; nothing of fight4 was edited. Regression: `node proto/twohands/core/fight4_check.mjs` ->
`FIGHT4_CHECK ok=113 bad=0` (the brief expected 105; the main session has added checks since, and `fight4_rules.mjs` carries
another session's uncommitted CORNER2 switch, OFF by default - it changes nothing measured here). Silk's speed is 7 throughout.

## In one paragraph
The plan is worth about 30 points against sensible opponents (best plan found 77.9%, a coach's sensible plan 49.9%, a random
legal plan 48.2%), and the fighter's skill is a strong, clean lever (50% at skill 0.5, 80% at 1.0). But the plan space has
SOLVED plans: Silk and Ghost each have a plan that beats a field of 35 other plans, including plans climbed against it, 74-75% of
the time (bar 60). The cause is the defence written into the plan: a fixed rule ("block where the first punch goes", "slip
straights") is beaten by a body jab first and a feint. Letting the fighter answer with fight4's own look-ahead instead cuts the
same plans to 56-59% and a fresh climb in that world tops out at 62% (Silk) and 67% (Ghost) - better, not yet under 60. Three
parts are DEAD as built: the distance calls (worth -3 points, even chosen by a look-ahead), the reads (worth 0), and the big
moments (always the best card v always the worst: +2.5 points over a bout, bar 5-15; 1.4 moments a bout). Scouting punishes the
repeater only 6-8 points more than the mixer (bar 10), because the scout mostly answers with the opponent's dominant plan.

## Setup (every table)
- Bouts: 3 rounds x 10 exchanges, fight4 as committed (+ the OFF switch above). Fighters Silk (out), Iron (press), Ghost (counter).
- A side is a PLAN FOLLOWER (skill 0.85 unless said) or fight4's house bot (`oddsBot(1)`). Both corners: every pairing is played
  with me in corner 0 and corner 1 alike.
- The field: three plans a coach would write for each style (`FIELD` in plan4_rules: Jab and move / Sharp shooter / Body and out;
  Walk him down / Overhand bomber / Body digger; Make him lead / Counter and step / Body counter).
- "Climbed" plans: a hill climb (16 random + the 3 sensible starts, 200 mutations, common seeds) against a field; every number
  below is on FRESH seeds, never the training seeds (training scores ran 70-100% - overfit, not reported as results).
- Switches: 2 calls a round, 3 exchanges each; moments capped at 1 a round a corner, a hand of 3; reads cap 2, reset each round;
  the follower adjusts to an opener seen twice in a round half the time; the second lead takes over after two lost exchanges.

## One-rep trial (read by hand before any table)
`s594_plan4/trial_s1.txt`: Silk (Jab and move) v Iron (Overhand bomber), Ghost (Make him lead) v Silk (Sharp shooter), every line
logged. Read: the rows are thrown as written at their range; Iron steps in, Silk's +back steps out; the when line fires on a hurt;
a 'tie' card was played on a hurt and held two exchanges; calls fired when the range lost points. One bug found later by the
numbers, not the trial (three round cards with identical look-ahead scores): a look-ahead fork re-counted the exchange it was
made in and wiped a 1-exchange card. Fixed (`boundary` sets its snapshot before the hooks and skips an exchange already
counted), a check line added that is red on the old code, and the moments and look-ahead calls tables re-run.

## (a) THE PLAN PREMIUM - target 30 (S396 measured 16)
4 seeds x 60 bouts an arm a pairing (the house bot arm 4 x 21), opponent = the 3 sensible plans of his style.

| Pairing | Climbed plan | Sensible plan | Random legal plan | House bot | Best - random | Best - sensible |
|---|---|---|---|---|---|---|
| Silk v Silk | 89.6 | 52.9 | 42.3 | 95.2 | 47.3 | 36.7 |
| Silk v Iron | 83.3 | 58.3 | 62.3 | 84.5 | 21.0 | 25.0 |
| Silk v Ghost | 82.9 | 49.6 | 53.3 | 94.0 | 29.6 | 33.3 |
| Iron v Silk | 75.4 | 45.4 | 39.2 | 75.0 | 36.3 | 30.0 |
| Iron v Iron | 62.1 | 52.9 | 43.8 | 71.4 | 18.4 | 9.2 |
| Iron v Ghost | 62.1 | 39.8 | 37.9 | 76.2 | 24.2 | 22.3 |
| Ghost v Silk | 80.0 | 47.3 | 51.7 | 95.2 | 28.3 | 32.7 |
| Ghost v Iron | 81.7 | 57.9 | 56.7 | 90.5 | 25.0 | 23.8 |
| Ghost v Ghost | 83.8 | 45.4 | 46.5 | 88.1 | 37.3 | 38.3 |
| **All** | **77.9** | **49.9** | **48.2** | **85.6** | **29.7** | **27.9** |

On target on average (29.7), under it for Iron (18-36) and Silk v Iron (21). Two warnings in the same tables:
- The house bot (a fighter who thinks every exchange) beats the plan followers 71-95%. Against the house bot in HIS corner
  (`vshouse_s1/s2`, 2 x 30 bouts a pairing): climbed plan 20.0 / 21.7%, sensible 13.3 / 17.2%, random 11.7 / 14.4% - a premium of
  only 7-8 points, at a 20% ceiling. A plan follower is a much weaker fighter than the bot; PvE opponents must be plan followers too.
- Against a stronger field the spread holds: in the meta population below the best plan wins 75%, the median 52%, the worst 18%.

## (b) NO SOLVED PLAN - bar: none over 60% against the field, for any style
Climbed plan v the whole field (9 sensible + the other climbed plans), 4 seeds (`solved_s1-4`):

| Style | Climbed v the sensible field, then v everything | Climbed again with the climbed plans in the field |
|---|---|---|
| Silk | 74.8 - 81.8% | 69.4 - 77.8% |
| Iron | 45.5 - 51.5% | 55.6 - 61.1% |
| Ghost | 69.7 - 78.8% | 70.6 - 77.5% |

The meta (`meta_s1`): 30 plans (sensible + every climbed one), then two generations where each style climbs a plan against the whole
population and it joins; then every plan v the other 35, 8 bouts each, fresh seeds. BEST Silk 75.4%, Iron 52.9%, Ghost 74.3% - the
counters climbed in generation 2 did not bring the generation-1 plans down. **FAIL for Silk and Ghost.**

What the solved plans share (`sayPlan` lines in meta_s1): a BODY JAB first, then head punches; a FEINT on the opener; feet in the row
(two steps in at Long for Ghost and Iron, +back after the punches for Silk). Against a defence that reads only the first punch,
"block where it goes" blocks low and the head punches land; "hands high" gives the body jab away; a feint wastes the slip.

**The cause, tested** (`defbot0_s1` v `defbot1_s1`, the same plans v the same 35, 8 bouts each; defBot = every follower answers with
fight4's own look-ahead instead of his plan's defence; leads, when line and calls stay the plan's):

| Plan | Fixed defence (as built) | Defence by the fighter (defBot) |
|---|---|---|
| Silk, meta gen 1 (the solved one) | 75.4 | 56.1 |
| Ghost, meta gen 1 (the solved one) | 74.3 | 58.6 |
| Silk, climbed v all | 67.9 | 62.9 |
| Ghost, climbed v all | 62.1 | 59.6 |
| Iron, meta gen 2 | 52.9 | 53.8 |
| Silk, sensible Jab and move | 18.2 | 26.4 |
| Iron, sensible Walk him down | 29.6 | 36.4 |
| Ghost, sensible Make him lead | 47.9 | 47.3 |

A fresh climb in the defBot world (`meta_s2`, 1 generation): BEST Silk 61.7%, Iron 53.7%, Ghost 66.8%; the spread best - worst stays
~25 points (66.8 to 42.6), so the plan still matters. Better, not yet under 60 for Ghost.

## (c) SCOUTING - bar: the repeater loses 10+ points more than the mixer
Careers of 15 bouts (first 3 unscouted), 400 careers, win chances from a table of real bouts (each of his plans v each the scout's
camp can write). Scout skill = the share of the report read right.

- With a library of the climbed plan + the 3 sensible ones (`scout_s1`): the repeater loses 7.7 / 9.4 (Silk v Iron), -12.4 / -12.2
  (Silk v Ghost), 10.6 / 11.4, 12.5 / 12.3, 9.3 / 10.9, -3.9 / -0.5 points more than the mixer at skill 0.5 / 0.8 - mean 4.0 / 5.2.
- With both sides choosing from every plan of the meta population (12 a style; `scout2_s1`; unscouted, his camp writes its best plan
  in general): repeat 52.1 -> 44.7 (0.5) / 41.3 (0.8), mix 48.2 -> 46.7 / 45.3: **the repeater loses 5.9 / 7.8 more. FAIL** (the pairings
  range from -9.9 to +42.0: Ghost v Silk +42 where the repeater's plan has a clean counter, near 0 where one plan dominates).
- The loop (both corners scout, 0.8): no fixed cycle; in most careers one side settles on its dominant plan for 8+ bouts in a row
  ("0:4 0:4 0:4 ..."). It settles, because of (b), not because the cap holds it.
- Scout skill 0.5 v 0.8 changes almost nothing: the scout's best answer is usually his dominant plan whatever he reads. DEAD as a number
  until (b) is fixed.

## (d) THE CORNER CALLS - bar: a call worth 3+ points and never the whole fight
| Policy (4 seeds) | Worth over a bout (with - without, his corner calls as usual) | Calls a bout |
|---|---|---|
| Auto (call to the range that has scored best once this one is losing; `calls_s1-4`, 60 bouts a pairing a seed) | -3.6, +0.6, -4.2, -7.5 = **-3.7** | 2.5-4.5 |
| Chosen by an 8-rollout look-ahead every exchange (`calls2_s1-4`, 10 bouts a pairing a seed, after the fork fix) | -6.7, -5.0, +1.7, -1.7 = **-2.9** | 3.3-5.3 |

**DEAD.** The plan's rows already carry the feet (step in at Long, +back at Close), so the plan already decides the range; a call
only overrides a choice the plan made better. It is never the whole fight (it never wins anything).

## (e) THE BIG MOMENTS - bar: best card v worst card 5-15 points of win chance over a bout
Player corner: the climbed plan v the sensible field, 4 seeds x 60 bouts; each card judged by 16 look-ahead rollouts (`moments_s1-4`):

| | Seed 1 | 2 | 3 | 4 | Mean |
|---|---|---|---|---|---|
| Moments a bout (player corner) | 1.40 | 1.38 | 1.47 | 1.42 | 1.42 (attack 0.55, defence 0.40, last exchange 0.46) |
| One moment, best - worst card (look-ahead; noise-inflated) | 7.7 | 7.8 | 7.5 | 6.7 | 7.4 |
| A bout, always the best card - always the worst | +3.3 | +3.3 | +5.0 | -1.7 | **+2.5** |
| A bout, always the best - a random card | +3.3 | +5.0 | 0.0 | -5.0 | +0.8 |

**FILLER as built** (under 5), and under the 2-4 moments a bout. A card is one choice for 1-2 exchanges of 30. Variant (`moments_len4cap2`):
every card lasts 4 exchanges and 2 moments a round: 1.70 moments a bout, best - worst +6.7, +10.0, 0.0, +5.0 = **+5.4** - at the floor
of the bar. The card's score is mostly the SITUATION (attack moments 84-97%, defence 28-69%, last exchange 70-84%), not the card:
inside one kind the cards differ by a few points and not in the same order from seed to seed.

## Feedback loops
- READS STACK: longest run of won exchanges 5.4 / 5.8 a bout (max 19 / 20, `loops_s1/s2`); 34% of exchanges are won outright (the rest
  level); reads hit the cap in ~100% of bouts FOR BOTH SIDES, so they cancel: reads worth -0.8 / 0.0 points (cap 3: the same).
  **DEAD** (+1 Timing = +3 crit is too small, and both men get it).
- SCOUTING: settles on a dominant plan (c), does not cycle.
- DISTANCE CALLS: capped at 2 a round x 3 exchanges; no runaway (they are worth nothing).
- BIG MOMENTS: capped at 1 a round a corner; 1.4 a bout; no runaway.
- FOLLOWER SKILL (not a loop, the strongest lever measured): climbed plan at skill 0.5 / 0.7 / 0.85 / 1.0 = 49.6 / 62.5 / 70.8 / 80.0%
  (seed 2: 53.3 / 60.8 / 72.5 / 75.0); random plans 45.0 / 50.8.

## Dead parts
1. Distance calls (worth -3).  2. Reads (worth 0).  3. Big moments as built (+2.5; 5.4 with 4-exchange cards and 2 a round).
4. Scout skill 0.5 v 0.8 (no difference while one plan dominates).  5. The plan's fixed defence per range: it is what makes plans solvable.

## What is still not right
- Solved plans (b): 74-75% for Silk and Ghost with the plan's defence; 62-67% with the fighter's own defence.
- Iron is the weak style under plans (best 53-54%, sensible 30-45%); fight4's balance was measured bot v bot, not plan v plan.
- A plan follower is far weaker than the house bot (12-22% against it), so the bot cannot be the PvE opponent of a planned fighter.
- Moments a bout 1.4 (target 2-4).
- 3 node jobs ran together for about 2 minutes once (the moments variant beside two long runs; the brief says 2). The PC was GREEN at 13% CPU.

## Open questions, a recommendation each
1. **Who answers in the exchange - the plan or the fighter?** Recommend: THE FIGHTER (fight4's look-ahead on what he is shown and the
   leader's habits), scaled by his skill; the plan keeps the LEADS per range, the when line and a defensive HABIT at most (e.g. "hands
   high early"), never a fixed answer rule. Measured: the solved plans fall from 75 to 56-59%. Then climb two more generations in that
   world before anything is built; if Ghost stays over 60, look at the feint (every solved plan uses it on the opener).
2. **Should the feet stay in the plan's rows?** Recommend: NO - the rows say what he throws at each range, his instinct (and the
   corner) says where the fight is. With the feet in the rows the calls are worth nothing (d). Re-measure the calls after the change;
   if they still do not reach +3, cut them.
3. **Reads:** recommend CUT the +Timing read (worth 0). If the owner wants "reading him" on screen, make it information (the next
   opener's kind shown to the corner), not a crit bonus, and measure it.
4. **The big moments:** recommend cards that last the rest of the round (4+ exchanges) and 2 moments a round (measured +5.4, the bar's
   floor), and cards that DO something fight4 has (stamina back, head back, a guaranteed clinch) rather than only choose options; the
   coach's deck is then a real deckbuilder. Re-measure the swing with each card's effect sized.
5. **Scouting:** keep the design (both corners see the other's last 3 plans), but measure it again only after (1): it cannot work while
   one plan dominates.
6. **PvE difficulty:** opponents are plan followers with a skill and a camp (their scout's skill and their plan library), never the
   house bot (it beats any plan 80%+) and never a hidden cheat.
7. **METHOD (for the main session to decide, CLAUDE.md item 8):** this study says a plan with a fixed defence per range is solvable -
   a method finding, not one defect. A `## METHOD` line and a scoped plan are the main session's call.

After this: two FRESH critics (8 depth / 8 play) on the map and these numbers, then a page - per the brief. My recommendation is to
apply (1) and (2) in the greybox first and re-run (b), (c), (d), so the critics judge a version that passes its own bars.

PLANWATCH1 DONE
