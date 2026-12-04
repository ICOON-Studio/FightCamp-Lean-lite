# WALK3 - walking, round 3: the bounce re-keyed, FREE PLAY places the body on the frame it draws, the new steps wired (S599)

Brief: ops/research/TASK_WALK3.md. Worktree walk2b, branch walk3.

## METHOD (quoted from the brief)
"THE TAKE IS THE FIX (WALK2 phase 1). No correction layer, timer or offset in scripts/fight3d or scripts/freeplay. Item 2
below is not a layer: it is the order of two calls that are already there (a defect), decided by Claude."
Nothing here adds a layer: one new take (st_wait_c), one call order (FreeRing.process_priority), and the take names FREE
PLAY reads (FreeKeys.gd).

**One line:** every ruler bar passes. As FREE PLAY plays it, the standing foot slides at most 0.13 m/s (p95) in every
segment: inside the steps, the joins, the start, the stop and the bounce. The gate is 0.287, and main today reads 0.33-1.52.
**The critics are still under 7 on some axes.** Side: 8 / 7 / 6 / 8. Front: 7 / 6 / 5 / 6 (WALK2B: 6/6/5/6 and 6/7/6/6).
**WALK3 FAILED: critics' bar 7** (stance kept 6 and 5; front weight 6, front joins 6), table below.

## What was done
1. **st_wait_c, the guard bounce, keyed in Cascadeur** (ops/Tools/cascadeur/walk3/author_wait.py on WALK2B's
   guard_rigged.casc). It is 31 frames (1.0 s), two bounces, a seamless loop (the last frame is frame 0).
   - Every foot controller (ball, toe, ankle) is pinned in x and z for the whole loop. The readback shows the balls move
     0.00 cm.
   - The hips and everything above them dip 2.5 cm with sin^2. The knees bend; the rig solves them.
   - On the way up out of each dip the heels lift about the ball: rear 5 deg, lead 3 deg. The ankle rises at most 1 cm.
   - The lead hand rides the chest one frame late.
   - Baked with tools/walk2b_bake.gd. first_pose_err 0.0396 deg (bar 0.1). Its foot_db row is added by
     walk3/foot_db_add.py (one row; every other row unchanged).
2. **The order fix.** In scripts/freeplay/FreeRing.gd setup(), `process_priority = 10`. The ring's `_process`
   (boxer.tick -> RootPath.place) now runs after the boxer's AnimationPlayer has advanced, so the body is placed by the
   pose of the frame that is drawn. That is one line. It adds no node, smoothing or offset.
   Red first: tests/freeplay_frame_order_test.gd on main's order puts the body 2.7 cm (p95) off the drawn frame's own
   root path, in all four directions (FAIL x4). With the fix it is 0.0000 m.
3. **Wired.** scripts/freeplay/FreeKeys.gd: W / S / A / D play st_in_c / st_out_c / st_l_c / st_r_c, and the bounce is
   st_wait_c. The SHIFT quick steps (st_*_m) are unchanged; they still need their own Cascadeur takes.
4. **Ruler and films**: the same tools/walk_ruler.gd + walk_split.gd, and the same walk_film.gd plan and cameras.
   - BEFORE = main today. That is WALK2B's "before" frames: st_*_s, st_wait, the body placed a frame late. Main has not
     changed since in FREE PLAY.
   - AFTER = this branch.
5. **Critics**: two fresh `claude -p` critics (tools/video_critic_frames.py, 6 fps), one on the side film and one on the
   front film. They used docs/walk3/critic_brief.md, which is WALK2B's brief with this film's times.

