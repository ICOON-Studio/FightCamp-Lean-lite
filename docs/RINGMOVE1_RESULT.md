# RINGMOVE1 - two men moving on the ring between exchanges, in 3D, filmed: does it slide? (S601)

Task: ops/research/TASK_RINGMOVE1.md. Branch `ringmove1` off origin/main, worktree E:/FightCamp/wt/walk2b. Not merged.
Nothing in scripts/ changed and nothing is wired into the game: four new tools and this page.

**METHOD (quoted from the task):** "THE REAL-TIME MIX WAS PARKED FOR SLIDING ... MOTION IS NOT MADE FROM STILLS. THE TAKE IS THE
FIX, THE GAME MUST PLAY THE TAKE, AND THE FILM MUST SHOW THE GAME (WALK7). EVERY ANIMATION TASK IS MEASURED AGAINST REAL FILM
(REFHIT1)."

## The answer
**It does not hold.** Two causes, each shown by a control arm:
1. **The turn.** Two men who keep facing each other must turn on almost every step, and the only turn the game has is
   FreeBoxer.face_bag spinning the body about its root. That spin drags both planted feet 30-120 mm a step.
2. **The second body.** In straight lines with no turn, the walking takes hold on the red man (mh_boxer_01, the control: worst
   5.6 mm a step). On the blue man (mh_boxer_03, the smaller one), the same steps slide: median 11.5 mm, worst 62 mm at a
   reversal, 33% over the bar.
 Whoever circles is over the 12 mm bar on 83-100% of his
steps. The side camera follows and the canvas is plain, so in stills it is hard to see. In the dense strips and the films the
boots change angle and place without lifting.
So the fight stays turn by turn until we have turning steps (below).

