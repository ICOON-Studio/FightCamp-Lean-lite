# PIVOT1 result - "Pivot / Angle off" on a copy of the rules (S597)

Brief: ops/research/TASK_PIVOT1.md. Owner S597: "do we have move for pivoting and angling off ?", then "Yes, design it".
Live rules untouched: everything is in `proto/twohands/tools/pivot1/` (rules + bots COPY, switch `TUNE.pivot`).
Prior research run: `prior_research.py pivot angle footwork circle` -> topics/footwork.md, G73 S4 ("pivot / angle off the line after a
combination ... no study built it"). Verdicts followed: KICKSPEC1 "a special move is worth what the answers to it are" (the hook IS the
answer, so the hook numbers were tuned first) and CORNER3 "the size of a bonus is a lever before the choice of it" (round 1 below).

## What was built (the copy)
- `fight4_rules_pivot.mjs`: Pivot is an ANSWER (1 stamina; 2 when his last answer was a Pivot too), legal from Close to Long.
  His first punch meets no defence; each later STRAIGHT punch -pvStr hit; any HOOK thrown into it +pvHook hit, +pvHookCrit crit.
  No hook thrown at him (pvHookCut 1) and no knockdown = he TAKES THE ANGLE: the lead is his, his first punch next exchange
  +pvAngle hit and the turned man's block / slip / roll against it -pvAngleDef; the turned man cannot step in. On the ropes the pivot
  takes him off them (as circle out). pvLead 1 = the leader may pivot as his step after the last punch at Close (angle his).
  The angle lasts one exchange; a round end or a pivot back ends it. Every rule is behind `TUNE.pivot`.
- `fight4_bots_pivot.mjs`: the look-ahead bot with the lead-side pivot among its movement cards and BOT.ang (the angle into the next
  exchange worth 4) in its value. The habit read needs nothing new: a Pivot is an answer key, so a repeat pivoter is read like any habit.
- `zero_diff.mjs`: `PIVOT1_ZERO_DIFF bouts=50 same=50 diff=0` (pivot 0 = the live rules and bot, every log line, stats, winner).
- `pivot_probe.mjs`: the probe (modes below). One-rep trial: `docs/pivot1/trial_bout.txt` (every pivot and what followed).

## Tuning (two rounds, as the brief allows)
- Start (X 30, Y 15, Z 8, A 15): the angle man's first punch landed 35% v 38% normally - **the +hit did nothing**: the defence roll
  decides most punches. Round 1 added pvAngleDef (his defence against that punch -N, "he is still turning"): +13 to +19 points.
- Round 2: the angle was taken in ~90% of the field's pivots (bar 30-70) - hooks rarely LANDED on it. pvHookCut 1: a hook THROWN into the
  pivot cuts the angle off ("hooks follow you"). The field bot still took it ~91% (it pivots only when no hook comes).
- FINAL: pvStr 40, pvHook 15, pvHookCrit 8, pvAngle 15, pvAngleDef 15, pvHookCut 1, pvCost 1, pvAgain 2, pvLead 1; BOT.ang 4.

## The probe: 4 seeds x 240 bouts a row (every pairing, both corners, level-1 look-ahead bots), 95% intervals
| Row | Corner tracked v the plain bot | Its win % | Pivot share of its answers | Angle taken | Pivots hooked | Ending early |
|---|---|---|---|---|---|---|
| off | plain (pivot 0, today) | 49.5 [46.3-52.6] | - | - | - | 30.5 [27.6-33.4] |
| on | plain (pivot on, both men) | 51.5 [48.3-54.6] | 5.7 [5.3-6.1] | 91.5 [90.1-93.0] | 6.8 [5.5-8.1] | 31.5 [28.5-34.4] |
| all | pivots whenever legal | 4.0 [2.7-5.2] | 90.6 [90.0-91.1] | 26.8 [26.0-27.7] | 71.8 [70.9-72.6] | 91.6 [89.8-93.3] |
| heavy | pivots whenever legal, never into a SHOWN hook | 14.6 [12.4-16.9] | 63.1 [62.2-64.0] | 42.1 [41.0-43.1] | 55.9 [54.8-56.9] | 64.2 [61.1-67.2] |
| reader | pivots on every straight-led combination of 2+, never on a hook | 22.0 [19.4-24.7] | 47.3 [46.5-48.2] | 30.0 [28.9-31.1] | 68.3 [67.1-69.4] | 61.3 [58.2-64.3] |
| blind | pivots at the reader's rate (47%) whatever it sees | 21.6 [19.0-24.2] | 43.2 [42.3-44.0] | 33.3 [32.1-34.5] | 65.5 [64.3-66.7] | 59.3 [56.2-62.4] |
| blindq | the plain bot, its own pivots replaced by random ones at its rate (5.7%) | 50.1 [46.9-53.3] | 5.5 [5.1-5.9] | 60.3 [57.8-62.9] | 38.4 [35.9-40.9] | 35.5 [32.5-38.5] |

