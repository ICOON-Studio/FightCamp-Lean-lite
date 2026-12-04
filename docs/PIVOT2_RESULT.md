# PIVOT2 result - the pivot off his punch, a shown-card window (S597) - PARTIAL, probe stopped

Brief: ops/research/TASK_PIVOT2.md. Live rules untouched: everything is in `proto/twohands/tools/pivot2/` (copy of PIVOT1's copy, switch `TUNE.pivot`).

## What was built (decided by Claude, FREE HAND)
- **The window** (`fight4_rules_pivot.mjs`, search PIVOT2): after the leader's FIRST real punch resolves, if it was a STRAIGHT, a next card
  exists, range < Long, his answer was not Trade / Clinch, no crit / hurt / slip ended it: a `pivot` window opens for the defender
  showing the NEXT card (`opts[0].show`). Pivot (pvCost 1, pvAgain 2 after a pivot last exchange) or Stay. Once an exchange.
  - next card STRAIGHT -> it goes past (the leader pays its stamina), the rest of the combination is not thrown, the angle is the
    pivoter's (the lead, his first punch next exchange +pvAngle, the turned man's defence against it -pvAngleDef 15, no step in).
  - next card NOT straight (hook, uppercut) -> it follows him: that ONE punch meets no defence (+pvHook 10 hit, +pvHookCrit 5 crit on a
    hook); his own answer meets the rest. (Decided after the first run: PIVOT1's "-pvStr on every later straight" made a wrong pivot
    nearly free - the field bot pivoted into 26% of shown hooks - so a wrong pivot now costs exactly the punch it turned into.)
  - next card a FEINT -> he bit: the feint rules' slip-bite as they are (feintPen on the punches after it), nothing new.
  - On the ropes the pivot circles him off them (PIVOT1). PIVOT1's blind answer stays behind `pvAns 1`.
- **Bots** (`fight4_bots_pivot.mjs`): in the window the look-ahead knows the thrown punch and the SHOWN card, guesses the rest from his
  habits and guesses a feint on the shown card from his feint rate x slot habit (`pivotFeintP`); inside a look-ahead the rule of thumb is
  the coach's read (pivot off a straight, stay on anything else), so leaders price the pivot when they plan.
- `zero_diff.mjs`: **PIVOT2_ZERO_DIFF bouts=50 same=50 diff=0** (pivot 0 = live rules and bot exactly).
- `pivot_probe.mjs`: modes off / on / all / never / reader / blind (q) / trial, `lead=0` splits the lead-side pivot; `summarize.mjs`.
  One-rep trial: `docs/pivot2/trial_bout.txt`.

## The probe - STOPPED after 8 of 28 runs
The runs went RED once (RAM 99%, another program's python at 11.6 GB: runs stopped until GREEN), then Claude Code itself stopped the
background runner "because the system is running low on memory". Its note says not to start it again unattended, so it was NOT
restarted. Done: off x4 seeds, on x4 seeds (960 bouts each). Not run: reader, all, never (x4), on lead=0 (x4), blind (x4, q = reader's take).
To finish: `docs/pivot2/probe/todo.txt` lists the 16 jobs; each is `node proto/twohands/tools/pivot2/pivot_probe.mjs <job>` appending to a
jsonl, then `node proto/twohands/tools/pivot2/summarize.mjs <jsonl> docs/pivot2/probe/summary.json`; blind with q = the reader's habPivotTake.

| Measure | off | on (both plain look-ahead bots) |
|---|---|---|
| Tracked corner win % | 49.5 [46.3-52.6] | 49.5 [46.3-52.6] |
| Ending early | 30.5 [27.6-33.4] | 29.1 [26.2-31.9] (-1.4) |
| Styles Silk / Iron / Ghost | 50.0 / 48.6 / 51.4 | 50.9 / 47.0 / 52.0 (+0.9 / -1.6 / +0.6) |
| Pivot windows / pivots a bout | - | 4.99 / 2.38 (take 47.8%) |
| Pivots as a share of answers | - | 8.8 [8.5-9.2] |
| Top answer | slip 29.3 | block 33.0 |
| Pivot outcome: off the line / into / feint | - | 8.0 / 26.7 / 65.3 % |
| Non-straight second card after a straight opener | 45.2 | 63.7 (+18.5) |
| Hook share of punches thrown at the tracked man | 39.3 | 43.3 (+4.0) |
| Leader's first punch lands: normal / from the angle | - | 34.8 / 52.0 (+17.2) |
| Lead-side pivots a bout | 0 | 1.23 |
| Knockdowns a bout | 0.69 | 0.58 |

## Bars so far
| Bar | Result |
|---|---|
| 0-diff | PASS 50/50 |
| P1 pivot 8-25% of answers, no answer over 40% | 8.8%, top block 33% - PASS (at the bottom edge) |
| P2 styles within +-4 | +0.9 / -1.6 / +0.6 - PASS (Iron's PIVOT1 -4.5 is gone with the window; the lead=0 split was not run) |
| P2 always-pivot 40-55% | NOT RUN |
| P3 hooks rise v a pivoter | non-straight second cards 45 -> 64, hook share at him +4.0 - PASS on the field (v the always-pivoter not run) |
| P4 angle's first punch +8 | +17.2 - PASS |
| P4 angle taken 30-70% of pivots | 8% (field bot) - **FAIL so far**: leaders answer the read by FEINTING the shown straight (65% of pivots land on a feint) |
| P5 thinking premium +6 | NOT RUN |
| Stoppages within +-3 | -1.4 - PASS |

## Designer's reading so far
1. The window fixes PIVOT1's shape: the read is now on the screen, P1 and the styles pass, and the leaders' answer is visible in the
   numbers - they stop throwing straight-straight (non-straight second cards +18 points) and they bait the read with a feinted straight.
2. That bait is the open question: the field bot pivots onto a feint in 65% of its pivots and takes the angle in only 8%. The feint
   "keeps the read honest" as the brief wanted, but it may now be the whole story (feints a bout 7.0 -> 7.5). P5 (reader v blind v the
   best habit) and the always-pivot row decide whether the shown card is still worth reading; if not, the next lever is the feint price
   on that slot or showing the feint tell, not the pivot numbers.
3. No tuning round was spent (the brief allows two); the critic briefs wait for a passed probe.

PIVOT2 PARTIAL - probe stopped by Claude Code on low memory after 8 of 28 runs; not restarted (its rule). Bars so far: 0-diff, P1, P2 styles, P3, P4 first punch, stoppages PASS; P4 angle-taken FAIL (feints); P2 always-pivot and P5 not run.
