# GROUNDFIX4 - the ground instrument fixed, and what the ground numbers really are (S602; branch `ziva/groundfix4`)

Task: ops/research/TASK_GROUNDFIX4.md, off `ziva/groundfix3` (it carries the red test), not merged. Committed in three
steps (e6bdc93af the tools, 133291753 the test, then this page). `scripts/grapple/` untouched, `assets/grapplemap/graph.json`
untouched, `project.godot`'s local change left alone.

**METHOD (quoted, from GROUNDFIX3):** *"Ground truth work measures the DATA, not the drawn pair: GrapplePlayer's carried
placement (`_place`) and GrappleLimbs are on inside the tool's 'pure' arm, they are frame-rate dependent, and they decide the
numbers - fix the instrument before authoring another key."* Claude's decision, now built: the PURE arm measures the data
with BOTH display layers OFF; the GAME arm keeps them, with the step pinned.

## Verdict in plain words
- **The instrument is fixed and the tail test is GREEN.** Whole 1359 and its last keyframes alone now both read **4.0 cm**
  at the end (bar 1.0), and the file's numbers are **byte-identical at `--fixed-fps` 30 / 60 / 120** - the ground numbers no
  longer depend on the machine's speed. The test now also guards the defect directly: the drawn pair (layers on) must read
  the same number at a 4x frame delta; on the old unpinned arm the same play read **12.4 v 6.4 cm**.
- **The scope of the job is bigger than GROUNDFIX1/2 reported, and their passes were the instrument.** On the true arm
  GROUNDVIEW1's **195 → 9 pass** (the drawn arm, step pinned, reads 12; the recorded 13 was a machine-speed artifact). The
  moves declared clean are not clean in the data: **989 authored 6.3 cm parked** (was "PASS 1.2"), **pos_99 7.4** ("PASS
  1.7"), **pos_376 14.7** ("3.4"), **1359 15.1** ("2.8"). The old numbers were the placement pushing the two men apart.
- **What survives from GROUNDFIX1/2:** the *diagnosis* of the recordings (thinner than our men, a limb inside the other in
  most moves - now 186 of 195, median parked 11.9 cm), the pop bar (0 of 195 fails, 195 of 195 pass), the joins and the
  authoring *tool*; and GROUNDFIX3's tail finding (the end pose is the pose - now a passing test). What does NOT survive:
  every *pass* number, the clock/yield table, and "two thirds cannot be cleaned until the pose is fixed" - the pose was
  never the blocker, the instrument was.
- **The game is untouched and its look is unchanged**: the game arm (grapple_orbit `game=1`) keeps both layers. The sweep's
  end, the operator's original "13 cm inside", is **clean in the data (4.0 cm = the pose)**; the ~9 cm the game draws there
  is the placement's carried shift, which stays a separate, game-side question.
- One measured data-authoring yield now exists: GROUNDFIX1's pass on 989 moved the *data* **10.8 → 6.3 cm parked** (4.5 cm
  in one pass, still 4.3 cm over the bar). Everything in the re-projection below is built from numbers like that one.

## Step 1-2, what changed (OWNS: tools/groundview1_film.gd, tools/groundfix1_check.gd, the test)
- `groundview1_film._setup`: `_place_on = false`, `_limbs_on = false` (the carried whole-body placement and GrappleLimbs are
  display layers, not the data) and the player's step pinned to `GAME_STEP_S = 1/60`; the poses keep `1/FPS` (the sampling
  grid = the game's own elapsed time per measured frame, so the pose memory advances as it does in the game). New `_fresh()`
  - `reset_layers()` + an emptied `_mem` - at every recording's own start (the count arm per move, the chain/card arm per
  card, `groundfix1_check` per recording), so a move is measured alone and the count cannot depend on the id order.
