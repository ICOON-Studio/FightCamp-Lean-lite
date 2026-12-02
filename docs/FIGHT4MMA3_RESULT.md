# FIGHT4MMA3 - result (S596)

Task: `ops/research/TASK_FIGHT4MMA3.md`. Each lever, kept or dropped, and the number that decided it: map
`ops/research/FIGHT4MMA_MAP_S591.md` section 12. Code: `proto/twohands/core/fight4m_rules.mjs` (404 lines), the new
`fight4m_data.mjs` (cards, kits, TUNE, fighters - split out because rules was at 499; rules re-exports every name, no caller
changed), `fight4m_bots.mjs`, `fight4m_sim.mjs`, `fight4m_check.mjs`. Every revision-3 rule is a `TUNE` switch; the
revision-1 and revision-2 check lines run with them at their old values.

Checks: `node proto/twohands/core/fight4m_check.mjs` -> **FIGHT4M_CHECK ok=162 bad=0** (145 before; 17 new, forced dice).
`node proto/twohands/core/fight4_check.mjs` -> **FIGHT4_CHECK ok=122 bad=0** (untouched).

Measured: 4 seeds (41-44) x n=30 (60 bouts a pairing a seed), level 1 and level 2 bots, habits shoot / grind / teep at
**hn=30** (30 bouts an ordered pairing a seed, 120 over 4 seeds - revision 2 used 15, and a 15-bout cell is +-13 points),
lines kicklow / locker (ln=15). Before = revision 2 (`ops/research/s596_fight4m2/l{1,2}_seed*.txt`, read with the same
aggregator); after = `ops/research/s596_fight4m3/l{1,2}_seed{41..44}.txt`. Trials (4 bouts, log on, read by hand):
`trial_grind_blade_vine.txt`, `trial_pullstand_vine_blade.txt`, `trial_tiestart0_anvil_hands.txt`,
`trial_legcatch_vine_blade.txt`. Probe tables (one seed, n=30): `p_*.txt`; diagnostics `diag_*.txt`.

## First finding: two of the "holes" were not what they looked like
- **The teep hole was never a teep.** Teep is in the Kicker's kit only (revision 2 took it out of the basics), so the
  "teep" habit plays exactly as the plain bot for the Boxer, the Wrestler and the Sub man. "Boxer teeping the Kicker 71.7%"
  was the Boxer-v-Kicker bot pairing on 15-bout cells (86.7 / 46.7 / 80 / 73.3 by seed). Pooled with the main table and the
  grind cells it was ~60, the pairing's own number.
- **The grind hole was the Sub man's place.** Four grind bouts Kicker v Sub man (`trial_grind_blade_vine.txt`): the ground
  came only late in round 3 in three of four bouts, and the one ground spell the Kicker met he lost (a failed Get Up, a
  scramble hold, a tap). The grind changes only ground play, so its 65% was mostly the plain Kicker-v-Sub man pairing (55.6)
  plus noise. The Sub man's answer to the grind is the same as hole 2: get to his back.

## Styles and pairings (4-seed means, %)
| bot / table | Boxer | Kicker | Wrestler | Sub man | early | hands v blade | hands v anvil | hands v vine | blade v anvil | blade v vine | anvil v vine |
|---|---|---|---|---|---|---|---|---|---|---|---|
| L1 before (rev. 2) | 49.8 | 47.4 | 56.8 | 46 | 32.8 | 57.9 | 45.4 | 46.1 | 44.6 | 55.6 | 60.4 |
| **L1 after (rev. 3)** | 49.5 | 49.3 | 51.6 | 49.6 | 29.9 | 53.3 | 49.2 | 46 | 48.2 | 53.1 | 52.1 |
| L2 before (rev. 2) | 47 | 48.4 | 58.2 | 46.5 | 29.5 | 57.9 | 39.6 | 43.6 | 43.5 | 59.4 | 57.5 |
| **L2 after (rev. 3)** | 51.4 | 46.8 | 52.8 | 48.9 | 29.2 | 57.1 | 50.2 | 46.9 | 48.1 | 49.3 | 56.9 |

Per seed (Boxer / Kicker / Wrestler / Sub man / early): L1 55/44.4/54.4/46.1/29.4; 49.7/49.4/46.7/54.2/28.6; 48.9/48.9/52.2/50/29.2; 44.4/54.4/53.1/48.1/32.5.
L2 50.8/47.8/52.5/48.9/27.8; 47.2/46.4/58.6/47.8/29.4; 55.3/46.7/50.8/47.2/27.5; 52.2/46.4/49.4/51.9/32.2.

