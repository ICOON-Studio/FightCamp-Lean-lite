# FIGHT4MMA4 - result (S596)

Task: `ops/research/TASK_FIGHT4MMA4.md`. Each critic item (MMACRIT3 A section 5, B section 4) and what was done: map
`ops/research/FIGHT4MMA_MAP_S591.md` section 10 (sections 1-9 are now one current page; revisions 1-3 are the appendix).
Code: `proto/twohands/core/fight4m_data.mjs`, `fight4m_rules.mjs`, `fight4m_bots.mjs`, `fight4m_sim.mjs`,
`fight4m_check.mjs` (all under 500 lines). Every revision-4 rule is a `TUNE` switch; the check runs all older lines with
them off.

Checks: `node proto/twohands/core/fight4m_check.mjs` -> **FIGHT4M_CHECK ok=192 bad=0** (162 before; 30 new, forced dice).
`node proto/twohands/core/fight4_check.mjs` -> **FIGHT4_CHECK ok=122 bad=0** (untouched).

**In one line:** every rule both critics asked for is built and fires in play. The balance came out WORSE than revision 3's.
The Wrestler sits at 54-59 and beats the Sub man 60-62 (L1 59.8). Five to seven of twelve own-place cells are under 40. Holds fell to 0.7-0.8
a bout. Below are the numbers, what caused each miss, and what is still open.

## How it was measured
4 seeds (41-44) x n=30 (60 bouts a pairing a seed), level 1 and level 2 bots, habits shoot / teep / grind at hn=30, lines
kicklow / locker and critic B's wrestler line **toprider** (ln=15), each table with the bot's plan bonus ON and OFF
(`tune=bot.plan:0`, the control arm). Critic A's two lines run from `ops/research/s596_fight4m4/break.mjs` (his file,
with a tune switch added). Trials (4 bouts, log on, read by hand): `trial_*.txt`. Probes (one seed, n=30): `p_*.txt`.
Wrestler v Sub man probes (2 seeds, n=60): `w_*.txt`. All under `ops/research/s596_fight4m4/`.
- **Final defaults**: `l1_seed*`, `l1_plan0_seed*`, `l2_seed*` (12 tables).
- **L2 with the plan bonus off: first run only.** `first_l2_plan0_seed*`. After the first full run the Body Shot was weakened
  (hit 72 -> 60, damage 4 -> 3; Wrestler v Sub man 65.7 -> 59.1 on 2 seeds). The re-run of all 16 tables was stopped by the
  system for low memory after 12; the four L2 plan-off tables were not re-run. `first_*` = the whole first run (Body
  Shot 72 / 4).
- The PC watchdog listed ArcheAge (the owner playing), so tables ran one at a time while it was up.
- Before = revision 3: `ops/research/s596_fight4m3/l{1,2}_seed*.txt`; plan off before = critic A's `a_planoff_41/42.txt`
  (2 seeds, n=15, `E:/FightCamp/wt_tmp/MMACRIT3`).

## Styles and pairings (4-seed means, %)
| table | Boxer | Kicker | Wrestler | Sub man | early | B v K | B v W | B v S | K v W | K v S | W v S |
|---|---|---|---|---|---|---|---|---|---|---|---|
| L1 before (rev. 3) | 49.5 | 49.3 | 51.6 | 49.6 | 29.9 | 53.3 | 49.2 | 46.0 | 48.2 | 53.1 | 52.1 |
| **L1 rev. 4** | 47.8 | 46.3 | 57.1 | 48.8 | 31.0 | 59.0 | 41.6 | 42.7 | 46.8 | 51.0 | 59.8 |
| L1 plan off before (A, 2 seeds) | 53.3 | 48.4 | 52.8 | 45.6 | 34.1 | 61.6 | 50.0 | 48.4 | 55.9 | 50.9 | 64.2 |
| **L1 plan off rev. 4** | 52.1 | 43.7 | 58.9 | 45.3 | 34.0 | 60.6 | 45.8 | 50.0 | 39.4 | 52.3 | 61.7 |
| L2 before (rev. 3) | 51.4 | 46.8 | 52.8 | 48.9 | 29.2 | 57.1 | 50.2 | 46.9 | 48.1 | 49.3 | 56.9 |
| **L2 rev. 4** | 51.6 | 45.6 | 54.4 | 48.4 | 31.9 | 58.5 | 52.1 | 44.2 | 46.5 | 49.0 | 61.7 |
| L2 plan off rev. 4 (first run, Body Shot 72/4) | 54.1 | 47.7 | 52.4 | 45.8 | 35.2 | 57.3 | 55.8 | 49.1 | 51.7 | 48.8 | 64.6 |

