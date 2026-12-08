# DEADTURN2 result (S609): dead turns round 2 - TEST 1.8 = TEST 1.7 + the off-range price

Branch `deadturn2` (not merged). Ruleset id **v18 = TEST 1.8** = `rules_v17.json` (TEST 1.7 = LIVE 1.6 + FIVEFIX1's two kit cards, the
Kickboxer's Short Knee and the Boxer's Long Jab) + `rules.rangeCost = { sta: 1, hit: 2 }`. Written by `engine/deadturn2/write_v18.mjs T17+RC12`.
LIVE 1.6 and rules_v14..v17 / content_v14..v17 unchanged. Fighter stats, card damage, health and judge weights untouched in every arm
(check_deadturn2 D4: v18 = its base + the named key only).

## The answer in one paragraph
Under the designer's split, the old "dead turn" count was mostly not dead: on LIVE 1.6, 57% of turns had 0-1 attacks, but only
**10.2%** were FORCED EMPTY or SINGLE OPTION. The other one-attack turns came with 2 or more useful non-attacks (a step, breath, a Read, a feint).
The real problem was **no-attack turns (13.6%)**, and they come from two places: range (a hand dealt for one range, at LONG or, for the
Kickboxer, at CLOSE) and **breath** (out of breath at MID, with a hand full of answer cards). Range as a cost fixes the range part. No range
lever touches the breath part, which is what is left (see "What is left").

## The arms (each alone v the control, then pairs) - 4,800 bouts each, LOOKAHEAD v LOOKAHEAD, 16 pairings x 300, seat swaps
Seed set: TOURNEY1's `ALL3_SPEC` keys (deadturn2/run_d2.mjs = tourney1/run_t1.mjs + the arm). Read premium: 2,400 bouts (n=50 rows).
Full instrument on the three finalists: policies n=25, the whole fixed-plan grid n=25 a deck (10,300 bouts), the picked plans re-run on
fresh seeds n=100 (7,600 bouts). Tables: `docs/deadturn2/tables_screen.md` (all 20), `docs/deadturn2/tables_full.md` (finalists, per group).

| arm | what | E+S (forced empty + single) | no attack | worst fighter E+S | gates | finishes | Read premium | beats all three | range changes / bout |
|---|---|---:|---:|---:|---|---:|---:|---|---:|
| CTL | LIVE 1.6 | 10.2 | 13.6 | 14.7 | 9/9 | 54.8 | 12.2 | none | 8.61 |
| T17 | TEST 1.7 (existing arm) | 10.4 | 11.9 | 14.8 | 9/9 | 54.2 | 13.5 | none | 8.68 |
| MRH | arm 1: Hook MID+CLOSE | 10.3 | 13.4 | 15.0 | 9/9 | 55.4 | 14.3 | none | 8.45 |
| MRT | arm 1: Teep LONG-CLOSE | 10.4 | 12.4 | 14.8 | 9/9 | 54.1 | 14.5 | none | 8.39 |
| MRS | arm 1: Spinning back kick MID+CLOSE | 10.1 | 13.3 | 14.6 | 9/9 | 55.3 | 12.0 | none | 8.67 |
| MRR | arm 1: Roundhouse MID+CLOSE | 10.0 | 13.1 | 14.5 | 9/9 | 55.5 | 12.4 | none | 8.67 |
| MRJ | arm 1: Jab LONG-CLOSE | 10.1 | 14.4 | 14.6 | 9/9 | 54.8 | 12.4 | none | 8.77 |
| MRB | arm 1: Body jab LONG-CLOSE | 10.2 | 13.9 | 14.7 | 9/9 | 55.0 | 12.9 | none | 8.62 |
| MRL | arm 1: Low kick LONG-CLOSE | 10.1 | 14.5 | 14.5 | 9/9 | 54.8 | 13.2 | none | 8.89 |
| HXF1 | arm 2: swap 1 free / turn | 7.8 | 12.0 | 9.8 | **7/9** | 57.3 | 15.6 | **BJJ** | 8.54 |
| HXF2 | arm 2: swap 2 free / turn | 5.8 | 11.9 | 7.1 | **6/9** | 59.5 | 21.1 | **BJJ** | 8.66 |
| HXB2 | arm 2: swap 2 for 1 breath | 8.0 | 13.4 | 9.3 | **6/9** | 53.7 | 17.3 | **Wrestler** | 8.53 |
| HXM2 | arm 2: swap 2 for 1 Momentum | 10.1 | 13.4 | 14.6 | 9/9 | 55.1 | 11.6 | none | 8.55 |
| RC11 | arm 3: off range +1 breath, -1 hit | 10.3 | 10.7 | 14.7 | **10/10** (full) | 53.8 | 10.6 | none | 8.54 |
| RC12 | arm 3: +1 breath, -2 hit | 10.2 | 10.5 | 14.8 | 9/9 | 54.1 | 11.3 | none | 8.59 |
| RC21 | arm 3: +2 breath, -1 hit | 10.4 | 11.0 | 14.9 | 9/9 | 54.0 | 12.6 | none | 8.53 |
| TB | arm 4: two striking bands | 10.0 | 11.7 | 14.4 | 9/9 | 55.3 | 12.3 | none | 8.77 |
| RC11+HXM2 | pair | 10.3 | 10.6 | 14.6 | 9/9 | 54.3 | 9.8 | none | 8.53 |
| T17+RC11 | pair | 11.0 | 9.7 | 15.2 | **10/10** (full) | 53.3 | 11.7 | none | 8.47 |
| **T17+RC12** | **pair = TEST 1.8** | **10.9** | **9.4** | **15.1** | **10/10** (full) | **53.7** | **13.2** | **none** | **8.54** |

