# PROGRESS4 - progression round 4: the stamina step and the family pick (S599)

Result: **PROGRESS4 FAILED: Sharp hands v no family 52.3% at N=60 (bar 53-60)**. Every other bar passes. Sharp hands is at the
largest size the task allows (+8 hit) and reads 53.1 at N=20 and 52.3 at N=60, so it sits on the bar's edge. No size is left to
try in tuning round 3, so I did not use it. Following task step 4, I did not touch PROGRESSION_SCOPE_S597.md 2b and wrote no
critic briefs.

Task: ops/research/TASK_PROGRESS4.md. Prior research followed: docs/PROGRESS3_RESULT.md (its verdict, "a stat step on one card is
a dead lever, stamina is the lever", is what this round builds), docs/PROGRESS2_RESULT.md, PROGRESSION_SCOPE_S597.md 2b,
DESIGN_PROGRESSION1 (L3 a step up is a choice). `python ops/Tools/prior_research.py upgrade family stamina perk` added nothing new
on the card fight. Its hits were critic briefs and handovers about the career stats, with no measured family or perk upgrade.

## Decided by Claude (per the task)
1. The plain Sharp step is stamina: -1 stamina on that card, never below 1.
2. The pick is between families: Sharp hands (every straight +hit), Heavy hands (every hook and uppercut +damage), Engine (+stamina
   at each round break). Sharp hands touches the straights the 10-card man holds: Jab, Body Jab, Stiff Jab, Cross. The Body Cross
   is not in his 10 cards. Heavy hands touches Left Hook, Check Hook, Overhand, Uppercut, Left Body Hook and Right Hook.
3. The Overhand / Right Hook pick is the control row.

## How it was run
- proto/twohands/tools/progress4/progress4_probe.mjs on the card fight's own rules (core/fight4_rules.mjs as on main). No rule file
  was edited. Each man's dealt list is set after newGame and an upgraded card is a copy (CARDS[id_tag]). Engine's stamina is added
  by the driver at each round break, capped at the man's tank. The rules compare card lines, never card ids, so the copies play
  like the originals.
- Population as PROGRESS3: silk (out), iron (press), ghost (counter). Every ordered pair is played, the mirror included, with
  corners swapped every bout. The two corners differ only in the one lever the row names. Both corners run the house odds bot at
  level 1, **at N=20 plans** because the PC was AMBER at the start (RAM 90%, CPU 56%). The runner also held on a watchdog RED
  (a git packer and 99% RAM, not ours). One row, Sharp hands +8, was repeated at N=60 (the house setting).
- One-rep trial first (probe=trial: one bout of each row kind, all ended). Then 4 seeds x 120 bouts a row (n=480), 2 jobs at a
  time, each (row, seed) its own process (progress4_run.mjs). Each row was appended to docs/progress4/probe.jsonl as it landed
  (log docs/progress4/runner.log). The sum is `node proto/twohands/tools/progress4/progress4_agg.mjs` (copy:
  docs/progress4/agg.txt). The 95% ranges are binomial, about +/- 4.5.
- Early-ending baseline (no family): PROGRESS3's one-card rows v Usable, same population, N=20, n=2880: 52.5%. A Usable v Usable
  row was not run because it would pit two identical men.

## Numbers (x's share, a draw counts half)
| Row | Bar | Result (n=480) | Seeds | x's man silk / iron / ghost | Early (v 52.5) | Rounds | Verdict |
|---|---|---|---|---|---|---|---|
| Overhand -1 stamina v plain | 52-58 | 57.0 | 60.0 / 54.2 / 56.7 / 57.1 | 63.7 / 53.5 / 53.2 | +4.1 | 2.84 | PASS |
| Cross -1 stamina v plain | 52-58 | 54.8 | 58.3 / 52.5 / 55.0 / 53.3 | 61.3 / 49.4 / 53.2 | +3.1 | 2.84 | PASS |
| Left Hook -1 stamina v plain | 52-58 | 52.7 | 53.3 / 51.7 / 53.3 / 52.5 | 58.9 / 46.2 / 52.6 | +2.9 | 2.80 | PASS |
| Sharp hands +5 hit v none | 53-60 | 52.7 | 60.0 / 47.5 / 49.2 / 54.2 | 53.0 / 51.9 / 53.2 | -0.5 | 2.86 | FAIL (round 1) |
| Sharp hands +8 hit v none | 53-60 | 53.1 | 50.8 / 53.3 / 54.2 / 54.2 | 62.5 / 42.3 / 53.8 | -5.9 | 2.88 | PASS at N=20 |
| **Sharp hands +8 hit v none, N=60** | 53-60 | **52.3** | 51.7 / 54.2 / 48.3 / 55.0 | 58.9 / 41.7 / 55.8 | -2.7 | 2.89 | **FAIL** |
| Heavy hands +1 damage v none | 53-60 | 58.0 | 70.0 / 50.8 / 57.5 / 53.8 | 60.7 / 56.4 / 56.7 | **+7.9** | 2.79 | PASS |
| Engine +1 v none | 53-60 | 51.0 | 54.2 / 45.8 / 57.5 / 46.7 | 57.7 / 44.2 / 50.6 | -1.9 | 2.89 | FAIL (round 1) |
| Engine +2 v none | 53-60 | 56.5 | 61.7 / 51.7 / 59.2 / 53.3 | 60.7 / 49.4 / 59.0 | -0.9 | 2.88 | PASS (gave 3.5 stamina a bout) |
| Sharp +8 v Heavy +1 | 45-55 | 47.3 | 47.5 / 40.8 / 50.0 / 50.8 | 50.0 / 36.5 / 55.1 | +7.5 | 2.83 | PASS (iron: Heavy 63.5) |
| Sharp +8 v Engine +2 | 45-55 | 49.2 | 47.5 / 45.8 / 52.5 / 50.8 | 52.7 / 43.3 / 51.3 | +0.2 | 2.86 | PASS |
| Heavy +1 v Engine +2 | 45-55 | 54.5 | 60.0 / 52.1 / 57.5 / 48.3 | 59.2 / 48.1 / 55.8 | +9.8 | 2.79 | PASS |
| (round 1 pairs: Sharp +5 v Heavy +1 48.1, Sharp +5 v Engine +1 50.0, Heavy +1 v Engine +1 53.5) | 45-55 | | | | | | PASS |
| CONTROL Overhand / Right Hook pick | 45-55 | 51.2 | 47.5 / 50.8 / 56.7 / 50.0 | 61.9 / 39.1 / 51.9 | -6.9 | 2.93 | PASS, the same 51.2 as PROGRESS2 / 3 |

Tuning: round 1 sizes were -1 / +5 / +1 / +1. Round 2 raised Sharp to +8 and Engine to +2. Round 3 was not used because Sharp's
largest allowed size (+8) is already measured. The N=60 repeat of Sharp +8 reads 0.8 points under N=20, well inside the noise, so
N=20 readings hold. Only that row's verdict changes, because it sits on the edge.

## What the numbers say
1. **Stamina is the plain step that passes.** -1 stamina passes on all three cards (57.0 / 54.8 / 52.7). The bigger the card, the
   bigger the step: the 3-cost Overhand gains most, the Left Hook is just over the bar.
2. **Heavy hands (+1 damage on 6 cards) and Engine (+2 at each break) pass.** Moving a family works where one card did not: Heavy
   +1 damage across 6 cards reads 58.0 where +1 damage on one card read 48.3 (PROGRESS3).
3. **Sharp hands is a style pick, not a general upgrade.** For the out-fighter (silk) it reads 58.9-62.5 and for ghost 53.8-55.8.
   For the pressure fighter (iron) it reads 41.7-42.3, below a man with no family. The average is about 52.7. A +hit step on
   straights helps a man who fights at range and hurts one who works inside. As a pick for everyone it fails the bar. As the
   out-fighter's pick it is strong.
4. **No pick is solved.** All three pairs land between 47.3 and 54.5. By style, the only 60+ is Heavy over Sharp for iron (63.5),
   a style-fit finding as the task allows. No family beats both others for all three styles. Heavy beats Engine for silk 59.2 and
   ghost 55.8 but not iron 48.1, and Heavy loses to Sharp for ghost (44.9).

## Feedback loops
- **Cheaper card -> thrown more -> more in-bout mastery:** the -1 stamina Overhand is thrown 5.9 times a bout (4.4-4.9 plain),
  the Cross 5.7 (3.5-3.7 plain), the Left Hook 4.5. At the cards' printed hit (62 / 74 / 70%, before defence) that is about
  3.7 / 4.2 / 3.2 landed, so +1.8 / +2.1 / +1.6 mastery. The +2-a-move cap binds only on the cheaper Cross, and only on the
  printed odds. With defence the real number is lower, so in 3 rounds the cap mostly does not bind. Over 4+ rounds it would.
- **Engine -> more punches -> more early endings:** no. Engine +1 and +2 rows end early 1.9 and 0.9 points LESS than the
  baseline (bar: stop if more than +5). Engine pairs: Sharp v Engine +0.2.
- **Heavy hands -> more hurt -> shorter bouts:** yes, and it is the loop to watch. Early endings rise +7.9 over the baseline
  (+9.8 v Engine), bouts last 2.79 rounds against 2.84-2.89, and every Heavy row is the shortest of its set. Fewer rounds means
  fewer throws and less in-bout growth. The +5 stop rule was set for Engine, not for Heavy, but this rise is above it. It is
  reported here for the next round to cap (for example, Heavy +1 only on hooks, not uppercuts).

## For the next round (not run here)
- The stamina step (-1, floor 1) and the Overhand / Right Hook pick can go into the scope as measured. Heavy +1 and Engine +2
  pass as families.
- Sharp hands needs its own lever, not a bigger hit step. Two options, both to probe first: make it the **out-fighter's**
  family (offered by style, which matches the 58.9-62.5 reading), or give straights -1 stamina on the Jab family instead of +hit
  (stamina is the lever that shows; PROGRESS3 / this round).
- Heavy hands' early-ending rise (+7.9) needs a cap before it ships.

RESULT: tools/progress4/progress4_probe.mjs probe=trial -> PROGRESS4 trial ok, N=20 (56.1 s)
RESULT: control Overhand / Right Hook -> 51.2% +/- 4.5 (n=480), PROGRESS2 / 3 51.2
RESULT: stamina step v plain -> 57.0 / 54.8 / 52.7 PASS (bar 52-58)
RESULT: Heavy +1 58.0 PASS, Engine +2 56.5 PASS, Sharp +8 53.1 (N=20) / 52.3 (N=60) FAIL (bar 53-60)
RESULT: family pairs 47.3 / 49.2 / 54.5 PASS (bar 45-55); style-fit: Heavy over Sharp for iron 63.5

PROGRESS4 FAILED: Sharp hands v no family 52.3 at N=60 (53.1 at N=20; bar 53-60)
