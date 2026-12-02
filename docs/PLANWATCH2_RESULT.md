# PLANWATCH2 result - the fighter answers, the plan leads, the coach's cards change the fight (S594)

Brief: `ops/research/TASK_PLANWATCH2.md`. Map: `ops/research/PLANWATCH1_MAP.md`, section "Round 2". Greybox (node; fight4 untouched):
`proto/twohands/core/plan4_rules.mjs` (switches `ans`, `tilt`, `feet`, `info`, `coach`, `cardMin`; `ROUND2` turns them on; the coach's
cards `COACH2`, sizes `CC`), `plan4_sim.mjs` (round 2 is the default, `r2=0` = the round-1 rules; new modes `fit`, `info`, `spread`),
`plan4_check.mjs`. Run outputs: `ops/research/s594_plan4b/*.txt` (training-seed numbers are never reported below; every table ran on
fresh seeds). Checks: `PLAN4_CHECK ok=51 bad=0` (14 new lines, all red on the round-1 code: 37 ok / 6 bad there, one of them the missing
`playCard`); `FIGHT4_CHECK ok=113 bad=0` (fight4 not edited).

## METHOD (S594, quoted from the brief)
A PLAN WITH A FIXED DEFENCE PER RANGE IS SOLVABLE. The plan writes the LEADS per range and the when line; the fighter ANSWERS by his own
judgement, scaled by his skill. Feet are the fighter's and the corner's, not the rows'.

## In one paragraph
The method works against solved plans and costs the plan most of its weight. With the fighter answering by his own look-ahead, the feet
out of the rows and the coach's cards in, Ghost's and Iron's best plans win 54-55% against a population that answers back (bar 60; round 1:
74% for Ghost), Iron is no longer the weak style (best 54%, sensible plans 43-50%; bar 42), but Silk still has a solved family (65.5%):
a BODY JAB first and the CHECK HOOK at Mid - removing the body jab drops it 60 -> 49, the feint changes nothing, so it is a fight4 matter,
not the plan's. The price: the PLAN PREMIUM fell from ~30 to ~6 points (target 30). The plan's big lever in round 1 was the very defence
that made it solvable (spread of plans, true SD: round 1 9.0, round 2 4.5; the answers alone take it to 5.5, the feet alone only to 8.0).
What the player does DURING the fight now carries the weight instead: the coach's cards are worth +11 points best v worst over a bout
(bar 5-15, PASS), distance calls chosen well +7.5 (bar 3, PASS; called by a fixed rule they are worth -1), telling him the opener +5.
Scouting still falls short (the repeater loses 4.5-8 points more than the mixer; bar 10). The tycoon fit cannot be read at this
budget: re-climbing the same fighter on other training seeds moves the "best plan" as much as +2 in a stat does.

## The rules as measured (round 2, every table unless said)
- Answers: the follower answers with fight4's own look-ahead (`chooseAnswer`, level 1) with probability skill x (1 - tilt) - tilt 0.2 when he
  has a habit - else with his row's HABIT (Block where it goes / Hands high / Slip straights, roll hooks / Step back / Fire back / Tie him up).
  The when line's answer and a card's answer become the habit while they hold. Skill 0.85.
- Feet: rows carry no steps; his style's instinct (Silk Long, Ghost Mid, Iron Close) steps him in (up to 2) before his row or back out after
  it; a call replaces the instinct for 3 exchanges. The round-1 "adjusts after seeing an opener twice" rule is off (the look-ahead does it).
- Reads: cut. Coach cards: 12 (map R2.4), a hand of 3, 2 moments a round a corner, a card runs the rest of the round (4 exchanges at least).
  In the tables both corners play cards; the opponent plays a random card.
- Bouts: fight4 as committed (3 x 10, all its switches as on main). Silk, Iron, Ghost.

## One-rep trial (read by hand first)
`s594_plan4b/trial_s1.txt`: Silk (Jab and move) v Iron (Overhand bomber), Ghost (Make him lead) v Silk (Sharp shooter), every line and every
decision logged. Read: Iron steps in to Close by instinct with no step in his rows (R1.2, R1.4), Silk's look-ahead steps back and the
uppercut-hook falls short; Silk's when line ("he presses -> step back") fires after each of Iron's steps; answers 'look' about 80% of the
time, the habit the rest; moments came 4 and 5 times a corner (Iron's guard broke at R1.6 -> a defence moment, Sit down on it played and
running into round 2). No bug found in the trial; one found by the checks (a check counted call-habit answers as look-ahead ones - the
check, not the rule, was wrong).

