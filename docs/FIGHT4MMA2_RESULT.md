# FIGHT4MMA2 - result (S596)

Task: `ops/research/TASK_FIGHT4MMA2.md`. Decisions, claims checked against the code, and what the tuning changed: map
`ops/research/FIGHT4MMA_MAP_S591.md` section 11 (page requirements B8 / B9 / A7 added to section 8). Code:
`proto/twohands/core/fight4m_rules.mjs` (499 lines), `fight4m_bots.mjs`, `fight4m_sim.mjs`, `fight4m_check.mjs`.
Every revision-2 rule is a `TUNE` switch; the revision-1 checks run with them off.

Checks: `node proto/twohands/core/fight4m_check.mjs` -> **FIGHT4M_CHECK ok=145 bad=0** (121 before; 24 new, forced dice).
`node proto/twohands/core/fight4_check.mjs` -> **FIGHT4_CHECK ok=122 bad=0** (untouched).

Measured: 4 seeds (41-44) x n=30 (= 60 bouts a pairing a seed), level 1 and level 2 bots, habits shoot / grind / teep, the
old lines plus my two (kicklow = low kick every time it can, then Teep; locker = clinch, Body Lock, top pressure).
Before = the fixed bot on revision 1 (`ops/research/s596_fight4m/`); after = `ops/research/s596_fight4m2/l{1,2}_seed{41..44}.txt`.
Trials first: `trial1_anvil_blade.txt`, `trial2_vine_anvil.txt` (4 bouts each, log on, read by hand). The tuning rounds
(`r1_*`, `abl_*`, `q_*`) are kept; the first full run on the earlier numbers is in `round1/`.

## Styles and pairings (4-seed means, %)
| bot / table | Boxer | Kicker | Wrestler | Sub man | early | hands v blade | hands v anvil | hands v vine | blade v anvil | blade v vine | anvil v vine |
|---|---|---|---|---|---|---|---|---|---|---|---|
| L1 before (fixed bot, rev. 1) | 54.5 | 43.7 | 55.2 | 46.6 | 40.5 | 64.6 | 52.7 | 46 | 45.4 | 50.2 | 63.7 |
| **L1 after (rev. 2)** | 49.8 | 47.4 | 56.8 | 46 | 32.8 | 57.9 | 45.4 | 46.1 | 44.6 | 55.6 | 60.4 |
| L2 before (fixed bot, rev. 1) | 58.3 | 44.4 | 55.2 | 42 | 40.8 | 63.5 | 59.2 | 52.3 | 39.8 | 57.1 | 64.6 |
| **L2 after (rev. 2)** | 47 | 48.4 | 58.1 | 46.5 | 29.5 | 57.9 | 39.6 | 43.5 | 43.5 | 59.3 | 57.5 |

Per seed (Boxer / Kicker / Wrestler / Sub man / early): L1 54.4/43.9/53.3/48.3/35.3; 44.4/50.8/61.7/43.1/30.3; 45.8/51.7/54.4/48.1/31.7; 54.4/43.3/57.8/44.4/33.9.
L2 48.3/48.1/59.2/44.4/34.2; 48.1/42.8/62.8/46.4/25.8; 46.4/55.6/54.2/43.9/28.1; 45.3/46.9/56.4/51.4/30.

## The bars
| bar | L1 | L2 | |
|---|---|---|---|
| styles 42-58 | 49.8 / 47.4 / 56.8 / 46 | 47 / 48.4 / 58.1 / 46.5 | L1 pass; L2 Wrestler 58.1 **fail by 0.1** |
| pairings 40-60 | anvil v vine **60.4** | hands v anvil **39.6** | **fail, each by 0.4** (was 64.6 / 63.7 / 64.6 / 39.8) |
| no habit or line over 60 in a pairing | grind blade>vine **65.0**, teep anvil>hands 61.7, shoot / grind anvil>hands 60.8 | teep hands>blade **71.7**, teep anvil>hands 60.0 | **fail** (before: grind 60.8 / 64.2 at its worst, up to 86.7 on one seed) |
| early endings 25-40 | 32.8 | 29.5 | pass (was 40.5 / 40.8) |
| every card 3%+ of offered | no lead or answer under | no lead or answer under | pass (all 8 files) |
| holds 1.0+ a bout | 0.87 | 0.80 | **fail** (was 0.43 / 0.38) |
| taps 15-25% of stoppages | 22 | 20.4 | pass (was 26.55 / 21.85) |
| Get Ups >= referee stand-ups | 0.09 v 0.08 | 0.10 v 0.07 | pass (was 0.03 v 0.60) |
| own place 40%+ v every other style | see below | see below | **fail** for the Sub man everywhere, Boxer and Kicker v the Wrestler |
| legs hurt in 30%+ of the kicker's bouts (map) | 34.3 | 31.7 | pass |

Own place (share of HIS exchanges in his own place v that man):
- L1: hands>blade 51.8, hands>anvil 33.5, hands>vine 40.9, blade>hands 42.2, blade>anvil 34.1, blade>vine 39.5, anvil>hands 62.7, anvil>blade 55, anvil>vine 51.8, vine>hands 30.8, vine>blade 25.3, vine>anvil 32.1
- L2: hands>blade 51.5, hands>anvil 34.7, hands>vine 41.7, blade>hands 42.5, blade>anvil 34.1, blade>vine 39.9, anvil>hands 60.3, anvil>blade 53.6, anvil>vine 49.7, vine>hands 30.7, vine>blade 19.1, vine>anvil 30.6

