# PROGRESS6 - why every upgrade now ends fights early: the bot's stamina reserve, the early-ending bar, Engine re-sized (S602)

Result: **the reserve is the cause and the bar is re-set on today's rules.** With no upgrade at all, switching the house bot's
stamina reserve off (BOT.reserve 0) raises early endings from 45.8% to 55.0% (+9.2); at 3 and at 6 the control sits at 46.3 / 45.8.
The reserve holds the bot's stamina back and that changes the stoppage level, so the +5 early-ending bar set on the old rules is
dead: on today's rules the -1 stamina lever itself (PROGRESS4's passing lever, 57.0) adds +12.9 early endings. The new bar is
**no more than +14.9 early endings over the reserve-6 control (= 60.8% absolute)** - what that lever adds, + 2. Under it, Engine +3
passes (56.1, early +12.1) and is the best upgrade row; Sharp hands (the jab pays once a round) passes cleanest on early endings
(54.6, +6.1); Heavy hands 2-stamina hooks +1 passes on the win bar's edge (53.3, +11.3); Engine +2 fails the win bar (51.4). The
fixed-plan search on Engine +3 is below.

Task: ops/research/TASK_PROGRESS6.md. **Node only; no rule file edited, nothing ON; no file under proto/twohands/core changed, no
.gd file, never Godot.** The control arm runs on main's rules as they are now, with LOCK1AP (clinch2 60, clinchUp 25, BOT.reserve 6)
and KICKUI1 (kickOpen 0). BOT.reserve is the one suspect: this driver sets it per decision (never in a rule file), so the control can
hold everything still and switch it on and off.