## The ruler (4 steps each way, key held, FREE PLAY's chaining), standing-foot slide p95 m/s, gate 0.287
| run | steps | start | joins | stop | wait (bounce) | 4-step travel (fwd, side) m | step s | rise m | head bob m |
|---|---|---|---|---|---|---|---|---|---|
| in, before (main) | 0.496 | 0.777 | 0.526 | 0.051 | 0.089* | 0.761, 0.185 | 0.70 | 0.056 | 0.030 |
| in, **AFTER** | **0.100** | **0.118** | **0.132** | **0.003** | **0.089** | 0.804, 0.012 | 0.567 | 0.062 | 0.031 |
| out, before | 1.303 | 0.868 | 1.322 | 0.078 | 0.089* | -0.750, -0.252 | 0.60 | 0.029 | 0.053 |
| out, **AFTER** | **0.083** | **0.125** | **0.107** | **0.000** | **0.089** | -0.805, -0.011 | 0.567 | 0.063 | 0.020 |
| left, before | 0.651 | 0.296 | 1.588 | 0.151 | 0.089* | -0.044, 0.686 | 0.433 | 0.039 | 0.062 |
| left, **AFTER** | **0.101** | **0.117** | **0.113** | **0.003** | **0.089** | 0.017, 0.804 | 0.567 | 0.062 | 0.031 |
| right, before | 0.367 | 0.204 | 0.680 | 0.104 | 0.089* | 0.014, -0.755 | 0.633 | 0.057 | 0.051 |
| right, **AFTER** | **0.084** | **0.127** | **0.108** | **0.001** | **0.089** | -0.007, -0.803 | 0.567 | 0.063 | 0.020 |

