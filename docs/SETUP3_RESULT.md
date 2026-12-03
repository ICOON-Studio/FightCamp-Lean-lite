# SETUP3 - the mark, round 3: re-measured with a control, on top of outBody, then the bigger payoff (S596)

Brief: ops/research/TASK_SETUP3.md. Scratch only: E:\FightCamp\wt_tmp\SETUP3\core. No repo rule file was touched (FEINTANY2 owns them).
Patch of the scratch over FIGHT4BAL1's scratch: ops/research/setup3/setup3_over_fight4bal1.patch. Every run: ops/research/setup3/JOBS.txt
(logs in E:\FightCamp\wt_tmp\SETUP3\, `a1_*` one-step bot, `a2_*` two-step bot and thinking premium).

## Verdict: keep THE MARK OFF. Do not build it. Depth 6.5, still under 7.
Raising the payoff does not raise the payoff. markCrit 15 -> 20 -> 25 (markPen 10 -> 15 -> 20) moves the mark's share of damage
3.3% -> 3.6% -> 3.8% (bar 6-10%). A bot that prices the mark twice as high (bot.mark 2 -> 4) cashes no more (3.3%). The limit is how
often a mark is cashed at all (about 1.2 a bout, a third of the marks set), not the size of the crit. The control clears the setter:
the "always set up" line is worth about +0 to +1 for the mark itself. The +4 the pressure fighter (Iron) shows comes from opening light,
and that is there with the mark OFF too (+3.7). Resets work (0.7-0.9 a bout). SLIP still carries 52-54% of the marks (bar under 40%).

## 1. The scratch (why not SETUP2's scratch as it was)
SETUP2's scratch was older than GUARD2: it still had `guardP 2` and no `guardFade`. Measured there, the numbers would not be today's
game. So I took FIGHT4BAL1's scratch (HEAD 3a6a056 with GUARD2 ON and the probe tools, including the `plain` control). I applied
setup1_scratch.patch (3 hunks by hand: the odds lines now carry guardFade, BOT gained keys, the habits list moved) and
setup2_over_setup1.patch (line endings only). Then I set `outBody 1` as outbody_on.patch does, and dropped a duplicate `jabber` habit.
The sim prints the raw payoff damage as well (`raw a / b`), so the payoff share is no longer rounded to whole points.
**Check that the scratch is faithful:** with the mark OFF it gives exactly FIGHT4BAL1's outBody numbers: styles 51.3 / 48.0 / 51.3, ending
early 35.5, random 8.3, combo 5.8. Scratch fight4_check: ok=130 bad=1, and the one red case is expected: that case still expects outBody 0
as the default (outbody_on.patch changes it). One-rep trial before the battery (6 bouts): marks set 3.8, reset 0.8, read 0.5, a Body
Cross cash seen. The counters move.

Method: 4 seeds (30-33). Every habit runs in its own process, so bout i has the same dice for `plain`, `setter` and `jabber`.
n=30 a pairing a seed = **120 bouts a pairing, 240 a fighter**, on both bots. Line worth = habit minus `plain` on the same dice.
A single fighter's cell is +-3 (one standard error); the difference of two cells is about +-4.5.

## 2. Always set up, with the control (per fighter: Silk out-fighter / Iron pressure / Ghost counter-puncher)
| bot | arm | line | all | Silk | Iron | Ghost |
|---|---|---|---|---|---|---|
| one-step | mark OFF | plain | 51.3 | 51.0 | 46.8 | 55.5 |
| | | jabber (opens light) | 49.3 | 47.3 | 50.5 | 50.5 |
| | | **jabber worth (no mark)** | -2.0 | -3.7 | **+3.7** | -5.0 |
| one-step | N (crit 15, pen 10) | plain | 52.0 | 53.3 | 44.8 | 57.5 |
| | | setter | 50.8 | 51.8 | 49.0 | 51.3 |
| | | jabber | 51.3 | 51.8 | 51.3 | 51.3 |
| | | **setter worth** | -1.2 | -1.5 | **+4.2** | -6.2 |
| one-step | **P (crit 20, pen 15)** | plain | 51.3 | 53.8 | 45.0 | 54.5 |
| | | setter | 50.5 | 50.8 | 49.5 | 51.0 |
| | | jabber | 50.8 | 51.3 | 50.8 | 49.5 |
| | | **setter worth** | -0.8 | -3.0 | **+4.5** | -3.5 |
| one-step | Q (crit 25, pen 20) | plain | 51.0 | 56.5 | 43.5 | 52.5 |
| | | setter | 48.5 | 50.0 | 47.8 | 48.0 |
| | | jabber | 49.0 | 51.0 | 49.0 | 47.0 |
| | | **setter worth** | -2.5 | -6.5 | **+4.3** | -4.5 |
| one-step | R = Q + bot.mark 4 | plain / setter / jabber | 49.0 / 47.8 / 48.0 | 54.8 / 47.0 / 47.3 | 41.5 / 46.3 / 45.3 | 50.8 / 49.5 / 50.8 |
| | | **setter worth** | -1.2 | -7.8 | **+4.8** | -1.3 |
| two-step | Q | plain | 47.8 | 51.3 | 40.8 | 51.3 |
| | | setter | 47.0 | 42.8 | 43.8 | 54.3 |
| | | jabber | 45.5 | 42.5 | 43.3 | 50.5 |
| | | **setter worth** | -0.8 | -8.5 | **+3.0** | **+3.0** |

