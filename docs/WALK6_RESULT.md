# WALK6 result - FAILED (critic bar, after three rounds)

Branch `walk6` (off `origin/walk5`), worktree E:/FightCamp/wt/walk2b. Not merged.

**METHOD (quoted from TASK_WALK6):** "THE TAKE IS THE FIX - AND THE GAME MUST PLAY THE TAKE". No correction layer, timer, offset or
smoothing was added in scripts/fight3d or scripts/freeplay. The code change only removes alterations, or plays a track the take already has.

**Prior research** (`prior_research.py foot plant root path chain cut weight shift`): this points to research/topics/footwork.md,
C223_DIGEST, the AUDIT_ANIM docs and the FIGHTPLAYER2 critic briefs. None of them gives numbers for the chain cut or the weight
before the step. The boxing numbers used here (15-25 cm steps, weight before the foot, 0.55-0.6 s a step) are TASK_WALK5's.

## Step 1 - the foot at the chain cut (tools/walk6_foot.gd, five runs over dense window 1)
| finding | game | nojs | take alone |
| --- | --- | --- | --- |
| planted foot moving at a same-clip step->step cut (worst frame) | 6.0-7.3 mm, then 2-4 mm a frame for 4 frames | 1.4 mm | 1.3 mm |
| the new take's frame 0 drawn twice (every step start, every wait loop) | 4 held frames | - | 0 |
| lead foot flat while the take lifts it | 0 frames (the game lifts within 0.3 mm of the take) | | |
| the 101.5 mm one-frame foot jump | the TAKE's own swing (walk5's sin^0.6 lift: 0 -> 4 cm in one frame) | | |

## Step 2 - the alterations removed (scripts/freeplay/FreeBoxer.gd +24/-2, FreeKeys.gd take names)
- A step that chains into ITS OWN clip at its cut skips the JoinSmoother join, because the take meets itself there.
- `ap.advance(0.0)` after play/seek for step and wait, so frame 0 is drawn once.
- The wait take's own hip path is played, as it already is for punch and step. `_settle` then carries the path from the last placed frame instead of dropping it.

## Step 3 - the wait keeps its hips; tests/walk_chain_foot_test.gd
| bar | walk5 (red) | WALK6 |
| --- | --- | --- |
| cut_slide_mm <= 2.5 | 7.34 FAIL | 0.38 |
| held_frames == 0 | 4 FAIL | 0 |
| wait_sway_cm 2-3 (hips side to side) | 0.00 FAIL | 2.43 |
| wait_feet_mm < 5 over 3 s | 5.90 FAIL | 4.82 |
| wait_drift_mm < 5 after 10 loops | 0.72 | 0.24 |

