# WALK5 result - "fix the stop" (S600, branch walk5)

**WALK5 FAILED on the critic bar** (7 on every axis of both dense windows, 3 rounds used). Every test bar passes.

METHOD (TASK_WALK5): "THE TAKE IS THE FIX. No correction layer, timer or offset in scripts/fight3d or scripts/freeplay."
Kept: nothing in scripts/fight3d, FreeBoxer, FreeRing, JoinSmoother or FloorStand was touched. The only code change is the
take names in scripts/freeplay/FreeKeys.gd (st_*_e, st_wait_e).

Prior research (`prior_research.py idle bounce sway stop dwell`): it adds J18 (71% of fight ticks are spent at distance,
so the idle and the steps are most of what is on screen) and VIDEOCRITIC_FIGHT4_S596 ("snap back to a stiff, symmetrical
idle"). Nothing in it gives numbers for a boxer's bounce. The bounce numbers come from the task (no dwell, 2-3 cm sway at half
the bounce rate, gloves 2-3 frames late) and from the critics.

## Step 1 - where the pop comes from (tools/walk5_pop.gd, "2 steps in, 18 frames bounce, 2 steps out")

| run | main takes (st_*_d) | WALK5 takes (st_*_e) |
| --- | --- | --- |
| game (all layers) | chest 32 / 54 / 37 mm a frame at take frames 7-9, 28.4 mm sideways in one frame | chest max 15.6 mm/frame, at the join from the bounce (i=2, frame 1) |
| JoinSmoother off | same numbers (it acts on frame 1 only: 0.7 mm with, 8.6 mm without) | 19.6 mm/frame |
| FloorStand off | same as game | same as game (15.6) |
| no layers | same as JoinSmoother off | 19.6 |
| the take alone | same 32 / 54 / 37 | 23.1 mm/frame at frame 8 (the travel, after the 8-frame window) |

**Pop source: the take.** WALK4's weight crossed from the standing foot to the landed foot in 3 frames (4.4 cm). The kept
layers add nothing to it. The WALK5 takes spread the cross over 5 frames (XA 5.5 to XB 10.5) and keep the torso at 10.6 mm or
less a frame through frames 0-7 (bar 12). Chest yaw is 0.00 deg a frame in every take.

## What the takes do now (ops/Tools/cascadeur/walk5/curves.py; numbers printed by `python curves.py`)
- **Bounce (st_wait_e, 31 frames, loops):** two dips a second, 3.4 cm then 2.55 cm (the two are different sizes, so it is
  not a metronome). Cosine halves with no dwell: the head moves 2.8-7.6 mm every frame. The chest sways 2.9 cm side to side
  at half the bounce rate. The gloves are 2 frames late. The heels lift in turn (rear 12 deg, lead 7 deg). Frame 0 is half
  way up a dip, so the bounce leaves frame 0 already moving.
- **Steps (st_in/out/l/r_e, 24 frames, step 0.567 s):** the hips go 2.6 cm across (plus 1.6 cm along) over the foot that
  stays before the first ball leaves (frame 5). The first foot moves on frames 4-9, the second on frames 10-15. The weight
  crosses onto the landed foot (3 cm) before the second foot leaves. On landing the hips sink 2 cm over 3 frames, then rise
  into the bounce at the bounce's own speed. The last frame IS the bounce's frame 0, so there is no flat frame at the hand-over.

## Bars

