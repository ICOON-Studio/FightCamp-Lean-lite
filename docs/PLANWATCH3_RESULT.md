# PLANWATCH3 result - the plan matters most for a young fighter (S595 brief, run S596)

Brief: `ops/research/TASK_PLANWATCH3.md`. Map: `ops/research/PLANWATCH1_MAP.md`, section "Round 3". Greybox (node; fight4 untouched):
`proto/twohands/core/plan4_rules.mjs` (new switches `follow`, `tiltK`, `gassed`, `momAtk`, `momDef`, `deckX`; `ROUND3` turns them on;
the remade card `COACH2.move`, `DECK8`, the call rules `THUMB`), `plan4_sim.mjs` (round 3 is the default on top of round 2, `r3=0` = the
round-2 rules; new modes `thumb`, `metaeval`; `nobjab=1|2`; default output dir `s595_plan4c`), `plan4_check.mjs`. Run outputs:
`ops/research/s595_plan4c/<world>/*.txt` (`k40`..`k90` = skill with the flat tilt, `k40k`/`k60k`/`k75k` = with the tilt by experience,
`k50t6` = skill 0.5 with the tilt by experience (tilt 0.6), `base` = the round-2 rules today, `fit50` = item 5).
Every table ran on fresh seeds (21-33); the climbs' training seeds are never reported.