\* Read on the full WALK3 branch with only the step set switched back (the ruler's `current` arm). The bounce is then
st_wait_c and the order is fixed, so these before rows are better than main really is. Main as it ships, from WALK2B's
table: steps 0.38-1.32, start 0.58-1.32, joins 0.64-1.52, stop 0.37-0.46, bounce 0.33.
- The bounce's 0.089 is the ankle point travelling about 3 mm a frame while the heel lifts about the ball. The balls
  never move (Cascadeur readback 0.00 cm).
- Full data: docs/walk3/ruler_game.json.

## Bars
| bar | result |
|---|---|
| slide p95 < 0.287 in every segment | PASS: max 0.132 (joins, in) |
| drift < 3 cm in 0.8 m | PASS: 0.7-1.7 cm sideways |
| step time 0.55-0.60 s | PASS: 0.567 |
| foot rise < 10 cm | PASS: 6.3 cm |
| first_pose_err < 0.1 deg, every take | PASS: st_wait_c 0.0396 (WALK2B's four: 0.0396) |
| the guard held | PASS on our own ruler (tools/walk3_guard.gd): the lead glove's middle stays within 0.5 cm of the guard's own height under the Head joint on every frame of all 4 walks and 3 s of bounce. The body has no jaw bone, so the chin itself is not measured. The stills show the lead glove at the face throughout. |
| critics 7+ on every axis | **FAILED**: see below |

## Critics (bar 7; no fun score)
| film | feet and ground | weight | stance kept | joins | in | out | left | right | circle |
|---|---|---|---|---|---|---|---|---|---|
| WALK2B, side | 6 | 6 | 5 | 6 | PASS 7 | PASS 7 | RE | PASS 7 | RE |
| **WALK3, side** | **8** | **7** | 6 | **8** | PASS 8 | PASS 8 | PASS 7 | PASS 7 | RE |
| WALK2B, front | 6 | 7 | 6 | 6 | RE 6 | PASS 7 | PASS 7 | RE 6 | RE 6 |
| **WALK3, front** | **7** | 6 | 5 | 6 | RE | RE | PASS 7 | RE | PASS 7 |
Reports: docs/walk3/critic_after_side.md, critic_after_front.md. Each ends with its list to 10/10.

Feet and ground went up on both films; the side critic writes "planted feet stay put ... to the pixel". What holds the
scores under 7, and what the ruler says about each:
1. **Stance kept (6 / 5).**
   - Both critics say the trailing foot does not follow the same distance, and the front critic says the start stance is
     shorter than the walking stance.
   - The ruler contradicts both. It reads follow 0.99-1.00 on all four, and ball to ball 0.438 x 0.367 at the start, at
     the end and after the stop, the same to the millimetre.
   - Their readings are pixels through perspective, toward and away from the camera; the front critic notes "depth is
     squashed in this view".
   - What the ruler does not contradict: **the circle ends narrow** (side, 23.7-25.3 s). The set has no pivot, so the
     facing turns while the feet only side-step. This was phase 1's open item: the pivots.
2. **Weight (front 6).**
   - **The rear knee caves inward**, through the whole film. This is the guard itself (st_wait frame 0, the refitted
     Mixamo bounce that every step starts and ends in). Every WALK2B and WALK3 take starts and ends in that frame 0, so
     changing it means re-keying the guard and then all five takes from it.
   - The first step leaves before the weight moves. The WALK2B takes shift the weight 3 cm in frames 2-4, but FreeBoxer
     starts a step at move_s[0] - 0.05 s (frame ~2.5), so that shift is mostly skipped.
   - The head pitches in the circle.
3. **Joins (front 6): "every stop is a frozen statue".**
   - The bounce plays: head bob 2.8 cm at 2 a second in the game (walk3_guard.gd).
   - The front critic compared stills 0.5 s apart, which is one bounce period, so those stills show the same phase. At
     6 fps a 2 Hz bob is sampled 3 times a period. The side critic does not raise it.
   - A dense window (the critic tool's --dense, 30 fps over a stop) would settle it. I did not run that round.

## For Claude (outside this task)
1. **The v2 fight has the same order.**
   - scripts/fight3d/FightStage.gd `_process` (priority 0) runs `v2.tick(delta)`, and
     scripts/fight3d/v2/PairPlace.gd `travel()` reads `ap.current_animation_position` there. The boxers'
     AnimationPlayers are children of the stage at priority 0, so the stage ticks before they advance: one frame behind.
   - That was read from the code, not measured: no fight3d harness was built and no fight3d file was changed, as the
     brief says.
   - In FREE PLAY the same order cost the body 2.7 cm a frame at step speed (freeplay_frame_order_test on main's order).
   - The fix would be the same one line on the stage, but it moves every other v2 reader of the stage's frame too. TapeFilm
     and FightCalls already sit at 10 and 100. So it needs its own red test.
2. **The next round to reach 7.** All of these are takes, METHOD:
   - (a) re-key the guard (st_wait frame 0) with the rear knee out over the toes, then re-key the five takes from it;
   - (b) start the steps at the weight shift (FreeKeys / foot_db move_s[0] of the _c takes = frame 2), or move the
     shift inside the window;
   - (c) the pivots for the circle;
   - (d) one critic round with a dense 30 fps window over a stop and a step.
3. The SHIFT quick steps (st_*_m) are still the refitted Mixamo takes. Their Cascadeur versions are the same route with a
   longer L_CM.

## Files
- **New:**
  - assets/anim/baked/steps/st_wait_c.res;
  - ops/Tools/cascadeur/walk3/ (author_wait.py, foot_db_add.py, film.py);
  - tests/freeplay_frame_order_test.gd;
  - tools/walk3_guard.gd (75 lines);
  - docs/walk3/: walk3_sheet.jpg, walk3_stop_closeup.jpg, walk3_before_after.mp4, walk3_after_side.mp4 / _front.mp4,
    critic_brief.md, critic_after_side.md / _front.md, ruler_game.json.
- **Changed:**
  - scripts/freeplay/FreeRing.gd (the one order line + comment);
  - scripts/freeplay/FreeKeys.gd (four step names + WAIT);
  - assets/data/foot_db.json (+1 row, st_wait_c).
- **Work files outside git:** E:/FightCamp/wt_tmp/WALK2B (rb_wait.json, wait_c.casc), E:/FightCamp/wt_tmp/WALK3 (film
  frames, logs).

## Tests (watchdog AMBER or GREEN at each start, through godot_slot; --fixed-fps 30)
RESULT: tests/freeplay_frame_order_test.gd -> FRAMEORDER failures=0 (on main's order: failures=4, lag 0.027 m)
RESULT: tests/walk_ruler_test.gd -> WALKRULER failures=0 (table notakes set=st_in_c,st_out_c,st_l_c,st_r_c)
RESULT: tests/freeplay_test.gd -> FREEPLAY failures=0 (TAKES missing=0, the walk in plays st_wait_c)
RESULT: tests/ring_steps_test.gd -> RINGSTEPS failures=0
RESULT: tools/walk2b_bake.gd -> WALK2B_BAKE st_wait_c frames=31 len=1.000 travel=(0.000, 0.000) m first_pose_err=0.0396 deg OK
RESULT: tools/walk3_guard.gd -> WALK3_GUARD failures=0 (glove drop 0.005 m, bounce head bob 0.028 m)