| bar | result |
| --- | --- |
| tests/walk_stop_test.gd red on main | RED: WALKSTOP failures=9 (bounce chest sway 0.00 cm, still run 2 / 12 still frames, across 0.87-1.74 cm, torso 30-32 mm a frame) |
| tests/walk_stop_test.gd here | GREEN: failures=0. Bounce still_run 0, chest sway 2.92 cm. Stop: still_run 0 in all 4 directions. Across before ball 2.64 cm. Torso max 10.6 mm. Yaw 0.00 |
| head never still > 2 frames over 1.5 s after a stop | PASS: no still frame at all |
| hips 2-3 cm side sway in the bounce | **NOT REACHABLE IN A TAKE**: see "For Claude" 1. The sway is in the spine (chest 2.92 cm); the hips read 0.00 |
| slide p95 < 0.287 | PASS 0.156-0.161 |
| drift < 3 cm | PASS 0.1-0.9 cm |
| step 0.55-0.60 s | PASS 0.567 |
| rise < 10 cm | PASS 5.4 cm |
| first_pose_err < 0.1 deg | PASS 0.0396 (all 5 takes) |
| guard held, glove drop <= 1 cm | PASS 0.5 cm (WALK4_GUARD failures=0) |
| walk_knee_test | PASS failures=0 |
| walk_ruler_test / freeplay_test / ring_steps_test / freeplay_frame_order_test | PASS, all failures=0 |
| critics 7+ on every axis, 6 fps films and both dense windows | **FAILED** (below) |

## Ruler (docs/walk5/ruler_game.json; "main" = the ruler's current set)

| run | clip | slide p95 m/s | drift cm | step s | rise m | calm p95 cm | leg snaps (worst deg) | join pop cm |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| main fp_back | st_out_s | 1.322 | 25.2 | 0.6 | 0.03 | 1.86 | 4 (6.1) | 1.99 |
| main fp_forward | st_in_s | 0.496 | 18.5 | 0.7 | 0.056 | 1.44 | 0 (5.3) | 1.47 |
| main fp_left | st_l_s | 1.328 | 4.4 | 0.433 | 0.039 | 2.04 | 5 (7.3) | 3.83 |
| main fp_right | st_r_s | 0.667 | 1.4 | 0.633 | 0.057 | 2.19 | 4 (6.2) | 2.28 |
| WALK5 fp_back | st_out_e | 0.161 | 0.4 | 0.567 | 0.054 | 5.48 | 21 (7) | 4.05 |
| WALK5 fp_forward | st_in_e | 0.157 | 0.4 | 0.567 | 0.054 | 5.48 | 24 (9) | 4.07 |
| WALK5 fp_left | st_l_e | 0.156 | 0.9 | 0.567 | 0.054 | 5.49 | 15 (6.4) | 4.07 |
| WALK5 fp_right | st_r_e | 0.16 | 0.1 | 0.567 | 0.054 | 5.48 | 17 (8) | 4.08 |

Not bars, reported beside WALK4 (WALK4: calm 5.4, snaps 5-12, join pop 3.6): calm p95 is 5.48 (the same). Leg snaps go up to
15-24 (worst 6.4-9 deg). Join pop is 4.05-4.08 cm. Both are worse than WALK4. They come from the second foot's 5-frame
swing (frames 10-15, WALK4 had 6) and from the bounce now moving the knees at every frame. The ruler counts both.

## Critics (fresh claude -p, frames, one frame folder per critic; briefs docs/walk5/critic_brief*.md; rounds 1 and 2 kept as *.r1.md / *.r2.md)

A first try shared one frame folder between parallel critics and was thrown away. Round 1 below is its clean re-run.

| film | round 1 (first _e takes) | round 2 | round 3 (final) |
| --- | --- | --- | --- |
| side, 6 fps: feet / weight / stance / joins | 8 / 7 / 8 / 5 | 8 / 7 / 8 / 6 | 8 / **6** / 8 / 7 |
| front, 6 fps: feet / weight / stance / joins | 8 / 7 / 7 / 7 | 8 / 6 / 7 / 7 | 8 / **6** / 7 / **6** |
| dense 1, the stop: stop / joins / weight | 6 / 7 / 6 | 6 / 8 / 6 | **6 / 5 / 5** |
| dense 2, stand-left-stop-right: stop / joins / weight | 6 / 7 / 6 | 7 / 8 / 5 | 7 / 8 / **5** |

What every round says, and what it means:
1. **Weight before the step stays at 5-6.** The hips cross 2.6 cm before a ball leaves. The critics want 3-5 cm (front
   10-12 px) over 4-6 frames, with the loaded knee bending deeper. They also want the weight never to go onto a lifted foot.
   A bigger shift fails walk_knee_test / ALONE only if it is too fast, so it is a take change. It is the next round's first
   item.
