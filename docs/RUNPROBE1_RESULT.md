# RUNPROBE1 - the branched run measured on route bots (S614)

**For the owner: the roads matter, but only partly. A player who reads his state and sees where roads lead becomes champion about 9 points more often than one who picks at random (61.5% v 52.9%), and seeing the roads ahead is worth 4 points. But two stops are always taken (the tournament every time, the hard fight 3 times in 4), the rest stop is worth more than every other place put together, and one item (the mouthguard) is too strong. NOT YET ready for your board; the critics were not run.**

Worker note: this run was resumed after the app restart at 03:00 on 11 Dec. The cut-off worker had finished the greybox (commit 737939407), the calibration, the first read of HARD / SAFE / RANDOM and 97 of 300 READER runs with a re-planned reader (v2); its work was saved as a WIP commit and finished from there.

## 1. The greybox (proto/mmaduel/engine/runprobe1/, every number in rp_rules.json)

Layer on `proto/mmaduel/engine/run/` (run.mjs, its pickers, purse and cuts unchanged - check P1) on TEST 2.1 bouts (KD20 arm BRM+SND+FLS+BRE). LOOKAHEAD fights every bout for both seats; the card picker is THIN for every route bot.

| Step | Map | Kind | Stops (fork rule) |
|---|---|---|---|
| 1 | city | fight | 2 fights (+ the city's hard fight on one of steps 1 / 3) |
| 2 | city | place | **2** of different kinds, one always rest or doctor (round 1: was 3) |
| 3 | city | fight | 2-3 |
| 4 | city | boss | 1 - every road meets |
| 5 | country | fight | 2-3 (hard fight or belt exam on 5 or 7) |
| 6 | country | place | 2 |
| 7 | country | fight | the tournament v a fight / the belt / the hard fight |
| 8 | country | boss | 1 |
| 9 | world | camp | 3 cities abroad (fares $120 / $180 / $260) |
| 10 | world | fight | 2-3 (the world's hard fight) |
| 11 | world | place | 2 |
| 12 | world | boss | the champion bout (replayed 4x on paired seeds to read a CHANCE) |

A stop leads to 1..2 of the next step's stops, never all; every stop has a road in; 1,000 seeds x 12 and 14 steps obey it (check P2); every road is 8 bouts, 9 with the tournament (P3, 141,732 roads).

| Thing | Numbers |
|---|---|
| Health | start 1.0, floor 0.75, **wearCarry 0.25** (round 1: was 0.35) of the zones lost carries to the next bout |
| Hard fight | one a map; man +1 health +1 breath; purse win $150 / 165 / 180 by map, loss $50; a win's offer always holds a rare |
| Form | the man's hidden form -1..+1 health |
| Travel | country moves $25-50; world fares 120 / 180 / 260, a long flight -5% health unless a $60 rest day |
| Gym | $40: +1 art point, best of 3 own-art cards |
| Teacher | $0 / $30 / $0; a test p = 0.45 + 0.35 x health above the floor + 0.05 x art; pass = his art's perk (IQ4 / W4 / GRP4) |
| Shop | 2 slots, 1 buy a map: gloves $120 (POW4), shin pads $90 (legs +2 body +1), mouthguard $100 (head +2), cutman's kit $110 (body +2) |
| Doctor / rest | $50 +15% (inside the +20% heal cap) / free, full health |
| Tournament | step 7, two bouts on one health bar, final man +1 health; win both: $300 purse (inside the $350 outside cap) + the trophy (+1 Read every later bout) |
| Belt exam | a win: +1 art point in place of the card |
| Events | the 12 of docs/RUNEVENTS2_V1SET.md, 60% chance a place step holds one |
| Caps | 3 events, 1 gamble, +$200 event cash, +2 event art, 1 free cut, +20% heal outside rest, +$350 cash outside the 8 bouts, 1 hard fight a map, 1 teacher a map, 1 camp a run |

Route bots (bots.mjs): HARD (always the hard road), SAFE (always the safe road), RANDOM, READER (a state-reader - health, purse, deck, items, the next man - planning to the end of the map it is on, WITH sight of the roads), BLIND (the same reader, each later step the average of all its stops), CASHMAX (most cash; the caps check). The reader's worths are calib.mjs's paired one-bout reads.

## 2. The seven bars (section 9), rounds tried

Rounds: **round 0** = the greybox as built (the cut-off worker's two reader versions, v1 a two-step horizon, v2 to the map's end). **Round 1** (for bar 2): place stops 3 -> 2 (a fight road then commits to one place) and wearCarry 0.35 -> 0.25 (the floor was reached by step 6 in 63% of runs). **Round 2** (for bars 1 and 5): hard fight man +1 -> +2 health; tournament final +1 -> +2 health and +1 breath. Round 2 changed none of the failing picks and cut the sight read to +2.9, so **round 1's numbers are kept** (rp_rules.json).

| Bar | As written | Round 0 | Round 1 (kept) | Round 2 | Verdict |
|---|---|---|---|---|---|
| 1a | reader beats random by 4-10 | +7.8 ±4.0 | **+7.4 ±4.0** | - | pass |
| 1b | no road card above 70% for the reader | hard 69.7%, tourney 100% | **hard 76.0%, tourney 100%** | hard 75.9%, tourney 100% | **FAIL** |
| 1c | every place kind the reader's pick 15%+ when offered | all 21%+ | - | rest 64.5, doctor 38.7, gym 84.8, teacher 53.9, shop 41.1, event 39.2 | pass |
| 1d | always-hard beats always-safe by 6 at most, more runs at the floor | +3.8 ±4.1, floor 94 v 88% | **+4.6 ±4.4, floor 73.3 v 64.7%** | - | pass |
| 2 | sight of the roads worth 2-6 | +1.1 ±3.4 (v1 bot -1.2) | **+4.0 ±2.3** (600 paired) | +2.9 ±2.4 | **PASS** (round 1) |
| 3 | each place +1..+5, none above 6 | - | rest **+6.1** ±3.0, belt +1.8, tourney +1.1, shop +0.5, gym +0.3, event 0.0, teacher -1.0, hard -1.2, doctor -1.2 | - | **FAIL** |
| 4 | each item alone 2-4, best pair under 7 | - | gloves +2.3, shins +2.8, cutman +2.8, mouthguard **+6.6** ±3.6; gloves + mouthguard +6.6 | - | **FAIL** (mouthguard) |
| 5 | tournament entered 30-70% by the reader | 100% | **100%** (its presence worth +1.1 ±3.3) | 100% | **FAIL** |
| 6 | 1,000 cash-max runs breach no cap; cuts rise 0.5 at most | - | **0 breaches**; cuts +0.17 v the plain gauntlet (4.99 v 4.80) | - | **PASS** |
| 7 | 14 steps (8 bouts + 6 places), reported | - | reader 63.8% v 61.5%: +3.5 ±4.2 | - | reported |

Bars 3 and 4 were measured once, on the kept numbers, with no own re-size round: bar 1 already stops the critics, and its fix (below) changes what every place is worth, so tuning places now would tune a map that must change.

Champion chance by bot (round 1): READER 61.5, BLIND 57.4, HARD 55.6, CASHMAX 53.7, RANDOM 52.9, SAFE 51.0 (CI about ±2-3). By fighter the kickboxer trails (43% for the reader v 66-69% for the other three) - a bout-rules matter, not the map.

## 3. Caps (CASHMAX 1,000 runs; READER 600)

| Cap | Limit | CASHMAX max | READER max |
|---|---|---|---|
| events a run | 3 | 3 | 2 |
| gambles | 1 | 1 | 1 |
| net event cash | +$200 | 200 | 175 |
| event art points | +2 | 1 | 2 |
| free cuts | 1 | 1 | 0 |
| heal outside rest | +20% | 20% | 20% |
| cash outside the 8 bouts | +$350 | 350 | 350 |
| art points from places | +6 | 3 | 4 |
| ledger breaches | 0 | 0 | 0 |

## 4. The loops' stop lines

| Loop | Stop line | Read | |
|---|---|---|---|
| Wins -> purse -> cuts / gear -> wins | no bot's champion rate past 80% | highest any bot / fighter 75.7% (gloves + mouthguard, BJJ) | holds |
| Hard fights -> rares, braked by health | always-hard ends more runs at the floor | 73.3% v 64.7% | the brake bites |
| Teacher / gym / camp -> art points | +6 from places | max 4 | holds |
| Events | RUNEVENTS1's caps | 0 breaches | holds |
| Tournament purse | inside +$350 | max 350 | holds |
| Health -> loss -> health (new) | floor by step 6 under 40% | round 0: **63%** (a spiral); round 1: 30% reader, 29 hard, 28 safe, 30 random | holds after round 1 |

## 5. Critics

Not run. The brief: "If bar (1) or (2) still fails after the two rounds, STOP before the critics". Bar 1 fails (1b) after two rounds.

## 6. Verdict: NOT YET

The forks carry a decision where the road commits (sight +4.0, reader +7.4 over random), but two stops are always taken and most places are worth nothing measurable. The next lever, in order:

1. **Build section 7's own brake, missing from the greybox: "a hard road skips the place that heals".** The hard stop's roads never lead to rest or doctor. That is the design's answer to hard 76%, and it was not in the probe (found while writing this result).
2. **Give the tournament a real price.** Its presence is worth only +1.1 ±3.3, yet the reader always enters: the reader overrates two non-final wins, and the road costs nothing. Put the price on the road: the tournament road leads to no place before the country boss, or its entry eats most of the purse. Re-read bar 5 with the reader's worth of a non-final win checked against the arm.
3. **Places need stakes: fewer, bigger.** Rest +6.1 beats everything; gym, shop, event, teacher, doctor read 0 ±2. In TEST 2.1, +1 art point or a perk moves a late bout too little. Lever: rest heals less (e.g. to 90%) or only on one place a map; gym / teacher effects that land in the champion bout; or the 14-step arm's extra places only once they differ.
4. **Mouthguard head +2 -> head +1** (calib: +1.9 a bout) for the gear bar.

Changed numbers for the design page (kept): place stops a step 3 -> **2** (a fight road leads to one place); carried wear 0.35 -> **0.25**.

Picture: docs/runprobe1/routes.png (opened). Tables: docs/runprobe1/tables.json (the rows under wt_tmp were deleted after tabling).

RESULT: proto/mmaduel/engine/check_runprobe1.mjs -> RUNPROBE1 CHECK: 7/7
RESULT: node proto/mmaduel/engine/check_run.mjs -> DECKPICK1 CHECK: 11/11
RESULT: node proto/mmaduel/engine/check_kd20.mjs -> check_kd20 -> 19/19 passed
RESULT: node proto/mmaduel/web/check_web.mjs -> MMAWEB CHECK: 15174/15174
RESULT: bar 1 road matters -> FAIL (reader +7.4 v random; hard 76.0%, tourney 100% picked)
RESULT: bar 2 sight -> PASS (+4.0 ±2.3, round 1)
RESULT: bar 3 places -> FAIL (rest +6.1; six kinds -1.2..+0.5)
RESULT: bar 4 gear -> FAIL (mouthguard +6.6; others 2.3-2.8; best pair +6.6)
RESULT: bar 5 tournament -> FAIL (entered 100%)
RESULT: bar 6 caps -> PASS (1,000 runs, 0 breaches, cuts +0.17)
RESULT: bar 7 14 steps -> reported (+3.5 ±4.2)
RUNPROBE1 DONE
