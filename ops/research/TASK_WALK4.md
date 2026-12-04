# WALK4 - walking, round 4: the guard's rear knee, the weight before the step, the pivots (S599)

Kind: animation takes (Cascadeur) + the take data FREE PLAY reads + measurement and films.
Model: claude-opus-5-5.
Discipline: boxing (footwork, FREE PLAY).
Why: WALK3 (docs/WALK3_RESULT.md, on main) passes every ruler bar (standing-foot slide at most 0.13 m/s in every segment, gate
0.287; main before 0.33-1.52) and FREE PLAY now plays the new set. Its critics: side 8 / 7 / 6 / 8, front 7 / 6 / 5 / 6 (feet and
ground / weight / stance kept / joins) - "WALK3 FAILED: critics' bar 7". What holds it under 7, each a take or take data:
1. THE REAR KNEE CAVES INWARD through the whole film - it is the guard itself (st_wait frame 0, the refitted Mixamo pose every take
   starts and ends in). Claude saw it too in docs/walk3/walk3_stop_closeup.jpg (front rows).
2. THE FIRST STEP LEAVES BEFORE THE WEIGHT MOVES: the takes shift the weight 3 cm in frames 2-4, but FreeBoxer starts a step at
   move_s[0] - 0.05 s (frame ~2.5), so the shift is mostly skipped.
3. THE CIRCLE ENDS NARROW: the set has no pivot, the facing turns while the feet only side-step. The head pitches in the circle.
4. "Every stop is a frozen statue" (front critic) - probably a sampling artefact (stills 0.5 s apart = one bounce period); unproven.
Owner S598: "i still have not seen a good simple walking animation from you are you sure we are ready for that ?"

## METHOD (quote it in the result)
THE TAKE IS THE FIX. No correction layer, timer or offset in scripts/fight3d or scripts/freeplay. The take names and the foot_db
rows FREE PLAY reads are data, not a layer.

## Do, in this order
1. RE-KEY THE GUARD (frame 0) in Cascadeur: the rear knee out over the toes (knee tracks the foot's direction, no valgus), everything
   else as it is (gloves, head, stance length 0.438 x 0.367 ball to ball). Then re-key the five takes from that frame 0 with the same
   scripts (ops/Tools/cascadeur/walk2b/author.py, walk3/author_wait.py): st_in / st_out / st_l / st_r / st_wait, new files with the
   suffix _d; first and last frame = the new guard, feet pinned as before.
2. THE WEIGHT SHIFT INSIDE THE WINDOW: make the step's foot_db move_s[0] (the _d takes) sit at the start of the weight shift, or
   move the shift later inside the take, so the shift plays before the foot leaves. Data or take - never FreeBoxer code.
3. THE PIVOTS: two takes (pivot left, pivot right, about 30 deg each) on the lead foot's ball, the rear foot sweeping, ending in the
   guard. Wire them where the slow circle turns today ONLY if FREE PLAY already has a slot that picks a take for a turn; if it needs
   new code, bake and film the takes with a tool script and REPORT what the wiring needs - do not write it.
4. THE SAME RULER AND FILMS (walk_ruler.gd, walk_split.gd, walk_film.gd, walk3_guard.gd; WALK3's plan and cameras), BEFORE = main
   today (WALK3's set), AFTER = this branch; one sheet; a front close-up of the guard's knees before / after, whole man in frame.
5. CRITICS: two fresh (side, front), docs/walk3/critic_brief.md copied to docs/walk4/, plus a DENSE window (video_critic_frames.py
   --dense, 30 fps) over one stop and one step, so the "frozen statue" is settled either way. Bar 7 on every axis, list to 10/10.

## Bars
Every WALK3 ruler bar still passes (slide p95 under 0.287 in every segment, drift under 3 cm, step 0.55-0.60 s, rise under 10 cm,
first_pose_err under 0.1 deg, the guard held). New: the rear knee's sideways offset from the line hip-to-ankle, front view, inward
no more than 2 cm in the guard and through every take (print it for main too: red first). The weight (pelvis) moves at least 2 cm
toward the standing foot before the stepping foot's ball leaves the floor. Critics 7+ on every axis.

## OWNED FILES
assets/anim/baked/steps/st_*_d.res and the pivot takes (new), assets/data/foot_db.json (their rows), scripts/freeplay/FreeKeys.gd
(take names only), ops/Tools/cascadeur/walk4/ (new), tools/walk4_*.gd (new, each under 300 lines), tests/walk_knee_test.gd (new),
docs/walk4/, docs/WALK4_RESULT.md. NOT scripts/fight3d, NOT FreeBoxer / FreeRing code, NOT scripts/ui/fight4. Worktree
E:/FightCamp/wt/walk2b (branch walk4 off main, seeded). Cascadeur work files E:/FightCamp/wt_tmp/WALK2B. Commit by pathspec, push
the branch, do NOT merge to main (Claude opens the sheet and merges). Godot only through python ops/Tools/godot_slot.py; windowed
only on the hidden desktop, one at a time; images and films with the file tool only; nothing opens on the monitors. The owner may
be playing a game: stop on a watchdog RED and wait for AMBER.

## Test command
python ops/Tools/godot_slot.py run --who WALK4 -- <godot> --headless --audio-driver Dummy --path . --script res://tests/walk_knee_test.gd

## Contract
- OWNS: scripts/freeplay/FreeKeys.gd, tests/walk_knee_test.gd, docs/WALK4_RESULT.md
- RED_TEST: tests/walk_knee_test.gd
- REGRESSION: tests/walk_ruler_test.gd, tests/freeplay_test.gd, tests/ring_steps_test.gd, tests/freeplay_frame_order_test.gd
- VISUAL: docs/walk4/

## Feedback loops
None: no game value changes; takes and take data.

## Prior research
Followed: docs/WALK3_RESULT.md ("For Claude" item 2 is this brief), docs/WALK2B_RESULT.md, docs/WALK2_RESULT.md s2 (a real boxer's
step and stance, the reference numbers), THINKLIFE3's METHOD line. Run python ops/Tools/prior_research.py guard stance knee pivot and
name what it adds.

## What would a human do?
A boxing coach fixes the stance before the step: rear knee bent and pointing where the toes point, weight on the balls. Then the
step starts with the weight, and a turn is a pivot on the lead foot, never a side-step.

## Prefab check
ops/Tools/cascadeur/walk2b/ and walk3/ (the whole pipeline), the ruler, split, film and guard tools, the critic tool's --dense mode.

## The exact functions the game runs
scripts/freeplay/FreeKeys.gd (the take names and WAIT), FreeBoxer's step start (move_s[0] from assets/data/foot_db.json), FreeRing
`_process` (already ordered by WALK3).

## Acceptance
walk_knee_test red on main and green here; the regression tests green; every bar or WALK4 FAILED: <bar> with the table; the sheet,
the knee close-up, the before / after film; the critic reviews; pushed. `RESULT:` lines. Print WALK4 DONE.