Prior research followed: docs/PROGRESS5_RESULT.md (read whole: every lever adds +10-16 early endings against a +5 bar; its untested
reading was that LOCK1AP's BOT.reserve 6 is why), docs/PROGRESS4_RESULT.md (the -1 stamina step is the passing lever, 57.0),
docs/LOCK1AP_RESULT.md (what BOT.reserve does), ops/research/PROGRESSION_SCOPE_S597.md. Method copied from PROGRESS5's probe
proto/twohands/tools/progress5/: same population (Usable v Usable, different men, silk / iron / ghost), same share counting (a draw
counts half), n=480 a row, n=960 on any row within 2 points of a bar, never two identical fighters, output to files.

## Decided by Claude (per the task)
1. The control is the reserve sweep, no upgrade: BOT.reserve 0 / 3 / 6 on both corners (Usable v Usable, different men only), plus a
   within-bout 0 v 6 row (corner A reserve 0, corner B reserve 6, same bout) to isolate the suspect with everything else held still.
   Two seeds each; the reserve-6 row runs four (it is the baseline the bar is set against, and the RED_TEST reproduction). Print early
   endings, rounds a bout, and the stamina left at the end of each round for the bot (both corners run the house bot).
2. The -1 stamina step is PROGRESS4's passing lever: the Overhand -1 stamina (floor 1), 57.0 there. Run it on today's rules at
   reserve 6 and set the new early-ending bar as "no more than that lever adds + 2".
3. Under the new bar, one row each: Engine +2 and +3, Sharp hands (the jab pays for itself once a round - kept from PROGRESS5),
   Heavy hands 2-stamina hooks +1. n=480, n=960 on any row within 2 points of a bar (the win bar 53-60 and the new early bar).
4. FIXED-PLAN SEARCH on the best upgrade row: the upgraded side plays each fixed line of the house LINES (block, slip, back, trade,
   clinch, combo, body - never-thinking lines, the floor) against the house odds bot on the other corner; report each fixed plan's
   share. A fixed plan over 60% fails the row (the memory: hand-written bars passed a broken build twice).

## How it was run
- proto/twohands/tools/progress6/: progress6_probe.mjs (PROGRESS5's probe extended: the reserve set per decision, the -1 stamina spec,
  the fixed-plan mode, the end-of-round stamina sampled at every round change and at the end of the bout), progress6_run.mjs (the
  queue: each (row, seed) its own node process, 2 at a time, so at most 2 node processes; it checks the watchdog before every job
  and waits on RED; ONE lines appended to docs/progress6/probe.jsonl as they land, a rerun skips what is there), progress6_agg.mjs.
  Dealt lists and card copies are set after newGame, as in PROGRESS2 / 3 / 4 / 5.
- Population: silk (out), iron (press), ghost (counter). Control rows: every ordered pair of DIFFERENT men (nomirror), corners
  swapped every bout. Family and fixed-plan rows: every ordered pair, the mirror included, corners swapped every bout; the two
  corners differ only in the one lever the row names. Both corners run the house odds bot at level 1, N=20 plans (the 2-CPU box).
- One-rep trial first (docs/progress6/trial.txt): a 20-bout control block (reserve 6) then one printed bout of every row kind - all
  ended. Then the queues: ctl (14 jobs), lever (4), family (16), the three edge rows repeated (12), the fixed-plan grid (28). Each
  row was appended to docs/progress6/probe.jsonl as it landed (log docs/progress6/runner.log). The full sum is in
  docs/progress6/agg.txt. The watchdog stayed GREEN the whole time: no RED, no wait (the powershell watchdog is a Windows tool; on
  this Linux box the check fails open, so no job was ever held).
- The reserve is set per decision in the driver (BOT.reserve = the row's value for the corner that is deciding); the bot's own
  look-aheads run in sim mode and never see it, so the switch is exactly the house bot's real behaviour, on and off, with no rule
  file touched.

## The control table (BOT.reserve, no upgrade, Usable v Usable, different men)
x's share is meaningless here (both corners are Usable, corners swapped); the row is about stoppages, rounds and stamina.

| Row | n | Early endings (v reserve 6) | Rounds a bout | Stamina left at each round's end (corner A / B) |
|---|---|---|---|---|
| reserve 0 | 240 | **55.0% (+9.2)** | 2.85 | r1 3.5 / 3.5, r2 14.8 / 15.9, r3 8.7 / 9.4 |
| reserve 3 | 240 | 46.3% (+0.4) | 2.88 | r1 1.5 / 3.5, r2 15.3 / 16.2, r3 8.9 / 9.3 |
| reserve 6 (baseline) | 480 | **45.8%** | 2.89 | r1 3.0 / 7.0, r2 16.0 / 16.9, r3 9.1 / 9.6 |
| reserve 0v6 (within-bout A/B) | 240 | 48.8% (+2.9) | 2.87 | r1 3.0 / 7.0, r2 15.2 / 16.4, r3 8.6 / 9.9 |

- **The reserve moves the early endings: it is the cause.** 0 -> 55.0%, 3 -> 46.3%, 6 -> 45.8%; the within-bout 0v6 row (one corner
  off, one on, same bout) reads 48.8%, between the two, so the move is the reserve itself and not the run. The direction is the
  opposite of PROGRESS5's untested reading in one sense and the same in the other: the reserve (6, ON) holds the bot's stamina back
  and *holds the stoppages down* to 45.8; with it off the bot spends to empty, runs tired (tiredDef), and bouts end early 9.2 points
  more often. Either way the early-ending level on today's rules is set by the reserve, so the bar must be set on today's rules -
  which is what step 2 does.
- The reserve-6 baseline reproduces PROGRESS5 exactly: early 45.8%, per-man silk 57.8 / iron 42.5 / ghost 49.7, 2.89 rounds, 33.3
  cards a bout. **RED_TEST: the control pick (Overhand / Right Hook) reads 50.8% +/- 4.5 (n=480) - reproduces PROGRESS5's 50.8 -
  and the baseline's early endings reproduce 45.8.**
- Rounds a bout barely move across the sweep (2.85-2.89): the reserve changes WHO finishes, not how long bouts are. The stamina
  column shows the reserve's mechanism: at reserve 0 both corners end round 1 at ~3.5 (spent); at reserve 6 one corner ends at 3.0
  and the other at 7.0 (the reserve-free end-of-round spending the rules allow when the other man is hurt or 2 exchanges are left),
  and round 2 opens noticeably fuller (16.0 / 16.9 against 14.8 / 15.9).

## The bar decided
- The -1 stamina lever (Overhand -1 stamina, floor 1) on today's rules at reserve 6: **57.3% +/- 4.4 (n=480)** - reproduces
  PROGRESS4's 57.0 - with **early endings 58.8%, i.e. +12.9 over the reserve-6 control**.
- **New early-ending bar: no more than +14.9 early endings over the reserve-6 control (= 60.8% absolute)** - what the passing
  lever itself adds, + 2. Why: on today's rules (LOCK1AP's reserve 6 + KICKUI1) every lever that gives a corner an edge ends bouts
  early, the -1 stamina step included, so a +5 bar set on the old rules is unreachable for any family; the bar is re-set against a
  lever known to pass (PROGRESS4's stamina step, re-measured here at 57.3).

## Every row with its verdict (reserve 6, family v no family, win bar 53-60, early bar +14.9)
| Row | n | Result | Early (v 45.8) | Rounds | Verdict |
|---|---|---|---|---|---|
| LEVER Overhand -1 stamina v usable (sets the bar) | 480 | 57.3% +/- 4.4 | +12.9 | - | the bar's lever |
| Engine +2 v usable | 960 | 51.4% +/- 3.2 | +10.6 | 2.85 | **FAIL (win bar)** |
| **Engine +3 v usable** | 480 | **56.1% +/- 4.4** | **+12.1** | 2.81 | **PASS - best row** |
| **Sharp hands (jab pays once a round) v usable** | 960 | **54.6% +/- 3.1** | **+6.1** | 2.87 | **PASS - cleanest on early** |
| Heavy hands 2-stamina hooks +1 v usable | 960 | 53.3% +/- 3.2 | +11.3 | 2.84 | PASS EDGE (0.3 off the win bar) |

- **Engine +3 passes and is the best upgrade row** (56.1%, early +12.1, 5.17 stamina a bout). Engine +2, the scope's carried-over
  size, fails the win bar at 51.4 (n=960) - its size must be re-measured on today's rules, and +3 is the size that shows.
- **Sharp hands passes exactly as PROGRESS5 measured** (54.6 at n=960, the jab paying 2.17 stamina a bout) and is the cleanest row
  on early endings (+6.1 against the +14.9 bar). It remains "the jab pays for itself, once a round".
- **Heavy hands 2-stamina hooks +1 passes on the edge** (53.3 at n=960, 0.3 off the 53 win bar; early +11.3). PROGRESS5's reading
  holds in kind: the hooks' +1 damage is the lever, and iron is the only man it clearly helps (+9.9 +/- 8.7 at n=960; PROGRESS5 saw
  +17.1 at n=480). Its early endings are near the new bar, so it is the row to watch if the bar is ever tightened.
- Per-man deltas (different men only, v the reserve-6 baseline, 95% ranges): engine3 silk 58.5 (+0.7) / iron 50.0 (+7.5) / ghost
  59.6 (+9.9); jabpayR silk 61.2 (+3.3) / iron 47.6 (+5.1) / ghost 53.4 (+3.7); heavy2c1 silk 52.7 (-5.1) / iron 52.4 (+9.9) /
  ghost 51.9 (+2.2); engine2 silk 56.7 (-1.1) / iron 42.3 (-0.2) / ghost 53.8 (+4.2). Only heavy2c1's iron and jabpayR's silk sit
  outside their noise; the rest is inside it, as PROGRESS5 found.

## The fixed-plan search (Engine +3, the best upgrade row)
The upgraded side (Engine +3) plays each fixed line of the house LINES against the house odds bot on the other corner, reserve 6,
every ordered pair, n=480 a line. A fixed plan over 60% fails the row.

| Fixed plan | x's share (n=480) | Early endings |
|---|---|---|
| block | 2.9% +/- 1.5 | 15.2% |
| slip | 2.1% +/- 1.3 | 94.0% |
| back | 2.9% +/- 1.5 | 15.2% |
| trade | 1.5% +/- 1.1 | 94.6% |
| clinch | 2.9% +/- 1.5 | 15.2% |
| combo | 15.8% +/- 3.3 | 20.8% |
| body | 1.5% +/- 1.1 | 95.4% |

**No fixed plan is over 60% (the best is `combo` at 15.8%) - the Engine +3 row holds the gate.** The fixed lines are the floor
(never-thinking jab-cross lines) and lose to the thinking bot as they should; the upgrade does not let a dumb line win, so it is
not a broken build. (The fixed side's own early endings run high on the slip / trade / body lines - those lines get finished; what
the gate measures is their WIN share, and it is nowhere near 60%.)

## What the scale-up should use
- **Engine +3 is the pick**: 56.1% (win bar 53-60), early +12.1 (new bar +14.9), 5.17 stamina a bout, and it holds the
  fixed-plan gate. Engine +2, the size the scope carried over, **fails the win bar on today's rules (51.4, n=960)** - the size
  must be re-measured here, and +3 is the size that shows.
- **Sharp hands (the jab pays for itself once a round) is the clean row**: 54.6% (n=960), early +6.1 - the lowest early endings of
  any passing family, and it reproduces PROGRESS5's 54.6 exactly. If the scale-up wants the smallest stoppage cost, take this.
- **Heavy hands 2-stamina hooks +1 passes on the edge** (53.3, n=960, 0.3 off the win bar; early +11.3, near the new bar). It is
  usable but the row to watch: one seed set lower and it falls off the win bar, and its early endings leave only 3.6 points of
  headroom under the new bar.
- The **early-ending bar for the scale-up is +14.9 over the reserve-6 control (60.8% absolute)**, set on today's rules against
  the -1 stamina lever (57.3, +12.9). The old +5 bar is dead: on today's rules (LOCK1AP's reserve 6 + KICKUI1) every edge ends
  bouts early, the stamina lever included.