## The bars (all of TASK_FIGHT4MMA2)
| bar | L1 | L2 | |
|---|---|---|---|
| styles 42-58 | 49.5 / 49.3 / 51.6 / 49.6 | 51.4 / 46.8 / 52.8 / 48.9 | **pass** (was L2 Wrestler 58.1) |
| pairings 40-60 | 46-53.3 | 46.9-57.1 | **pass** (was 60.4 / 39.6) |
| no habit or line over 60 in a pairing | worst anvil>hands 53.3 | **teep cell vine>hands 60.9** | **L1 pass; L2 one cell 0.9 over** - see "still not right" 2 |
| early endings 25-40 | 29.9 | 29.2 | pass |
| every card 3%+ of offered | Teep lead **2.9%** on seed 41 only | none under | **one file of 8, 0.1 under** (revision 2: none) |
| holds 1.0+ a bout | 1.32 | 1.31 | **pass** (was 0.87 / 0.80) |
| taps 15-25% of stoppages | 23.2 | 21.3 | pass |
| Get Ups >= referee stand-ups | 0.06 v 0.05 | 0.07 v 0.07 | pass |
| own place 40%+ v every other style | Kicker v Sub man **37.6** | Kicker v Sub man **36.2** | **fail in one cell** (was 7 cells under 40) |
| legs hurt in 30%+ of the kicker's bouts | 42.1 | 32.4 | pass |

Own place (share of HIS exchanges in his own place v that man; bar 40):
| table | hands>blade | hands>anvil | hands>vine | blade>hands | blade>anvil | blade>vine | anvil>hands | anvil>blade | anvil>vine | vine>hands | vine>blade | vine>anvil |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| L1 before | 51.9 | 33.5 | 40.9 | 42.2 | 34.1 | 39.6 | 62.7 | 55 | 51.8 | 30.8 | 25.3 | 32.1 |
| **L1 after** | 64.5 | 42.2 | 40.2 | 50.1 | 41.8 | 37.6 | 50.4 | 41.6 | 52.2 | 47.5 | 41.9 | 43.6 |
| L2 before | 51.5 | 34.7 | 41.7 | 42.5 | 34.1 | 39.9 | 60.3 | 53.6 | 49.7 | 30.7 | 19.1 | 30.7 |
| **L2 after** | 65.7 | 43 | 42.3 | 50.2 | 42.3 | 36.2 | 50.4 | 40.1 | 52.9 | 43.5 | 40.9 | 43.4 |

## Habits and lines (wins v the bot, worst pairing; 4-seed means, habits 120 bouts a cell)
| L1 | wins % | worst pairing |
|---|---|---|
| shoot | 25.9 | anvil>hands 41.7 |
| teep | 44.9 | anvil>hands 53.3 |
| grind | 37.4 | blade>anvil 50 |
| kicklow | 9.6 | blade>hands 35 |
| locker | 1.8 | anvil>hands 6.7 |

| L2 | wins % | worst pairing |
|---|---|---|
| shoot | 24.1 | anvil>hands 42.1 |
| teep | 46.4 | vine>hands 60.9 |
| grind | 40.9 | blade>anvil 49.6 |
| kicklow | 9.7 | blade>hands 28.3 |
| locker | 5.4 | vine>blade 10 |

Before (revision 2, 60-bout cells): L1 shoot 30.2 (worst 60.8), grind 47.8 (worst blade>vine 65.0), teep 45.4 (61.7); L2 shoot
28.5, grind 45.4, teep 51.8 (worst hands>blade 71.7).

## The four holes
1. **Habit holes - closed.** Grind worst cell 65.0 -> 50 (L1) / 49.6 (L2); teep line (the Kicker teeping)
   no cell over 60 at L1; the L2 "teep" cell over 60 is the Sub man v the Boxer, where the habit IS the plain bot.
   **The teep read was probed and dropped**: with `BOT.teepRead: 1` (L2 reads a Kicker who led Teep in 2+ of his last 4
   standing leads) the teep line's Kicker went from **35.0% to 50.6%** of 180 bouts (`p_teep_read{0,1}_l2_s41.txt`) - the
   bot answered the read worse than its own guess, which already blocks body (that covers the Teep). The switch stays at 0.
   Teep share of the Kicker's standing leads: 1.53% (L1) / 2.3% (L2); revision 2: 1.1-1.7% of all standing leads.
