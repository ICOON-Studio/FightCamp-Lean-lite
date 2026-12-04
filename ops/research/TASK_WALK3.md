# WALK3 - walking, round 3: the bounce loop re-keyed, FREE PLAY places the body on the frame it draws, the new steps wired (S599)

Kind: animation takes (Cascadeur) + one ordering fix + measurement and films.
Model: claude-opus-5-5.
Discipline: boxing (footwork, FREE PLAY and the 3D ring).
Why: WALK2B (docs/WALK2B_RESULT.md, on main) re-keyed the four steps: standing-foot slide inside the steps 0.26 m/s on all four
(gate 0.287; before 0.38-1.32), straight (1.2 cm drift), 0.57 s a step. Fresh critics: side 6/6/5/6, front 6/7/6/6 (before 4/5/4/5
and 5/6/5/6) - better, under the bar of 7. It named the two causes left, both outside its files:
(a) the bounce loop st_wait slides its own feet (start out of it 0.48-0.59 m/s, stop into it 0.41, the bounce itself 0.33) - the
    critics' top defect, "both feet glide at every stop";
(b) FREE PLAY places the body one frame behind the pose it draws (scripts/freeplay/FreeRing.gd `_process` runs boxer.tick ->
    RootPath.place before the AnimationPlayer advances): with only the order changed the same takes read 0.08-0.10 m/s.
Owner S598: "i still have not seen a good simple walking animation from you are you sure we are ready for that ?"

## METHOD (quote it in the result)
THE TAKE IS THE FIX (WALK2 phase 1). No correction layer, timer or offset in scripts/fight3d or scripts/freeplay. Item 2 below is
not a layer: it is the order of two calls that are already there (a defect), decided by Claude.

## Do, in this order
1. RE-KEY st_wait (the guard bounce loop) in Cascadeur with WALK2B's tools (ops/Tools/cascadeur/walk2b/: pose_fbx.py, import_rig.py,
   author.py, readback.py; tools/walk2b_bake.gd): both feet IK-pinned for the whole loop, the bounce in the knees and heels (heel
   lift, no sole travel), frame 0 unchanged (it is the pose every step starts and ends in - first_pose_err under 0.1 deg), the loop
   seamless. New file beside the old (st_wait_c.res); the old stays for the before film.
2. THE ORDER FIX: make FREE PLAY place the body from the pose of the SAME frame (the AnimationPlayer advances, then RootPath.place).
   The smallest change that does it (process order / manual advance); no new node, no smoothing, no offset. First a test that is red on
   main: tests/freeplay_frame_order_test.gd - over a 4-step walk the planted foot's world speed, measured on the drawn frame, stays
   under the gate; on main it reads the hips' speed. Check whether scripts/fight3d has the same order (RootPath users); if it does,
   REPORT it with the measurement - do not change fight3d in this task.
3. WIRE the new set: FREE PLAY plays st_in_c / st_out_c / st_l_c / st_r_c and st_wait_c. (The data that names the takes, not a new layer.)
4. THE SAME RULER AND FILMS: tools/walk_ruler.gd + tools/walk_split.gd (inside the steps, the joins, the start, the stop, the bounce),
   tools/walk_film.gd side and front, the same plan as WALK2B, BEFORE (main today) and AFTER side by side, one sheet, opened with the
   file tool. Close-ups of the stop frames, whole man head to boots.
5. Two fresh critics (side film, front film) with docs/walk2b/critic_brief.md copied to docs/walk3/; bar 7 on every axis; each ends
   with the list to 10/10. Run them from this worker only if a nested launch is possible; otherwise leave the launch lines.

## Bars
Standing-foot slide p95 under 0.287 m/s in EVERY segment (inside the steps, joins, start, stop, bounce) as FREE PLAY plays it; drift
under 3 cm in 0.8 m; step time 0.55-0.60 s; foot rise under 10 cm; first_pose_err under 0.1 deg on every take; the guard held (lead
glove above the chin every frame).

## OWNED FILES
assets/anim/baked/steps/st_wait_c.res (new), assets/data/foot_db.json (the new take's rows), ops/Tools/cascadeur/walk3/ (new),
tools/walk3_*.gd (new, each under 300 lines), scripts/freeplay/FreeRing.gd (the order of the tick only) and the freeplay data that
names the step takes, tests/freeplay_frame_order_test.gd (new), docs/walk3/, docs/WALK3_RESULT.md. NOT scripts/fight3d, NOT
scripts/ui/fight4, NOT assets/fight4. Worktree E:/FightCamp/wt/walk2b (branch walk3 off main, already seeded). Commit by pathspec,
push the branch, do NOT merge to main (Claude opens the sheet and merges). Godot only through python ops/Tools/godot_slot.py;
windowed only on the hidden desktop, one at a time; images and films with the file tool only; nothing opens on the monitors. The
owner may be playing a game: stop on a watchdog RED and wait for AMBER.

## Test command
python ops/Tools/godot_slot.py run --who WALK3 -- <godot> --headless --audio-driver Dummy --path . --script res://tests/freeplay_frame_order_test.gd

## Contract
- OWNS: scripts/freeplay/FreeRing.gd, tests/freeplay_frame_order_test.gd, docs/WALK3_RESULT.md
- RED_TEST: tests/freeplay_frame_order_test.gd
- REGRESSION: tests/walk_ruler_test.gd, tests/freeplay_test.gd, tests/ring_steps_test.gd
- VISUAL: docs/walk3/

## Feedback loops
None: no game value changes; the takes and one call order.

## Prior research
python ops/Tools/prior_research.py walk step footwork locomotion (WALK2B ran it). Followed: docs/WALK2B_RESULT.md (the two causes),
docs/WALK2_RESULT.md s2 (a real boxer's step, the reference numbers), THINKLIFE3's METHOD line (the waiting fighters are fixed in the
takes: IK-pinned feet, knee bend, heel lift, toe bounce), FIGHTPLAYER2 / NATURAL scopes.

## What would a human do?
An animator pins both feet for an idle and lets the knees and heels carry the bounce; a programmer makes sure the body is moved by
the same frame that is drawn before blaming the clip.

## Prefab check
ops/Tools/cascadeur/walk2b/ (the whole pipeline), tools/walk_ruler.gd, walk_split.gd, walk_film.gd, walk2b_bake.gd, the `-- inorder`
diagnostic WALK2B added to the ruler.

## The exact functions the game runs
scripts/freeplay/FreeRing.gd `_process` -> boxer.tick -> RootPath.place; the AnimationPlayer under the boxer; the step table FREE
PLAY reads to pick st_in_* / st_out_* / st_l_* / st_r_* / st_wait.

## Acceptance
The red test green; the regression tests green; every bar or WALK3 FAILED: <bar> with the table; the sheet and the before / after
film; the critic reviews or their launch lines; pushed. `RESULT:` lines. Print WALK3 DONE.