**The mark's own part** (setter minus jabber, same dice; the only difference is cashing the mark): N 0 / -2.3 / 0, P -0.5 / -1.3 / +1.5,
Q -1.0 / -1.2 / +1.0, R -0.3 / +1.0 / -1.3; two-step Q +0.3 / +0.5 / +3.8 (Ghost: one cell, +-4.5).
Read: SETUP2's "the counter-puncher's always-set-up line reaches 58.5" is gone. On today's rules with outBody ON, Ghost's set-up line is
worth -6 to -1 on the one-step bot and +3 on the two-step bot. The line that gains is Iron's, by +4 to +5, and that is the light opener:
it gains +3.7 to +6.5 with no cash at all, mark ON or OFF. FIGHT4BAL1 found the same Iron gain (+8 on other seeds) and read it as a bot
weakness: the one-step bot under-uses a light opener for its weakest style. **The mark adds about 0 to +1 for anyone.**

## 3. The payoff, raised (fight4_sim, 4 seeds x 30 a pairing; one-step with the fixed lines; two-step for Q)
| | OFF | N 15/10 | P 20/15 | Q 25/20 | R = Q + bot.mark 4 | Q two-step | OFF two-step (FIGHT4BAL1) |
|---|---|---|---|---|---|---|---|
| styles S / I / G (45-55) | 51.3 / 48.0 / 51.3 | 50.8 / 45.3 / 54.5 | 51.8 / 45.8 / 53.3 | 53.8 / 45.5 / 50.5 | 52.5 / 47.0 / 50.8 | 51.0 / **44.8** / 54.3 | 46.8 / 48.8 / 54.5 |
| pairings S v I / S v G / I v G | 51.5 / 50.8 / 47.3 | 55.8 / 45.5 / 45.5 | 54.0 / 49.0 / 45.3 | 56.3 / 51.8 / 47.3 | 55.3 / 49.8 / 49.3 | 55.0 / 47.3 / 44.3 | 49.0 / 44.3 / 46.8 |
| worst fixed line (under 10) | random 8.3 | random 9.0 | random 8.3 | random 8.0 | random 9.3 | - | - |
| marks set / read / cashed a bout | - | 3.8 / 1.5 / 1.1 | 3.9 / 1.6 / 1.2 | 3.9 / 1.6 / 1.3 | 3.8 / 1.4 / 1.2 | 3.8 / 1.4 / 1.3 | - |
| **resets a bout (0.5+)** | - | 0.7 | 0.8 | 0.8 | 0.9 | 0.7 | - |
| expired a bout | - | 1.0 | 1.0 | 0.9 | 0.9 | 0.9 | - |
| **payoff share of damage (6-10)** | - | 3.3% | 3.6% | 3.8% | 3.3% | 3.7% | - |
| **SLIP share of marks (under 40)** | - | 53.8% | 54.3% | 54.3% | 54.3% | 52.3% | - |
| ending early (25-35) | 35.5 | 36.0 | 36.8 | 36.8 | 38.8 | 40.5 | 39.3 |
| exchanges a bout | 27.1 | 27.1 | 27.0 | 27.0 | 26.7 | 26.8 | 27.2 |