Boxer v Kicker by seed (41-44), the Boxer's %: L1 58.3 / 56.7 / 66.7 / 54.2; L1 plan off 58.3 / 56.7 / 70 / 57.5; L2 63.3 / 48.3 / 58.3 / 64.2; L2 plan off (first) 58.3 / 53.3 / 60 / 57.5. Revision 3 L1: 68.3 / 43.3 / 50 / 51.7.
Per seed (Boxer / Kicker / Wrestler / Sub man / early): L1 50/46.7/57.8/45.6/31.7; 48.3/43.9/55.8/51.9/30.6; 48.1/46.1/58.6/47.2/26.9; 44.7/48.6/56.1/50.6/34.7. L2 54.2/48.3/47.2/50.3/29.7; 46.4/45.8/59.4/48.3/32.8; 50/43.1/58.1/48.9/32.5; 55.8/45.3/52.8/46.1/32.5.

## Own place (share of HIS exchanges in his own place v that man; bar 40)
| table | B>K | B>W | B>S | K>B | K>W | K>S | W>B | W>K | W>S | S>B | S>K | S>W |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| L1 before (rev. 3) | 64.5 | 42.2 | 40.1 | 50.1 | 41.8 | 37.5 | 50.4 | 41.5 | 52.2 | 47.5 | 41.9 | 43.6 |
| **L1 rev. 4** | 53.5 | 36.8 | 37.2 | 43.4 | 37.8 | 36.1 | 60.2 | 51.3 | 61.4 | 40.2 | 35.6 | 36.0 |
| L1 plan off before (A) | 61.5 | 48.1 | 44.5 | 48.5 | 46.5 | 38.8 | 45.0 | 31.9 | 39.5 | 38.9 | 36.9 | 25.4 |
| **L1 plan off rev. 4** | 53.8 | 40.1 | 40.2 | 43.5 | 38.4 | 36.0 | 56.5 | 50.0 | 57.6 | 34.3 | 31.9 | 25.5 |
| L2 before (rev. 3) | 65.7 | 43.0 | 42.3 | 50.2 | 42.3 | 36.2 | 50.4 | 40.1 | 52.9 | 43.5 | 40.9 | 43.4 |
| **L2 rev. 4** | 54.7 | 39.6 | 39.0 | 44.1 | 38.3 | 35.9 | 57.4 | 51.0 | 61.3 | 36.7 | 35.3 | 35.6 |

## The bars (all of TASK_FIGHT4MMA2), on both plan arms
| bar | L1 | L1 plan off | L2 | L2 plan off (first run) | revision 3 (L1 / L2) |
|---|---|---|---|---|---|
| styles 42-58 | 46.3-57.1 pass | **Wrestler 58.9** | 45.6-54.4 pass | 45.8-54.1 pass | pass / pass |
| pairings 40-60 | 41.6-59.8 pass | **W v S 61.7, B v K 60.6, K v W 39.4** | **W v S 61.7** | **W v S 64.6** | pass / pass |
| no habit or line over 60 in a pairing | **teep habit W>S 63.8** (see note) | **teep W>S 67.9, grind W>S 64.6** | **teep W>K 71.7** | **teep W>S 62.1, grind B>K 60.4** | pass / one cell 60.9 |
| early endings 25-40 | 31.0 pass | 34.0 pass | 31.9 pass | 35.2 pass | pass |
| every card 3%+ of offered | **Pummel 2.0-2.7, Teep 2.8 (1 seed); Knee the Shot answer 0.0-0.4** | **Pummel, Arm Lock 2.9, Teep 2.6; Knee the Shot 0.0-0.4** | **Pummel 2.2-3.0; Knee the Shot 0.0-0.6** | **Arm Lock 2.1-2.9; Knee the Shot** | Teep 2.9 one file |
| holds 1.0+ a bout | **0.8** | **0.7** | **0.8** | **0.7** | 1.32 / 1.31 |
| taps 15-25% of stoppages | **27.2** | 21.1 pass | **27.5** | 18.9 pass | 23.2 / 21.3 |
| Get Ups >= referee stand-ups | 0.34 v 0.08 pass | 0.27 v 0.06 pass | 0.31 v 0.09 pass | 0.22 v 0.05 pass | 0.06 v 0.05 |
| own place 40+ v every other style | **6 cells under** | **5 cells under (S>W 25.5)** | **7 cells under** | - | 1 cell / 1 cell |
| legs hurt in 30%+ of the kicker's bouts | 31.1 pass | 32.4 pass | 30.8 pass | 30.7 pass | pass |

