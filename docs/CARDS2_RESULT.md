# CARDS2 - what wins a close round (his chat's rule, measured on our harness) - S597, 3 Dec

Brief: ops/research/TASK_CARDS2.md. Source: his claude.ai playtest chat (ops/research/cards2/from_chat/, summary
ops/research/cards2/CHAT_CARDS2_SUMMARY.md). Scratch logs: `E:/FightCamp/wt_tmp/CARDS2` (`s_<config>_L<bot>_s<seed>.log` = fight4_sim,
`h_<config>_s<seed>.log` = fight4_habits, `queue.sh` = the exact commands).

## Verdict
- **CARDS2 is ON in both homes** (`genTie 1, genClose 1`, genRopes 1, genPush 1, aggrLead 1, aggrRopes 1, aggrHold 2). Every bar held on
  both house bots.
- **The 10-8 by margin probe (`wide 16, wideRatio 40`) stays OFF**: the two-step bot's Ghost v Silk went to 60.2 (bar: no pairing over 60).
- OFF was proven equal to today first: fight4_check bad=0 and every fixture bout identical (only the new switch names added).

## The rule
A round that is level on clean-punch points, or within `genClose` 1 point, is decided in the judges' order:
1. **ring generalship** - 1 for each exchange that ends with the other man on the ropes, 1 when the leader ends an exchange nearer than he started it;
2. **effective aggression** - 1 for each clean punch landed while leading, 1 more with the other man on the ropes, minus 2 for each of his own holds;
3. **the closer work** - the man with more points (a one-point round that is level on 1 and 2).
It never outranks two clean points or a knockdown. The round line names it:
`END OF ROUND 1: Iron 10-9 on ring generalship (points 5 v 5 | ring 2-0 | aggression 3-1) - cards 10-9`.

## Numbers (4 seeds x 30 bouts a pairing, both corners; fixed lines 1 seed in 3 of n; thinking premium seeds 1-2)
| config | bot | Silk / Iron / Ghost (45-55) | S v I / S v G / I v G (none over 60 either way) | ending early (25-35) | worst fixed line (under 10, and not 10 over plain) | two-step v one-step |
|---|---|---|---|---|---|---|
| plain (today) | one-step | 52.0 / 47.0 / 51.5 | 58.8 / 45.0 / 52.0 | 26.8 | random 8.8, combo 5.3 | 61 |
| plain (today) | two-step | 51.3 / 50.5 / 48.3 | 56.8 / 45.8 / 57.5 | 33.5 | - | |
| **CARDS2 ON** | one-step | 50.5 / 47.0 / 52.8 | 56.3 / 44.5 / 50.5 | 27.0 | random 7.8, combo 6.5 | 62 |
| **CARDS2 ON** | two-step | 48.5 / 49.3 / 52.5 | 56.8 / **40.3** / 55.0 | 33.3 | - | |
| ON + wide 16 r40 | one-step | 50.8 / 46.8 / 52.5 | 56.5 / 45.0 / 50.5 | 27.0 | random 8.3, combo 7.0 | 60 |
| ON + wide 16 r40 | two-step | 48.3 / 48.8 / 53.3 | 56.8 / **39.8** (= Ghost 60.2, FAIL) / 54.0 | 33.3 | - | |

The two habits CARDS2 is about (fight4_habits, the habit on the one-step bot v the plain one-step bot, seeds 30-33, all / Silk / Iron / Ghost):
| config | always clinch at Close | always step back |
|---|---|---|
| plain | 22.8 / 11.3 / 30.3 / 26.8 | 15.5 / 18.0 / 16.0 / 12.5 |
| CARDS2 ON | 23.3 / 10.3 / 30.5 / 29.8 | 14.5 / 14.8 / 15.3 / 13.0 |
Both were already losing habits; stepping back loses a little more with CARDS2 (Silk 18.0 -> 14.8), clinching is unchanged (the holds
already cost him the point via holdWarn and the aggression column).

