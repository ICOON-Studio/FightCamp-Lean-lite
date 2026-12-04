# WALK4 - walking, round 4: the guard's knees, the weight before the step, the pivots (S599)

Brief: ops/research/TASK_WALK4.md. Worktree walk2b, branch walk4.

## METHOD (quoted from the brief)
"THE TAKE IS THE FIX. No correction layer, timer or offset in scripts/fight3d or scripts/freeplay. The take names and the
foot_db rows FREE PLAY reads are data, not a layer."
Nothing here adds a layer. Everything is in the takes (Cascadeur), their foot_db rows and the take names in FreeKeys.gd.
No FreeBoxer, FreeRing or fight3d file was changed.

**One line:** every ruler bar passes, and both 6 fps critics are now 7+ on every axis and PASS every direction.
- Side critic: 8 / 8 / 7 / 8 (WALK3 8 / 7 / 6 / 8).
- Front critic: 8 / 7 / 8 / 8 (WALK3 7 / 6 / 5 / 6).

The new DENSE 30 fps window over a stop and the steps around it scores 5 / 5 / 4 (stop / joins / weight).
**WALK4 FAILED: critics' bar 7 on the dense window** (table and causes below).

## Read this first: which knee caved
- The brief says the REAR knee caves. Measured on main's guard (tests/walk_knee_test.gd):
  - The rear knee bends **24 deg (6.4 cm) inside its own toes' line**. That is real valgus, and it is fixed.
  - Seen from the camera's front, though, the rear knee is **12 cm OUTSIDE** its hip-ankle line, because its foot points
    about 75 deg out. The brief's literal bar ("front view, inward at most 2 cm") was already green on main for the rear knee.
- The knee that falls in toward the other knee in the front film is the **LEAD** knee: 6.3-8.3 cm inside its hip-ankle line.
  - Its toes pointed about 35 deg in across his body, and the knee followed them.
  - WALK3's front critic wrote "the back knee drops in toward the front knee, the shin angles out". On the frames, that
    describes the leg on screen right, which is his LEFT (lead) leg: a mirror slip.
  - The WALK4 brief now tells the critics "his left foot is on YOUR right" and asks them to name legs lead / rear.
- So the guard is re-keyed for both knees, and the test gates both, two ways:
  - **TOES:** knee inside its own toes' line, at most 2 cm, both legs.
  - **FRONT:** knee inside its hip-ankle line seen from the front, at most 2 cm, both legs. The pivots are exempt here,
    because a pivot turns him 30 deg off the camera.

