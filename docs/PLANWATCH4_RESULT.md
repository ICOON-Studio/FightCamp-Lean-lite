# PLANWATCH4 result - is the novice plan still solved when every AI corner scouts? (S596)

Brief: `ops/research/TASK_PLANWATCH4.md` (PLANWATCH3 recommendation 1). Map: `ops/research/PLANWATCH1_MAP.md`, section "Round 4".
Greybox (node; fight4 untouched): `proto/twohands/core/plan4_rules.mjs` - `ROUND4` switches `scout`, `scoutN` (memory), `scoutS` (read right),
`scoutFrom` (first bout he scouts), `scoutBlind` (what a corner writes with no report: `best` / `random`), the pure `scoutPick`, `generalPick`,
`careerRun`; `plan4_sim.mjs` modes `ctable` (the table of real bouts), `career` (careers + levers), `ctrial` (one career, real bouts, written
out); `plan4_check.mjs` (11 new lines). Runs: `ops/research/s596_plan4d/` (`k50`, `k75`, `k90`, `k50nb` = the tables; `career/` = every
table below; `trial/` = the one-rep trial).

Checks: `PLAN4_CHECK ok=70 bad=0`. The round-4 lines run against the round-3 code give `ok=60 bad=1` ("r4 rules exist: P4.scoutPick is not a
function"): red there, green here. `FIGHT4_CHECK ok=128 bad=0`. While I ran, another worker (GUARD2) had `fight4_rules.mjs` modified in the tree
(a `hand` field on every card and two new switches `guardLead`, `guardFade`, both 0 = OFF). That was saved at 01:01 UTC, before my first table
(01:04), and with both switches OFF no bout changes, so every table here ran on the same rules.

## METHOD (S594 / S595, quoted from the brief)
A PLAN WITH A FIXED DEFENCE PER RANGE IS SOLVABLE (round 1: 74-75% v the field). A FIGHTER WHO ANSWERS EVERYTHING HIMSELF LEAVES THE PLAN
ABOUT 6 POINTS (round 2). So the skill of the player lives in the CORNER, and the plan can only weigh much for a fighter who does not yet think
for himself. Round 3 (PLANWATCH3): premium 23.5 at skill 0.5 / 9.8 at 0.9 with the tilt by experience (PASS), but one plan per style beats the
field 62-70% below skill ~0.85 (FAIL) and a scout punishes a repeater only 5 more than a mixer (bar 10, FAIL). Nothing is built on a page before
this round passes; then two fresh critics (TASK_PLANCRIT2).

## For the owner, in plain words
Once every other camp watches tape and writes its plan from what it sees, no single game plan wins more than about 55% over a 15-fight
career. So a young fighter's plan is no longer "solved". The plan still matters a lot for a young fighter (about 21 points between a good plan
and a random one at skill 0.5) and little for a seasoned one (9 points at 0.9), as intended. But changing your plan to stay one step ahead of
their scouting pays only about 7-8 points, and the bar was 10. The reason: when their camp studies you, the plan it writes against you is
no sharper than its best all-round plan, so there is nothing to dodge. For reading the other camp to be a real skill, a plan written against
one style has to cost them against the others. That is a design change to measure next, not a setting to tune. Silk's body jab is worth
10-16 points of his career even when he is scouted; that goes on the fight4 balance list.

## How it was measured
- **Tables of real bouts** (fight4 rules, round 3 + the tilt by experience, both men at the same skill): for each style, his 10 plans of the
  climbed meta (round 3's `meta_pop_s24` of that skill: the 3 sensible, the climbed, 2 meta generations) plus 6 random legal plans,
  against each of the 10 plans of each style's meta. 30 bouts a cell, both corners. Two tables a skill on fresh seeds (0.5: 41, 42; 0.75:
  43, 44; 0.9: 45, 46; 0.5 with no body jab for Silk: 47, 48), 14,400 bouts a table.