Note: the teep habit is the plain bot for every man but the Kicker (only he has Teep). Its worst cells are the Wrestler's
pairings (W v S 60-62 in the main table), the same imbalance seen through 120-bout cells. It is not a teep hole.

## Habits and lines (wins v the bot %, worst pairing)
| table | shoot | teep | grind | kicklow | locker | toprider (B's line) |
|---|---|---|---|---|---|---|
| L1 rev. 3 | 25.9 (anvil>hands 41.6) | 44.9 (anvil>hands 53.3) | 37.4 (blade>anvil 50.0) | 9.6 (blade>hands 35.0) | 1.8 (anvil>hands 6.7) | - |
| **L1 rev. 4** | 23.9 (anvil>vine 39.1) | 48.1 (anvil>vine 63.8) | 38.8 (hands>blade 58.8) | 7.5 (blade>hands 25.0) | 5.1 (blade>anvil 21.7) | 29.9 (anvil>blade 54.2) |
| **L1 plan off** | 21.1 (anvil>vine 35.0) | 48.5 (anvil>vine 67.9) | 44.2 (anvil>vine 64.6) | 7.4 (blade>hands 25.0) | 5.2 (blade>anvil 18.3) | 30.7 (anvil>blade 55.8) |
| L2 rev. 3 | 24.1 (anvil>hands 42.1) | 46.4 (vine>hands 60.8) | 40.9 (blade>anvil 49.6) | 9.7 (blade>hands 28.3) | 5.4 (vine>blade 10.0) | - |
| **L2 rev. 4** | 21.9 (anvil>blade 38.4) | 50.7 (anvil>blade 71.7) | 39.3 (anvil>blade 52.9) | 10.0 (blade>hands 30.0) | 5.5 (blade>anvil 28.4) | 29.5 (anvil>vine 43.3) |

**Critic A's lines** (`break_*.txt`, `break_pullsub_all.txt`), 4 seeds:
- **pullsub** (the Sub man: Jab + Pull Guard every lead, Triangle every bottom lead): L1 **40.2%** (46.7 / 31.7 / 44.2 / 38.3)
  v the bot's own Sub man 49.0; plan off 44.8; L2 45.6 (control 49.6). Revision 3: 45.8 v 55.4. Not a solved line.
- **holdhit** (in a hold never Squeeze, Hold and Hit every lead): L1 **45.4%** of 480; plan off 48.8; L2 46.8. With the slip a
  hold is cashed in for one hit; the line now holds 0.4-0.56 a bout and taps nobody.
- **toprider** (critic B's wrestler: Shoot under every kick and heavy punch, Elbow + Ground Punch on top, Defend underneath):
  29.9% L1, 29.5% L2, worst cell 54.2. Control points for work only took the "win rounds with nothing landing" away.

## What the critics asked for, measured
| item | number (final defaults) | before |
|---|---|---|
| answer buttons a beat, standing (A1) | **L1 mean 9.2, max 11**; L2 mean 9.2, max 11. Every place (L1): stand 9.2 / 11, clinch 6.0 / 6, top 4.6 / 5, bot 5.0 / 5, hold 3.9 / 4 | all 6.9,stand 9.1 / 11, clinch 6.0 / 6, top 4.6 / 5, bot 4.9 / 5, hold 3.8 / 4 | all 6.9,stand 9.2 / 11, clinch 6.0 / 6, top 4.6 / 5, bot 5.0 / 5, hold 3.9 / 4 | all 6.9,stand 9.2 / 11, clinch 5.9 / 6, top 4.6 / 5, bot 5.0 / 5, hold 3.9 / 4 | all 6.9 | 14.1, max 17 |
| the hold (A2, B1), L1 | hold slips 0.06 (freed by the slip 0.03), Hold and Hit leads 0.08, squeezes 1.27, longest hold 6 exchanges, top stood (Stand Up) 0.39, Frame Off 0.31 (out 0.25), body locks 0.05, Body Shots 1.82, idle control (no point) 1.89, fake shots 0.14, knee the shot 0.09 of 0.19 (offered 2.31) | holds 1.32, taps 0.07, Hold and Hit 65-70% of hold leads |
| the clinch (A4, B6) | mean 2.6 exchanges, longest 3; clinch 23.7% of exchanges | 1.88, longest 2; 14% |
| the ground moves (A5) | Stand Up 0.39 / 0.38 a bout (L1 / L2); Get Ups 0.34; longest ground stint 9 | Get Ups 0.06, Stand Up cut |
| places stand / clinch / ground | L1 42.1 / 23.7 / 34.1; plan off 44.2 / 27.2 / 28.6 | 48.9 / 14 / 37.1; plan off (A) 55 / 16.4 / 28.8 |

## Feedback loops (the brief's caps)
- **The slipping hold**: taps 27.2% / 27.5% of stoppages with the plan bonus on, 21.1% off. The
  plan-on arm is over the 25% cap. Holds a bout 0.8, longest hold 6 exchanges, slips 0.06-0.10 a bout. The first
  build (Defend never frees, race to lock 3) tapped in 51% of stoppages. Rebuilt: tap at 4, Squeeze 60, Escape `60 + 3 x gap`.
- **No plan bonus**: the Sub man wins 45.3% (L1) with the bonus off, against 48.8% with it. His place falls (v W 36 -> 25.5,
  v K 35.6 -> 31.9). Probes of Triangle +10 and a Triangle try worth 2 did not move it (`p_s_*`). The ground is no trap: the
  longest stint is 9, and Get Ups beat referee stand-ups.
- **Stand Up from Guard**: 0.32-0.39 a bout; the Sub man's place falls with it (see below).
- **The clinch at 3**: Body Locks 0.04-0.05 a bout (2 ties needed). The Wrestler wins 57.1 / 54.4 (plan off 58.9). His place:
  v Boxer 60, v Kicker 51, v Sub man 61.

## What is still not right (and why)
1. **The longer clinch takes time from three styles' own places.** The clinch rose from 14% to 23-27% of exchanges, and only
   the Wrestler counts it as his place. The Boxer's place v the Wrestler went 42 -> 37, the Kicker's 42 -> 38. A clinchMax 2
   probe (`p_r4b`) gave B>W 41.3, at the price of Boxer v Kicker 65. The critics' "the clinch must last" and the own-place
   bar pull against each other.
2. **The Wrestler on top beats the Sub man (60-65).** The Body Shot was most of it (65.7 with it, 55.8 without; weakened, 59.1).
   The skill gate also took the scramble hold and the Pull Guard from every man without jiu-jitsu 5+. Holds fell to 0.7-0.8:
   only the Sub man and the Wrestler put holds on.
3. **Holds 1.0+ is not met**, and taps run 27% with the plan bonus on. The gate and the race work against both numbers: fewer
   men can put a hold on, and a hold that is on taps more often (no free Defend).
4. **Knee the Shot (answer) is still dead**: offered 2.3-2.4 a bout now (was ~0.02), picked 0.0-0.6%. The bot almost never
   reads a hidden takedown behind punches. Next: cut it as an answer; keep the window after Shoot under.
5. **Pummel 2-3% of offered**: the tie now comes only from Pummel, and the bot rarely pays for it.
6. Boxer v Kicker is still 54-70 by seed (L1 59.0 mean).

The rules both critics asked for are all in and fire in play. Revision 4 does not pass the balance bars revision 3 passed;
the misses are listed above with their causes. The next step is two FRESH critics (MMACRIT4), reading this page with the map.

FIGHT4MMA4 DONE
