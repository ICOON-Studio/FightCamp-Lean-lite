# CORNER3 - the house corner weighs its picks, the body pick's breath ends inside the round (S595)

Queue item (S594 handover, "small"): the auto corner (`cornerAuto`) picks body 0.2 a bout - make it pick body when the breath
pays. Measured in a scratch copy (`E:\FightCamp\wt_tmp\CORNER3`, rules frozen in the repo while PLANWATCH2 ran), then applied.
Every table: `fight4_sim.mjs n=30 lines=0`, seeds 30-33 (720 bouts an arm a bot); the fixed corner picks: `fight4_habits.mjs
n=80 only=cornerLegs|cornerBody|cornerCut`, seeds 30 and 31 (480 bouts each; a habit reads about +-4.5).

## What was found
1. THE BODY PICK WAS A SOLVED PICK IN THE LIVE GAME (v0.594.6). CORNER2's breath (+1 stamina every exchange of the next round,
   up to +10) made "body at every break" win 56% and 57% against the house corner. The house corner hid it: it took body 0.1
   times a bout (legs 1.3, head 2.4).
2. A house corner that uses the full breath makes the fight too violent: early endings 28 -> 37% on the one-step bot and
   35 -> 45% on the two-step bot (bar 25-40), Iron v Ghost 58.5.
3. The size of the breath is the lever, not only the corner's choice.

## The arms (styles Silk / Iron / Ghost; early endings; the house corner's picks a bout legs / body / head)
| arm | one-step bot | early | two-step bot | early | body / legs / head at every break | corner picks |
|---|---|---|---|---|---|---|
| base (v0.594.6) | 53.0 / 42.8 / 54.2 | 27.8 | 50.8 / 48.8 / 51.0 | 34.5 | 56.5 / 52 / 47 | 1.3 / 0.1 / 2.4 |
| smart, full breath (`cornerSmart 7`) | 45.5 / 51.0 / 53.8 | 37.2 | 46.8 / 54.8 / 49.0 | **44.5** | 51.5 / 48.5 / 43.5 | 0.0 / 1.8 / 2.0 |
| smart + legs under 55% (full breath) | 45.0 / 49.5 / 56.2 | 37.8 | 51.0 / 47.5 / 51.2 | 40.8 | **55.5** / 50 / 44.5 | 1.1 / 1.1 / 1.7 |
| breath 5 (`cornerBreathN 5, cornerSmart 10`) | 50.2 / 44.0 / 55.8 | 30.2 | 49.2 / 48.5 / 52.2 | 34.2 | 51 / 51 / 45 | 0.0 / 1.6 / 2.3 |
| **breath 5 + legs under 50% (ADOPTED)** | 48.5 / 45.2 / 56.5 | 33.2 | 50.0 / 49.2 / 50.8 | 37.2 | 53 / 50.5 / 46 | 0.9 / 1.0 / 1.9 |
| breath 7 (`cornerBreathN 7`) | 47.8 / 47.8 / 54.8 | 36.0 | 48.0 / 51.0 / 51.2 | **42.5** | - | 0.0 / 1.8 / 2.0 |
| old corner, breath 5 | - | - | - | - | body 53.5 | - |

Pairings of the adopted arm: one-step Silk v Iron 54.0, Silk v Ghost 42.8, Iron v Ghost 44.8; two-step 55.5 / 44.5 / 53.8
(bar 40-60). One seed of four reads 41% early endings on the one-step bot (32, 29, 31, 41).

## The rule as adopted (ON; `fight4_rules.mjs`, `fight4_check.mjs` 113 -> 120)
- `cornerBreathN 5`: the body pick's +1 stamina runs through exchange 5 of the next round = its first SIX exchanges (0 = all).
  `breathNow(G, f)`.
- `cornerSmart 10, cornerLow 50`: the house corner takes the head when it is hurt, legs when he is at or under half his tank,
  otherwise the pick that gives the most back - head and body points at 1, a stamina point at 0.5 (as the bots price it), the
  breath priced in full. `cornerSmart 0` = the old rule of thumb.
- The no-tune sim on seed 30 is identical to the measured arm (`sim1_n5low_s30.txt`).
- Page v0.595.2: the Body card says "+1 stamina an exchange, first 6 of next round".

## What it did not do
- Iron keeps little of the lift the full breath gave him: 42.8 -> 45.2 on the one-step bot (51.0 with the full breath, which
  failed on early endings). IRONFIX1 stays open; the breath is not his fix.
- Not re-read after this default change: the other habits (`blockFirst`, `readLine`, `saver`, `trader`) - run
  `fight4_habits.mjs n=80 seed=30` before the next rule goes ON.

## Feedback loops
The breath feeds stamina, stamina feeds punches thrown, punches feed early endings (measured above: the loop is what broke the
40% bar). Cap: the breath ends after six exchanges; the bar is read on both bots.