## Step 4 - the takes re-authored in Cascadeur (ops/Tools/cascadeur/walk6, st_*_f / st_wait_f, first_pose_err 0.0396)
- **The hips:** they cross 4.5-4.6 cm (4.0-4.2 across) over frames 0..8 onto the foot that stays. The first ball leaves on frame 6-7, and the loaded knee sits 1.2 cm deeper.
- **Weight table**, in the game, each take alone (`walk6_foot.gd -- weight`): the worst point of the hips toward a LIFTED foot is in 0.494 / out 0.487 / l 0.499 / r 0.494. All are <= 0.5, so the weight is never on a lifted foot.
- **Load measured in the game from the wait** (`tools/walk6_load.gd`, 6 wait phases): by the frame the first ball is 8 mm up, the hips have moved 3.9-4.2 cm toward the standing foot and the head 2.2-5.9 cm. JoinSmoother changes nothing there.
- **Second foot:** kept at 5 frames, because 6 frames put 0.55 of the weight on the landing lead and made the step longer than 0.6 s. Leg snaps per 4-step chain: in 0 / out 8 / l 0 / r 4 (walk5: 15-24; WALK4's band 5-12).

## Feedback loops
| walk5_pop (dense window 1) | max_acc_mm | max_d_chest_mm | max_d_hips_mm |
| --- | --- | --- | --- |
| walk5, game | 15.2 | (held frame lost) | |
| WALK6 round 1, game | 12.7 | 21.0 | 21.0 |
| WALK6 final, game | 10.2 | 13.8 | 11.8 |
| WALK6 final, take alone | 10.2 | 9.9 | 9.9 |

- **Torso, frames 0..7:** 9.9 mm a frame, under the 12 mm bar.
- **Step time:** 0.600 s, at the <= 0.60 bar.
- **Ruler:** slide p95 0.16 m/s (walk5 _e 0.17), the stance kept exactly (0.438, 0.368 -> 0.438, 0.368), WALKRULER failures=0. The table is in docs/walk6/ruler_game.json.

## Step 5 - films and critics (docs/walk6/; the briefs are WALK5's, with this film's times)
- **Before** = branch walk5 as it plays (its FreeBoxer, its _e takes). **After** = WALK6.
- **Files:** walk6_before_after.mp4, walk6_after_front.mp4, walk6_after_side.mp4, walk6_sheet.jpg, walk6_stop_closeup.jpg, walk6_dense_stop.jpg, walk6_dense_lr.jpg, and the same two strips cropped to the legs (*_legs.jpg).
- **Critics:** tools/video_critic_frames.py, a fresh claude per film and round, one frame folder each, no fun score.

| round | side 6 fps (WALK4 8/8/7/8) | front 6 fps (WALK4 8/7/8/8) | dense 1: stop / joins / weight | dense 2: stop / joins / weight |
| --- | --- | --- | --- | --- |
| 1 | 8 / 7 / 7 / 6 | 7 / 7 / 6 / 7 | 7 / 6 / 5 | 8 / 8 / 7 |
| 2 (lift on frame 6, eased load) | 7 / 7 / 6 / 6 | 7 / 6 / 6 / 5 | 8 / 7 / 6 | 8 / 8 / 6 |
| 3 (more load across, wait breathes fore-aft) | 6 / 7 / 6 / 6 | 7 / 6 / 6 / 6 | **8 / 8 / 7** | 7 / 6 / 6 |
(axes: feet / weight / stance kept / joins.) Every review ends with its list to 10/10, in critic_*.r<n>.md.

**What the critics still see** (round 3), and what the numbers say about it:
1. **"The body stops dead at the end of the step, then the foot catches up"** (dense 2). This is real. The hips' travel ends (T1 16) while the trailing foot lands on 17, and the hips speed falls 8 -> 1 px in one picture. Next fix: end the hip curve with an ease-out timed to the trailing plant, plus the absorb on the plant frame.
2. **"No load before the step left from the stand"** (dense 2, all rounds). The game measures 3.9-4.2 cm across before the lift. From the front camera that is about 8 px: a fact of the size, not a missing shift. 5 cm is the brief's ceiling.
3. **"Stance drifts: the rear foot over-travels 2 cm a step"** (6 fps, every round). The game measures the stance identical before and after each chain (ruler stance_start == stance_end, cut_slide 0.38 mm). This reads as camera parallax: the rear foot is nearer the side camera.
4. **"Both feet skate 10 cm at 00:03.33-00:03.50", "jump at 13.33-13.50"** (side). This is tools/walk5_film.gd putting the boxer back at his start spot 1-2 frames BEFORE its black gap, not the walk: slide_stop <= 0.16 m/s in the game. The film tool belongs in a later task, outside WALK6's files.
5. **Circle: head and chest lean back, chin up** (front r3, 5). This is not a step take. It is the circle's facing in the film plan / FREE PLAY turn, outside WALK6's files.
6. **"The stands are small"** (bounce 2.5-3 cm, no heel lift, gloves locked to the chest). The wait's bars hold it there (walk_stop chest <= 3 cm).

RESULT: tests/walk_chain_foot_test.gd -> WALKCHAIN failures=0 (red on walk5: failures=4)
RESULT: tests/walk_stop_test.gd -> WALKSTOP failures=0
RESULT: tests/walk_knee_test.gd -> WALKKNEE failures=0
RESULT: tests/walk_ruler_test.gd -> WALKRULER failures=0
RESULT: tests/freeplay_test.gd -> FREEPLAY failures=0
RESULT: tests/ring_steps_test.gd -> RINGSTEPS failures=0
RESULT: tests/freeplay_frame_order_test.gd -> FRAMEORDER failures=0
RESULT: tools/walk4_guard.gd -> WALK4_GUARD failures=0
RESULT: weight table worst 0.499 (<= 0.5); step 0.600 s; torso 9.9 mm a frame; pop chest 21.0 -> 13.8 mm
RESULT: critics round 3: dense 1 8/8/7 PASS; dense 2 7/6/6 FAIL; side 6/7/6/6 and front 7/6/6/6 under WALK4's

WALK6 FAILED: dense window 2 joins 6 and weight 6 (bar 7), and the 6 fps axes are under WALK4's (side 8/8/7/8, front 8/7/8/8), after three rounds.
