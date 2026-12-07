# PRACTICE1 - the practice room: direct control like an action game, plus the animation test tools (S604)

Task: ops/research/TASK_PRACTICE1.md. Branch `practice1` (worktree E:/FightCamp/wt/practice1), pushed, NOT merged.
His words: "would it be possible to have direct control like in action games" -> "Yes, brief it". Scope kept: the card fight
stays the game's fight (Q-390 "Keep the card fight: no real-time action control"), the real-time mix stays parked - this is a
practice / animation room beside the game: TITLE > FREE PLAY now opens it (one line in scripts/ui/TitleScreen.gd, outside
the brief's OWNS list: FREEPLAY1 put the entry there and the brief says FREE PLAY "grows into it"). The bag room still opens
with no spec (freeplay_test, the walk tools and RINGMOVE1's scripts use it unchanged).

## What he gets (keys)
| key | what | pad |
|---|---|---|
| W A S D | step in / out / left / right round the dummy; two keys = a diagonal | left stick |
| SHIFT | quick step | left stick click |
| J K U I O | jab, cross, lead hook, rear hook, uppercut | X Y LB RB B |
| P | the overhand lifted from film (OVERHAND5 wcb2; needs E:/FightCamp/packs on the PC) | LT |
| L, S + punch | to the body | A |
| Q E C R | slip left, slip right, duck, pull back | d-pad |
| SPACE | guard | RT |
| F1 F2 F3 | the dummy jabs (slow) / moves / covers | - |
| right mouse held + move | turn the camera round the pair (and lift it) | right stick |
| V | the game's own ring camera (RingCamera.broadcast) and back | right stick click |
| T | the TAKES panel | Guide |
| H, ESC | key card; back (ESC closes the panel first) | Back, Start |

## A. Direct control - each measured against its number
**1. Movement: feet planted, no slide.** Bar (RINGMOVE1): <= 12 mm a step on BOTH bodies.
tests/practice1_test.gd walks 8 directions round the mark (each held 2 s, about 3 steps, from the same place in the middle of
the ring), on mh_boxer_11 (the body the step takes were keyed on) and mh_boxer_03 (RINGMOVE1's second body), RINGMOVE1's rule
(a ball is planted when within 1 cm of its lowest for 3 frames; a step's slide = its worse ball's floor travel while planted).

| | steps | median | p95 | worst | over 12 mm |
|---|---|---|---|---|---|
| main's FREE PLAY, mh_boxer_11 | 32 | 19.1 mm | 92.5 | 92.5 | 19 |
| main's FREE PLAY, mh_boxer_03 | 32 | 26.5 mm | 100.5 | 100.5 | 32 |
| **practice room, mh_boxer_11** | 32 | **0.2 mm** | **8.4** | **9.5** | **0** |
| **practice room, mh_boxer_03** | 32 | **2.2 mm** | **3.0** | **3.2** | **0** |

What it took (scripts/freeplay/FreeFeet.gd, FreeBoxer.gd; nothing in scripts/fight3d, no pose layer):
- **The brief's named cause, the leg scale, measured and ruled out.** The hip path IS now played at the body's leg length
  (leg_scale: (hips rest - foot rest) / mh_boxer_11's 0.8613 m; mh_boxer_03 = 1.08 - it is the LONGER-legged body, not the
  smaller). But a sweep on mh_boxer_03's straight steps (no turn, mark 60 m away) gave median 24.9 / 16.0 / 15.1 / 23.1 /
  35.9 / 47.9 / 68.8 mm at scale 0.92 / 1.00 / 1.08 / 1.16 / 1.24 / 1.32 / 1.45: no scale holds the feet. A frame trace
  found why: on mh_boxer_03 the planted ball drifts 0.5-3 mm EVERY frame, in the wait too (13 mm a second with no travel at
  all) - the take's pose on a body of other proportions moves the foot under the hips. So:
- **The body is placed by its planted ball.** Each DRAWN frame (Skeleton3D.skeleton_updated, after the kept layers ran), the
  floor travel of every ball that was down last frame and is down now is taken off the body (one down: it does not move;
  both down: their mean). Frame to frame only, so a landing or lifting foot never makes the body jump. The pose is untouched;
  this is where the mover puts the body, the way an action game takes its root motion from the planted foot.
- **The turn is a pivot.** face_bag's spin about the root with both feet down (RINGMOVE1's first cause) is gone: the turn is
  taken only with one ball down, about that ball; never with both down; about the root only with both up. It is decided on
  the drawn pose (deciding it before the layers ran turned the body with a foot that was down once drawn: 17 mm frames).
  With both feet down and the mark 15 deg off, he takes a side step (the turn rides its single-support phase).
- **No step into the other man or through the ropes.** A step in that would bring him nearer his mark than its keep distance + 3 cm (0.65 m from a man, 0.45 m from the bag), or any step
  that would leave the ropes, is not taken (the keep-apart and rope clamps used to drag the planted feet 40-90 mm a frame).
- **Diagonals.** in + left and out + right lead with the same foot: their takes are mixed half and half track by track
  (st_fl_g, st_br_g). in + right and out + left lead with different feet (a mix would shuffle both), so they alternate the two
  straight steps. Every diagonal moves on both axes (test: 4 of 4 on each body; main 0 of 4).

**2. Punches.** Bar: jab key-to-contact <= 0.30 s. Main 0.567 s; **now 0.267 s** (the take entered nearer its contact and played
1.25x up to the contact, then as bought; the rest: cross 0.30, hooks 0.32 / 0.36, uppercut 0.34, overhand 0.40 s).
A press during a punch before its contact is kept and thrown after it (jab-cross-hook chains: test `["fp_jab", "fp_cross",
"fp_lead_hook"]`); a held key's repeats keep ONE press (six presses in six frames -> 2 thrown); a step key cannot cut a punch
(the cross reached its contact with W held); slip / duck / pull back play pro_left_dodge / pro_right_dodge / pro_left_weave /
pro_back_dodge, also never cut by a step.

**3. The dummy** (scripts/freeplay/PracticeDummy.gd, FreeTarget.gd): our second man on the same mover, the player's own sex
(women never fight men: Lucy (mh_boxer_11) spars mh_boxer_10, a man spars mh_boxer_03). His body is the target: head ball,
trunk capsule from the bones, zone by height. Head / body reaction per punch (pro_hit_by_*), three landed inside 2 s rock him
(the combo reaction, its own travel), F3 = every punch meets his guard (BLOCKED), F2 = slow steps keeping 1.0-1.6 m, F1 = a
slow jab (his take at 0.6x, 0.83 s to the touch) every 2.2 s from his range. Control arm in the test: standing, 3 of his jabs
land; slipping at his touch, 0 land and 2 are slipped.

**4. Camera.** The follow lens turns round the pair with the right mouse button / right stick (test: 160 px turned it 2.46 m)
and keeps where he leaves it; V gives the game's own ring lens (RingCamera.broadcast; FixedCam is on, shot "fixed") and back.

## B. The animation tools (T)
scripts/freeplay/FreeTakesPanel.gd + FreeTakes.gd: 330 takes listed on this PC - the game's library (273) and 57 we own
outside the repo, loaded only when picked the way the game loads a baked take (FightClips._add_baked): ActorCore
(E:/FightCamp/packs/actorcore/baked), every Cartwheel lift (E:/FightCamp/packs/cartwheel/**), the Animo answers the picture runs
were made from (E:/FightCamp/wt_tmp/animo_baked) and the picture holds (assets/anim/baked/holds). Find box, ON BOXER / ON DUMMY
/ ON BOTH, play / pause (ENTER), loop, speed 0.1x-1x (slider, [ ]), a frame back / on (, .), the name + frame / frames + seconds
shown. Test: pro_right_cross at 0.10x; 3 frames on = 0.100 s; on the dummy; an ActorCore take on both; closing gives them back.
On another PC (no packs) the list is the game's takes only.

## C. The film (opened by me)
scripts/freeplay/PracticeFilm.gd, one run a lens, 41.8 s, --fixed-fps 30, the hidden desktop through godot_slot:
moving in 8 directions round her, walk in, jab-cross-hook (all 3 landed, she is rocked), her slow jab slipped twice, the
lifted overhand (landed), then her cover (jab and cross BLOCKED). Both runs print the same events.
- Films (not in git): E:/FightCamp/Lean/ops/previews/s604_practice1/practice1_side.mp4 and practice1_follow.mp4.
- Sheets (a tile every 0.5 s): docs/practice1/sheet_side_a.jpg (0-21 s), sheet_side_b.jpg (21-42 s), sheet_follow_a/b.jpg;
  docs/practice1/dense_feet_side.jpg (the feet every 3 frames while moving).
What I saw: both women whole in almost every tile (in the side film's 11-17 s stretch she is cut at the left edge in a few); the combo, the reactions, the slips and the cover read; the follow lens keeps them
in frame. Weak: the fixed side lens is placed again (a cut) only when someone walks within 1.7 m of it, and in one stretch
(about 11-17 s) she stands about 2 m from it, large on the left edge. At sheet size the feet cannot be judged for millimetres;
the slide numbers above are the measure, and the dense strip shows no visible skate. The dummy is small next to the boxer
in the follow lens (the lens frames the boxer). **His playtest is the gate** (export: `sh tools/export.sh`, main session).

## Decided by me (no one to ask)
- Fix the slide by placing the body on its planted ball, not by more takes or a pose layer: the scale cause was measured
  wrong, and a per-body re-key of every take is out of this task. RINGMOVE1's turning-step takes are still the better
  answer for the LOOK of a turn (now a pivot on the planted ball inside a side step).
- The title's FREE PLAY opens the practice room (one line outside OWNS).
- The dummy's sex follows the player's body file (assets/models/metahuman/<body>.json "sex").
- The PC went RED (memory 96%, the owner's game running) late in the run: one Godot job at a time throughout; the slot queue held
  the last render until a slot freed.

## Files
scripts/freeplay/: FreeFeet.gd (new: leg scale, planted balls, anchor, pivot, diagonal mix), FreeTarget.gd (new: a body as the
mark), PracticeDummy.gd (new), FreeLens.gd (new: follow turn, ring lens, fixed side lens), FreeTakes.gd + FreeTakesPanel.gd
(new: the takes panel), PracticeFilm.gd (new: the film), FreeBoxer.gd / FreeRing.gd / FreePlay.gd / FreeHud.gd / FreeKeys.gd
(changed). tests/practice1_test.gd (new). scripts/ui/TitleScreen.gd (one line). Every script under 500 lines (FreeBoxer 472).

RESULT: tests/practice1_test.gd -> PRACTICE1 failures=0 (SLIDE mh_boxer_11 worst 9.5 mm, mh_boxer_03 worst 3.2 mm, 0 over 12; JAB 0.267 s)
RESULT: tests/practice1_test.gd on main's scripts/freeplay -> PRACTICE1 failures=6 (SLIDE p95 92.5 / 100.5 mm; JAB 0.567 s; no diagonals; no dummy)
RESULT: TESTS="freeplay_test credits_test golden_path_test file_limits_test" JOBS=2 sh tools/run_tests.sh -> PASS x4 (and freeplay_test again on the final code -> FREEPLAY failures=0)
RESULT: scripts/freeplay/PracticeFilm.gd side / follow -> PRACTICEFILM frames=1252 secs=41.8 thrown=6 landed=4 blocked=2 rocks=1 his_jabs=2 slipped=2 taken=0

PRACTICE1 DONE


## PRACTICE1B (S606) - "the placement freezes the head": measured, not true; the reds are the test rate
Task: ops/research/TASK_PRACTICE1B.md. The merge check read walk_stop_test and walk_chain_foot_test red on this branch and green
on main. Re-run here on both trees (main = E:/FightCamp/Lean read-only), same command each time, through godot_slot:

| how the test was run | walk_stop_test, branch | walk_stop_test, main | wait_feet_mm, branch | wait_feet_mm, main |
|---|---|---|---|---|
| **--fixed-fps 30** (the rate both tests' own run line names) | **PASS** (0 failures) | PASS | **4.62 PASS** | 4.82 PASS |
| --fixed-fps 60 (tools/run_tests.sh and the merge gate: no `FIXED_FPS` mark in these two tests) | FAIL x5 (4 still frames) | FAIL x5 (the same) | 6.77 FAIL | 14.76 FAIL (+ drift 8.18 FAIL) |
| no --fixed-fps (headless runs unpaced: each frame a sliver of time) | FAIL x6 (60 / 42 still frames) | FAIL x6 (the same) | 6.34 FAIL | 20.89 FAIL (+ drift 14.72 FAIL) |

The brief's numbers (60 frames, 42 frames, 6.47 mm) are the third row: the branch run was unpaced and the main run was not.
At the same rate the branch and main read the same on the head, and the branch's waiting feet are equal or better
(the anchor removes main's 8 mm creep in the wait).

**The head is not frozen** (a probe in the practice room, --fixed-fps 30, both bodies, `anchored` on v off, walk_stop's rule:
a still run = frames in a row with the head under 2 mm a frame):

| body | anchor | wait 2 s: still run, head range x / y / z cm | after 2 steps out: still run | balls moved |
|---|---|---|---|---|
| mh_boxer_11 | on | 0, 2.69 / 3.26 / 2.89 | 0 | 0.1-0.2 mm |
| mh_boxer_11 | off | 0, 2.69 / 3.26 / 2.91 | 0 | 0.2-2.1 mm |
| mh_boxer_03 | on | 0, 2.92 / 3.83 / 3.25 | 0 | 1.4-1.5 mm |
| mh_boxer_03 | off | 0, 2.92 / 3.83 / 3.24 | 0 | 3.7-4.7 mm |

FreeFeet.anchor already takes only the balls' FLOOR travel (x / z, y forced to 0) off the body; the pose (hips bob, head
sway, the settle) is never touched, and the numbers above show the head moves the same with it on or off.

**What is left at 60 fps** (not this task's to fix): with the anchor the balls hold within 0.2 mm in the wait, but the rear
HEEL swings 6.8 mm about its ball each loop at 60 fps (4.6 mm at 30; 4.8 / 6.6 mm with the anchor off). The heel's swivel
is in the drawn pose and changes with the frame rate, so it comes from a kept layer in scripts/fight3d, not from placement.
A body offset cannot remove one foot's turn without moving the other foot.

### Decided by me (no one to ask)
- **No code change in scripts/freeplay.** The fix the brief asks for (pin only the floor travel, leave the pose alone) is
  what FreeFeet.anchor already does; changing it would only add risk. Measured above, anchor on v off.
- **No re-film.** The sheets in docs/practice1/ were filmed at this same code (7b99806dc; nothing in scripts/freeplay has
  changed since), and the film tool is deterministic (both lenses print the same events), so a re-render would give the
  same frames. Opened again with the file tool: sheet_side_a/b, sheet_follow_a/b - both women head to feet in almost every
  tile (the known exception: in the side lens at about 11-17 s she stands near it and is cut at the left edge).
- **The walk tests were not edited** (the brief: no edit to the walk tests or their bars). **For Claude, to make the gate
  agree with the tests' own command:** one header line in each of tests/walk_stop_test.gd and tests/walk_chain_foot_test.gd,
  `## FIXED_FPS 30`, makes tools/run_tests.sh (and so check_workflow.py's gate) run them at 30 as their run lines say. At 60
  they are red on main today (5 + 2 failures), so the nightly reads them red too. Without the mark they stay red on every
  branch, whatever the branch does.

RESULT: tests/practice1_test.gd -> PRACTICE1 failures=0 (--fixed-fps 30, its FIXED_FPS)
RESULT: tests/walk_stop_test.gd -> WALKSTOP failures=0 (--fixed-fps 30; at 60: failures=5 on this branch AND on main)
RESULT: tests/walk_chain_foot_test.gd -> WALKCHAIN failures=0 (--fixed-fps 30, wait_feet 4.62; at 60: 6.77 FAIL here, 14.76 + drift FAIL on main)
RESULT: tests/walk_knee_test.gd -> WALKKNEE failures=0
RESULT: tests/freeplay_test.gd -> FREEPLAY failures=0
RESULT: tests/fight4_replay3d_test.gd -> REPLAY3D ok beats=85 diff=0
RESULT: TESTS="practice1_test walk_stop_test walk_chain_foot_test walk_knee_test freeplay_test fight4_replay3d_test" JOBS=2 sh tools/run_tests.sh -> branch: PASS x4, FAIL walk_stop_test + walk_chain_foot_test; main: the same two FAIL (practice1_test is not on main)

PRACTICE1B DONE