2. **The stop reads as "breathing".** The bounce is in the spine and the gloves; the hips do not move sideways, and the feet
   do not change. The hips are pinned (For Claude 1). The heel lifts (12 / 7 deg) do not read from the front camera.
3. **Dense 1, round 3, joins 5: "the lead foot slides back flat, then pops forward 7 px in one picture" (00:16.67-00:16.83,
   step out).** This is in the chained FREE PLAY run, not the take. The take's lead foot lifts 5.5 cm on frames 10-15. In the
   game it slides flat and then springs back. That points at the FREE PLAY foot path (For Claude 2).
4. **The stop lasts 1.05 s, not 0.6 s.** That is walk_film's plan (the stop waits for the bounce to reach its cut point).
   It is not a take fault.

## For Claude (kept layers named, not patched, per METHOD)
1. **Wait hip sway is pinned by FREE PLAY.** FightClips.hold_root_xz keeps a take's Hips x/z still (the path is kept as
   ROOT_PATH_META). FreeBoxer._play applies RootPath only for kind punch / step, so a wait take's hip sway is removed in
   game. It would slide both feet if it were not removed. So the task's "2-3 cm side sway" can only be the spine's, and the
   critics' "the weight never moves from foot to foot while he stands" cannot be fixed in a take. One fix: a "wait" kind that
   moves the hips while the feet stay planted (a foot lock or IK, not root motion). That is your call.
2. **Step-out lead foot slides flat and then pops forward (dense 1, 00:16.67-00:16.83).** The take lifts it. The film shows
   it flat on the floor and then jumping 5 cm. Suspects: FloorStand bringing the hips down while the lead stands alone (the
   take's lead_down already corrects for the guard's raised lead ball), or the RootPath / foot plant at the chain cut.
   Measure it with the ruler's per-foot track before the next take round.
3. **Chained join peak 15.6 mm a frame at the join from the bounce into a step (i=2, frame 1).** That is the dead blend
   carrying the bounce's speed into the step's frame 0. JoinSmoother lowers it from 19.6. It sits outside the 8-frame window
   the bar reads.
4. **Leg snaps went up (15-24 against WALK4's 5-12).** The ruler counts knee acceleration. The bounce moves the knees every
   frame, and the second foot swings in 5 frames. If the snaps count matters, give the second foot 6 frames back (F2 9..15)
   and accept a shorter weight cross.

## Files
- assets/anim/baked/steps/st_in_e.res, st_out_e.res, st_l_e.res, st_r_e.res, st_wait_e.res; assets/data/foot_db.json (5 rows)
- scripts/freeplay/FreeKeys.gd (take names only)
- ops/Tools/cascadeur/walk5/ (curves.py, author_wait.py, author_step.py, foot_db_add.py, film.py)
- tools/walk5_pop.gd, tools/walk5_film.gd, tests/walk_stop_test.gd
- docs/walk5/: before/after film, sheet, after side/front films, stop close-up, dense strips (walk5_dense_stop.jpg,
  walk5_dense_lr.jpg), critic briefs and reviews (3 rounds), ruler_game.json

RESULT: tests/walk_stop_test.gd -> WALKSTOP failures=0 (main set: failures=9)
RESULT: tests/walk_knee_test.gd -> WALKKNEE failures=0
RESULT: tests/walk_ruler_test.gd -> WALKRULER failures=0
RESULT: tests/freeplay_test.gd -> FREEPLAY failures=0
RESULT: tests/ring_steps_test.gd -> RINGSTEPS failures=0
RESULT: tests/freeplay_frame_order_test.gd -> FRAMEORDER failures=0
RESULT: tools/walk4_guard.gd -> WALK4_GUARD failures=0
RESULT: critics -> FAILED: dense stop 6/5/5, dense lr 7/8/5, side weight 6, front weight 6 / joins 6 (bar 7)
