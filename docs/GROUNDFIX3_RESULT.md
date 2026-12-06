# GROUNDFIX3 - the ground pose's roll memory: the premise is wrong, the difference is the instrument's carried placement (S602)

Task: ops/research/TASK_GROUNDFIX3.md, branch `ziva/groundfix3` off `origin/main` (215bea8b1), not merged. GDScript.
**Nothing in scripts/ changed.** Committed here: `tests/grapple_roll_memory_test.gd` (the task's RED test) and this page.
`project.godot`'s local change was left alone and is not in the commit.

## Verdict in plain words
- THE TAIL TEST REPRODUCES, EXACTLY: the authored butterfly sweep 1359 played whole reads **torso 13.2 cm** at its end; its
  last two keyframes (u 12.75-13) played **alone** read **4.0 cm**. That is the task's own red number, and the test prints
  `GF3_TAIL whole 13.2 alone 4.0`.
- **The cause is not GrapplePose's trunk memory.** `_mem`["unwind"] is **0.0 on every frame of 1359, both men** - the
  "turn past 180 deg" branch never runs. Censused over the ground families (50 sweep-titled, 44 roll-titled, 25
  triangle-titled moves): **0 crossings, max unwind 0.00 on all 119**. With `ik` off (the tool's pure arm) nothing else in
  `_mem` can move a joint either: a limb's roll turns about its own aim axis, so the elbow / knee / wrist stay on the data.
- **The difference is the two carried DISPLAY layers the tool leaves on.** `GrapplePlayer._push_display_shift` sets each
  man's `world_shift` from `GrappleDrawn.track`'s carried `{rel, lift}` (pushed hard on the first frames - the raw guard
  pose overlaps 3.9 cm - and then leaking at `REL_LEAK_S` = 3 s), and `GrappleLimbs` leaves a carried offset (up to 5 cm at
  the Head). The end of the roll is therefore drawn **9.2 cm away from where the pose puts the pair**.
- PROOF, both ways: with the placement off (`_place_on = false`) the whole roll's end reads **4.0 cm = the tail's 4.0**; with
  the placement AND the limbs off the two end poses are **identical (relative joint geometry differs by 0.0000 m)**. So the
  pose solver on main is ALREADY path-independent - the end pose is the pose. That is also the test's own CONTROL arm, and
  it passes on main.
- So item 2 ("FIX in GrapplePose.gd only") has nothing to fix, and no GrapplePose change can move these numbers: the 13.2
  is a whole-body translation carried by the player. Item 3's regressions are unchanged (no code changed) and are below.
- **Second finding, and the likely reason the authoring round cannot converge: the tool's numbers depend on the frame
  rate.** The placement's rate uses the real frame delta (`step_dt < 0` -> `get_process_delta_time()`), so the same authored
  file passes or fails by machine speed and load. pos_99 authored, parked limb, fixed fps: **1.7 cm at 30, 1.8 at 60, 2.7 at
  120, 5.2 at 240** (bar 2.0) - and 2.2 / 2.3 on two free-running headless runs. GROUNDFIX2's recorded 1.7 is the 30 fps
  number. With the placement off the same authored position reads **7.4 cm parked**: the clearance GROUNDFIX1/2 have been
  measuring is largely the placement pushing the bodies apart, not the authored keys.
- **What should happen instead**: it is an instrument task (pin the step to the game's 1/60, and decide whether the "pure"
  arm may carry display layers at all), not a pose task. Details and the exact one-line changes are at the end.

## The numbers
| what | measured | why it matters |
|---|---|---|
| test, tool flags (no `--fixed-fps`) | `GF3_TAIL whole 13.2 alone 4.0` -> FAIL (bar 1.0 cm) | the task's red, exactly |
| test, `run_tests.sh` (`--fixed-fps 60`) | `whole 9.1 alone 3.4` -> FAIL | the same test, a different frame rate (see the fps table) |
| test CONTROL, placement + limbs off | `whole end 4.0 alone end 4.0` -> ok | the pose is the pose |
| probe, 1359 whole, `noplace` | end 4.0 cm = the tail alone | the placement is the whole difference |
| probe, 1359 whole, `noplace nolimbs` | relative end pose differs by **0.0000 m** | the pose solver is path-independent on main |
| probe, 1359 `_mem`["unwind"] | **0.00 on every frame, both men** | the trunk memory never engages |
| census sweeps / rolls / triangles | 50 + 44 + 25 moves, **0 crossings**, pop 0.0 everywhere | the memory's branch is dead on the ground |
| probe, 1359 whole, placement on | rel (0.016, -0.093, -0.036), lift 0.126 at the end; the first frame already 0.11 | the carried shift, built at the move's start |

Where the 9.2 cm sits: at the end the two men's drawn skeletons are rigidly shifted by (-0.008, +0.121, +0.018) m (red) and
(+0.008, +0.028, -0.018) m (blue) against the tail's own draw - a 9.3 cm relative shift, and the torso-in-torso reading
tracks it 1:1 (9.2 cm).

## Item 2, item 3 - what I did and did not do
- Item 1 (RED test): DONE - `tests/grapple_roll_memory_test.gd`, red on main (13.2 v 4.0 with the tool's flags, 9.1 v 3.4
  under `run_tests.sh`), printing `GF3_TAIL whole <x> alone <y>` plus the CONTROL arm that shows the pose is fine. It is not
  in `tools/run_tests.sh`'s list, so it does not run nightly until a fix lands.
- Item 2 (the fix): NOT POSSIBLE IN GrapplePose.gd. Every candidate in the task's list (finish the unwind, reset `_mem`'s
  trunk at a move's end, cap the carried turn) edits a branch this move never takes. I changed nothing: adding a correction
  layer to a load-bearing file (GrapplePose is the belt match, the theatre and the browser) for no measurable effect is what
  CLAUDE.md item 8 forbids. `unwind` = 0 also means the S379 continuity the memory exists for is not what 1359 needs.
- Item 3 (regressions): measured, unchanged (nothing changed). 989 authored -> `PASS torso 0.0, parked 1.3, pop 0.0`;
  pos_99 authored -> `torso 0.0, parked 2.2-2.3` (FAIL) free-running but `1.8` (PASS) at `--fixed-fps 60` - the fps finding;
  the 13 GROUNDVIEW1 card recordings (the map's own, the tool's count arm): 1 of 13 pass, max pop **0.0 cm** -
  | card | torso cm | parked cm | card | torso cm | parked cm |
  |---|---|---|---|---|---|
  | 989 Shrimp escape | 0.0 | 8.3 forearmR | 816 X pass | 0.0 | 1.0 forearmR **PASS** |
  | 1197 C-cups | 0.0 | 14.4 forearmL | 695 Hip bump | 0.0 | 19.3 thighR |
  | 866 Turn away | 0.0 | 14.7 forearmR | 736 Sweep finish | 1.0 | 15.1 forearmR |
  | 860 Turn away, top | 0.0 | 12.4 forearmL | 1539 Fake pendulum | 0.0 | 16.3 shinR |
  | 990 To full guard | 0.0 | 11.4 footL | 718 Stand up | 0.0 | 18.2 footL |
  | 1717 Knee+hip | 0.0 | 12.0 forearmR | 1191 Break guard | 0.0 | 12.5 footL |
  | 1401 Stand up | 0.0 | 5.8 footL | | | |
  The pop bar holds everywhere (0.0 cm on all 13 cards and all 119 censused moves), as GROUNDVIEW1 found.

## Recommended next step (NOT done here - outside this task's OWNS, and it changes every ground number)
One scoped task on the instrument, in this order, each step measured:
1. `tools/groundview1_film.gd` `_setup`: `gv_player.set("step_dt", 1.0 / FPS)` - pin the placement to the game's own step
   (the game arm already does this: `grapple_orbit.gd` sets `player.step_dt` for `game=1`). This alone makes every ground
   number reproducible; it also means GROUNDFIX1/2's recorded numbers must be re-read.
2. Decide, with the operator, whether the "pure" arm may carry display layers: its own doc says "the data on our two MEN, no
   correction layer", but `_place_on` and `_limbs_on` are on. With both off, 1359's end reads 4.0 cm whole v 4.0 alone and
   pos_99 reads 7.4 cm parked (the authored keys' own clearance).
3. Re-measure GROUNDVIEW1's 195 (the numbers move) and re-run the authoring loop (`tool/groundfix1_author.py`) - only then is
   the "two thirds of the 182 cannot be cleaned" re-projection a statement about the data.
4. If the game's own look should change too (the pair drawn 9 cm off at the end of a roll, easing back over ~3 s), that is a
   separate decision about `GrappleDrawn.track`'s carried `rel` (`REL_LEAK_S`) - the belt match, the browser and the theatre
   all read it, so it needs their own regression, never a silent edit.

METHOD line to quote in the next session (for NEXT_SESSION_PROMPT.md, which this task may not edit): **"Ground truth work
measures the DATA, not the drawn pair: GrapplePlayer's carried placement (`_place`) and GrappleLimbs are on inside the tool's
'pure' arm, they are frame-rate dependent, and they decide the numbers - fix the instrument before authoring another key."**

## How to make it again
    TESTS="grapple_roll_memory_test" JOBS=1 sh tools/run_tests.sh                 # the RED test (9.1 v 3.4 at fixed 60 fps)
    python ops/Tools/godot_slot.py run --who groundfix3 -- <godot.exe> --headless --audio-driver Dummy \
        --script res://tests/grapple_roll_memory_test.gd                          # the tool's own flags: 13.2 v 4.0
    (the controls: a probe that plays the authored 1359 with `gv_player.set("_place_on"/"_limbs_on", false)`, and a census
     that plays each move with `reset_layers()` and prints `_mem`["unwind"] per frame; both were temporary, deleted)
    python ops/Tools/godot_slot.py run --who groundfix3 -- <godot.exe> --headless --path . --audio-driver Dummy \
        --fixed-fps <30|60|120|240> --script res://tools/groundfix1_check.gd -- id=99 \
        authored=res://assets/grapplemap/authored/pos_99.json nofilm=1            # the fps table

RESULT: tests/grapple_roll_memory_test.gd (tool flags) -> GF3_TAIL whole 13.2 alone 4.0, FAIL (bar 1.0 cm), pop 0.9 cm ok
RESULT: tests/grapple_roll_memory_test.gd (run_tests.sh, --fixed-fps 60) -> GF3_TAIL whole 9.1 alone 3.4, FAIL, pop 1.7 cm ok
RESULT: tests/grapple_roll_memory_test.gd CONTROL (placement+limbs off) -> whole end 4.0 = alone end 4.0, ok
RESULT: probe 1359 whole, `noplace` -> end 4.0 cm (the tail's own 4.0); `noplace nolimbs` -> the two end poses differ 0.0000 m
RESULT: probe 1359 `_mem`["unwind"] -> 0.00 on every frame, both men; census sweeps 50 / rolls 44 / triangles 25 -> 0 crossings
RESULT: tools/groundfix1_check.gd id=989 authored -> PASS 989 torso 0.0 cm, parked 1.3 cm, pop 0.0 cm
RESULT: tools/groundfix1_check.gd id=99 authored pos_99 -> parked 1.7 / 1.8 / 2.7 / 5.2 cm at fixed 30 / 60 / 120 / 240 fps; 2.2 / 2.3 free-running; 7.4 cm with `noplace`
RESULT: tools/groundview1_film.gd count (the 13 card recordings) -> GV_COUNT passed 1 of 13, max pop 0.0 cm
RESULT: tests/bjj_match_test.gd -> PASS; tests/bjj_mat_test.gd -> PASS; tests/file_limits_test.gd -> PASS

GROUNDFIX3 FAILED: the fix has nothing to fix in GrapplePose.gd - the trunk memory never engages on 1359 (unwind 0.00 on
every frame) or on the 119 censused ground moves, and with the tool's two carried display layers off the whole roll's end
pose is identical to the tail's alone (0.0000 m). The 13.2 v 4.0 is the carried whole-body placement (GrappleDrawn.track's
`{rel, lift}`) plus GrappleLimbs, whose rate also depends on the frame rate; both are outside this task's OWNS, and moving
them changes every ground number, so they need the scoped instrument task above.
