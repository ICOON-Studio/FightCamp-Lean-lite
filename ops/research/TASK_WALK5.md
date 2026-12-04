# WALK5 - walking, round 5: fix the stop (S599)

Kind: animation takes (Cascadeur) + one measurement. No game code.
Model: claude-opus-5-5.
Discipline: boxing footwork (FREE PLAY's walk; the practice room waits on it).
Owner S599, asked "Is this walk good enough to build the practice room on, or should the next round fix the stop first?":
"Fix the stop first". Owner S598: "i still have not seen a good simple walking animation from you are you sure we are ready for
that ?"

## METHOD (quote in the result)
THE TAKE IS THE FIX. No correction layer, timer or offset in scripts/fight3d or scripts/freeplay. The take names and the foot_db
rows FREE PLAY reads are data, not a layer. If the measurement in step 1 names a kept layer (JoinSmoother, FloorStand, the knee
solve) as the source of the pop, DO NOT patch it: report the frame, the layer and the numbers under "For Claude" and fix what the
takes can fix.

## Where it stands (docs/WALK4_RESULT.md, on main)
Every ruler bar passes; the 6 fps critics are side 8/8/7/8, front 8/7/8/8. The DENSE 30 fps window over a stop and the steps around
it (front film, 2 steps in, the stop, 2 steps out) scores the stop 5, joins 5, weight before the step 4. Its three faults:
1. THE STATUE: two stretches of about 0.3 s where nothing moves more than 1 px - the sin^2 bounce dwells at its top.
2. THE POP: a one-frame torso move "with a twist" at the start of a step out, on take frame 4 as the first foot leaves (6-8 px
   sideways). The take's own hips move 9-12 mm a frame there, smooth: the source is unproven.
3. THE WEIGHT READS SMALL: 2.3 cm toward a foot behind him is mostly depth from the front; "the rear heel peels up with no move
   onto the lead foot first".

## Do, in this order
1. MEASURE THE POP FIRST (no take touched yet): tools/walk5_pop.gd - the drawn pose (hips, chest, head world position and yaw) on
   every frame of "stop, then a step out" in FREE PLAY's own chaining, four runs: as the game plays it; JoinSmoother off; FloorStand
   off; both off. Print the per-frame deltas round take frame 4 and name the source. A run with a layer off is a MEASUREMENT only
   (a tool switch, never a game setting). Also print the same frames of the take alone (no game), as the control arm.
2. THE BOUNCE WITH NO DWELL (ops/Tools/cascadeur/walk5/author_wait.py from walk3's): the vertical curve never holds - no frame pair
   in the loop with a head move under 2 mm (today the top of each bounce); add a side-to-side weight sway of 2-3 cm at half the
   bounce rate (one foot loads, then the other; both feet stay pinned, slide gate as before) and gloves that lag the body by 2-3
   frames with a drop of at most 1 cm (the guard-held bar stays). Loop seam: first = last frame, velocity matched.
3. THE WEIGHT SEEN FROM THE FRONT: in the four steps, the shift before the foot leaves gains a sideways part the front camera can
   see - 2-3 cm across, hips and head together, over the same 5-frame ramp (the hips may not move more than 12 mm in one frame);
   the rear heel does not lift before the hips have moved 1.5 cm.
4. THE POP, IF THE TAKES OWN IT: re-key the frames round the first foot leaving so chest yaw changes at most 1.5 deg a frame and
   the torso at most 12 mm a frame. If step 1 names a layer, leave it and report.
5. THE STOP ITSELF: the landing absorb (1.2 cm) must hand over to the bounce with no flat frame: the join step -> wait is checked
   in the game's chaining, head move per frame never under 2 mm for more than 2 frames in a row over the 1.5 s after a stop.
6. New takes are named _e (st_in_e / st_out_e / st_l_e / st_r_e / st_wait_e); FreeKeys.gd gets the names. The pivots stay as they
   are, not wired.
7. FILMS AND CRITICS: the WALK4 films again (side, front, before = main today / after), plus the dense 30 fps window over the same
   stop, and a SECOND dense window over "stand 2 s, step left, stop, step right". Critics as WALK4 (docs/walk4/critic_brief.md and
   critic_brief_dense.md: copy to docs/walk5/, keep "his left foot is on YOUR right", legs named lead / rear; no fun score; each
   ends with its list to 10/10). Bar 7 on every axis of the 6 fps films AND of both dense windows. Three critic rounds at most on
   the dense windows, then report what is left.

## Bars
- tests/walk_stop_test.gd (new, RED on main): over 1.5 s after a stop and over the whole wait loop, no run of more than 2 frames
  with a head move under 2 mm; the wait loop's hips travel 2-3 cm side to side; the pre-step shift is at least 2 cm across the
  camera's front axis before the ball of the stepping foot leaves; chest yaw at most 1.5 deg a frame and torso at most 12 mm a
  frame through each step's first 8 frames (the take alone, and in the game's chaining - if only the chained run fails, that is
  the layer finding, report it and gate the take alone).
- Every WALK4 bar still passes: slide p95 < 0.287 in every segment, drift < 3 cm, step 0.55-0.60 s, rise < 10 cm, first_pose_err
  < 0.1 deg, the guard held (glove drop at most 1 cm now, with the lag), walk_knee_test failures=0.
- Not bars, report beside WALK4: calm p95, leg snaps, join pop.

## OWNED FILES
assets/anim/baked/steps/st_*_e.res (new), assets/data/foot_db.json (their rows only), scripts/freeplay/FreeKeys.gd (take names
only), ops/Tools/cascadeur/walk5/ (new), tools/walk5_*.gd (new, each under 300 lines), tests/walk_stop_test.gd (new), docs/walk5/,
docs/WALK5_RESULT.md. NOT scripts/fight3d, NOT FreeBoxer / FreeRing / JoinSmoother / FloorStand code, NOT scripts/ui/fight4.
Worktree E:/FightCamp/wt/walk2b (make branch walk5 off main there; it is seeded). Cascadeur work files E:/FightCamp/wt_tmp/WALK2B
(guard_g.casc is the guard). Commit by pathspec, push the branch, do NOT merge to main (Claude opens the films' sheets and merges).
Godot only through python ops/Tools/godot_slot.py; windowed only on the hidden desktop, one at a time; images and films with the
file tool only; nothing opens on the monitors. The owner may be playing a game: stop on a watchdog RED and wait for AMBER.

## Test command
python ops/Tools/godot_slot.py run --who WALK5 -- <godot> --headless --audio-driver Dummy --path . --script res://tests/walk_stop_test.gd

## Contract
- OWNS: scripts/freeplay/FreeKeys.gd, tests/walk_stop_test.gd, docs/WALK5_RESULT.md
- RED_TEST: tests/walk_stop_test.gd
- REGRESSION: tests/walk_knee_test.gd, tests/walk_ruler_test.gd, tests/freeplay_test.gd, tests/ring_steps_test.gd, tests/freeplay_frame_order_test.gd
- VISUAL: docs/walk5/

## Feedback loops
None: no game value changes; takes and take data.

## Prior research
Followed: docs/WALK4_RESULT.md (the dense window's three faults and "For Claude" item 2 are this brief), docs/walk4/
critic_dense_stop.md (its list to 10/10), docs/WALK3_RESULT.md, THINKLIFE3's METHOD line (waiting fighters are fixed in the takes:
knee bend, heel lift, toe bounce), ops/research/J18_THE_OTHER_SEVENTY_PERCENT.md (locomotion between punches). Run
python ops/Tools/prior_research.py idle bounce sway stop dwell and name what it adds.

## What would a human do?
A boxer never stands still: he rocks from foot to foot on the balls, the hands ride a beat behind the body, and a step starts
with the hips going over the foot that stays. A stop is the step's last bounce, not a freeze.

## Prefab check
ops/Tools/cascadeur/walk2b, walk3, walk4 (the whole pipeline: author_wait.py, author_step.py, foot_db_add.py, film.py),
tools/walk4_stop.gd (the per-frame head reading), walk4_bake / guard / film, the ruler, the critic tool's --dense mode.

## The exact functions the game runs
scripts/freeplay/FreeKeys.gd (MOVES, WAIT), FreeBoxer's step start (move_s[0] / move_s[1] from assets/data/foot_db.json,
STEP_LEAD_S), FreeRing `_process`, the join smoother and FloorStand as FREE PLAY calls them (read, never edited).

## Acceptance
walk_stop_test red on main and green here; the regression tests green; step 1's table with the pop's source named; every bar or
WALK5 FAILED: <bar> with the table; the sheet, both dense windows' strips, the before / after film; the critic reviews; pushed.
`RESULT:` lines. Print WALK5 DONE or WALK5 FAILED: <bar>.