Where a mark goes (Q, one-step): of 3.9 set, 1.3 are cashed (33%), 0.8 reset, 0.9 expire, the rest cleared by the bell, a step back or a
clinch. 0.8 cashing punches land a bout, 0.6 of them as crits. Cashes: SLIP > lead hook 41-49%, SLIP > check hook 19-27%, HIGH > Body
Cross 15-18% (new with outBody), HIGH > body hook 4-12%. No single set-up -> payoff line is over 35% of the setups (the largest is about 15%).

**Thinking premium** (fight4_think, 4 seeds x 60 bouts): deep v one-step **37.8 ON v 35.0 OFF**; deep v two-step **42.5 v 41.0**;
two-step v one-step **51.8 v 56.0**. The deep bot gains a little with the mark ON. The two-step bot's edge over the one-step bot shrinks by
4.2 points (about 1.3 standard errors). SETUP2 found the same shrink (52.8 v 56.3), so it is probably real, and small.

## 4. Verdict per bar (the picked step is P, crit 20 / pen 15; Q is the step further)
| Bar | Result |
|---|---|
| setter line worth under +3 over plain, EVERY fighter | **Raw FAIL for Iron, +4.5** (Q +4.3; two-step +3.0 / +3.0 for Iron and Ghost, on the line). **In substance PASS:** the same light opener with no cash is worth +3.7 with the mark OFF and +5.8 with it ON. The mark's own part is -1.3 to +1.5 one-step and at most +3.8 (Ghost, two-step, one cell). |
| resets 0.5+ a bout | PASS (0.7-0.9) |
| payoff 6-10% of damage | **FAIL: 3.6%** (P), 3.8% (Q), 3.3% (bot.mark 4). Each crit step adds about 0.3 points. |
| SLIP under 40% of marks | **FAIL: 52-54%** (SETUP2 47%; the Body Cross took some HIGH marks' work off the jab) |
| styles 45-55 | PASS one-step (all arms); two-step Q Iron **44.8** (soft, OFF 48.8) |
| ending early 25-35 | **soft fail**: 36.0-36.8 one-step (OFF 35.5), 40.5 two-step (OFF 39.3). The mark adds about +1. |
| thinking premium not lower than OFF | deep bot PASS (+2.8 / +1.5); two-step v one-step **soft fail (51.8 v 56.0)**, the same as in SETUP2 |

## 5. Depth (my own read: balance and depth only, no fun score)
Balance 7, depth **6.5, unchanged.** The two decisions SETUP2 added are real and the bots use them: the defender pays 1 stamina to reset
(0.8 a bout), and the setter is read when he repeats a light opener (1.5 a bout). The control shows the mark is fair: no fighter gains
by always setting up. But the mark decides little. It is cashed 1.2 times a bout and lands 0.8 times, so it is about 4% of the damage
whatever the crit is. A chip that swings 4% of a bout is something to notice, not a plan. **So the build spec stays as SETUP2 wrote it
and stays unbuilt.**

**What would lift it (one paragraph).** Two thirds of the marks die unused, and the main reason is reach. Over half the marks are SLIP
marks. The SLIP hole is the lead hook, the check hook and the uppercut, and only Silk carries the check hook (the one of them that reaches
from Mid). For Iron and Ghost a SLIP mark can be cashed only at Close. A SLIP mark set at Mid (where the bell starts and the jab lives) usually
expires before anyone is at Close. So distance caps the payoff, not the bonus. Raise the cash rate, not the crit: give every fighter one
punch that cashes each mark kind from Mid. For SLIP, a lead hook thrown long; Iron and Ghost would cash with their hook at Mid at a reach
penalty. HIGH keeps the Body Cross and body jab, as now. LOW gets the cross. Or count markN only in exchanges where a cashing punch reaches. Then re-measure
with crit 15 and the same controls. Expected: cashes 1.2 -> about 2 a bout, payoff toward 6%, and SLIP's share falls as the other
holes become reachable. If that still sits under 6%, the mark is a readout, not a mechanic: fold it into the hover numbers ("he was set
up: +15 crit") as part of the read the bot already does, and cut the chip, the toggle and the effects.

## Regression
The repo's `node proto/twohands/core/fight4_check.mjs`: **FIGHT4_CHECK ok=139 bad=0** (run on the live tree; other workers'
uncommitted fight4m / plan4 edits are in it, and this task touched none of them). Scratch fight4_check: ok=130 bad=1 (the outBody default
case, as explained in section 1).

SETUP3 DONE