## Decided by Claude
1. **No new fix layer.** Each man is FREE PLAY's own mover: scripts/freeplay/FreeBoxer.gd with FreeKeys' st_*_g takes (WALK7),
   the join smoother, RootPath and face_bag. The men are mh_boxer_01 (red) and mh_boxer_03 (blue) in the fight's ring
   (FreeRing's stage: RingSet, BoxerBuild, the takes raw, KEEP layers only).
   tools/ringmove1_script.gd only HOLDS EACH MAN'S KEYS, frame by frame, as a player would. It also sets where he looks (his
   "mark", FreeBoxer's bag), moved to the other man only when one of his steps STARTS, so he never re-aims while waiting.
   A man who has drifted more than 12 deg off his line takes a side step toward the other man. That is the only turn
   rule, and it is a step, never a spin.
2. **The orders** (40 s each, seeded 601-604; A gives the order, B answers 0.3 s late):
   - press: A steps in when over 1.35 m. B keeps 1.6-2.0 m, gives ground, and circles off the ropes, keeping one side for 1.8 s.
   - long: A keeps 1.6-1.9 m. B steps in, waits and leaves on a seeded plan.
   - circle: A steps to his lead side around B at 1.6-1.9 m. B keeps 1.4-1.75 m and cuts him off with a step to his own right.
   - hold: both wait at 1.6-1.9 m, with LIVEGUARD2's hand events that need no hold: reach, drop and tap.
   The speed cap is the takes' own rate: one 0.6 s step at a time.
   **Control arm** ("control", 16 s): one man alone does 7 steps right, 7 left, 5 in and 5 out, looking at a point 60 m away
   (walk_ruler's FAR). He never turns, and nothing of the orders runs.
   - Filmed (side) with A walking.
   - Measured headless with each man in turn (arg control_man=0|1).
3. **The measure**, tools/ringmove1_measure.py, works on every drawn frame of the film run itself: both men's balls, ankles, hips,
   head, root and facing. The film run and the headless run give the same numbers.
   - A ball is planted when it has been within 1 cm of its lowest point for 3 frames in a row. This is walk_ruler's rule,
     tightened so the frame a swinging foot touches down is not counted as slide.
   - A take's slide = the floor travel of its worse ball while planted. The bar is 12 mm a step.
   - The other checks are crossed legs, the turn per step (bar 15 deg), the distance against the order's band, overlap
     (hips under 0.45 m or heads under 0.30 m apart), and facing (more than 20 deg off the other man).
   - Note: tools/ground_lock.py measures pictures (2D boots against shadows), not 3D joints. So the 3D ball numbers here use
     walk_ruler's rule, the same one WALK7's FOOTSUM used.
4. **Three lenses, one 40 s take each, no cuts.**
   - side: the fight's broadcast main shot (RingCamera "main": 3.1 m from the pair, lens at 1.85 m, side-on, eased), with RopeFade
     on the near ropes.
   - shoulder: over A's right shoulder at B.
   - top: GROUNDVIEW1's view, 0.5 m off the vertical, the pair's line across the picture.
   Both men are whole, head to feet, in every side and top picture. There is no text near the men; the time stamp is only in the
   sheets' corners.
5. **One film tool: tools/ringmove1_film.gd extends tools/walk7_film.gd.** It keeps WALK7's rule: the men are placed once,
   before the first picture, and the tool never moves anyone on a filmed frame. Each render was one Godot job through
   godot_slot on the hidden desktop, after a watchdog check that was not RED.
   **One-rep trial first:** 10 s of press from the side (docs/ringmove1/trial_press_side.jpg), opened before anything else was
   filmed.

## The numbers (the film runs; every row 40 s, control 16 s)
| order | man | steps a 10 s | planted slide a step: worst / median | steps over 12 mm | turns over 15 deg | crossed | distance m: range, mean (band, % in it) | overlap | facing off | both still |
|---|---|---|---|---|---|---|---|---|---|---|
| press | A | 10.5 | 111 / 88 mm | 83% | 0 (max 9.8) | 0 | 0.95-1.77, 1.22 (1.15-2.0, 67%) | 0 | 0% | 0% |
| press | B | 16.5 | 119 / 57 mm | 100% | 5 (max 20.7) | 0 | | | 0% | |
| long | A | 15.0 | 66 / 11 mm | 23% | 0 | 0 | 1.51-1.98, 1.74 (1.6-1.9, 37%) | 0 | 0% | 4% |
| long | B | 14.5 | 84 / 19 mm | 100% | 0 | 0 | | | 0% | |
| circle | A | 4.7 | 70 / 41 mm | 100% | 0 | 0 | 1.41-1.90, 1.64 (1.6-1.9, 90%) | 0 | 0% | 70% |
| circle | B | 3.7 | 119 / 70 mm | 100% | 1 (16.2) | 0 | | | 0% | |
| hold | A / B | 0 | waits with events: worst 202 / 415 mm (the event pop) | - | 0 | 0 | 1.75-1.76 (100%) | 0 | 0% | 70% |
| **control** | A (mh_boxer_01) | 15.0 | **5.6 / 3.6 mm** | **0%** | 0 (max 0.2) | 0 | - | 0 | - | - |
| **control** | B (mh_boxer_03) | 15.0 | **61.9 / 11.5 mm** | **33%** | 0 (max 0.2) | 0 | - | 0 | - | - |

- Step length: 0.20 m a step everywhere (foot_db's travel) = **1.3 head widths** (our head 0.155 m).
- The wait loop alone (st_wait_f, B standing in the control): 13.9 mm of ball travel a 1 s loop, under 0.5 mm a frame.
- Where it comes from (headless trace, ops/previews/s601_ringmove1/dbg_step.py): in a side step, while both balls are down,
  each ball moves 4-8 mm a frame. The body turns 3-10 deg in the step (face_bag eases him onto his new line). A ball 0.3 m
  from the root moves about 5 mm for each degree. In the control, the same takes with no turn move a planted ball 0.1-0.5 mm a
  frame.
- The same takes on the two bodies (the control, no turn):
  - The red man holds every step, the reversals included.
  - The blue man (mh_boxer_03) slides 10-20 mm on plain straight steps and 62 mm at the right-to-left reversal (4.72 s).
  - This matches the orders: B's straight back-steps in press read 20-33 mm with no turn, and long B's out-to-in reversal at
    2.39 s reads 62 mm.
  - The likely cause, not traced this round: the take's hip path is played in metres, the same on every body, so a man of
    another size carries his planted feet with it. The walk tests run on one body only.
- hold: FREE PLAY's mover plays LIVEGUARD2's event takes raw. Their first frame moves both feet 9-16 cm, so they **pop**.
  Played without a hip path ("guard", filmed), the body stays put and the feet still pop. Played with their hip path ("wait",
  tried headless), they also carry the men 0.3 m.
  LIVEGUARD2 played them in its own player (LoopBlend from the loop's frame 0), which FREE PLAY does not have.

## The real-film ruler (tools/refhit_between.py)
Rodriguez v Lopez, real speed, 30 fps: LIVEGUARD2's copy, used for reference only. The video is not in git and nothing of it is
copied. The stretches are ones LIVEGUARD2 coded as "waiting at range". The feet were coded by eye on time-stamped sheets (one
tile every 0.2 s, against a rope logo, about 10 px of noise; a move counts at about 20 px).
**Only 7.8 s could be coded for both men, not the 60 s asked for.** The highlight cuts every few seconds, the referee and
the apron hide Lopez's feet most of the time, and MediaPipe found both men in 9 of 60 frames (LIVEGUARD2). The sheets are in
ops/previews/s601_ringmove1/ref/ (g434.jpg, g576.jpg, not in git); the codes are in codes.csv.

| | real film (7.8 s, both men) | ours, press / long | ours, circle / hold |
|---|---|---|---|
| steps a 10 s a man | **10.9** (Rodriguez 14.1, Lopez 7.7); REFHIT1 guard: a foot moves every 0.3-0.7 s | 10.5-16.5 | 0-4.7 |
| step length | about **1.0 hw** (1.0-1.5) | 1.3 hw | 1.3 hw |
| both men still (0.2 s tiles) | **56%** | 0-4% | 70% |

Our step rate is the film's in press and long. But our men never stand still together there (0-4% against 56%), and in circle
and hold they stand still more than real men do. That is the orders script, not the takes; it is tuned in the script, not in
animation.

## Blind notes (side, shoulder and top films and sheets, each opened at full size)
**press**
- The side view keeps both men whole all 40 s.
- B, the man giving ground, slides most: his side steps off the ropes 3.8-8.6 s and 19-21 s (dense strip
  dense_press_side.jpg: 8.90-9.03, B's front boot turns and shifts with no lift).
- A faded rope ghost crosses the feet at 7-10 s and 17.5-21 s. That is RopeFade on the near rope, which the eye catches.
- shoulder: A's back hides most of B for long stretches.

**long**
- A's in-out steps read cleanly.
- B (the second body) slides on the reversals (out to in at 2.4, 7.4 and 29.6 s), and A on his side steps (28.9-30.7 s).

**circle**
- A circles in a steady rhythm. B's cut-off steps to the right are the worst in the film (dense strip 11.33-11.47 s: the front
  boot shifts on the floor).
- The top view shows the pair turning together like a record. The bodies turn more than the feet step.

**hold**
- A pop at every hand event (dense_hold_side.jpg: 2.10 -> 2.17 s, B's stance jumps in one frame; also 2.43 -> 2.50 s). Between
  events the waits are calm.

**control**
- Feet planted and quiet on every step (dense_control_side.jpg). No slide seen.

**All cameras**
- A light glint flashes in the top-left corner now and then.
- The top view is high, so the men are small: whole in frame, but at reading size only for the pair's path.

## What one more take would have to fix
1. **Turning steps: the turn inside the take.** Step takes that turn 10-15 deg about the planted ball, with the swing foot
   landing on the new line. Then the facing is applied ONLY through those takes, and face_bag never turns a body with a ball
   down. This is a take plus the mover choosing it; it is not a layer. It is the whole slide in this film: without a turn the
   same takes hold (control 5.6 mm).
2. **Every body, not one.**
   - The step takes hold on mh_boxer_01, but not on mh_boxer_03: median 11.5 mm and 62 mm at a reversal, with no turn at all.
   - Before more takes are keyed, trace whether the hip path must be played at each man's own leg length. Then key or check
     the takes on two bodies; the walk tests only ever measure one.
3. **Hand events on the wait's own feet** (re-keyed on st_wait_f's stance), or played the way LIVEGUARD2 played them. As they
   are, they pop the feet 9-16 cm.
4. Not animation: the orders script stands both men still only 0-4% of the time in press and long, against the film's 56%.

## Files
- tools/ringmove1_script.gd (367 lines): Duo (two men on FREE PLAY's mover in the ring), Orders, headless run, save_track.
- tools/ringmove1_film.gd (151): the three lenses; extends tools/walk7_film.gd.
- tools/ringmove1_measure.py (182): the numbers, and `sheet` for contact sheets and dense strips.
- tools/refhit_between.py (79): real-film sheets and the score.
- docs/ringmove1/:
  - <order>_<side|shoulder|top>_<a|b>.jpg: 0-20 s and 20-40 s, a tile every 0.5 s.
  - control_side_all.jpg, trial_press_side.jpg.
  - dense_<press|circle|hold|control>_side.jpg: the feet every 2 frames.
  - Every sheet is under 300 KB.
- Films (not in git): ops/previews/s601_ringmove1/ringmove1_<order>_<cam>.mp4 (12) and ringmove1_control_side.mp4. The tracks
  are film/<order>_track.json.

RESULT: tools/ringmove1_script.gd order=press secs=10 (one-rep trial) -> RINGMOVE1_SCRIPT frames=300 steps A=7 B=16
RESULT: tools/ringmove1_film.gd -> RINGMOVE1_FILM press/long/circle/hold 1200 pictures x 3 cams, control 480 x 1 (one Godot job each)
RESULT: tools/ringmove1_measure.py press -> A slide worst 111.1 mm median 87.5 (83% over 12); B 118.6 / 56.6 (100%); overlap 0; crossed 0
RESULT: tools/ringmove1_measure.py long -> A 65.7 / 10.9 (23%); B 84.3 / 19.2 (100%); in band 37%; both still 4%
RESULT: tools/ringmove1_measure.py circle -> A 69.8 / 41.4 (100%); B 119.3 / 69.6 (100%); in band 90%
RESULT: tools/ringmove1_measure.py hold -> no steps; event pops worst 201.9 / 414.9 mm; both still 70%
RESULT: tools/ringmove1_measure.py control (no turn) -> slide worst 5.6 mm median 3.6, 0% over 12 mm
RESULT: tools/refhit_between.py score -> BETWEEN both coded 7.8 s | 10.9 steps a 10 s a man | step ~1.0 hw | both still 56%
RESULT: tests/walk_chain_foot_test.gd (--fixed-fps 30, as WALK6/7 ran it) -> WALKCHAIN failures=0
RESULT: tests/file_limits_test.gd -> PASS
(Through tools/run_tests.sh, which has no --fixed-fps, walk_chain_foot_test reads wait_feet 14.76 and wait_drift 8.18, both
FAIL. WALK7 recorded this frame-clock failure on every set; this branch changes no file that test runs.)

RESULT: tools/ringmove1_script.gd order=control control_man=1 (B, no turn) -> slide worst 61.9 mm median 11.5, 33% over 12 mm

VERDICT: does not hold. The feet slide on every turning step (face_bag's root spin) and pop on the hand events. On the second
body (mh_boxer_03) the steps slide even in straight lines. Next: turning steps (the turn inside the take), checked on two
bodies.
