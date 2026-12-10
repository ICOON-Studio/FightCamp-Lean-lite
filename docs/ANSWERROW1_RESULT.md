# ANSWERROW1 result - INTERIM (S610): the answers row, the trade, basics, two answers, rest breath, range odds

Branch `answerrow1` (not merged). Worktree E:/FightCamp/wt/answerrow1. **Status: interrupted.** Claude Code stopped the measurement queue
on 9 Dec ~21:15 because the PC ran critically low on memory (not a fault of the run). By the rule it was not restarted on its own.
4 of 22 arms have the full instrument; all 36 arms have the one-rep trial. Resume: `cd proto/mmaduel/engine && sh answerrow1/measure_ar1.sh`
(the queue file E:/FightCamp/wt_tmp/ANSWERROW1/QUEUE holds the remaining arms, the interrupted CTL+AR+TR+BA first).

## What is built (rule keys, LIVE 1.9 / TEST 2.0 files untouched)
- AR `ansRow: 3` - answer cards sit in a row of 3 beside the hand; the 8-card limit counts only the other cards and never drops an
  answer; a 4th answer: its owner lets one go (bots: the one worth least against the opponent's public deck, by their belief).
- TR `trade: {ap 1, put 2, draw 2}` - once a turn, 1 point: put back up to 2 cards (bottom of the pile), then draw 2. Bot policy (all
  bots): trade when the turn holds at most 1 legal attack; put back cards unplayable where he stands and worth less than an answer to him.
- BA `tieUp: 1` + three basics (1 point, 1 breath): Basic Pass (on top in his open / closed guard), Tie Him Up (underneath: his ground
  strikes next turn -1 to hit), Step Off (standing at MID, out to LONG).
- D2 `answer2Read: 0, answer2Cost: 1` - two answers every turn, the second for 1 breath. RB `restBreath: 1` - a turn with no attack
  card gives +1 breath at its end. RS `rangeSweet: 1` - +1 to hit at a strike's best range, -1 at its other ranges.
- RS range table (proto/mmaduel/engine/answerrow1/ar1.mjs SWEET): jab / body jab / cross MID, hook / short knee CLOSE, teep / long jab
  LONG, low kick / roundhouse / spinning back kick MID. Sources: ops/research/K53_BODY_TRAVEL_PER_PUNCH.md (Hristovski 2006: jabs vanish
  closer in, hooks stay at short distance), G47_PUNCH_REACH_AND_THE_POCKET.md (Cheraghi 2014: the maximal straight at full extension),
  Q43_THE_STRIKING_DISTANCE.md; kicks: the shin lands at kicking range (Muay Thai practice), the teep keeps distance.
- One key-gated line each in v12/turn.mjs, sim.mjs, odds.mjs, resolve.mjs (outside OWNS, as every probe before; off = byte-identical).

## Checks
- RESULT: check_answerrow1 -> 32/33 passed; the 1 FAIL is the RED on LIVE 1.9 by design: 152 answers dropped by the 8-card hand limit
  in 24 bouts; 0 with AR on 1.9, 1.9+AR+TR+BA, 1.9+FLR+BRE+AR+TR and TEST 2.0+AR (row <= 3, hand <= 7 others at every turn end).
  F1: CTL / FLR+BRE / BRM whole-bout logs byte-identical with the hooks in.
- Not run (no Godot in this worktree, node-only probe; the default logs are byte-identical): check_web, mmaduel_rules_match_test,
  mmaduel_screen_test.

## One-rep trial (50 bouts Boxer v Kickboxer, KD20's seeds): no arm loops
Most activations 24 everywhere, longest run of trades 6, biggest hand 12 (7 + row 3 + 2 drawn), trades 27-29% of turns (14-17% on
FLR+BRE). Turns with 0-1 attacks: 1.9 34.0% -> TR 24.3, AR+TR 22.8, AR+TR+BA 25.1, RB 28.6, BA 33.0, AR 36.8, RS 34.4, D2 39.4,
AR+D2 41.2. On 1.9+FLR+BRE: 14.8 -> TR 8.0, AR+TR 7.7. D2's second answer is a specialist card only 5-8% of the time (Basic Cover).
Full table: docs/answerrow1/onerep.md.

## Full instrument (4,800 pairs, premium 2,400, policies, the fixed-plan grid, picked plans re-run; KD20's seeds) - 4 arms so far
| | LIVE 1.9 | + AR | + TR | + AR + TR |
|---|---:|---:|---:|---:|
| release gates | 10/10 | 7/10 | 9/10 | 7/10 |
| READCARD1 bar | 7/7 | 5/7 | 4/7 | 4/7 |
| fighters Boxer / Kickboxer / Wrestler / BJJ | 49.2 / 49.2 / 52.6 / 49.0 | **40.0** / 51.3 / 53.9 / 54.8 | 51.7 / 44.8 / 50.0 / 53.4 | 42.6 / 46.7 / 52.6 / 58.1 |
| strikers v grapplers (47-53) | 48.4 | **41.3** | 46.5 | 39.3 |
| worst pairing | Wrestler v Kickboxer 57.8 | BJJ v Boxer **71.8** | Wrestler v Kickboxer 59.3 | BJJ v Boxer 71.0 |
| beats all three | Wrestler (this seed set) | none | BJJ | BJJ |
| Read premium | 14.6 | 18.6 | 11.8 (oracle 62.6, fails 65) | 20.4 |
| finishes | 52.0 | 58.1 | 55.9 | 61.4 |
| forced empty + single (E+S) | 11.0 | 8.2 | 7.0 | **4.7** |
| no attack | 10.0 | 9.4 | 9.0 | 8.6 |
| old dead turns (0-1 attacks) | 46.9 | 43.3 | 39.7 | 36.7 |
| striker mirror no-attack | 22.7 | 21.3 | 18.9 | 18.5 |
| answers dropped by the hand limit a bout | **7.65** | 0 | 11.86 | 0 |
| answers let go from the row a bout | - | 4.28 | - | 6.64 |
| trades a bout | - | - | 8.11 | 7.51 |
| second answers a bout (specialist) | 2.23 (17%) | 2.18 (27%) | 2.18 (14%) | 2.19 (28%) |
| best fixed plan (<= 60) | 43.0 | 55.5 | 43.0 | 54.0 (FARM) |

**What it says so far.** On LIVE 1.9 the hand limit throws away 7.65 answers a bout, mostly the grapplers' (Wrestler 5.7, BJJ 5.1,
Kickboxer 3.5, Boxer 1.0 a bout). The answers row ends that, but keeping every answer favours the grapplers: the Boxer falls to 40%,
BJJ beats him 72%, strikers v grapplers 41. The trade cuts thin turns (E+S 11.0 -> 7.0, 0-1 attacks 46.9 -> 39.7) with balance near
intact (9/10; the Kickboxer 44.8, BJJ beats all three by a hair), but costs the Read premium (oracle 62.6) and its trades make the
grapplers drop more answers. AR + TR has the fewest thin turns (E+S 4.7) and the worst balance. No arm is a pick yet: AR needs a
counterweight for the strikers (not measured), and the remaining 18 arms (BA, AR+BA, AR+TR+BA, AR+D2, RB, RS, AR+RS and all on
1.9+FLR+BRE) were not reached. Per-arm tables: docs/answerrow1/arms/*.md.

RESULT: ar1_CTL -> gates 10/10, bar 7/7, E+S 11.0, no attack 10.0, premium 14.6, finishes 52.0, answers dropped 7.65
RESULT: ar1_CTL-AR -> gates 7/10, bar 5/7, E+S 8.2, no attack 9.4, premium 18.6, finishes 58.1, Boxer 40.0, strikers v grapplers 41.3, answers dropped 0.00, row let go 4.28
RESULT: ar1_CTL-TR -> gates 9/10, bar 4/7, E+S 7.0, no attack 9.0, premium 11.8, finishes 55.9, trades 8.11, answers dropped 11.86
RESULT: ar1_CTL-AR-TR -> gates 7/10, bar 4/7, E+S 4.7, no attack 8.6, premium 20.4, finishes 61.4, strikers v grapplers 39.3

## FINAL (S611, Claude, after the queue resumed 10 Dec 01:44 - 05:27; the FLR+BRE arms were dropped: TEST 2.1 replaced that base)
| arm (on LIVE 1.9) | gates | bar | fighters B / K / W / BJJ | strikers v grapplers | E+S | no attack | finishes |
|---|---:|---:|---|---:|---:|---:|---:|
| CTL | 10/10 | 7/7 | 49.2 / 49.2 / 52.6 / 49.0 | 48.4 | 11.0 | 10.0 | 52.0 |
| **RB** (a quiet turn +1 breath) | **10/10** | **7/7** | 49.5 / 48.6 / 50.9 / 51.0 | 48.1 | 9.1 | 8.0 | 54.2 |
| BA (a basic per position) | 9/10 | 7/7 | 49.2 / 51.6 / 54.2 / 45.0 | 50.8 | **4.1** | 10.3 | 49.9 |
| TR (the paid trade) | 9/10 | 4/7 | 51.7 / 44.8 / 50.0 / 53.4 | 46.5 | 7.0 | 9.0 | 55.9 |
| RS (range sweet spot) | 8/10 | 6/7 | 50.7 / 53.7 / 48.8 / 46.8 | 54.4 | 11.2 | 10.0 | 55.0 |
| AR (answers row) and every AR mix (+TR, +BA, +TR+BA, +D2, +RS) | 7-8/10 | 4-5/7 | the Boxer 39-43 | 37-49 | 1.8-10.2 | 8.6-11.9 | 56-62 |

Verdict:
- The ANSWERS ROW is OUT as built: keeping every answer tips bouts to the grapplers (the Boxer 39-43%) in every mix.
- RB is the only arm with all gates - but TEST 2.1's BREATHE basic (+2, once a turn) answers the same ask ("i played only read him
  and i didnt get any breath back"); measure RB on TEST 2.1 only if he still finds quiet turns breathless there.
- BA cuts stuck turns to 4.1% - TEST 2.1 already has them at 3.6%; not needed now.
- RS (his "the % should change for a move when you change the distance") is 8/10: the Kickboxer beats all three; a tuning round
  (+1 / -1 is too strong - try +1 at the best range only) before it can ship.
- TR and D2: no.
Rows: E:/FightCamp/wt_tmp/ANSWERROW1/rows (grid / top deleted after tabling). Per-arm tables: docs/answerrow1/arms/.

ANSWERROW1 DONE