## (a) THE PLAN PREMIUM - target 30 (round 1: 29.7)
2 seeds x 60 bouts an arm a pairing (`premium_s1/s2`), opponent = the 3 sensible plans of his style.

| | Seed 1 | Seed 2 | Mean | Round 1 |
|---|---|---|---|---|
| Climbed plan | 57.6 | 56.0 | 56.8 | 77.9 |
| Sensible plan | 51.1 | 50.5 | 50.8 | 49.9 |
| Random legal plan | 51.1 | 50.6 | 50.9 | 48.2 |
| House bot (seed 1 only) | 61.9 | - | 61.9 | 85.6 |
| **Best - random** | 6.5 | 5.5 | **6.0** | 29.7 |
| Best - sensible | 6.5 | 5.6 | 6.0 | 27.9 |

**FAIL** (6 against 30). By pairing it runs -9 to +33 (Silk v Iron 3 / 33 - the solved family). The good news inside it: a plan follower
is now nearly as strong as the house bot (62% for the bot against the same field, round 1 86%), so PvE opponents can be plan followers.

Which change flattens it - the SPREAD of plans (20 random + 3 sensible a style v the 9 sensible plans, 72 bouts each; TRUE SD = observed
less the dice; `spread_*_s3`):

| World | True SD of plans (Silk / Iron / Ghost) | All |
|---|---|---|
| Round 1 | 9.3 / 9.2 / 8.5 | **9.0** |
| Round 2 (as built) | 2.4 / 6.3 / 4.7 | **4.5** |
| Only the fighter answers (feet in rows, no cards) | 5.4 / 5.3 / 5.6 | 5.5 |
| Only the feet out (plan defence, no cards) | 6.0 / 8.1 / 9.9 | 8.0 |
| Round 2 without the coach's cards | 5.8 / 7.9 / 2.5 | 5.4 |
| Round 2, tilt 0.5 (the habit weighs more) | 5.4 / 4.4 / 5.6 | 5.1 |
| Round 2, skill 0.6 | 7.0 / 5.6 / 4.4 | 5.6 |

(+-2 on each figure.) The fighter answering takes away about half of what a plan can be worth; the feet and the cards little. A heavier
habit (tilt 0.5) or a greener fighter (skill 0.6) does not bring it back.

## (b) NO SOLVED PLAN - bar: none over 60% against the field, two meta generations
Climbed plan v the whole field (9 sensible + the other climbed plans; `solved_s1/s2`, 60 bouts a field plan):

| Style | Climbed v the sensible field | Climbed with the climbed plans in the field | Round 1 |
|---|---|---|---|
| Silk | 63.0 / 68.5 | 64.4 / 70.0 | 74.8-81.8 |
| Iron | 56.4 / 52.1 | 60.0 / 57.8 | 45.5-61.1 |
| Ghost | 50.9 / 53.3 | 57.2 / 68.9 | 69.7-78.8 |

The meta (`meta_s1`): 24 plans (sensible + climbed), two generations where each style climbs a plan against the whole population and it
joins (30 at the end), then every plan v the other 29, 8 bouts each, fresh seeds. **BEST Silk 65.5% (FAIL), Iron 54.3%, Ghost 54.7%**
(round 1: 75.4 / 52.9 / 74.3). Spread best - worst 65.5 to 30.8. Ghost's all_x plan, 68.9% on seed 2 of the solved table, fell to 47.8%
in the meta: the population answers it.

What Silk's solved family is (`ablation_silk_s1.txt`; 16 bouts v each of the other 29 plans, fresh seeds):

| Silk plan | As climbed | No feint | No guard | Check -> Cross, Stiff -> Jab | No body jab |
|---|---|---|---|---|---|
| silk_all_x (meta best) | 60.2 | 62.4 | 64.0 | 51.9 | 49.0 |
| silk_iron | 61.7 | 56.0 | 63.5 | 51.5 | 49.8 |
| gen1 silk | 54.2 | 56.4 | 55.0 | 43.3 | 42.1 |

It is the BODY JAB FIRST (a defender who blocks the shown body punch low has his head open to what follows, and "after the body punch"
gives the head punch +10 crit) plus the out-fighter's check hook at Mid. The feint is not it. A fight4 balance item, not a plan rule.

**Iron's best plan: 54.3% (bar 42+) PASS.** Iron's sensible plans 43.5-50.0% (round 1: 29.6-36.4).