What decides a round with CARDS2 ON (`node ops/research/cards2/cards2_rounds.mjs n=10 seed=1 tune=genTie:1`, 153 rounds, one-step bot):
points 71.2%, the knockdown 20.3%, **ring generalship 6.5%, effective aggression 1.3%**, level 10-10 0.7% (was the 10-10 share before).
With wide 16 r40 on top, 7.2% of rounds would be 10-8 without a knockdown (the chat estimated ~1.6%).

Beside the chat's own harness (540 bouts, level-1 bot): it read styles 51.9 / 46.1 / 51.9, early 34.3%, worst pairing silk v silk 60.0
(a mirror; our harness has no mirror bouts), ghost v silk 48.3 -> 58.3. Ours agrees on the direction: CARDS2 moves Ghost v Silk toward
Ghost (two-step bot 54.2 -> 59.7 for Ghost), and it is the pairing to watch. The style spread is a little wider than today (one-step
bot 5.0 -> 5.8 points, two-step 3.0 -> 4.0); all inside the bars.

## Feedback loop
Generalship rewards pinning the other man to the ropes -> the pressure fighter wins more close rounds -> more pressing. Capped: it only
decides inside genClose (about 8% of rounds) and never over clean punching. Measured: Iron did not move (47.0 -> 47.0 / 50.5 -> 49.3);
the counter-puncher Ghost gained most (+1.3 / +4.2), mostly against Silk. Why Ghost, not Iron, was not diagnosed here.

## What changed
- `proto/twohands/core/fight4_rules.mjs`: the chat's diff applied clean onto main after IRON1 (TUNE block CARDS2, G.d0 at the lead,
  aggression on a clean punch, generalship at the end of an exchange, the round decision and line in finish()). Two edits to the chat's
  file: the " on <criterion>" and the ring / aggression columns appear only with genTie on (so OFF is byte-identical), and genTie ON
  only after this measurement.
- `scripts/rules/fight4/F4Data.gd`, `F4Rules.gd`, `F4Finish.gd`: the same in GDScript (F4Finish holds the port's finish(); the brief's
  "finish() round decision" lives there).
- `proto/twohands/core/fight4_check.mjs`: 12 lines (defaults, each criterion in order, holds, two points clear, knockdown, genTie 0,
  wideRatio both ways, genPush, aggrLead + aggrRopes): FIGHT4_CHECK ok=153 bad=0.
- `tests/fixtures/fight4/*.json` re-dumped with the new defaults.
- `ops/research/cards2/cards2_rounds.mjs`: counts what decides the rounds.

## For the .exe round card (a later screen task, not done here)
The readout it needs, all already on the {round:1} log event's text and on the fighters: the deciding criterion (`on ring
generalship` / `on effective aggression` / `on the closer work` / `on points` / `on the knockdown`), each man's ring number
(`f.genR`) and aggression number (`f.aggR`, the hold penalty is aggrHold x f.clR) for the round. Suggested: one small line under the
round score, "Iron took it on ring generalship (2-0)", hover for the three columns. The screen should read the numbers from the fighters
before the round resets them (the line holds them as text).

## For the owner (plain words)
You said whoever controls the middle and pushes more should be rewarded. Now, when a round is even on clean punches (or one point
apart), the judges look at who controlled the ring (who kept the other man on the ropes and walked him down), then who was the
aggressor (landing while coming forward; every hold counts against you), and only then call it. Clean punches and knockdowns still
come first - this only decides close rounds, about 8 rounds in 100. I checked it on our own test bench with both computer opponents
and it keeps every fighter style between 47 and 53 wins in 100, bouts end early as often as before, and no silly fixed tactic wins
more. The idea of giving 10-8 for a one-sided round without a knockdown goes one point past our limit (one matchup reaches 60 in 100),
so it stays off.

## Tests
- `node proto/twohands/core/fight4_check.mjs` -> FIGHT4_CHECK ok=153 bad=0
- `TESTS="fight4_rules_match_test fight4_bot_match_test fight4_rules_edge_test fight4_screen_test" sh tools/run_tests.sh` (through godot_slot):
  all four PASS with CARDS2 ON (the default fixtures carry 4 rounds decided on ring generalship, so the GDScript port is checked on the
  new path line for line). Also PASS with the switches OFF before the switch-on (commit 9a92797).

CARDS2 DONE