2. **The Sub man's place - closed (40.9-47.5 v every style).** v Boxer / Kicker / Wrestler: L1 47.5 / 41.9 / 43.6, L2 43.5 / 40.9 / 43.4
   (was 30.8 / 25.3 / 32.1 and 30.7 / 19.1 / 30.6). His tries a round 1.48 (was 1.16), his holds a bout 1.74 (was 0.76).
3. **The Wrestler's tie - closed.** Boxer / Kicker v the Wrestler: L1 42.2 / 41.8, L2 43 / 42.3 (was 33.5 / 34.1,
   34.7 / 34.1); the Wrestler 51.6 / 52.8 (bar 45+, was 56.8 / 58.1), his own place v them 50.4 / 41.6 and 50.4 / 40.1.
4. **Holds 1.0+ - closed.** 1.32 / 1.31 a bout (was 0.87 / 0.80), taps 23.2% / 21.3% of stoppages. The holder's chain (B7) was
   not needed and is not built.

## Feedback loops (the brief's caps, measured)
- **The teep read**: dropped (above). The read looked at his last 4 leads only; it fades on its own.
- **Pull Guard always lands**: taps 23.2% / 21.3% of stoppages (bar 15-25; 37-38% before the Defend v Squeeze and Escape
  numbers moved). The Sub man's win % by pairing (L1 / L2): v Boxer 54.0 / 53.1,
  v Kicker 46.9 / 50.7, v Wrestler 47.9 / 43.1. Longest ground stint 9 exchanges (was 9).
  The brief's cap (free ground punches for the top man) was built two ways and both DROPPED: the top man leading after the
  pull (`pullTop`) and one free Ground Punch as the pull lands (`pullPunch`) each made the bot stop pulling (his place
  18-32%). The caps kept: stepping back to Long still makes the pull short (`pullSure: 1`), only a guard player (jiu-jitsu
  over wrestling) pulls for sure (`pullWho: 1`), and the holds got harder to finish (Defend v Squeeze 50, Escape 50).
- **The tie**: shots a bout 0.87 / 0.83 (was 0.91 / 0.95), stuffed 2.7% / 3.1% (was 4.5 / 3.7), Body Locks 0.14 / 0.13
  (was 0.53 / 0.44). The wrestler did not shoot more into Knee the Shot; he shoots a little less. Longest clinch run 2.
- **The holder's chain**: not built.

## Places (a bout)
| | L1 | L2 | before L1 |
|---|---|---|---|
| places stand / clinch / ground | 48.9 / 14 / 37.1 | 49.7 / 14.3 / 36 | 42.9 / 27.2 / 29.9 |
| leg catches a bout | 0.17, 0.19, 0.14, 0.16 | 0.16, 0.14, 0.14, 0.14 | - |

## What is still not right
1. **The Kicker's own place v the Sub man: 37.6 (L1) / 36.2 (L2)** - the one own-place cell under 40. Best reached:
   42.2 (probe E1, seed 41) - but then the Sub man fell to 35.9 v the Kicker. In that pairing the two numbers trade: the
   Kicker's place (standing at Mid / Long) and the Sub man's (the ground) add up to ~78-80; the rest is the clinch and
   Close. Every lever that gave one 2 points took ~2 from the other (leg catch base 50 / 60, `p_E1` / `p_E2`). I kept the
   Sub man's 40+ because hole 2 is this brief's bar. Next lever to probe: less clinch / Close between them.
2. **L2 "teep" cell vine>hands 60.9** (120 bouts). The Sub man has no Teep, so this is the plain level-2 Sub man v Boxer;
   the main table has that pairing at 53.1 for the Sub man over 240 bouts. Pooled, ~55.7. Not a habit hole.
3. **Teep as a lead 2.9% of the times offered on one L1 seed** (3.0+ on the other 7 files). It is offered only to the Kicker.
4. The Boxer's own place v the Kicker is 64.5 / 65.7 (the Boxer stands; the Kicker wants Mid / Long) - fine for the bar,
   noted because Boxer v Kicker pairings swing 43-68 by seed on one-seed tables.

Revision 3 passes 7 of the 10 bars outright on both bots and closes the four holes the brief named. The other 3 each miss by
one cell: one own-place cell (Kicker v Sub man, 36-38), one habit cell that is not a habit (60.9), and one card rate (2.9%
on one seed of 8). The next step is two FRESH
critics (MMACRIT3).

FIGHT4MMA3 DONE
