# FEINTCRIT1 - critic B (design and play), fight4.html v0.594.4

Read: rules and bots in code, two seed-41 logs (Silk/Ghost v Iron), 120 more bouts logged (seeds 43-45), a headless page play
(shots in E:/FightCamp/wt_tmp/FEINTCRIT1/play). `fight4_check` ok=113 bad=0 (no rule edited).

## What I saw
- **The feint barely happens.** 6 feints in the two seed-41 bouts (1 bit). In 120 bouts: **12 feints (0.1 a bout)**: 7 bit
  (slip or roll), 4 blocked (3 of them punished with a counter), 1 traded (the trader landed free). The bots almost never
  feint, so the player almost never has to read one.
- **The hold is a free button.** In 120 bouts: 4 holds, 1 fail, **1 warning, 0 points**. In the seed-41 bouts Silk held 3
  times and Ghost twice, all against Iron's 3-punch combinations at Close, warned at the 2nd, never punished.
- The feint was the longest think of its exchange each time; the hold was never a think (80% flat, nothing to answer it).

## 1. Balance risk: 6/10
Styles hold (Silk v Iron 49/51, Silk v Ghost 48/53), but Ghost v Iron read 40/60 on seed 44. The line I would break it with:
**hold every 3-punch combination at Close, twice a round** (6 a bout). It costs nothing until the 3rd, the referee's point
never came in 120 bouts, and each hold erases Iron's step in. Second line: **always Block while his feint is unspent** - a
block now stops punches AND punishes the feint, so the shown first card loses most of its threat.

## 2. Depth and play
| | DEPTH | PLAY |
|---|---|---|
| Feint | 6 | 5 |
| Clinch as survival | 4 | 4 |
| The fight with both | 6.5 | 6 |
| Speed (a beat) | 7 | - |
| First five minutes | 5 | - |

Neither reaches the owner's 8. The feint's triangle is right (bites slip/roll, loses to block and trade) but it is rare,
small when it bites, and half its read is hidden. The hold cancels pressure with no answer.

## 3. Missing, useless, what each changes
- **Missing (feint):** the defender cannot see whether the feint is spent this round - the one fact the once-a-round cap makes
  worth reading. The feint card shows only its upside (-15%); block-counter and trade-free are in the tooltip only.
- **Missing (clinch):** any move for the man who is held (work the body inside, push off, step out at Close); a cost that grows
  over the bout; a style difference (the out-fighter and the counter-puncher hold the same way).
- **Useless today:** the referee's point (0 in 120 bouts); `feintRefund` (a hold that swallows a feint is near zero chance).
- **Page defects seen (fix now):** on the YOU READ THE FEINT screen the feinted card is tagged **"thrown"**; the RINGSIDE
  line mixes the last exchange's headline ("Iron lands a crushing overhand") with the feint note; the stay card reads
  "Keep slipping" on the block-read screen.
- **Styles:** both rules make styles more alike (same card, same effect).

## 4. To reach 10/10 (most important first)
1. **A FEINT token on both HUDs** (ready / spent this round) and HOLDS n/3 pips.
2. **The bots feint 1-2 times a round** when the defender's slip/roll share is over 40% (the habit is already tracked).
   (0.1 a bout today.)
3. **A held man gets a window:** WORK INSIDE (one light body punch at -20% hit, scores) or PUSH OFF (stay at Close, keep
   the step). Iron's work inside +10%. Solves: the hold has no counterplay and erases pressure.
4. **Holds count per bout, not per round:** warn at 3, a point at 4, each hold after the 2nd at -10% (80/70/60).
5. **A bite pays visibly:** -15% on slip/roll for the rest of the combination AND +10 crit on the next punch ("off balance").
   Solves: a bite that the next roll still erases.
6. **One feint twist per style:** Silk - a jab feint from Long gives a free step in; Ghost - a feint met by a trade opens
   his counter window; Iron - a body feint lowers block-high 15% on the next head punch. Solves: styles play alike.
7. **The feint card face shows its four outcomes as icons** (bites / block counters / trade free / hold refund).
8. **Fix the three page defects above.**

## 5. My 10/10
ops/research/feintcrit1/B_10.html -> B_10.png : a feint that bites - ghost Jab card, his Slip crossed, -15% x2 badge, BIT! in the
exchange strip, FEINT READY / HOLDS 2/3 tokens in the HUD. Rendered, opened, nothing cut, nothing on the fighters.

FEINTCRIT1-B DONE