- **A career**: 15 bouts, each opponent's style drawn at random, 4,000 careers a corner a table. Every AI corner reads the player's last 3
  bouts (each read right with chance 0.8, else it sees one of his plans at random) and writes the plan of its camp that beats that report
  best. With no report (the first bout) it writes, in **field "best"**, its best plan in general (the climbed meta's answer to all his plans);
  in **field "random"**, any plan of its camp (round 3's field, where a corner that has not scouted does not know him).
- **The player's corners**: **repeat** (his best plan in general, every bout); **mix by style** (his best plan against the opponent's style:
  up to 3 plans); **mix of 3** (one of his top 3 at random, round 3's mixer); **reads the scout** (plays what beats the answer he expects from
  his last 3 bouts); **random** (one of the 6 random plans).
- **Decide on one table, score on the other** (both ways round, averaged). The one-rep trial showed why: picked and scored on the same noisy
  table, the reader read 75%; the same career in real bouts gave 53%.

## One-rep trial (read by hand first)
`s596_plan4d/trial/ctrial_silk_s1.txt` (skill 0.5, a 4-bout table, then the 15 bouts played for real). The repeater (silk_all every bout): from
bout 2 the Silk camp writes gen1 silk, the Iron camp iron_all_x, the Ghost camp ghost_all / ghost_all_x - the answers to silk_all; bout 3's Iron
camp misread the report (Overhand bomber), as the 0.8 allows. Real bouts 5 of 15. The mixer by style plays silk_silk v Silk, Body and out v Iron,
silk_all v Ghost; the report holds plans played against other styles, so the answer varies (iron_all, gen2 iron, Overhand bomber): real 6 of
15. The reader: real 8 of 15. No bug found by reading. The table numbers of that trial (23 / 55 / 75) were far above the real bouts for the
two corners that choose (40 / 53): the winner's curse on a noisy table, hence the two tables.

## (1) + (2) BAR A - no single plan over 60% across the career, at skill 0.5 and 0.75
The best single plan picked on one table and scored on the other, max over the 3 styles (in brackets: the max of the 10 plans on the cross
score, an upper bound that still picks on noise; then the same plan with no scouting).

| Skill | Field "best": scouting | Field "best": no scouting | Field "random": scouting | Field "random": no scouting (round 3's field) |
|---|---|---|---|---|
| 0.5 | **52.0** (52.0) | 51.2 | **52.9** (52.9) | 66.4 |
| 0.75 | **54.1** (59.6) | 58.8 | **54.9** (60.0) | 65.5 |
| 0.9 | 53.6 (57.8) | 59.7 | 54.1 (57.9) | 60.7 |

Per style at 0.5, field best, picked on one table and scored on the other: Silk 52.0 (gen1 silk), Iron 35.7, Ghost 41.0; at 0.75: Silk 54.1, Iron 44.6,
Ghost 50.5.

**PASS at 0.5 and 0.75** (0.75's upper bound sits on the line: 59.6 / 60.0). Round 3's 62-70% is reproduced by the random field with no
scouting (66.4 / 65.5), and scouting takes it to 53-55. Against field "best" the bar passes **with or without scouting** (51.2 unscouted at 0.5):
a camp that writes its best plan in general already answers the solved plan. What answers a novice's solved plan is a field that knows the
plans, by scouting or by meta.

## (3) BAR B - over the career the mixer beats the repeater by 10+ at skill 0.5
Win % over the 15 bouts (all 3 styles averaged; in brackets: no scouting).

| Skill, field | Repeat | Mix by style | Mix of 3 | Reads the scout | Random plans | **Mix by style - repeat** | Reads the scout - repeat |
|---|---|---|---|---|---|---|---|
| 0.5 best | 40.3 (39.9) | 47.9 (47.3) | 41.8 | 49.6 | 26.6 | **7.6** (7.4) | 9.3 |
| 0.5 random | 41.5 (60.2) | 48.9 (64.9) | 43.0 | 50.3 | 27.0 | **7.4** (4.7) | 8.8 |
| 0.75 best | 46.8 (45.2) | 51.3 (48.6) | 47.4 | 50.4 | 32.7 | 4.4 (3.5) | 3.6 |
| 0.75 random | 47.8 (60.4) | 52.1 (61.7) | 48.1 | 51.0 | 33.3 | 4.3 (1.3) | 3.2 |
| 0.9 best | 48.7 (50.5) | 51.2 (51.9) | 48.1 | 50.4 | 42.0 | 2.5 (1.5) | 1.7 |
| 0.9 random | 49.2 (57.7) | 51.6 (58.0) | 48.6 | 51.0 | 42.5 | 2.4 (0.3) | 1.8 |

Per style at 0.5 (field best): mix by style - repeat **Silk -0.4, Iron 12.5, Ghost 10.7**.

**FAIL (7.4-7.6 at 0.5).** Two reasons, both measured:
1. **A scout's answer is not specific.** On the fresh table, the plan his camp writes against my plan (picked on the other table) v the plan
   his camp writes in general:

   | 0.5 | my plan v the answer written to IT | my other plans v that answer | my plan v his best plan in general |
   |---|---|---|---|
   | Silk | 36.1 | 45.1 | 38.3 |
   | Iron | 29.2 | 35.3 | 27.3 |
   | Ghost | 37.1 | 44.5 | 37.2 |

   (0.75: 41.7 / 45.6 / 38.4; 43.3 / 41.2 / 36.3; 37.7 / 41.4 / 35.0.) Being read costs a plan no more than meeting the camp's best plan.
   So in field "best", being scouted costs the repeater nothing (40.3 scouted, 39.9 not). In field "random" it costs him 18.7, but it costs
   the mixer 16.0 too: whatever the scout writes is a good plan, and it is good against all my plans.
2. **Silk has one plan.** His best plan against Silk and against Iron is the same (gen1 silk), so "mix by style" is a repeater for him (-0.4).
   Without his body jab he mixes (5.7) and reading the scout pays him 13.0 (item 6).

## (4) KEEP THE PREMIUM - 20+ at 0.5, under 10 at 0.9, with scouting on
Premium = mix by style (the climbed plans) - random plans, over the career, same field.

| Skill | Field best: scouting (none) | Field random: scouting (none) |
|---|---|---|
| 0.5 | **21.3** (20.4) | **22.0** (32.2) |
| 0.75 | 18.6 (17.1) | 18.9 (21.3) |
| 0.9 | **9.2** (11.1) | **9.1** (11.4) |

**PASS.** Scouting does not erase the plan. Against the random field it takes 10 points of a novice's premium back (32 -> 22): an unscouted
random field is where a good plan earns most.

## (5) THE LEVERS (bar B failed)
Field best, 0.5, one setting at a time from memory 3 / strength 0.8 / from bout 1. Best single plan = max of the 10 on the cross score (upper
bound); B = mix by style - repeat; B3 = mix of 3 - repeat; Br = reads the scout - repeat (`career_k50_s61.txt`; Br in the 0.75 files).

| Setting | Best single | B | B3 | Premium |
|---|---|---|---|---|
| base (memory 3, strength 0.8) | 52.0 | 7.6 | 1.5 | 21.3 |
| memory 2 | 52.4 | 8.0 | 2.4 | 21.4 |
| memory 5 | 51.5 | 7.3 | 1.3 | 21.2 |
| strength 0.6 | 52.6 | 7.5 | 1.5 | 22.1 |
| strength 1.0 | 51.7 | 7.8 | 1.6 | 20.6 |
| scouting from bout 6 | 51.6 | 7.5 | 1.1 | 21.0 |
| scouting from bout 11 | 51.4 | 7.5 | 0.8 | 20.7 |
| memory 5, strength 1.0 | 51.7 | 7.6 | 1.3 | 20.8 |
| memory 2, strength 1.0 | 51.7 | 8.1 | 2.8 | 20.4 |
| memory 1, strength 1.0 | 51.7 | **8.7** | 3.7 | 20.0 |

Field random, 0.5 (`career_k50_blindrandom_s62.txt`): B 5.6 to 8.5 for the same settings; scouting from bout 11 lifts the best single plan to
**61.5 (bar A FAIL)** and drops B to 5.6. At 0.75 every setting gives B 2.4-6.1.

**No lever passes.** The closest is the shortest, surest memory (1 bout, read right always: 8.7), and it is not a lever worth a rule: a
camp that only watches your last fight is a weaker camp in every other way. Scouting from a set level of opponent does the opposite of what
bar B needs: the unscouted early bouts let the solved plan back (random field) and the mixer gains nothing from them. **Lever chosen: none.**
Scout strength and memory are not where bar B lives. It lives in how SPECIFIC an answer is (item 3's table), which is a plan-design change
(open question 1), not a scout setting. The default stays memory 3, strength 0.8, from bout 1: bar A passes with it, and the premium
holds.

## (6) SILK'S BODY JAB WITH SCOUTING ON (skill 0.5; with -> without, `k50` v `k50nb`: Silk's rows have a jab where the body jab was, his and the AI
Silk's)

| Field best | Silk repeat | Silk mix by style | Silk reads the scout | Silk best single plan | Iron mix by style | Ghost mix by style |
|---|---|---|---|---|---|---|
| with the body jab | 52.0 | 51.7 | 55.8 | 52.0 | 40.6 | 51.5 |
| without | 36.1 | 41.9 | 49.2 | 36.4 | 51.1 | 57.1 |
| **difference** | **-15.9** | **-9.8** | -6.6 | -15.6 | +10.5 | +5.6 |

Field random: Silk repeat 52.9 -> 37.3, mix by style 52.6 -> 42.6, best single plan unscouted 66.4 -> 56.2.
**The body jab is worth 10-16 points of Silk's career win chance with scouting on** (round 3, unscouted: 70.7 -> 53.4). Over a career
neither version is balanced (mix by style Silk / Iron / Ghost: 51.7 / 40.6 / 51.5 with it, 41.9 / 51.1 / 57.1 without), so the fix in fight4 is
smaller than removing the punch (round 2/3's recommendation stands: measure the body jab -> head follow-up against the house bot in fight4).

## Feedback loops
- **Repeat -> scouted -> answered -> change plan.** Cap: the scout reads at most 3 bouts (memory 1-5 measured; B moves 1.1 at most) and writes one
  plan a bout. Measured: the loop is weak, not runaway. Against a field that knows the plans, being read costs nothing extra (repeat 40.3 v
  39.9); against a field that does not, it costs every corner 16-19 points, the repeater 2.7 more than the mixer.
- **Experience x plan** (round 3's loop, now with scouting): the premium falls 21-22 (0.5) -> 19 (0.75) -> 9 (0.9); the value of reading the scout
  falls 9 -> 3.6 -> 1.7. A seasoned fighter needs both less.
- One-rep trial first (above); every table on fresh seeds; corners decide on one table and are scored on the other.

## Dead parts (round 4)
1. "Scout strength / memory / the level he starts scouting" as the lever for bar B: nine settings, none passes (5.6-8.7).
2. "Scouting only from a set level of opponent": in the random field it lets the solved plan back (61.5 from bout 11).
3. Mix of 3 at random as the player's mixer: 1.5 over a repeater at 0.5, below zero at 0.9. Mixing pays only when the plan fits the opponent.

## What is still not right
- Bar B (reading pays 10+): 7.4-7.6 at 0.5, with no scout setting that passes.
- Silk has one plan for two styles (his mixer is a repeater); Iron's career win is 40.6 at 0.5 with the body jab in the game.
- The plan's answers are generic: what beats a plan beats all plans of that style about as well.
- Round 3's mirror bug in the fit mode is untouched (not used here: careers never change a stat).

## Open questions, a recommendation each
1. **Make answers specific, then re-measure bar B** (the next plan probe, PLANWATCH5). Recommend: an answer plan pays for being an answer.
   For example, the habit row it sets (block low at Close, slip at Long) is right against one plan and wrong against another, so the scout's
   pick is a bet. Measure "specificity" first (my plan v the answer to it minus my plan v his best plan in general, fresh table; today -2 to
   +2) with a bar of 8+, then bar B again. Until then the "Scouting (before a bout)" screen stays off the first page: it would show the player
   information worth 7-9 points at 0.5 and 2-4 at 0.9.
2. **Bar A: count it as passed?** Recommend yes at 0.5 and 0.75, with the condition written into the design: the AI corners must write their
   plans from the meta (their best plan, or scouting). A field of random plans with no scouting brings the solved plan back (66%).
3. **Silk's body jab** - a fight4 balance task (10-16 points of Silk's career with scouting on), not the plan's; with the measurement round 2
   asked for (body jab -> head follow-up v the house bot).
4. **The critics (TASK_PLANCRIT2)** - recommend they get rounds 3 and 4 together and judge, on balance and depth only (no fun score, owner S596),
   whether a plan game with a premium of 21 at 0.5 but no rock-paper-scissors between plans has enough depth, or needs open question 1 first.

PLANWATCH4 DONE