(9/9 = the screen gates without the grid; 10/10 = with the fixed-plan grid.)

- **Arm 1 (two-range cards) fails**: one card at a time moves no-attack by at most 1.2 points (MRT); the long ones (MRJ, MRL) make it
  worse (the fights stay at LONG). Each card is one of seven in a hand; the reach of one card is not the reach of a hand.
- **Arm 2 (hand swap) fails**: every swap the bots use (free or for breath) breaks balance - the grapplers swap their ground cards away on
  their feet and draw the strikes and shots they need (BJJ 56.5-60.6%, BJJ v Boxer 65-70%). Bought with Momentum it is almost never
  affordable (0.24 swaps a bout) and changes nothing. The Read premium rises with a free swap (15.6-21.1), so it did not become autopilot. It
  broke the fighters' identity instead.
- **Arm 3 (range as a cost) is the best single arm**: RC11 / RC12 cut no-attack 13.6 -> 10.5-10.7 with every gate kept. RC11's full
  instrument: 10/10 gates, READCARD1 bar 7/7, best fixed plan 41.0 (Kickboxer BODY/GUARD/rec4).
- **Arm 4 (two bands)** was run because 1-3 alone all miss the no-attack target: 11.7, worse than arm 3, and it shortens the range ladder.
- **The best pair is TEST 1.7 + RC12**: the kit cards make sure a striker holds a card for his weak range, and the price lets every strike
  reach one step. They cover different gaps (hand composition, card reach), so they add up.