## (c) SCOUTING - bar: the repeater loses 10+ points more than the mixer
| | Scout 0.5 | Scout 0.8 | Round 1 |
|---|---|---|---|
| Library = climbed + 3 sensible (`scout_s1`), mean of 6 pairings | 6.5 | 8.2 | 4.0 / 5.2 |
| Meta population, 10 plans a style a side (`scout2_s1`) | 4.5 | 6.7 | 5.9 / 7.8 |

**FAIL**, closer than round 1 on the small library. Every bit of it is Silk's: Silk v Iron 13-16, Silk v Ghost 17-24 (his solved
family has clean counters), the other four pairings -3 to +1. Both corners scouting: no fixed cycle in any pairing; Iron v Silk and Ghost v
Iron settle on one plan for 6+ bouts. The scout's skill (0.5 v 0.8) adds 1.5-2 points.

## (d) THE CORNER CALLS - bar: 3+ points and never the whole fight
| Policy | Seed 1 | 2 | 3 | 4 | Mean | Calls a bout |
|---|---|---|---|---|---|---|
| Auto (to the range that scored best once this one is losing; `calls_s1-4`, 60 a pairing) | +0.2 | -0.8 | -1.8 | -1.9 | **-1.1** | 3.4-4.3 |
| Chosen by an 8-rollout look-ahead (`calls2_s1/s2`, 10 bouts a pairing) | +5.0 | +10.0 | | | **+7.5** | 4.7-5.0 |

**PASS when chosen well**, worth nothing called by a rule. With the feet out of the rows a call is the only way to move the fight, and it
now pays the corner that reads the fight (round 1: -2.9 even chosen well). Never the whole fight: the best pairing swing was +30 on 10 bouts,
the mean +7.5. Keep them; the page must show the player what a call does (his instinct's range v the call's) or he plays the auto policy.

## (e) THE COACH'S CARDS - bar: best card v worst card 5-15 points over a bout
Player corner: the climbed plan v the sensible field; each card judged by 8 look-ahead rollouts (`moments_s1-4`, 60 / 60 / 120 / 120 bouts):

| | Seed 1 | 2 | 3 | 4 | Mean (weighted) |
|---|---|---|---|---|---|
| Moments a bout (player corner) | 4.47 | 4.48 | 4.69 | 4.68 | **4.6** (attack 1.9, defence 2.3, round 0.4) |
| One moment, best - worst card (look-ahead; noise-inflated) | 18.7 | 18.1 | 17.8 | 18.4 | 18.2 |
| A bout: always best - always worst | -1.7 | +18.3 | +9.2 | +16.7 | **+11.4** |
| A bout: always best - random card | -6.7 | +13.3 | +7.5 | +4.2 | +5.0 |
| A bout: always best - no card | -8.3 | +15.0 | +9.6 | +10.0 | +7.7 |

**PASS** (11.4 in 5-15; round 1 +2.5). Seed 1 (60 bouts) is the outlier; seeds 3-4 at 120 bouts both pass. Cards by look-ahead value
when dealt (win %, 130-150 deals each on seeds 3/4): Clear his head 67.9 / 62.8, Breathe 67.3 / 63.8, Tighten up 65.2 / 62.5, Hands up 64.5 /
62.9, Move your feet 63.6 / 64.4, Tie him up 62.9 / 64.1 ... Sit down on it 62.1 / 59.6, **Jab and move 57.8 / 53.5 (last on 3 of 4 seeds)**.
The effect cards (stamina, head, defence) beat the order cards; Jab and move should go or change.
Moments a bout 4.6 sits OVER the 2-4 target (the three-in-a-row and gassed triggers add ~2.5 to the round-1 kinds); the 2-a-round cap holds.

## (f) THE TYCOON FIT (the owner's note) - does the best plan change as he grows?
For each of the 9 pairings: climb the best plan at his stats, then climb again after +1 / +2 in one stat (speed, power, timing, defence,
cardio); judge the old plan and the new one on 180 fresh bouts (common seeds). Right = the old plan within 3 points of the new best, ok = 3-7,
wrong = 7+. Control: the same stats climbed on other training seeds (`fit_*_s1`).

| Fighter | Right | Ok | Wrong | Control gap (same stats, other seeds) |
|---|---|---|---|---|
| Silk | 25 | 3 | 2 | 5.0 / 9.4 / 8.9 |
| Iron | 22 | 4 | 4 | 7.2 / 9.4 / 4.4 |
| Ghost | 16 | 7 | 7 | 1.9 / 5.6 / 6.7 |
| **All** | **63** | **14** | **13** of 90 | mean 6.5 |