Checks: `PLAN4_CHECK ok=60 bad=0` (9 new lines; run against the round-2 code they give 51 ok / 5 bad + one "rules exist" fail, so every new
rule's line is red there). One round-2 line had gone red on main before I touched anything: "skill 1: the Long row is his first lead" assumed
the bell at Long; since v0.596.1 the bell is at Mid, so the check now puts the men at Long itself. `FIGHT4_CHECK ok=122 bad=0` at the start
and at the end (no switch was added to fight4 while I ran; fight4 not edited).

## METHOD (S594 / S595, quoted from the brief)
A PLAN WITH A FIXED DEFENCE PER RANGE IS SOLVABLE (round 1: 74-75% v the field). A FIGHTER WHO ANSWERS EVERYTHING HIMSELF LEAVES
THE PLAN ABOUT 6 POINTS (round 2: premium 6 against a target of 30; the corner's calls +7.5, its cards +11, the opener told +5).
So the skill of the player lives in the CORNER, and the plan can only weigh much for a fighter who does not yet think for
himself. Round 3 measures exactly that, and nothing is built on a page before it.

## In one paragraph
The plan carries a young fighter, but only once his habit weighs more the greener he is. With round 2's flat tilt the premium is 13 at
skill 0.5. With the tilt rising as experience falls (tilt = 0.2 + (0.9 - skill): 0.6 at 0.5, 0.2 at 0.9) it is **23.5 at 0.5 and 9.8 at 0.9
(both bars PASS)**, falling smoothly from 21-23 (novice) to 14 (0.75) to 10 (0.9). The price is the round-1 problem coming back, as the brief
expected: at 0.5 and 0.75 a climbed plan beats the field 62-70% (bar 60, **FAIL**), and it is not only Silk's body jab. Removing the body
jab from Silk takes Silk from 70.7 to 53.4, but Ghost (67.7) and Iron (60.8) take his place; removing it from everyone still leaves 62-65%.
At 0.9 nothing is over 61%, so the **novice floor is about 0.85-0.9**: below it a habit-heavy defence can be read by a plan. A scout
punishes the solved plan hard (a repeated plan loses 17 points once scouted at 0.5), but the mixer loses 12, so the repeater's extra loss is
5 (bar 10, **FAIL**, as in round 2). The moments: one attack + one defence a round and no "gassed" trigger gives **3.5 moments a bout**
(target 2-4, PASS) with a bout swing of 9.4 at 0.5 (PASS) on the 13-card deck. The **8-card deck** (the top 8 by value when dealt) makes the
choice flat: best v worst card over a bout -0.2 at 0.5 and 2.5 at 0.9 (**FAIL**; playing any card v none is still +6 / +4). **No rule of
thumb a page could teach makes a distance call pay**: five rules (his range, where he scored, deny his range, the odds shown at each range,
and round 2's auto) are worth -5 to -0.5 at 0.5 and -2.5 to +1.4 at 0.9 (bar +3, **FAIL**). The **tycoon fit** (item 5, run because item 1
passed) is **FAIL** with 3x the climb budget: a stat point moves the "best plan" by -2 to -1 points against a control gap of 7.6, and the old
plan stays right 73% of the time after +2. What the plan fits is the OPPONENT, not the stat line.

## One-rep trial (read by hand first)
`s595_plan4c/trial_s1.txt` (skill 0.5, round 3 with the flat tilt; the bell at Mid): Silk (Jab and move) v Iron (Overhand bomber), Ghost
(Make him lead) v Silk (Sharp shooter). Read: in bout 1, 22 of the 30 leads come from the plan or the when line, 6 from a coach card, 2 improvised
(follow 0.85); answers split look 11 / habit 18 (skill 0.5 x 0.8 = 0.4 thought through); Iron steps in to Close by instinct (R1.2), Silk
blocks high at Close and Iron's hook breaks his guard twice (R1.4, R1.6), a moment follows (R1.7). Moments 1 and 4 for
the corners in bout 1, 4 and 4 in bout 2 - which is why item 3's caps were needed. No bug found by reading; the checks found none either.

## (1) SKILL BY EXPERIENCE - bar: premium 20+ at 0.5, under 10 at 0.9
Premium = climbed plan - random legal plan, each v the 3 sensible plans of the other style, both men at the same skill, 2 seeds x 60 bouts
an arm a pairing (`<world>/premium_s21/s22`; +-2.5 on each premium). Spread = true SD of 23 plans a style v the 9 sensible plans
(`spread_s23`; +-2). Leads follow the plan 85% at every skill (`follow`; in round 2 the share was the skill itself, so a green fighter
improvised half his leads and the plan could not carry him).

| Skill | Answers he thinks through | Climbed | Sensible | Random | **Premium** | Spread (true SD) |
|---|---|---|---|---|---|---|
| Flat tilt 0.2 (round 2's rule) | | | | | | |
| 0.4 | 0.32 | 63.4 | 49.0 | 45.6 | 17.8 | 9.9 |
| 0.5 | 0.40 | 57.1 | 47.9 | 43.9 | 13.2 | 8.4 |
| 0.6 | 0.48 | 57.6 | 51.4 | 44.5 | 13.1 | 7.0 |
| 0.75 | 0.60 | 55.8 | 50.4 | 48.7 | 7.0 | 5.6 |
| 0.9 | 0.72 | 57.6 | 46.5 | 47.9 | 9.8 | 4.7 |
| **Tilt by experience (0.2 + (0.9 - skill))** | | | | | | |
| 0.4 | 0.12 | 64.1 | 51.7 | 43.1 | **21.0** | 11.2 |
| 0.5 | 0.20 | 68.3 | 48.8 | 44.9 | **23.5** | 10.7 |
| 0.6 | 0.30 | 59.9 | 49.5 | 44.0 | **15.9** | 9.7 |
| 0.75 | 0.49 | 59.5 | 51.8 | 45.6 | **13.9** | 6.3 |
| 0.9 | 0.72 | 57.6 | 46.5 | 47.9 | **9.8** | 4.7 |
| Round 2 today (r3=0, skill 0.85, bell at Mid) | 0.68 | 56.4 | 49.5 | 48.6 | 7.8 | 4.1 |

Also at 0.5: tilt 0.4 = 15.9, leads always from the plan (follow 1, flat tilt) = 19.7.

**PASS (23.5 at 0.5, 9.8 at 0.9).** What decides the premium is the share of answers he thinks through (skill x (1 - tilt)): 0.40 -> 13,
0.30 -> 16, 0.20 -> 23.5, 0.12 -> 21 (it flattens under 0.2). The bar needs about 0.2 at skill 0.5, so the tilt at 0.5 must be 0.6.
**The value: tilt = 0.2 + (0.9 - skill), capped 0.9** (0.7 at 0.4, 0.6 at 0.5, 0.5 at 0.6, 0.35 at 0.75, 0.2 at 0.9). Why: a green boxer answers
what he was drilled on four times in five; a seasoned one thinks through nearly three in four - the brief's "trainer drills a beginner on one
answer per distance". The tilt is still never a rule: at every skill some answers are his own look-ahead.
The round-2 number on today's Mid bell is 7.8 (round 2 at the Long bell: 6.0) - the bell move did not change the picture.

## (2) IS IT SOLVED AGAIN DOWN THERE? - bar: no plan over 60% v the field, two meta generations
Per skill: climbs v the 9 sensible plans (`all`), then v those + the climbed (`all_x`), the meta (24 plans + 2 generations of climbs, 30
plans, `meta_s24`), then the meta's population re-judged on fresh seeds (`metaeval_b0_s26`, 8 bouts each pair) and the same with the body
jab taken out (`b1` = out of Silk's rows, `b2` = out of everyone's; a jab in its place).

| Skill | Meta (s24) best Silk / Iron / Ghost | Re-judged (s26) | No body jab for Silk | No body jab for anyone |
|---|---|---|---|---|
| 0.5 | 67.9 / 53.0 / 66.8 | **70.7** / 54.7 / 64.7 | 53.4 / 60.8 / **67.7** | 59.5 / **65.5** / 62.5 |
| 0.75 | **69.8** / 51.3 / 61.2 | 65.1 / 58.2 / **66.4** | 62.9 / 57.3 / 64.2 | **64.2** / 59.1 / 57.8 |
| 0.9 | 60.3 / 53.0 / 59.1 | 58.2 / 58.6 / 59.1 | 59.5 / 58.8 / 58.6 | 60.3 / 60.3 / 61.4 |

The climbed plan v the whole field (`solved_s24/s25`, 60 bouts a field plan): at 0.5 Silk 65.5 / 65.5, Iron 58.2 / 60.0, Ghost 63.6 / 66.4;
at 0.75 Silk 59.4 / 71.5, Iron 48.5-61.7, Ghost 50.9-69.7 (Silk without the body jab: 0.5 -> 59.4-60.0, 0.75 -> 55.8-57.2, `solved_s26`).

**FAIL at 0.5 and 0.75; at 0.9 it holds (58-61, on the line).** Silk's body-jab family is real (70.7 -> 53.4 at 0.5 without it), but at low
skill it is not the cause: take the body jab out and Ghost's and Iron's climbed plans beat the field 62-68% instead. My reading (not measured):
the solved plans are written against the field's HABITS, which at 0.5 answer 80% of punches - the round-1 fixed defence in another form.
**The novice floor is about 0.85-0.9**: below it, the habit is most of his defence and a plan can be written against it. Silk's body jab is
still a fight4 balance item (the number above); fix it there, not in the plan rules.

HABIT x SCOUTING at 0.5 (`k50t6/scout_s27`, `scout2_s27`): a repeated plan loses **17 points** once scouted (61 -> 44 Silk v Iron, 54 -> 27
Ghost v Silk); a mixer of three plans loses 12. The repeater's extra loss: 5.3 (scout 0.5) / 6.3 (0.8); on the meta population 4.2 / 5.9.
**FAIL v the bar of 10** (round 2: 6.5 / 8.2). The solved novice plan is answerable - by a corner that scouts - but scouting punishes
every plan a novice owns, not mainly the repeated one.

## (3) MOMENTS 2-4 A BOUT; THE DECK
Skill 0.5 (`k50t6/moments_<tag>_s28/s29`), 300 bouts a seed, cards judged by 8 look-ahead rollouts, the 13 cards (12 + the remade Jab and move):

| Rule | Moments a bout (attack / defence / last) | Best - worst card over a bout (s28 / s29 / mean) | Best - no card |
|---|---|---|---|
| Round 2 caps (2 a round, gassed on) | 4.67 (2.1 / 2.2 / 0.3) | 9.0 / 7.0 / **8.0** | +0.7 |
| 1 attack + 1 defence a round | 4.08 (1.7 / 2.0 / 0.4) | 11.4 / 7.0 / 9.2 | +2.5 |
| **1 + 1 and no "gassed" trigger** | **3.48** (1.7 / 1.2 / 0.5) | 14.3 / 4.5 / **9.4** | +2.6 |
| the same at skill 0.9 (`k90`) | 3.51 | 5.2 / -0.7 / 2.3 | +3.0 |

**Chosen: one attack + one defence moment a round, the gassed trigger dropped** - the only rule inside 2-4, with the swing at 0.5 inside
5-15 (PASS at 0.5; at 0.9 the swing is 2.3). Each card's value when dealt (look-ahead win %; ~2,000 deals a card at 0.5, ~470 at 0.9):

| Card | Skill 0.5 | Skill 0.9 | Kept in the 8 |
|---|---|---|---|
| Breathe | 70.3 | 62.1 | yes |
| Move your feet | 72.5 | 59.0 | yes |
| Hands up | 71.5 | 59.4 | yes |
| Clear his head | 69.2 | 61.6 | yes |
| Go downstairs | 70.0 | 59.8 | yes |
| Pick your shots | 69.8 | 59.3 | yes |
| Tighten up | 69.6 | 59.5 | yes |
| Sit down on it | 69.5 | 58.5 | yes |
| Jab and move REMADE (+2 Speed, Step back his habit) | 69.2 | 58.3 | no - the same as Move your feet, one point worse |
| Go get him | 67.3 | 59.5 | no |
| Rub the ribs | 70.5 | 56.0 | no (last at 0.9) |
| Jab and move (old) | 65.2 | 56.6 | no |
| Tie him up | 64.1 | 57.0 | no (last at 0.5) |

The remade Jab and move is 3-4 points better than the old one everywhere, but it is Move your feet with a habit attached and it never ranks
above it: cut. The two heal cards (Breathe, Clear his head) are one copy each in the 8 (there are no copies in any deck here).

**The 8-card deck** (`moments_deck8_s30/s31`, the chosen caps): moments 3.48 (0.5) / 3.50 (0.9); best - worst card over a bout **-0.2 at 0.5,
2.5 at 0.9 (FAIL)**; any card v none +6.2 / +3.9. Cut the bad cards and the choice inside a hand stops mattering: the 8 sit within 4 points
of each other when dealt. On 13 cards the swing comes from not picking Tie him up. The decision a moment asks for needs cards whose worth
depends on the moment (see open question 3). Note: 8 look-ahead rollouts judge a card with about +-17 points of noise, so "always best"
is a weak player; the card table (thousands of deals) is the reliable part.

## (4) THE CALLS ON SCREEN - bar: one rule a player can follow from the page reaches +3
Each rule v no calls on the same seeds, the other corner on round 2's auto policy (`thumb_s30/s31` 600 bouts a rule; `thumb_odds_s33` 600):

| Rule (what the page would show him) | Skill 0.5 | Skill 0.9 | Calls a bout |
|---|---|---|---|
| **His range**: losing at a range that is not his instinct's this round -> call his instinct's range | -1.8 / -4.0 / -3.3 | -2.0 / -1.3 / -0.8 | 2.0-2.4 |
| **Where he scored**: losing here this round -> call the range where he won exchanges this round | -0.5 / -2.2 / -1.7 | -1.2 / -1.3 / -0.3 | 1.4-1.6 |
| **Deny his range**: at the other man's instinct range and not winning -> call the range furthest from it | -3.3 / 0.0 / -3.7 | +1.4 / +1.4 / -2.5 | 3.2-3.4 |
| **The odds shown**: losing here -> call the range where one exchange is worth most (6 forks a range) | -4.7 | -2.3 | 2.2-2.5 |
| Round 2's auto (the range that scored best over the bout) | -5.3 / -5.8 / -4.9 | -1.8 / -2.6 / -0.3 | 2.9-3.3 |

**FAIL: none reaches +3; most cost points.** A call moves him away from his instinct for 3 exchanges, and his instinct (Silk Long, Ghost Mid,
Iron Close) is already the right range most of the time. Round 2's look-ahead found +7.5 by spotting the few exchanges where a call pays;
no summary a page can show finds them, not even a one-exchange forecast at each range. So the page has nothing a call rule can teach.
Calls as built are a trap for the player (see open question 4).

## (5) THE TYCOON FIT at skill 0.5 - bar: the stat effect at least twice the control gap; the old plan "right" under 50% after +2
Run because (1) passed. Iters 240, ne 12 (3x round 2), 60 bouts a field plan to judge, seed 32 (`fit50/fit_<me>_<vs>_s32`).

| | Control gap (re-climbed, other training seeds) | Stat effect +1 (new best - old plan) | Stat effect +2 | Old plan after +2: right / ok / wrong |
|---|---|---|---|---|
| The 6 pairings of different styles | **7.6** | **-2.1** | **-1.1** | **22 / 2 / 6** of 30 (73% right) |

**FAIL.** The "new best plan" after a stat point does not even beat the old plan on fresh bouts (negative mean): with a 3x budget the climb
still finds a plan as good as the old one, not a better one. A stat point does not change which plan is best; the noise of the climb (7.6)
is what moves it. What does change the best plan is the opponent: the climbed plans differ per opponent style and the premium per pairing at
0.5 runs -1.7 to +41.7 points (`k50t6/premium_s21/s22`).
**A measuring bug found (round 2's fit table too):** in a mirror pairing (Silk v Silk) the stat point is given to the pool entry both men
share, so both get it. The three mirror pairings are left out above (and round 2's 90 rows include 30 such rows). Fixing it needs a per-side
stat copy in the fit mode - not done here (it does not change the verdict on the 60 clean rows).

## Feedback loops
- EXPERIENCE x PLAN: premium 23.5 (0.5) -> 15.9 (0.6) -> 13.9 (0.75) -> 9.8 (0.9); spread 10.7 -> 4.7. The player re-plans less as his boxer
  matures. The cap held for the plan, NOT for the cards: the card swing is 9.4 at 0.5 and 2.3 at 0.9 (13 cards), any card v none +6.2 / +3.9
  (8 cards). A seasoned fighter needs his corner less on both levers.
- HABIT x SCOUTING (0.5): a scouted repeater loses 17, a mixer 12; the difference 5 (bar 10). The when line and the cards change the habit
  mid-bout, as capped; scouting at 0.5 is no stronger than at 0.85.
- COACH CARDS: 3.5 moments a bout at 0.5 and 0.9 with the 1 + 1 cap (it never passed 1 + 1 + the last-exchange moment: check line); a heal
  does not bring more moments (gassed trigger gone).
- One-rep trials: the trial above; each new mode ran once small and was read before its table (the first moment table at 60 bouts was too
  noisy to read a bout swing, so every moment table is 300 bouts x 2 seeds).

## Dead parts (round 3)
1. The flat tilt (round 2's 0.2): it leaves a novice's plan worth 13. Replaced by the tilt by experience.
2. Improvised leads scaled by skill (round 2): replaced by `follow` 0.85 at every skill.
3. The "gassed" moment trigger. 4. Cards: Jab and move (old and remade), Tie him up, Go get him, Rub the ribs.
5. Distance calls by any rule a page could teach (five rules measured, none pays).
6. The tycoon fit as "re-plan because he trained": the plan fits the opponent, not his stats (60 clean rows, 3x budget).

## What is still not right
- Solved below skill ~0.85: a climbed novice plan beats the field 62-70%, with or without Silk's body jab.
- Scouting: 5 points of difference (bar 10).
- The 8-card deck: the choice inside a hand is flat (best - worst -0.2 at 0.5).
- The cards and the plan both weigh less for a seasoned fighter, so a veteran's bout has few decisions left on either lever.
- Calls cost points unless chosen by a look-ahead.
- The fit mode's mirror bug (above).

## Open questions, a recommendation each
1. **Accept a solved novice plan?** At skill 0.5 the plan is worth 23 points AND one plan per style beats the field 65-70%. Recommend: yes, but
   only against a field that scouts. Make the AI corners scout (a repeated plan loses 17 once read) and make the "no solved plan" bar
   "no plan over 60% against a scouting field over a career of 15 bouts". One measurement, before critics: the meta with every AI corner
   scouting at 0.8.
2. **Silk's body jab:** a fight4 balance task (70.7 -> 53.4 at 0.5 without it); not the plan's. Measure the body jab -> head follow-up in
   fight4 against the house bot as round 2 recommended.
3. **The deck:** recommend cards whose worth depends on the moment instead of a flat buff each - e.g. Breathe +5 stamina only when he is
   under half, +1 otherwise; Go downstairs worth double after a body shot landed; Hands up only when his guard is broken. Then re-run the
   card table by moment kind; the bar stays best - worst 5-15 on the 8.
4. **The calls:** recommend cutting the free distance calls and putting the range into the deck as two cards ("Get inside", "Keep him
   long": the range for the rest of the round, chosen at a moment). The player keeps his say on distance at the moments where it decides
   something, and the trap of a call that costs points is gone. Measure as one more card in the table.
5. **The tycoon note:** recommend the tycoon loop be "a plan per opponent style, a fighter who needs it less as he matures" instead of "re-plan
   after training". Training raises skill (the plan's weight falls 23 -> 10), the opponent changes the best plan; a stat point does not.
   The owner's "best mix per matchup" is true per OPPONENT. This is his call (scope/taste): put it to him with these numbers.
6. **The veteran's bout:** at 0.9 the plan (10) and the cards (2-4) both fade. Recommend the critics judge whether a veteran's corner still
   has enough to decide (the between-rounds corner of fight4 is outside this probe), before a page.

After this: two FRESH critics (`ops/research/TASK_PLANCRIT2.md`) on the map's Round 3 and these numbers - balance and depth only (S596 rule:
no fun score on an unbuilt round) - then a page.

PLANWATCH3 DONE