## TEST 1.8 = T17+RC12 against the targets
| target | LIVE 1.6 | TEST 1.8 | |
|---|---:|---:|---|
| forced empty + single option < 30% (all) | 10.2 | 10.9 | pass (both) |
| every fighter < 40% | 14.7 worst | 15.1 worst (Wrestler, on the ground) | pass |
| no-attack turns < 10% | 13.6 | **9.4** | pass, thin margin (check_deadturn2's 400 bouts: 9.9) |
| every gate kept | 9/9 | 10/10, READCARD1 bar 7/7 | pass |
| fighters 45-55, no one beats all three | 47.5-52.5 | **48.8-51.7**, none | pass, the closest of any arm |
| worst pairing <= 60 | 56.8 | 55.8 (Wrestler v Kickboxer) | pass |
| best fixed plan <= 60 every deck | - | 42.0 (Kickboxer BODY/COVER/rec4/READ); Boxer 31, Wrestler 40, BJJ 30 | pass |
| Read premium >= 8 (control: TEST 1.7's own 13.5) | 12.2 | 13.2 | pass |
| finishes 45-60, KO / TKO / SUB / decision | 54.8; 39.0 / 3.5 / 12.3 / 45.1 | 53.7; 37.6 / 3.5 / 12.6 / 46.2 | pass |
| positioning: range changes a bout not below the control | 8.61 | 8.54 | **-0.07 (-0.8%), a hair below**; moves played 5.09 -> 4.64 |

Reads: 4.29 a bout (CTL 4.62), answers after a Read 4.02 (4.25), answered at all 16.34 (15.96), answer fit 97.7% (96.8), feints baited
0.16 (0.20). LOOKAHEAD v GREEDY 77.4 (CTL 80.3, TEST 1.7 77.8). Old dead turns (0-1 attacks) 57.2 -> 47.7.

Off-range strikes are used, not dominant: 141 of 2,407 cards committed (5.9%) in 64 TEST 1.8 bouts (LOOKAHEAD v GREEDY).

## What is left (not fixable by range)
- **Breath.** With the off-range price on, most remaining no-attack turns at MID are "too tired for any strike in hand" plus a hand that holds 2-3
  answer cards (`deadturn2/diag_d2.mjs`: the Kickboxer's top reasons at MID are Low Kick / Teep / Roundhouse: breath; Check Kick / Sprawl /
  Ground Cover: answer cards). These are real decisions under the method (Recover Breath and a Read are useful), but they are not attacks.
- **The striker mirror.** Boxer v Kickboxer is the worst pairing: no-attack 34.1% -> 28.9% on TEST 1.8 (one-rep trial, 50 bouts; all
  arms in `docs/deadturn2/onerep.txt`), and forced-empty there rises 3.4% -> 7.0% (the kit card takes a hand place). His play-through
  on Boxer v Kickboxer will still meet turns with no attack. The next lever would be breath costs or the answer-card share of the striker
  decks - a balance change outside this brief (stats and damage were locked).
- **The knockdown turn** (0.8% of all turns) is 100% no-attack by rule (getting up).

## The designer's split - what counts
Counted at the start of every activation, on an empty strip, with the page's own legality (`checkPlan`), in `engine/deadturn2/taxo_d2.mjs`:
- FORCED EMPTY: 0 legal attacks and 0 useful non-attacks. NOATK: 0 attacks, 1+ useful non-attacks (the method's four leave this case
  out; reported apart). SINGLE OPTION: exactly 1 attack, 0 useful non-attacks. SINGLE-ATTACK CHOICE: 1 attack + 1 useful (CHOICE1) or 2+
  (CHOICE2, the strict "several"). MULTI-ATTACK CHOICE: 2+ distinct legal attacks.
- **Useful non-attack** = a legal one-card plan whose resolution (forced success, on a copy of the state) changes the range, the position,
  breath up / fatigue down, a Read, focus, Momentum, an armed bonus, the cage, his balance or a sure crit - or a FEINT (its use is the bait,
  which no copy shows). **Proof**: check_deadturn2 D2 re-resolves every counted reason on every turn of its 400 bouts and checks each attack
  count against TOURNEY1's independent count (`tourney1/dead_t1.mjs legalNow`).
- Logged per activation: fighter, opponent, range / position, round, bot, seat; hand, draw pile, discard, legal basics; the legal attacks,
  the useful non-attacks with their reason, WHY each hand card is illegal (range, position, breath, momentum, once, answer card, AP),
  forced v voluntary passes, range changes and moves. All 20 arms: `tables_screen.md`; finalists by fighter / opponent / place / round /
  seat / bot: `tables_full.md`.

## DECKREF1 lessons borrowed (docs/deckref/LESSONS.md)
- Arm 3 - lesson 11 (MMC: the price of a card rises with the exchange, a cost as a lever) and lesson 1 (keep the short budget: the
  reach is paid in breath, the squeeze stays). The price is on the card before it goes on the strip, as lesson 2 asks ("show the size").
- Arm 2 - StS2's discard-draw (lesson 6's Discard engine). Its failure is lesson 1's warning: a cheap redraw removes the squeeze, and here it
  removed the fighters' identity too.
- Arm 1 / 4 - no deckbuilder lesson; the brief's "reach where it is real".

## The rule on screen (VISUAL)
- Page (`?rules=v18`, pick screen: TEST 1.8): a hand strike one range out is tagged **OFF RANGE** (`turnui.mjs`); its green breath number is
  already +1 and its hit % already lower (the same `odds.mjs` the resolver uses); its hover panel adds "off range: +1 breath, 14% less to
  hit". `docs/deadturn2/turn_v18_web.png`, `tip_v18_web.png` (opened; BOUNDS 0; no glow; nothing near the fighters).
- Game: `MDOdds.gd` ports the rule (place_ok / sta_cost / attack_score + stretch / stretched, off without rules.rangeCost); the hand row says
  OFF RANGE (`PCPanels.gd`). `docs/deadturn2/turn_v18_godot.png` (opened; bounds clean). The game's hover panel has no off-range row yet.
  Both men are missing from the ring in that still; this change does not touch the fighter frames (MMAGEAR1 is re-rendering them).
- Never a grapple, never two steps out (no takedown or knee from LONG): `rc.mjs stretch` takes STRIKE cards only, one step on LONG-MID-CLOSE.

## Results
- RESULT: check_deadturn2 -> 14/14 passed (TEST 1.8, 400 bouts: E+S 10.2, no attack 9.9)
- RESULT: mmaduel_rules_match_test -> MMADUEL MATCH: 832 bouts, 175914 lines, 0 failures (16301 plan lists checked) - incl. the new v18 set
- RESULT: mmaduel_data_sync_test -> MMADUEL DATA SYNC: 71 files, 0 different (v18 copies + rulings on v18 + rangeCost only on v18)
- RESULT: mmaduel_screen_test -> MMADUEL SCREEN: 1667 checks, 0 failures (5 "Lambda capture freed" lines, the same 5 without this change)
- RESULT: golden_path_test -> GOLDEN_PATH failures=0
- RESULT: check_web -> MMAWEB CHECK: 15173/15173 (FIVEFIX1 check_ff1 inside)
- RESULT: check_tourney1 -> TOURNEY1 CHECK: 31/31

## Changes awaiting his approval
1. TEST 1.8 on the pick screen and in the game: "a strike one range out of its reach, for +1 breath and a lower hit chance". LIVE 1.6 is
   unchanged until he says yes.
2. If he takes it to LIVE: it carries TEST 1.7's two kit cards with it (they are part of the measured pair).
3. Not done, needs his call (balance, outside this brief): breath costs / answer-card share of the striker decks for the striker mirror.

## Files
engine/deadturn2/ (arms_d2, load_d2, run_d2, taxo_d2, tables_d2, rc, diag_d2, write_v18, measure_d2.sh), engine/check_deadturn2.mjs,
engine/v12/odds.mjs (3 hooks, off without rules.rangeCost), rules_v18.json / content_v18.json (+ assets/data copies), web/loader.mjs,
web/turnui.mjs, web/version.mjs (0.609.0), MDOdds.gd, MDContent.gd, PCPanels.gd, PCText.gd (regenerated), tests/mmaduel_data_sync_test.gd,
tests/mmaduel_rules_match_test.gd + tests/fixtures/mmaduel/v18*.json (engine/dump/dump_fixtures.mjs --sets v18 --n 4). Outside OWNS, kept small
and necessary: v12/odds.mjs, MDOdds.gd, PCPanels.gd, dump_fixtures.mjs, mmaduel_rules_match_test.gd.
Rows (not in git): E:/FightCamp/wt_tmp/DEADTURN2/rows.