The "best plan" changed in 89 of 90 climbs - but it changes as much on other training seeds with NO stat change (control 2-9 points).
The 13 "wrong" rows (8-16 points: Iron +1 defence v Silk 15.8, +1 timing 10.8; Silk +2 power v Iron 9.4) are about as many as the noise
alone gives. **Not readable at this budget** (80 climb steps, 18 bouts a step): a stat point does not reliably move the best plan, and an old
plan is "right" 70% of the time. In this world the TYCOON FIT would show mostly "right" - weak as a reason to re-plan. The fit the owner
means needs a plan that matters more than 6 points first (see (a)).

## Feedback loops
- SKILL x PLAN (`loops_s1`, fixed climbed plan): skill 0.5 / 0.7 / 0.85 / 1.0 = 45.0 / 55.0 / 61.7 / 60.0% (round 1 49.6 / 62.5 / 70.8 / 80.0);
  random plans 43.3. Still a lever (15 points from 0.5 to 0.85), flatter at the top: a fighter who thinks every answer is the cap.
- COACH CARDS: 4.6 moments a bout, cap 2 a round a corner (6 a bout) never passed (check line); a healed fighter does not snowball (moments
  a bout the same on every seed).
- SCOUTING: no fixed cycle; settles where one plan dominates (c).
- READS: cut - 0 reads in any bout (check line), worth 0.0.
- One-rep trials: the trial above for the rules; each new mode run once on a small n and read before its table.

## Information instead of the read (`info_s1/s2`)
The corner tells him the kind of the opener coming (his habit becomes the right answer to it): +3.0 and +6.9 = **+5.0 points** to the told
corner over a bout. Worth something only because he still answers by habit 30% of the time; at skill 1 it would be worth 0.

## Dead parts (round 2)
1. The plan's rows as the main lever: worth ~6 (premium) where round 1 was 30.
2. Distance calls by a fixed rule (-1.1); they live only when the player reads the fight.
3. The tycoon fit as a reason to re-plan (not separable from noise; the old plan stays right 70%).
4. Reads (cut). 5. Jab and move (the worst coach card on 3 of 4 seeds).

## What is still not right
- The premium: 6 points of 30. The plan reads as flavour unless something else gives the rows weight.
- Silk's body jab + check hook family: 65.5% v the field and the whole scouting signal.
- Moments 4.6 a bout (target 2-4).
- Scouting under 10 points everywhere except Silk's pairings.
- The look-ahead answers are costly (16 ms a bout v 9): fine for a page, a note for the 3D watch's tick.

## Open questions, a recommendation each
1. **Where does the player's skill live - in the plan or in the corner?** Measured: a thinking fighter leaves the plan ~6 points; the
   corner's calls (+7.5 used well), its cards (+11) and the opener told (+5) add up to more than the plan. Recommend: make THE CORNER the
   game (the owner's "call from corner" and "short action played as deckbuilder from the coach" are where the decisions are), the plan a
   short setup (rows + habit + when line) that sets his punches. Ask the owner (taste/scope): "the plan matters less than the corner - ok?"
2. **Give the rows weight back without a fixed defence?** Recommend one probe before any page: the HABIT as the green fighter's whole
   defence (skill split by experience: an amateur at 0.4-0.6 leans on the plan's habits, a veteran at 0.9 thinks) - then the plan matters
   most for young fighters, which is the tycoon story (train him until he does not need it). Measure the premium at skill 0.5.
3. **Silk's solved family:** recommend a fight4 balance task (not plan rules): measure the body jab -> head follow-up against the house bot
   ("after the body punch" +10 crit and a low block that leaves the head) and the check hook at Mid; then re-run (b) and (c).
4. **Moments 4.6 a bout:** recommend dropping the "gassed" trigger (keep three in a row) or cap 1 + 1 (one attack, one defence a round);
   re-measure the swing (it was 5.4 at 1.7 moments in round 1's variant, 11.4 at 4.6 here).
5. **The deck:** recommend 8 of the 12 with Jab and move cut or remade as an effect (e.g. +2 Speed and Step back becomes his habit), and the
   heal cards (Breathe, Clear his head) one copy each so they are a choice, not every hand's answer.
6. **Calls on the page:** keep 2 a round; show his instinct's range next to the call buttons so a call reads as "against his instinct".
7. **Tycoon fit:** cannot be measured until (2); then re-run `mode=fit` with 3x the climb budget (iters 240, ne 12) and the control beside it.

After this: two FRESH critics (8 depth / 8 play) on the map's Round 2 and these numbers, then a page - per the brief; my recommendation is
to put question 1 to the owner first, because it decides what the page is.

PLANWATCH2 DONE
