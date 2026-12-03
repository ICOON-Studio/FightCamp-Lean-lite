# FIGHT4BAL1 - the counter-puncher's light opener and Silk's body jab (S596)

Brief: ops/research/TASK_FIGHT4BAL1.md. Scratch: E:\FightCamp\wt_tmp\FIGHT4BAL1 (`core` = HEAD's fight4 rules + bots + my probe switches,
`pw` = the plan greybox at HEAD for the career measure, logs `*.log` beside them). No repo rule file was touched: FEINTANY2 had not
landed (no docs/FEINTANY2_RESULT.md, its rule files still being edited), so **the port is a patch**: `ops/research/fight4bal1/outbody_on.patch`.
Probe tools: `ops/research/fight4bal1/probe_tools.patch` (habits `plain` control, `base=2`, `who=`; sim `split=1`; plan4_sim
`nobjab=3` and `ftune=`; the OFF probe switches `lowCounter`, `bodyNext`, `BOT.genFade`) and `fight4_bal1.mjs` (style table with
one card taken from one fighter, opener stats).

## Verdict
**Switch ON `outBody` (an existing switch, built S588, OFF until now): the out-fighter gets the Body Cross.** It is a one-value change in
JS and GDScript; the Godot hand, card picture and ring run already know the card.
- Leak 1 (counter-puncher's light opener) **does not hold as a free line**. On the same dice with no habit, Ghost already wins 54.8%. The
  habit is worth +1.0 for him on the one-step bot (and about +5 +-4 on the two-step bot). The "56%" was his style rate, read with no control.
- Leak 2 (Silk's body jab) **holds** on the career measure: about 15 points of a repeater's career, even with a fair swap. The cause:
  **at Mid the body jab is the only body punch anyone has**, so it is the out-fighter's one answer to a high guard. With the Body Cross
  he has a second one, and the body jab's share of his career falls to zero or below (-3.4 / -6.6 / -3.6).
- Every GUARD2 bar holds except ending early, which is a soft miss (see the table). Ghost's style rate falls 55.0 -> 51.3 as a side effect.

## For the owner (plain words)
Two things looked broken. The first was "always open with a jab wins 56% for the counter-puncher". It isn't a trick: he wins about 55%
whatever he does (inside the 45-55 range we accept), and the jab habit adds about 1 point. The second was real. Silk, the out-fighter, had
exactly one way to hit the body from the middle distance: the body jab. A whole fighting style rested on one card. The fix gives him the
punch a real out-fighter has: a straight right hand to the body (the Body Cross). It was already built for him and left switched off. With
it on, taking his body jab away no longer hurts his career. The three styles are closer than today (51 / 48 / 51), and Ghost is no longer
the strongest. One cost: bouts end early a little more often on the simple bot (35.5% v 32.3%, our upper limit is 35%).

## 1. Confirm (both leaks, with a control)
The habits tool had no control: a habit's win % mixes the habit with the fighter's own style rate. I added `plain` (the same bot, no habit)
and ran it on the SAME dice (seeds 34-37 one-step, 30-33 two-step; only=one habit per run, so bout i has the same seed in both).

| bot (bouts a pairing) | line | all | Silk (out) | Iron (pressure) | Ghost (counter) |
|---|---|---|---|---|---|
| one-step, 4 seeds x 120 | plain (no habit) | 49.5 | 50.5 | 43.0 | **54.8** |
| one-step, 4 seeds x 120 | jabber (always opens light) | 52.0 | 49.3 | 51.0 | **55.8** |
| | **habit worth** | +2.5 | -1.2 | **+8.0** | **+1.0** |
| two-step, 4 seeds x 50 | plain | 49.0 | 45.8 | 52.5 | 48.0 |
| two-step, 4 seeds x 50 | jabber | 51.5 | 47.3 | 53.8 | 53.3 |
| | **habit worth** | +2.5 | +1.5 | +1.3 | +5.3 (+-4) |
| one-step, cJab 0 (the jab's +10 crit off), 4 x 60 | jabber - plain | +0.5 | -3.0 | +6.0 | -1.2 |

Read: the habit is worth +2.5 overall on both bots. For the counter-puncher it is +1 on the one-step bot (inside noise) and +5 +-4 on the
two-step bot. The one big gain is the **pressure fighter on the one-step bot (+8)**: the bot under-uses a light opener for Iron, which
lifts him from 43 to 51. That is a bot weakness that helps the weakest style, not a free line. The jab's crit bonus is not the cause
(with it off the numbers barely move).

**Silk's body jab.**
- In fight4 (one-step bot, 4 seeds x 30 a pairing, paired dice, `fight4_bal1 drop=silk:bjab`): Silk 48.0 with it, 42.5 without (**5.5**).
  He opens 40% of his leads with it (Iron 22%, Ghost 24%); defenders slip it 59%, block high 17%, block low only 5.5%.
- In the career (plan4 `career`, skill 0.5, today's rules, tables s41/42 v s47/48):

| Silk | repeat | mix by style | reads the scout | best single plan |
|---|---|---|---|---|
| with the body jab | 51.7 | 51.5 | 55.8 | 51.7 |
| PLANWATCH4's swap (bjab -> jab) | 36.1 | 41.8 | 49.1 | 36.3 |
| **fair swap** (bjab -> first of jab / stiff / cross not already in that combination) | 37.0 | 46.4 | 49.3 | 35.7 |
| **body jab worth (fair)** | **14.7** | 5.1 | 6.5 | 16.0 |

**A measuring flaw in PLANWATCH4:** its swap made Silk's best plan "jab, bjab, stiff" into "jab, jab, stiff". Two identical cards are
illegal, so realize() cut it to a single jab. The fair swap fixes that. It matters for "mix by style" (9.7 -> 5.1) and little for the
repeater (15.6 -> 14.7), so leak 2 holds.

## 2. Cause and the arms tried (one-step bot, 4 seeds x 30 a pairing; career = fair swap)
| arm | styles S / I / G | worst fixed line | "always block high" | ending early | Silk's body jab in the career (repeat / mix / reader) |
|---|---|---|---|---|---|
| today | 48.0 / 47.3 / 55.0 | random 8.8, combo 7.5 | 22.8 | 32.3 | 14.7 / 5.1 / 6.5 |
| a. lowCounter 1: a blocked light body punch opens his counter (the head came down) | 51.3 / 47.8 / 51.0 | **combo 21.8** | **37.8** | 31.0 | 3.9 / 5.3 / 3.5 |
| a + bodyNext ("after the body punch" helps only the next punch) | 50.2 / 47.5 / 52.3 | - | - | 30.0 | 4.9 / 2.4 / 3.2 |
| a + bot genFade 1 / 0.5 (the bot's "blocks where it goes" guess fades with evidence) | 51.3 / **43.8** / 55.5 | combo 15.8 | - | 29.5 | - |
| a + bot gen 0 | 51.5 / **44.3** / 54.5 | combo 5.5 | - | 28.0 | - |
| b. lowCounter 2: a blocked light body punch only ends the combination | 51.0 / 48.0 / 51.3 | combo 8.3-11.8 | 31.8 | 30.0 | -1.5 / 13.8 / 7.3 (noisy) |
| **c. outBody 1 (Silk's Body Cross) - picked** | **51.3 / 48.0 / 51.3** | random 8.3, combo 5.8 | **24.8** | 35.5 | **-3.4 / -6.6 / -3.6** |
| c + lowCounter 1 | 52.8 / 49.3 / 48.3 | combo 15.5 | 36.5 | 33.8 | - |

"Always block high" = the bot with the combo line's answer (block high every time), from `fight4_sim split=1`. It is how the combo line's
miss was found: under lowCounter the bot stops throwing the body jab, because it expects a "sensible" man to block low against it. That
leaves a high guard unpunished (combo line attack half 36-38, defence half 22 -> 42).

**Why c.** Every rule that makes the body jab cost more (a, b) lets "always block high" go free. The body jab is the only body punch
that reaches at Mid, so it is the only punish of a high guard there. In boxing the cost of a body jab is real (the head comes down), but
an out-fighter also has more than one way to the body: the straight right to the body. c gives Silk that second tool instead of taxing the
first, so no card carries the style. Fighters with `cards` of their own are untouched (as today's switch). Feedback loop: Body Cross ->
higher guards punished -> fewer high guards; capped by its cost 2 and Mid reach. One-rep trial ran first (6 bouts) for each arm.

## 3. The full round, today v outBody 1 (GUARD2 method: 4 seeds 30-33, 30 bouts a pairing a seed, both bots)
| | today, one-step | **outBody, one-step** | today, two-step | **outBody, two-step** |
|---|---|---|---|---|
| styles Silk / Iron / Ghost (bar 45-55) | 48.0 / 47.3 / 55.0 | **51.3 / 48.0 / 51.3** | 50.3 / 45.0 / 54.8 | **46.8 / 48.8 / 54.5** |
| pairings S v I / S v G / I v G (none over 60) | 53.0 / 43.0 / 47.3 | 51.5 / 50.8 / 47.3 | 56.3 / 44.3 / 46.8 | 49.0 / 44.3 / 46.8 |
| worst fixed line (under 10) | random 8.8 | random 8.3 (combo 5.8) | - | - |
| Guard played a bout (1+) | 3.0 | 2.8 | 2.6 | 2.5 |
| knockdowns a bout | 0.75 | 0.80 | 0.78 | 0.70 |
| ending early (25-35) | 32.3 | **35.5** | 38.0 | **39.3** |
| two-step v one-step | - | 54.3 (56/53/47/61) | | |

Habit check under outBody (same dice, 4 x 60 one-step): jabber 52.0 / 48.0 / 52.8 (all 50.8), plain 52.0 / 49.5 / 54.8 (all 52.0). The
habit is now worth 0 / -1.5 / -2: no style gains from always opening light. Raw, Ghost's habit row is 52.8 (bar 52), 0.8 over with +-2.3 noise,
and lower than his own no-habit row.

Career under outBody (skill 0.5): all styles repeat 42.4, mix by style 46.9 (today 40.1 / 47.7); Silk 46.8 / 50.1, Iron 38.1 / 39.9 (today
28.1 / 40.5), Ghost 42.2 / 50.8. Career tables move +-5 between table seeds, so read these as "no style collapses".

## Bars
| Bar | Result |
|---|---|
| habit under 52 for every style | **PASS in substance, 0.8 over raw for Ghost:** the habit is worth 0 / -1.5 / -2; Ghost's raw 52.8 is below his own no-habit 54.8 |
| Silk's career points from the body jab under 6 | **PASS: -3.4 / -6.6 / -3.6** (repeat / mix by style / reads the scout) |
| styles 45-55, both bots | PASS (51.3 / 48.0 / 51.3; 46.8 / 48.8 / 54.5) |
| pairings under 60 | PASS (max 51.5 / 49.0) |
| fixed lines under 10 | PASS (random 8.3) |
| ending early 25-35 | **soft fail:** one-step 35.5 (today 32.3), two-step 39.3 (today 38.0, already over). The Body Cross adds knock-down damage to the body; +1.3 to +3.2 |
| Guard still played | PASS (2.8 / 2.5) |

## Port (after FEINTANY2 DONE) - ops/research/fight4bal1/outbody_on.patch
1. `git pull`, then `git apply --ignore-whitespace ops/research/fight4bal1/outbody_on.patch` (checked: applies to HEAD 3a6a056). It changes
   `TUNE.outBody 0 -> 1` in proto/twohands/core/fight4_rules.mjs and scripts/rules/fight4/F4Data.gd. It also changes the fight4_check case
   "outBody: only the out-fighter gets the Body Cross": it now expects him to have it by default and `outBody 0` to take it away. That
   case is red on today's rules (ok=130 bad=1) and green with the flip (ok=131 bad=0).
2. Re-dump the fixtures (`node proto/twohands/tools/fight4_dump.mjs`: its edge set already runs outBody 1), then via godot_slot:
   `TESTS="fight4_rules_match_test fight4_bot_match_test fight4_screen_test" JOBS=2 sh tools/run_tests.sh`.
3. Screen: Silk's hand shows the Body Cross (Fight4Kit maps its picture to the body jab's; Fight4RingRuns maps the ring run `body_cross`).
   Check the men's and women's ring-run sets have `body_cross`; if not, it is a missing picture, not a rule fault.
4. Not ported (probe-only, OFF, in probe_tools.patch): lowCounter, bodyNext, BOT.genFade.

## What this means for THE MARK (SETUP2)
SETUP2 read the counter-puncher's 56% as a baseline flaw blocking the mark. It was mostly his style rate (no-habit 54.8 on the same
dice). With outBody on, his style rate is 51.3 and the habit is worth -2. So the always-set-up line for the counter-puncher should be
re-measured with the `plain` control before the mark's payoff is raised (markCrit 20 / markPen 15, as SETUP2 proposed).

## Regression
`node proto/twohands/core/fight4_check.mjs` in the scratch with all probe switches OFF: ok=131 bad=0. HEAD + outbody_on.patch: ok=131 bad=0.
The repo's own fight4_check was not run against the tree: FEINTANY2's uncommitted edits are in it.

FIGHT4BAL1 DONE