## What was done (ops/Tools/cascadeur/walk4/, WALK2B's pipeline on guard_rigged.casc)
1. **THE GUARD RE-KEYED** (guard_knee.py, frame 0 = every take's first and last frame):
   - **Rear knee:** its direction controller (calf_LimbDir_r) is turned 24.85 deg about the hip-ankle line. The knee now
     bends along its toes: 6.4 cm inside -> 0.0.
   - **Lead foot:** turned 30 deg on its own ball. Its toes go from 35 deg in to 5 deg in (a coach's lead foot). The ball
     does not move, so the stance ball to ball stays 0.438 x 0.367. The lead knee is then keyed over those toes, and seen
     from the front it goes from 6.3-8.3 cm inside to 1.2-1.6 cm.
   - **Lead foot down:** it used to float 1.77 cm over the rear. It now stands level with the rear, so the steps no longer
     lower and raise it for FloorStand.
   - **The guard on the canvas:** both balls stood 1.31 cm above the canvas rest, and FloorStand pulled the body down only at
     some moments. A chained step popped the head 13.9 mm up in one frame and 13.1 mm down 4 frames later
     (tools/walk4_stop.gd). The whole guard is lowered 1.31 cm. The worst head move per frame is now 7.6 mm, the bounce's
     own pace.
   - Gloves, head and stance length are unchanged, and the guard held reads a 0.5 cm glove drop, as WALK3.
   - The bake is tools/walk4_bake.gd. WALK2B's bake laid each turn "since the take's own frame 0" on the old guard, which
     would have baked the new guard back to the old one. This bake takes the turn from the old guard's Cascadeur frame 0
     (rb_wait.json) and lays it on st_wait frame 0. first_pose_err is 0.0396 deg for every take; the guard turned 30.0 deg
     at most (the lead foot).
2. **THE FIVE TAKES RE-KEYED** from that guard, all named _d:
   - **Steps st_in_d / st_out_d / st_l_d / st_r_d** (author_step.py: walk2b/author.py plus the changes below). 22 frames,
     F1 = 3..9, F2 = 9..15. The rear foot leaves as the lead lands, and the reverse.
   - **Weight first:** the shift onto the standing foot starts at frame 0 and rises over 5 frames (RAMP), and foot_db
     move_s[0] = 0.05. FREE PLAY starts a step at move_s[0] - 0.05 (FreeBoxer.STEP_LEAD_S), so the take plays from its
     frame 0 and the shift plays before the foot leaves. The shift is 2.3-2.4 cm (main 0.6 cm).
     - A 3-frame ramp gave 3.4 cm, but the hips moved 20 mm in one frame. The critic saw that as a one-frame jump.
   - **Weight across:** the weight crosses onto the landed foot between the middle of F1 and its end, so it is over that foot
     before the second foot leaves. WALK2B crossed it after the second foot was already up.
   - **Landing absorb:** after the second foot is down, the hips sink 1.2 cm and come back over the 6-frame tail, so a stop
     is not a dead hold.
   - **move_s[1] = 16/30 - 0.001:** a chained step starts on the frame after the landing. Cutting on the landing frame
     itself made the joins skate (p95 0.31-0.32, over the gate). One frame later it is 0.09-0.13, and the step time is 0.567 s.
   - **The bounce st_wait_d:** walk3/author_wait.py, unchanged, on the new guard.
3. **THE PIVOTS st_pivot_l_d / st_pivot_r_d** (author_pivot.py): 24 frames, 30 deg on the lead ball.
   - The weight goes onto the lead foot first. The rear foot sweeps round about 2.5 cm in the air and never slides; the
     lead heel lifts 8 deg about its ball.
   - Lead ball drift 0.0000 m, hips turn +30.0 / -30.0 deg, knees over the toes.
   - foot_db rows give turn_deg +30 / -30 (+ = to his left). The old st_pivot_left_hi reads -66.7 for "left", so mind the sign.
   - **NOT WIRED:** FREE PLAY has no slot that picks a take for a turn. Filmed with tools/walk4_film.gd mode=pivots.
     What the wiring needs is under "For Claude".
4. **Wired:** scripts/freeplay/FreeKeys.gd. W / S / A / D play st_in_d / st_out_d / st_l_d / st_r_d, and WAIT is st_wait_d.
   The SHIFT quick steps are unchanged.

## The ruler (4 steps each way, key held, FREE PLAY's chaining), standing-foot slide p95 m/s, gate 0.287
BEFORE = main today (WALK3's st_*_c + st_wait_c, read on the WALK3 branch: E:/FightCamp/wt_tmp/WALK3/ruler_game.log).
AFTER = this branch (docs/walk4/ruler_game.json).
| run | steps | start | joins | stop | 4-step travel (fwd, side) m | step s | rise m | calm p95 cm | leg snaps (>6 deg) |
|---|---|---|---|---|---|---|---|---|---|
| in, before (main) | 0.1 | 0.118 | 0.132 | 0.003 | [0.804,0.012] | 0.567 | 0.062 | 3.29 | 0 |
| in, **AFTER** | 0.134 | 0.111 | 0.131 | 0.002 | [0.8,0] | 0.567 | 0.055 | 5.43 | 5 |
| out, before (main) | 0.083 | 0.125 | 0.107 | 0 | [-0.805,-0.011] | 0.567 | 0.063 | 3.27 | 0 |
| out, **AFTER** | 0.11 | 0.084 | 0.092 | 0.002 | [-0.8,0] | 0.567 | 0.055 | 5.43 | 12 |
| left, before (main) | 0.101 | 0.117 | 0.113 | 0.003 | [0.017,0.804] | 0.567 | 0.062 | 3.29 | 0 |
| left, **AFTER** | 0.135 | 0.111 | 0.118 | 0.002 | [0.005,0.8] | 0.567 | 0.055 | 5.43 | 8 |
| right, before (main) | 0.084 | 0.127 | 0.108 | 0.001 | [-0.007,-0.803] | 0.567 | 0.063 | 3.27 | 0 |
| right, **AFTER** | 0.111 | 0.083 | 0.096 | 0.002 | [0.005,-0.8] | 0.567 | 0.055 | 5.43 | 7 |

- Bounce slide 0.089 on both, the ankle point travelling while the heel lifts about the ball. Stop slide 0.000-0.003.
  Sideways drift 0-0.5 cm in 0.8 m.
- Not bars, read worse than WALK3: calm p95 5.4 cm against 3.3; leg snaps 5-12 against 0 (worst 6.4-6.8 deg/frame² against
  3.1-3.8); join pop 3.6 cm against 1.1-1.9. They come from the 6-frame swing (WALK3: 7) at a 0.567 s step. The swing foot
  accelerates harder, and the ruler's calm and pop count feet.

## Bars
| bar | result |
|---|---|
| slide p95 < 0.287 in every segment | PASS: max 0.135 (steps, left) |
| drift < 3 cm in 0.8 m | PASS: 0-0.5 cm sideways |
| step time 0.55-0.60 s | PASS: 0.567 |
| foot rise < 10 cm | PASS: 5.5 cm |
| first_pose_err < 0.1 deg | PASS: 0.0396 (all 7 takes) |
| the guard held (tools/walk4_guard.gd) | PASS: glove drop 0.005 m every walk and the bounce, head bob 2.8-3.1 cm |
| knees: inside at most 2 cm, guard and every take (TOES both legs; FRONT both legs) | PASS: rear toes 0.0-1.0 cm, lead front 1.2-1.6 cm. **Main: 15 failures** (rear toes 6.4-8.8 cm, lead front 7.6-8.3 cm) |
| weight >= 2 cm toward the standing foot before the ball leaves | PASS: 2.3-2.4 cm. **Main: 0.6 cm** (4 failures) |
| critics 7+ every axis | side 8/8/7/8 PASS, front 8/7/8/8 PASS; **dense window 5/5/4 FAILED** |

## Critics (bar 7; no fun score; reports in docs/walk4/, each ends with its list to 10/10)
| film | feet and ground | weight | stance kept | joins | in | out | left | right | circle |
|---|---|---|---|---|---|---|---|---|---|
| WALK3, side | 8 | 7 | 6 | 8 | PASS 8 | PASS 8 | PASS 7 | PASS 7 | RE |
| **WALK4, side** | **8** | **8** | **7** | **8** | PASS 8 | PASS 8 | PASS 7 | PASS 7 | **PASS 8** |
| WALK3, front | 7 | 6 | 5 | 6 | RE | RE | PASS 7 | RE | PASS 7 |
| **WALK4, front** | **8** | **7** | **8** | **8** | PASS 8 | PASS 8 | PASS 8 | PASS 7 | PASS 7 |

Dense window (critic_dense_stop.md): the front film at 30 a second, 14.9-17.1 s: 2 steps in, the stop, 2 steps out.
Scores: the stop **5**, joins **5**, weight before the step **4**. Four rounds were run on the way here: 5/6/6, 5/4/4, 5/5/4, 5/5/4.
- **The statue (WALK3's open item 4).** The ruler says the stop is NOT frozen: after a step the head moves more than 2 mm on
  24 of 29 frames (the 1.2 cm absorb, then the 2.5 cm bounce at 2 Hz).
  - The critic still sees "two statue stretches of about 0.3 s". That is the sin^2 bounce's dwell at the top of each
    bounce, under its 1 px threshold.
  - Its ask is a bounce with no dwell, plus a 2-3 cm side-to-side sway and gloves that lag. Those are take changes to
    st_wait_d (author_wait.py: shape, sway, hand lag).
- **The one-frame torso pop at the start of a step out** (16.23 -> 16.27 and 16.80 -> 16.83: 6-8 px sideways, "with a twist").
  - It got smaller (hips 20 -> 12 mm a frame) but it is still seen. It falls on take frame 4, as the first foot leaves.
  - The take's own hips there move 9-12 mm a frame, smooth, so the twist has another source. Suspects: the join smoother's
    0.22 s blend ending, or FloorStand / the knee solve as the weight leaves one foot. Unproven: it needs the drawn pose
    with each kept layer switched off on that frame.
- **Weight 4:** "the rear heel peels up with no move onto the lead foot first (2 px or less)". From the front a 2.3 cm shift
  toward a foot behind him is mostly depth. Its 10/10 list asks for 2-3 cm sideways, which the front view shows.
- The 6 fps critics see none of this at 7+. The dense critic reads each frame pair to 1 px. Both are kept as they are.

## For Claude (outside this task)
1. **Wiring the pivots needs new code. None was written (brief item 3).**
   - (a) A turn slot in FreeBoxer: when the facing error to the bag passes about 25 deg (A / D circling), or on a key, play
     st_pivot_l_d / st_pivot_r_d as a "step".
   - (b) The take's turn moved onto the body. The pivot's hips yaw (turn_deg) would rotate the body node over the take, and
     the hips' yaw would be held off the bone track, as FightClips.hold_root_xz / RootPath do for travel today. Their path is
     only (x, z), so this is new code in FightClips + RootPath.
   - (c) face_bag must hold off during a pivot, or it fights the take's turn.
   - With those, the circle can pivot instead of side-stepping round. The side critic already passes the circle at 8; the
     WALK3 "circle ends narrow" did not come back in either critic this round.
2. **The dense window's last faults** are take work (author_wait.py: a bounce with no dwell, a sway, hand lag) plus one
   measurement: the drawn pose at take frame 4 with each kept layer off (JoinSmoother, FloorStand), to name the source of
   the twist pop.
3. **The guard is now 1.3 cm lower, its lead foot 30 deg straighter, and both knees over the toes.** Every take that starts
   from st_wait frame 0 (the SHIFT quick steps st_*_m, the punches' own guard) still has the old feet. If the quick steps
   get Cascadeur takes, they should start from guard_g.casc (E:/FightCamp/wt_tmp/WALK2B).

## Prior research
- Followed docs/WALK3_RESULT.md ("For Claude" item 2 is this brief), WALK2B_RESULT, and WALK2 s2 (step 15-25 cm, 0.55-0.6 s,
  weight before the foot).
- `prior_research.py guard stance knee pivot` names research/topics/footwork.md as the canonical page. Its other hits are the
  GUARDDMG1 design maps (the word "guard"); nothing there is about the stance's knees or a pivot take.
- The numbers here come from our own ruler and Cascadeur readback.

## Files
- **New:**
  - assets/anim/baked/steps/st_{in,out,l,r,wait,pivot_l,pivot_r}_d.res;
  - ops/Tools/cascadeur/walk4/ (guard_knee.py, author_step.py, author_pivot.py, foot_db_add.py, film.py);
  - tools/walk4_bake.gd (102 lines), walk4_guard.gd (83), walk4_film.gd (100), walk4_stop.gd (49);
  - tests/walk_knee_test.gd (193);
  - docs/walk4/: walk4_sheet.jpg, walk4_knees_closeup.jpg, walk4_stop_closeup.jpg, walk4_before_after.mp4,
    walk4_after_side / _front.mp4, walk4_pivots.mp4 + walk4_pivots_sheet.jpg, critic_brief.md, critic_brief_dense.md,
    critic_after_side.md / _front.md, critic_dense_stop.md, ruler_game.json.
- **Changed:**
  - scripts/freeplay/FreeKeys.gd (four step names + WAIT);
  - assets/data/foot_db.json (+7 rows, every other row byte for byte).
- **Work files outside git:**
  - E:/FightCamp/wt_tmp/WALK2B: guard_g.casc (the final guard; guard_d / guard_e / guard_f are the earlier rounds),
    rb_*_d.json, rb_pivot_*.json, step_*_d.casc, wait_d.casc, pivot_*_d.casc;
  - E:/FightCamp/wt_tmp/WALK4: film frames, logs, knee_main.log, stop.log, stop_out.log.

## Tests (watchdog AMBER at each start, the owner's game running; through godot_slot; --fixed-fps 30 where the brief's ruler uses it)
RESULT: tests/walk_knee_test.gd -> WALKKNEE failures=0 (on main's set st_*_c + st_wait_c: WALKKNEE failures=15)
RESULT: tests/walk_ruler_test.gd -> WALKRULER failures=0 (table notakes set=st_in_d,st_out_d,st_l_d,st_r_d)
RESULT: tests/freeplay_test.gd -> FREEPLAY failures=0
RESULT: tests/ring_steps_test.gd -> RINGSTEPS failures=0
RESULT: tests/freeplay_frame_order_test.gd -> FRAMEORDER failures=0
RESULT: tools/walk4_guard.gd -> WALK4_GUARD failures=0 (glove drop 0.005 m, bounce head bob 0.028 m)
RESULT: tools/walk4_bake.gd -> WALK4_BAKE st_*_d first_pose_err=0.0396 deg OK (7 takes)

WALK4 DONE (FAILED: the dense-window critic 5 / 5 / 4; every ruler bar and both 6 fps critics pass)