## Habits and lines (wins v the bot, worst pairing; 4-seed means)
| L1 | wins % | worst pairing |
|---|---|---|
| shoot | 30.2 | anvil>hands 60.8 |
| grind | 47.8 | blade>vine 65 |
| teep | 45.4 | anvil>hands 61.7 |
| kicklow | 12.3 | blade>hands 25 |
| locker | 4.3 | vine>hands 13.4 |

| L2 | wins % | worst pairing |
|---|---|---|
| shoot | 28.5 | anvil>hands 49.2 |
| grind | 45.4 | hands>vine 56.7 |
| teep | 51.8 | hands>blade 71.7 |
| kicklow | 15.1 | blade>hands 40.9 |
| locker | 6.5 | vine>hands 20 |

Before (fixed bot): L1 shoot 26.7% (worst anvil>blade 45), grind 42.5% (worst hands>anvil 60.8); L2 shoot 25.8% (worst anvil>hands 41.7), grind 44.3% (worst hands>blade 64.2). Grind is down from 86.7 on its worst seed; Teep as a habit is new
(the Kicker's own card now) and is the worst hole at L2: Boxer teeping the Kicker 71.7%.

## Plans (takedown tries a round / holds a bout / kick share of standing leads)
- With the plan floor (L1, 4 seeds): hands: tries 0.09, holds 0.38, kick share 20.4%; blade: tries 0.12, holds 0.41, kick share 81.5%; anvil: tries 1.26, holds 0.20, kick share 20.7%; vine: tries 1.16, holds 0.76, kick share 41.2%. Wins: Boxer 49.8, Kicker 47.4, Wrestler 56.8, Sub man 46.
- Plan floor off (`bot.plan:0`, L1, n=15, `noplan_l1_seed*.txt`): hands: tries 0.10, holds 0.32, kick share 20.6%; blade: tries 0.12, holds 0.26, kick share 79.2%; anvil: tries 0.91, holds 0.10, kick share 24.9%; vine: tries 0.74, holds 0.41, kick share 43.3%. Wins: Boxer 52.9, Kicker 48, Wrestler 53.3, Sub man 45.7. Holds 0.55 a bout, taps 8.9% of stoppages.
- The floor makes the plans happen (Wrestler 0.91 -> 1.26 tries a round, Sub man 0.74 -> 1.15 and 0.37 -> 0.76 holds) and
  moves wins only a little (Wrestler +3.5, Boxer -3.1); without it the Sub man is on the ground 13-24% of his exchanges v a non-boxer.
- Sampler (one bout, Wrestler v Kicker, `sampler_trace.txt`): every lead decision tried only distinct plans (stand: 308
  legal, 85 tried, 85 distinct; clinch 27 / 25 / 25; top, bottom, hold all distinct).

## Ground, clinch, wrestling (a bout)
| | L1 | L2 | before L1 |
|---|---|---|---|
| holds | 0.87 | 0.80 | 0.43 |
| taps (share of stoppages) | 22% | 20.4% | 26.55% |
| escapes of tries | 0.47 of 0.80 | 0.42 of 0.71 | |
| scrambles (holds caught of them) | 0.76 (0.44) | 0.70 (0.39) | - |
| Body Locks (took him down) | 0.53 (0.31) | 0.44 (0.26) | - |
| Knee the Shot (landed of tries) | 0.08 of 0.12 | 0.08 of 0.11 | - |
| shots, stuffed % | 0.91, 4.5% | 0.95, 3.7% | 1.11 |
| longest ground stint / clinch run (exchanges) | 9 / 3 | 9 / 3 | |
| places stand / clinch / ground | 42.9 / 27.1 / 29.9 | 44 / 27 / 29 | 52.92 / 23.30 / 23.77 |

## Dead cards
None: every lead and every answer is picked at least 3% of the times it is offered in all 8 after-files. Near the line:
Teep as a lead is 1.1-1.7% of all standing leads (it is offered only to the Kicker, and picked 4-6% of those times);
Shoot as an answer is 2.7-3.4% of offered when the plan floor is off (one control seed under 3%). Knee the Shot is offered
~0.1 a bout, so its rate is fine and its effect small.

## What is still not right
1. **The Sub man does not get to his place**: 19-32% of his exchanges on the ground against the three other styles (bar 40).
   He tries 1.15 takedowns a round and wins 46%, but the others stand back up or never go down. This is the biggest miss.
   Next lever to probe: Pull Guard that always lands him on his back (no roll), and a bottom game that scores.
2. **The Boxer and the Kicker are dragged into the Wrestler's place** (33.5-34.7% of their exchanges where they want them):
   the Wrestler gets his place too easily. Ties up + Body Lock is the route. Probe `lockTie` 10 -> 5 or `tieStart` 0.
3. **Holds 0.80-0.87 a bout**, under 1.0 - so the holder's chain (B7) stays unbuilt; taps are already inside their bar.
4. **Habit holes**: Teep spammed by the Boxer v the Kicker (71.7% at L2) and Grind by the Kicker v the Sub man (65.0% at L1).
   The bot does not read a lead-by-lead Teep habit at L2 - a bot answer (step in on a shown teep at Mid) is the first probe,
   not a new rule.
5. Two pairings sit 0.4 outside 40-60 (Wrestler v Sub man 60.4 at L1, Boxer v Wrestler 39.6 at L2) and the Wrestler is
   58.1 at L2: the same lever as 2.
6. Kick share for the Kicker is ~80% of his standing leads; fine for identity, but his hands are nearly unused.

Revision 2 moves the fight the right way on early endings, Get Ups, taps, legs and dead cards, and halves the worst Grind hole.
It misses own place, holds 1.0 and the habit bar. Two fresh critics should read section 11 before any further round.

FIGHT4MMA2 DONE