- First line of every run prints the arm and the step:
  `GV_ARM pure place=OFF limbs=OFF step=0.01667 pose_step=0.03333 contacts=OFF` (also in `GF_INFO`'s `arm` field).
- `tests/grapple_roll_memory_test.gd`: green on the pure arm; asserts the arm itself (no display layer, step pinned), the
  tail test (whole v alone <= 1 cm), the pop bar, and the frame-time guard on the drawn pair. Prints `GF3_TAIL` + a
  `GF4_JSON` line that is identical across 30/60/120 fps. **Where it runs:** the ground work's own gate, named in the test's
  header and in `tools/groundfix1_check.gd`'s header - `TESTS="grapple_roll_memory_test bjj_match_test bjj_mat_test
  file_limits_test" JOBS=1 sh tools/run_tests.sh`. It is deliberately NOT added to `tools/run_tests.sh`'s default (nightly)
  list: a test in that list is a promise the area is settled, and the ground area is mid-rework (the main session's call).
- The GAME arm is not mine to change: `grapple_orbit.gd` pins its own step to `1/FPS` = **1/30** (its sampling grid), not
  1/60. One line there if the two arms should share one number; its numbers (the pair as drawn) are unchanged by this task.
- `tools/groundfix1_film.gd` (the before/after film of ONE recording) extends `groundview1_film`, so it inherits the pure arm
  and films the DATA now - its films change accordingly. It is not in this task's OWNS, so it was not edited; the one-line
  note in its header (if the main session wants one) would be "the arm is groundview1_film's pure arm".

## Step 3 - the re-measure
GROUNDVIEW1's id set regenerated exactly (tags single_leg_takedown / double_leg_takedown / sprawl / throw / trip / stand_up /
bridge, or the title containing escape / sweep -> **195**, rows matching the doc's 21 / 20 / 4 / 15 / 9 / 25 / 8 / 56 / 50).

| the 195, same ids | pass every bar | torso <= 3 cm | parked <= 2 cm | pop <= 3 cm | median parked |
|---|---|---|---|---|---|
| GROUNDVIEW1 recorded (old arm, machine step) | 13 | 129 | 13 | 195 | 12.9 cm |
| drawn arm, step pinned (the old instrument, made reproducible) | 12 | 135 | 12 | 195 | 10.4 cm |
| **PURE arm (after - the data)** | **9** | **85** | **9** | 195 | **11.9 cm** |

By family, pure: single 21 -> 1 pass, double 20 -> 3, sprawl 4 -> 0, throw 15 -> 0, trip 9 -> 0, stand-up 25 -> 5,
bridge 8 -> 0, escape 56 -> 0, sweep 50 -> 0. The 9 that pass are stand-ups and double-leg drill work (825, 939, 940,
1049, 1579, 1737, 1738, 1745, 1899; the worst parked among them 1.4 cm). Four moves passed ONLY because of the placement
(parked cm, drawn -> pure: 632 1.6 -> 10.6, 937 0.0 -> 5.8, 1141 1.3 -> 7.1, 1615 0.3 -> 7.0); one passes pure and not
drawn (1737: 1.4 -> 2.4 cm).
The same 195 in REVERSE order read the same 9 passes with 0 of 195 rows differing (the order-independence the `_fresh()` buys).

| the 9 cards (GROUNDVIEW1's own table) | before torso / parked | after, pure torso / parked |
|---|---|---|
| 989 Shrimp escape | 0.0 / 5.3 | 0.7 / 9.3 |
| 1197 C-cups | 0.0 / 15.6 | 0.7 / 14.7 |
| 866+860 Turn away | 0.0 / 11.5 | 8.0 / 12.0 |
| 990 To full guard | 0.0 / 16.7 | 0.0 / 7.9 |
| 1717 Knee+hip | 0.0 / 10.4 | 0.0 / 14.5 |
| 1401+816 Stand up / x pass | 0.0 / 6.5 | 0.0 / 11.9 |
| 695+736 Hip bump / sweep finish | 0.0 / 17.2 | 12.5 / 14.4 |
| 1539 Fake pendulum | 0.0 / 17.1 | 2.3 / 15.1 |
| 718+1191 Stand up / break guard | 0.0 / 16.7 | 0.0 / 8.2 |
All 9 cards are over the bars before and after (the cards' verdict is unchanged). The numbers move both ways, and a card
whose PURE number sits below its old DRAWN number is genuinely better in the data - the drawn arm only ever pushed the two
bodies apart, so it can never read deeper than the data: 990 (7.9 v 16.7), 718+1191 (8.2 v 16.7). Worse in the data:
1401+816 (11.9 v 6.5), 866+860 (12.0 v 11.5), 695+736 (14.4 v 17.2, and its torso 12.5 v 0.0).

| the authored pieces | GROUNDFIX1/2's claim (drawn arm) | after, pure | the map's own, pure |
|---|---|---|---|
| 989 shrimp escape (GROUNDFIX1) | PASS torso 0.0 / parked 1.2 | FAIL 0.7 / **6.3** (forearmR 0.60s) | 0.7 / 10.8 |
| position 99 side control (GROUNDFIX2) | PASS 0.0 / 1.7 | FAIL 0.7 / **7.4** (upperarmL 0.00s) | 0.7 / 8.7 |
| position 376 closed guard (GROUNDFIX2) | FAIL 1.6 / 3.4 | FAIL 8.2 / **14.7** | 7.8 / 13.0 |
| 1359 butterfly sweep (GROUNDFIX2) | FAIL 13.2 / 2.8 (end 13.2) | FAIL 11.6 / **15.1** (end **4.0** = the pose) | 13.3 / 15.1 |

So the authoring so far moved the *data* by a few cm at best (**989 -4.5 cm**, 99 -1.3, 1359's torso -1.7, its end to the
pose), left 989's/99's passes behind (they were the placement's), and made **376 worse** (13.0 -> 14.7). No authored piece
is clean in the data: the bar is 2 cm parked and the best is 6.3.

The frame-time evidence (why the old numbers were not reproducible): pos_99 authored, parked limb, on the OLD arm, fixed fps
30 / 60 / 120 / 240 -> **1.7 / 1.8 / 2.7 / 5.2 cm** (bar 2.0), and 2.2-2.3 cm free-running on two runs - the same file
passing or failing by machine speed. With the fix the same readings are identical at every rate: 989 authored reads
0.7 / 6.3 / 0.0 cm (torso / parked / pop) at fixed 30, 60, 120 **and** 240 fps, 1359 authored 11.6 / 15.1 / 0.8 cm at 240
(the same as at the default), and the test's guard holds the drawn pair's end at 9.1 v 9.1 cm across a 4x frame delta.

## Step 4 - the re-projection (GROUNDFIX2's depth bands, from the true numbers)
| failing moves by parked depth | GROUNDVIEW1 recorded | drawn, pinned | **pure (after)** |
|---|---|---|---|
| <= 5 cm | 5 | 30 | 5 |
| 5-10 cm | 43 | 51 | 54 |
| 10-15 cm | 63 | 69 | 80 |
| > 15 cm | 71 | 33 | 47 |
| failing total | 182 | 183 | **186** |

- The 182 -> **186 failing** (the parked bar fails on 186 of 195; the torso bar on 110 of 195; the pop bar on none).
- GROUNDFIX2's bands (<= 10: 48, 10-15: 63, > 15: 71) become **<= 10: 59, 10-15: 80, > 15: 47**.
- **The clock/yield table is void.** It was measured against the drawn arm, so "the easy move passed in ONE pass, 7 min"
  is not true (989 is 6.3 cm parked, 3x the bar); "the hard move ~8 min a try, not met" is still true (1359 15.1). The one
  honest yield number is 989's single pass on the data: **-4.5 cm parked** in one authoring round - so the authoring loop
  must be re-timed on the pure arm, and 989 (6.3) is the best candidate, about 3 passes of that kind from the bar.
- Re-projection in one line: with the instrument fixed, the job is **186 moves whose worst limb sits a median 11.9 cm
  inside the other** (80 of them 10-15 cm, 47 over 15), and the per-pass yield on the data is now measurable and small; the
  next session should time ONE pass of 989 on the pure arm before any hours are promised, and 376 needs a different lever
  (its authored pass moved it the wrong way).
- The pose work is NOT needed for any of this (GROUNDFIX3: the trunk memory never engages; the pose solver is already
  path-independent - the tail test proves it on every run now).

## Look at / how to make it again
    # the tail test (green), and at three frame rates - the GF4_JSON line is identical
    TESTS="grapple_roll_memory_test bjj_match_test bjj_mat_test file_limits_test" JOBS=1 sh tools/run_tests.sh
    python ops/Tools/godot_slot.py run --who groundfix4 -- <godot.exe> --headless --audio-driver Dummy --fixed-fps 60 \
        --script res://tests/grapple_roll_memory_test.gd
    # the 195 (the ids regenerate as: tags single_leg_takedown/double_leg_takedown/sprawl/throw/trip/stand_up/bridge or the
    # title containing escape/sweep), the cards, and one authored piece on the pure arm
    ... --headless --path . --audio-driver Dummy --script res://tools/groundview1_film.gd -- nofilm=1 count=@<ids file>
    ... --headless --path . --audio-driver Dummy --script res://tools/groundview1_film.gd -- nofilm=1 cards=989,1197,866+860,990,1717,1401+816,695+736,1539,718+1191
    ... --headless --path . --audio-driver Dummy --script res://tools/groundfix1_check.gd -- id=1359 authored=res://assets/grapplemap/authored/1359.json nofilm=1
    # the old arm for comparison: the layers back on (a probe did it: `_place_on`/`_limbs_on` true) and `step_dt` = -1

## Clock (machine time, this session)
| part | minutes |
|---|---|
| reading GROUNDFIX3's findings, the two tools, the test; the arm/step/`_fresh()` edits | ~12 (mine) |
| the 195 id list regenerated (3 probe runs) | 1 |
| the 195 count, pure / drawn-pinned / reversed | 2:36 / 2:36 / 2:36 |
| the 9 cards, 989 / 99 / 376 / 1359 authored + raw in the pure arm | ~3 |
| the test at 30 / 60 / 120 + `time_scale` guard runs, the old-arm control | ~2 |
| the regression (4 tests) | 1 |

RESULT: tools/groundview1_film.gd -> `GV_ARM pure place=OFF limbs=OFF step=0.01667 pose_step=0.03333 contacts=OFF` on every run
RESULT: tests/grapple_roll_memory_test.gd -> `GF3_TAIL whole 4.0 alone 4.0`, 4 checks ok, `GROUNDFIX4 failures=0` (identical `GF4_JSON` at --fixed-fps 30 / 60 / 120)
RESULT: tests/grapple_roll_memory_test.gd frame-time guard -> the drawn pair's end 9.1 cm at time_scale 1.0 and 9.1 at 4.0 (bar 0.1)
RESULT: the old arm (unpinned step, layers on), same play -> end 12.4 cm at time_scale 1.0 v 6.4 cm at 4.0 (the guard would have been red on main)
RESULT: tools/groundview1_film.gd count (GROUNDVIEW1's 195, pure) -> GV_COUNT passed 9 of 195 (drawn arm, step pinned: 12; recorded: 13); reversed ids: the same 9, 0 of 195 rows differ
RESULT: tools/groundview1_film.gd count by family, pure -> single 1/21, double 3/20, sprawl 0/4, throw 0/15, trip 0/9, stand-up 5/25, bridge 0/8, escape 0/56, sweep 0/50; median parked 11.9 cm
RESULT: tools/groundview1_film.gd cards (the 9, pure) -> all 9 over the bars, parked 7.9-15.1 cm, pop 0.0 cm, 0 frames out
RESULT: tools/groundfix1_check.gd (pure) -> 989 authored FAIL torso 0.7 / parked 6.3 (was PASS 0.0 / 1.2); pos_99 authored FAIL 0.7 / 7.4 (was PASS 1.7); pos_376 authored FAIL 8.2 / 14.7 (was 1.6 / 3.4); 1359 authored FAIL 11.6 / 15.1, end 4.0 (was 13.2 / 2.8)
RESULT: tools/groundfix1_check.gd (pure, the map's own copies) -> 989 10.8, 99 8.7, 376 13.0, 1359 15.1 cm parked
RESULT: tools/groundfix1_check.gd (pure) frame-rate independence -> 989 authored 0.7 / 6.3 / 0.0 cm (torso / parked / pop) at fixed 30, 60, 120 and 240 fps; 1359 authored 11.6 / 15.1 / 0.8 at 240
RESULT: tests/bjj_match_test.gd / bjj_mat_test.gd / file_limits_test.gd -> PASS / PASS / PASS

GROUNDFIX4 DONE