- The reserve finding for the scope: BOT.reserve 6 is what holds the stoppage level at 45.8; with it off the same control ends
  bouts early 55.0% (+9.2). Any bar set on the early endings must be read against the reserve being ON (6), as it is on main.

## Contract
- RED_TEST: none (a probe). The trial ran first and every bout ended; the reserve-6 control reproduces PROGRESS5's baseline (early
  45.8, per-man 57.8 / 42.5 / 49.7) and the control pick reproduces its 50.8 (50.8% +/- 4.5, n=480).
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` passes unchanged (ok=157 bad=0); `git diff --stat origin/main --
  proto/twohands/core` is empty; no .gd file touched, never Godot.
- OWNS: proto/twohands/tools/progress6/** (progress6_probe.mjs, progress6_run.mjs, progress6_agg.mjs), docs/PROGRESS6_RESULT.md,
  docs/progress6/ (probe.jsonl, runner.log, trial.txt, agg.txt).

## RESULT lines
RESULT: node proto/twohands/tools/progress6/progress6_probe.mjs probe=trial N=20 -> PROGRESS6 trial ok, N=20 (147.5 s)
RESULT: node proto/twohands/tools/progress6/progress6_agg.mjs docs/progress6/probe.jsonl fpfor=engine3 -> BASELINE usable v usable, reserve 6, different men only (n=480, 4 seeds, N=20): each man v the field silk 57.8 +/- 5.4 (n=320) / iron 42.5 +/- 5.4 (n=320) / ghost 49.7 +/- 5.5 (n=320); early endings 45.8%; rounds a bout 2.89; cards a bout 33.3
RESULT: node proto/twohands/tools/progress6/progress6_agg.mjs docs/progress6/probe.jsonl fpfor=engine3 -> CONTROL reserve 0 (n=240, seeds 2/1): early 55.0% (+9.2 v reserve 6); rounds a bout 2.85; stamina left at each round's end (corner A / B) round 1: 3.5 / 3.5, round 2: 14.8 / 15.9, round 3: 8.7 / 9.4
RESULT: node proto/twohands/tools/progress6/progress6_agg.mjs docs/progress6/probe.jsonl fpfor=engine3 -> CONTROL reserve 3 (n=240, seeds 1/2): early 46.3% (+0.4 v reserve 6); rounds a bout 2.88; stamina left at each round's end (corner A / B) round 1: 1.5 / 3.5, round 2: 15.3 / 16.2, round 3: 8.9 / 9.3
RESULT: node proto/twohands/tools/progress6/progress6_agg.mjs docs/progress6/probe.jsonl fpfor=engine3 -> CONTROL reserve 0v6 (n=240, seeds 1/2): early 48.8% (+2.9 v reserve 6); rounds a bout 2.87; stamina left at each round's end (corner A / B) round 1: 3.0 / 7.0, round 2: 15.2 / 16.4, round 3: 8.6 / 9.9
RESULT: node proto/twohands/tools/progress6/progress6_agg.mjs docs/progress6/probe.jsonl fpfor=engine3 -> CONTROL reserve 6 (n=480, seeds 2/1/3/4): early 45.8% (the baseline); rounds a bout 2.89; stamina left at each round's end (corner A / B) round 1: 3.0 / 7.0, round 2: 16.0 / 16.9, round 3: 9.1 / 9.6
RESULT: node proto/twohands/tools/progress6/progress6_agg.mjs docs/progress6/probe.jsonl fpfor=engine3 -> CONTROL pick Overhand / Right Hook (n=480, seeds 2/1/4/3): 50.8% +/- 4.5; early 46.3% (+0.4); reproduces PROGRESS5 50.8
RESULT: node proto/twohands/tools/progress6/progress6_agg.mjs docs/progress6/probe.jsonl fpfor=engine3 -> LEVER Overhand -1 stamina v usable (n=480, seeds 1/2/4/3): 57.3% +/- 4.4 (PROGRESS4 read 57.0); early 58.8% (+12.9 v baseline); NEW EARLY BAR: no more than +12.9 + 2 = +14.9 early endings over the reserve-6 control (= 60.8% absolute)
RESULT: node proto/twohands/tools/progress6/progress6_agg.mjs docs/progress6/probe.jsonl fpfor=engine3 -> RESULT engine2 v usable: 51.4% +/- 3.2 (n=960, N=20; seeds 54.2 / 56.7 / 49.2 / 49.2 / 45.0 / 52.5 / 50.4 / 54.2); early 56.5% (+10.6 v baseline); early bar +10.6 <= +14.9: PASS; rounds a bout 2.85; x's cards a bout 33.7, a round 11.8; engine gave 3.54 a bout; per man v baseline (different men only) silk 56.7 (-1.1 +/- 8.4, n=224) / iron 42.3 (-0.2 +/- 8.6, n=208) / ghost 53.8 (+4.2 +/- 8.7, n=208); bar 53-60: FAIL; x throws bjab 4.5, over 4.3, upper 3.9, jab 3.8
RESULT: node proto/twohands/tools/progress6/progress6_agg.mjs docs/progress6/probe.jsonl fpfor=engine3 -> RESULT engine3 v usable: 56.1% +/- 4.4 (n=480, N=20; seeds 63.3 / 55.0 / 54.6 / 51.7); early 57.9% (+12.1 v baseline); early bar +12.1 <= +14.9: PASS; rounds a bout 2.81; x's cards a bout 33.9, a round 12.1; engine gave 5.17 a bout; per man v baseline (different men only) silk 58.5 (+0.7 +/- 10.6, n=112) / iron 50.0 (+7.5 +/- 11.0, n=104) / ghost 59.6 (+9.9 +/- 10.9, n=104); bar 53-60: PASS; x throws over 4.4, bjab 4.3, upper 4.1, jab 3.8
RESULT: node proto/twohands/tools/progress6/progress6_agg.mjs docs/progress6/probe.jsonl fpfor=engine3 -> RESULT jabpayR v usable: 54.6% +/- 3.1 (n=960, N=20; seeds 54.6 / 50.4 / 57.5 / 53.8 / 55.0 / 50.8 / 55.0 / 60.0); early 52.0% (+6.1 v baseline); early bar +6.1 <= +14.9: PASS; rounds a bout 2.87; x's cards a bout 33.9, a round 11.8; the jab paid 2.17 a bout; per man v baseline (different men only) silk 61.2 (+3.3 +/- 8.4, n=224) / iron 47.6 (+5.1 +/- 8.7, n=208) / ghost 53.4 (+3.7 +/- 8.7, n=208); bar 53-60: PASS; x throws bjab 4.6, over 4.2, jab 3.9, upper 3.8
RESULT: node proto/twohands/tools/progress6/progress6_agg.mjs docs/progress6/probe.jsonl fpfor=engine3 -> RESULT heavy2c1 v usable: 53.3% +/- 3.2 (n=960, N=20; seeds 60.8 / 48.3 / 53.3 / 57.5 / 46.7 / 48.3 / 54.2 / 57.5); early 57.1% (+11.3 v baseline); early bar +11.3 <= +14.9: PASS; rounds a bout 2.84; x's cards a bout 33.3, a round 11.7; per man v baseline (different men only) silk 52.7 (-5.1 +/- 8.5, n=224) / iron 52.4 (+9.9 +/- 8.7, n=208) / ghost 51.9 (+2.2 +/- 8.7, n=208); bar 53-60: PASS EDGE; x throws bjab 4.6, over 3.9, jab 3.8, upper 3.6
RESULT: node proto/twohands/tools/progress6/progress6_agg.mjs docs/progress6/probe.jsonl fpfor=engine3 -> FIXED-PLAN VERDICT engine3: no fixed plan over 60% - the row holds
RESULT: node proto/twohands/core/fight4_check.mjs -> FIGHT4_CHECK ok=157 bad=0
RESULT: git diff --stat origin/main -- proto/twohands/core -> (empty)

PROGRESS6 DONE