Styles (both men the plain bot), off -> on: Silk 50.0 [46.1-53.9] -> 50.8 [46.9-54.7]; Iron 48.6 [44.7-52.5] -> 44.1 [40.2-47.9]; Ghost 51.4 [47.5-55.3] -> 55.2 [51.3-59.0].
Answers with pivot on: slip 26.1, block 24.1, trade 19.9, roll 15.7, pivot 5.7, clinch 5.2, none 2.4, back 0.9. Knockdowns a bout 0.69 -> 0.71.
First punch landing (the leader's first punch): normally 38.3 [37.6-39.0]; with the angle 50.7 [48.2-53.2].
Hook share of the punches thrown AT the tracked man: plain 42.0 [41.5-42.5] -> at the always-pivoter 48.7 [48.2-49.3].
Lead-side pivots (after his punches at Close): 1.0 a bout.

## The bars
| Bar | Result | |
|---|---|---|
| P1 pivot 8-25% of answers, no answer over 40% | 5.7%; slip 26.1% the top | **FAIL (low)** / pass |
| P2 always-pivot 40-55% | 4.0% (heavy, never into a shown hook: 14.6%) | **FAIL (low: a trap, not a hole)** |
| P2 styles within +-4 of off | Silk +0.8, Iron -4.5, Ghost +3.8 | **FAIL by 0.5 (Iron)** |
| P3 hooks rise v a pivoter, +5 points | hook share of punches thrown at him 42.0 -> 48.7 (+6.7); 72% of his pivots hooked | PASS |
| P4 the angle man's first punch +8 | 38.3 -> 50.7 (+12.4) | PASS |
| P4 angle taken in 30-70% of pivots | field bot 91.5%; reader 30%, blind 33%, heavy 42%, random-at-5.7% 60% | **FAIL for the field bot** (it pivots only when safe) |
| P5 thinking premium +6 | reader 22.0 v blind 21.6 (+0.4); look-ahead 51.5 v random-at-its-rate 50.1 (+1.4) | **FAIL** |
| Stoppages within +-3 | 30.5 -> 31.5 (+1.0) | PASS |

## What the numbers say (designer's reading)
1. **The punish is real and the read is real, but the read is on HIDDEN cards.** The punch that kills a pivot is the hook that comes
   SECOND or THIRD, and the defender sees only the first punch and how many follow. A man who pivots on every straight opener (the
   "reader") is read in turn: the leaders open straight and follow with a hook (68% of his pivots hooked) and he wins 22% - the same as
   a coin-flipper at his rate. So the shown card does not tell you when to pivot: P5 fails by design, not by numbers (S585: "it is too
   much based on luck guessing").
2. **Used well it is a quiet, small tool.** The look-ahead bot pivots in 5.7% of answers, takes the angle 91% of the time and the first
   punch from the angle lands +12 points - but at about 2 pivots a man a bout it moves a bout by ~1.4 points. Choice, not power (good),
   but too small to carry a card of its own (P1 low).
3. **Spam is punished hard** (4% always-pivot, 15% heavy): no solved pick, but the gap between good and bad use is a cliff, and the
   signal that separates them is not on the screen.
4. Iron (the pressure fighter, the most hooks) LOSES 4.5 with the pivot on (48.6 -> 44.1) - not what "hooks follow you" predicts. Why was
   not measured; one guess is the lead-side pivot after his own punches is worth more to the faster men. A next round should split it.

## What would fix the shape (for the main session; the design shape needs his word, so the copy stops here)
- **Make the pivot a reaction to a SHOWN punch, not a blind answer:** "pivot off his jab" - after his first STRAIGHT punch resolves,
  a pivot window shows his SECOND card (like the counter window). Then the read is on the screen: a straight second card = pivot and
  take the angle, a hook = stay and block. That is the boxing coach's sentence, and it would turn P5 from a guess into a read.
- Or keep it an answer and show a TELL: the leader's stance before a hook (the habit read the bot already has) as a holo hint.
- Smaller cliff: pvHook 10 / pvHookCrit 5 and the angle +10 - a wrong pivot costs a little, a right one gives a little more often.

## Files
proto/twohands/tools/pivot1/ (fight4_rules_pivot.mjs, fight4_bots_pivot.mjs, zero_diff.mjs, pivot_probe.mjs), docs/pivot1/probe/
(probe_runs.jsonl every run, summary.json), docs/pivot1/trial_bout.txt. Logs: E:/FightCamp/wt_tmp/PIVOT1/. Node only, jobs 3
(watchdog AMBER on CPU/RAM all run, never RED; ArcheAge not running).

## Hand-over to the main session (what this worker could not do)
- **The two critics did not run**: `claude -p` from this worker was refused by auto mode (the S597 trap). Their briefs are ready, one
  console tab each (or one CRITICS tab doing both), from E:/FightCamp/Lean after `git pull`:
  - `claude --model claude-opus-5-5 "Read docs/pivot1/critic_A_brief.md and do exactly what it says."`  (design + numbers)
  - `claude --model claude-opus-5-5 "Read docs/pivot1/critic_B_brief.md and do exactly what it says."`  (checks the code of the copy)
- **No design map and no board question yet**: the brief posts `ops/research/PIVOT_MAP_S597.md` + the "Build it?" question only at
  critics 7+, and the probe already fails P1, P2 and P5. My recommendation: before any map, one design round on the SHAPE - the
  "pivot off his jab" window (the pivot is chosen after his first straight punch lands or misses, seeing his second card) - re-probed
  on this same copy. That changes the shape the owner was told ("play it after his punch misses or at Close"), which fits his words
  well, but it is his call through the board once the critics have scored it.
- Nothing in the live game changed. `TUNE.pivot` exists only in the copy.

PIVOT1 DONE - probe complete (P3, P4 first punch, stoppages pass; P1, P2, P5 fail); critics and the board question handed to the main session.
