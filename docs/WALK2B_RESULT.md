# WALK2B - WALK2 phase 2: the four boxing steps re-authored in Cascadeur (S599)

Brief: ops/research/TASK_WALK2.md (phase 2), docs/WALK2_RESULT.md sections 2, 3, 5 and Open points. Worktree walk2b, branch walk2b.

**One line:** the four steps (in / out / left / right) are re-keyed in Cascadeur on our own body, starting and ending in
the guard (st_wait frame 0). Played as FREE PLAY plays them, the standing foot now slides **0.259-0.262 m/s (p95) inside
the steps on all four, under the 0.287 gate** (today's set: 0.38-1.32). They walk straight (1.2 cm sideways in 0.8 m;
today 18-25 cm) at 0.57 s a step (reference 0.55-0.60). Fresh critics: side 6/6/5/6, front 6/7/6/6 (today's set 4/5/4/5
and 5/6/5/6). That is better, but not 7 yet. What still slides is outside the four takes, and I found the cause of each:
- **The bounce loop (st_wait)** that every walk starts from and stops into slides its own feet: start 0.48-0.59 m/s,
  stop 0.41, the bounce itself 0.33. The critics' top defect ("both feet glide at every stop") is this.
- **FREE PLAY places the body one frame behind the pose it draws** (FreeRing's `_process` runs `boxer.tick` ->
  `RootPath.place` before its child AnimationPlayer advances). Any take with hip travel slides its planted foot at
  the hips' speed. Proof: with only the tick order changed (`-- inorder`, diagnostic) the same takes read 0.08-0.10 m/s
  inside the steps and 0.11-0.13 in the joins between steps.
Neither is in this task's files (no layer, timer or offset in scripts/freeplay or scripts/fight3d); both are written up
below for Claude.

## What the owner sees
- **docs/walk2b/walk2b_sheet.jpg**: side camera, every segment as a BEFORE row (today) and an AFTER row, 8 pictures each,
  the numbers under it. Opened with the file tool.
- **docs/walk2b/walk2b_before_after.mp4**: before left, after right, side camera above, front below, real speed, the
  same plan (in x4, out x4, left x4, right x4, in 2 - stop - out 2, slow circle). Segments aligned on their start.
- docs/walk2b/walk2b_after_side.mp4, walk2b_after_front.mp4: the new set alone (what the critics scored).

## Prior research followed
`python ops/Tools/prior_research.py walk step footwork locomotion` (the brief's list): FIGHTPLAYER2 / NATURAL / THINKLIFE3,
"the take is the fix". OVERHAND2's prefab (ops/Tools/cascadeur/overhand2: author.py keys every point controller each frame
from a base pose, the rig solves knees and elbows, readback after) is the pattern. ANIMSOURCE1A's note (native MetaHuman
quick rig, pelvis / spine_02 / spine_05 / neck_01 / head mapping) gave the rig.

## VISUAL GATE
`.claude/skills/visual-gate/SKILL.md` is still missing from this worktree (phase 1 found the same), so I followed the gate
as ops/WORKFLOW.md s0 / s2 states it:
- **Red on the shipped takes first:** today's set (st_in_s / st_out_s / st_l_s / st_r_s) was measured and filmed in this
  same tree, the same run, before the new takes. It is red (0.38-1.32 m/s inside the steps).
- **Fixed cameras, whole man in frame:** walk_film.gd's side (from his right) and front cameras, 3.6 m, head to boots with
  the floor grid. I opened the sheet and close-ups of the "in" frames (both boots on the floor, the lead knee bends and
  lifts on the reach, the rear heel up on the push, the guard held).
- **Feet and floor checked:** by the ruler on every frame, split by where the slide happens (tools/walk_split.gd).
- **The owner closes it.** Nothing here is closed.

## How the takes were made (ops/Tools/cascadeur/walk2b/, README there)
1. **Our body in our guard into Cascadeur.** tools/walk2b_pose.gd dumps st_wait frame 0 on FREE PLAY's body (mh_boxer_11).
   pose_fbx.py (Blender, headless) poses the GLB's skeleton in it: 341 of 341 bones matched, head miss 0.000 cm. That
   becomes guard.fbx. In Cascadeur, import_rig.py quick-rigs it with the shipped Biped (MetaHuman names). Cascadeur's
   space is Godot's x 100, same axes (pelvis 0.4 / 90.4 / 2.0 in both).
2. **The keys (author.py).** Every point controller is written on every frame from its frame-0 value, so frame 0 is the
   guard and the last frame is the guard moved 20 cm along the step. The foot on the side of the travel goes first:
   in = lead, out = rear, left = lead, right = rear. The other foot follows the same 20 cm.
   - **Weight first:** the hips move 3 cm toward the foot that stays, and drop 2 cm (the knees bend), before the first
     foot leaves. Frames 0-2 are the guard itself.
   - **Feet:** a moving foot lifts 5.5 cm and travels only once it is up. The standing foot is never written off its
     spot; its heel lifts 6 degrees about the ball while the other foot is in the air (the push).
   - **The floor:** in this guard the lead ball floats 1.8 cm above the rear ball. FREE PLAY's floor layer (FloorStand)
     drops the body until the lower standing foot touches, so the hips fell 1.7 cm in one frame whenever the lead stood
     alone. Now the lead stands at the rear ball's height while it stands alone (vertical only), and the hips are smooth.
   - **Timing:** 22 frames (0.70 s); the feet move at frames 4-11 and 12-19. The body has settled at frame 19, where the
     next step starts (foot_db move_s [0.133, 0.633]), so the step-to-step join carries nothing.
3. **Back onto our bones (tools/walk2b_bake.gd).** Each of the 22 game bones takes its world turn since frame 0 from
   Cascadeur, laid on the guard's own world pose. The hips take their travel. There is no retarget, IK, smoothing or
   offset. Check: the take alone (every modifier off, root path added back) reproduces Cascadeur's feet to 0.1 cm on
   every frame (tools/walk2b_probe.gd `raw`), and frame 0 is within 0.04 degrees of the guard on every bone.
4. **Installed as new takes:** assets/anim/baked/steps/st_in_c / st_out_c / st_l_c / st_r_c.res (17.9 KB each), plus their
   rows in assets/data/foot_db.json (68 lines added, nothing else changed). **FREE PLAY still plays today's takes:**
   switching it is one line per key in scripts/freeplay/FreeKeys.gd (fp_forward "st_in_c", fp_back "st_out_c", fp_left
   "st_l_c", fp_right "st_r_c"; the _m SHIFT takes unchanged). That file is outside this task, so the switch is Claude's.
   AutoPhysics was not run: the keys are balanced by construction, OVERHAND2 measured it moving a balanced take 0.0 cm,
   and CASCREFINE1 found its dialog blocks the hidden server.

## The ruler (tools/walk_ruler.gd, 4 steps each way, key held, FREE PLAY's chaining), before -> after
Slide = standing foot p95 m/s (gate 0.287), split by where it happens. "steps" is inside the takes (the bar). "start" is
the blend out of the bounce. "joins" is between steps. "stop" is the blend back into the bounce, and "wait" is the bounce
after it.

| run | take | steps | start | joins | stop | wait | 4-step travel (fwd, side) m | step s | rise m | head bob m | snaps |
|---|---|---|---|---|---|---|---|---|---|---|---|
| in, before | st_in_s | 0.541 | 0.680 | 0.684 | 0.377 | 0.328 | 0.761, 0.185 | 0.70 | 0.056 | 0.030 | 0 |
| in, **after** | st_in_c | **0.261** | 0.576 | 0.253 | 0.405 | 0.328 | 0.804, 0.012 | 0.567 | 0.062 | 0.038 | 0 |
| out, before | st_out_s | 1.321 | 1.318 | 1.482 | 0.374 | 0.328 | -0.750, -0.252 | 0.60 | 0.025 | 0.064 | 4 |
| out, **after** | st_out_c | **0.261** | 0.484 | 0.287 | 0.405 | 0.328 | -0.805, -0.011 | 0.567 | 0.063 | 0.038 | 0 |
| left, before | st_l_s | 0.503 | 0.576 | 1.516 | 0.463 | 0.328 | -0.044, 0.686 | 0.433 | 0.037 | 0.060 | 0 |
| left, **after** | st_l_c | **0.262** | 0.585 | 0.302 | 0.405 | 0.328 | 0.017, 0.804 | 0.567 | 0.062 | 0.038 | 0 |
| right, before | st_r_s | 0.381 | 0.867 | 0.639 | 0.422 | 0.328 | 0.014, -0.755 | 0.633 | 0.049 | 0.048 | 8 |
| right, **after** | st_r_c | **0.259** | 0.483 | 0.253 | 0.405 | 0.328 | -0.007, -0.803 | 0.567 | 0.063 | 0.038 | 0 |

The diagnostic arm (`-- inorder`: the ring ticks after its AnimationPlayer, nothing else changed) reads, for the new
takes: steps 0.083-0.101, joins 0.107-0.132, start 0.494-0.549, stop 0.405, wait 0.328. Today's set barely changes in
that arm (steps 0.37-1.30): its slide is in the takes themselves.
Against the reference (WALK2_RESULT s2):
- step 20 cm (15-25), step time 0.567 s (0.55-0.60), foot rise 6.2 cm (at most 10);
- stance kept: ball to ball 0.419 x 0.361 at the start, 0.42 x 0.364 after the stop;
- follow 0.98-1.0 (the trail foot travels what the lead did);
- step-to-step join pops 1.4-1.8 cm (the calm p95 is 4.2 cm in this run).
Full data: docs/walk2b/ruler_chains_final_game.json, ruler_chains_final_inorder.json.

## Critics (tools/video_critic_frames.py, fresh claude -p, 6 fps, phase 1's brief; bar 7, no fun score)
| film | feet and ground | weight | stance kept | joins | in | out | left | right | circle |
|---|---|---|---|---|---|---|---|---|---|
| today's set, side (phase 1) | 4 | 5 | 4 | 5 | RE | RE | RE | RE | RE |
| **new set, side** | 6 | 6 | 5 | 6 | PASS 7 | PASS 7 | RE | PASS 7 | RE |
| today's set, front (phase 1) | 5 | 6 | 5 | 6 | RE | RE | RE | RE | RE |
| **new set, front** | 6 | 7 | 6 | 6 | RE 6 | PASS 7 | PASS 7 | RE 6 | RE 6 |
Reports: docs/walk2b/critic_after_side.md, critic_after_front.md. Caveat: the brief's time table is phase 1's, and the new
film's segments run shorter (in 0.2-3.5 s ... circle 17.5-25.2). The correct times were appended to the brief, but the
table was not rewritten. Both critics located the segments correctly in their reports.
What they agree on, most important first:
1. **Both feet glide at every stop** (5-12 cm, then back). The ruler says this is the bounce (stop 0.41, wait 0.33): the
   step takes end exactly on st_wait frame 0, then st_wait's own loop moves the feet (its hips are pinned and its feet
   are not).
2. **The push-off foot slides 3-7 cm on the first step and at some steps.** That is the start blend out of the bounce
   (0.48-0.59; the bounce is mid-loop, its feet 4-6 cm from its frame 0) plus the one-frame body lag.
3. **The circle squares the stance and ends with the feet in line.** No pivot is in the set (phase 1 verdict: the pivots
   come after the four).
4. Side critic: on the left steps the rear foot seems to do the work. From the side camera that motion runs toward and
   away from the camera, and the front critic (square to it) scores left PASS 7, lead first. The ruler reads follow 0.99,
   travel 0.804 m left.
The step itself (order, lift, length, level head, rhythm) is called right by both.

## Decided (by me)
- **Our own body, not a retarget.** The steps are keyed on mh_boxer_11 in its own guard, and come back as world turns
  from that same guard. That removes phase 1's conversion fault (1.4-4.7x the raw slide) by construction.
- **New takes beside the old ones** (st_*_c), not overwriting st_in_s and the rest: the v2 fight (StepPlay) still loads
  those. Which set FREE PLAY plays is one line each in FreeKeys.gd (see above).
- **foot_db rows written by text, not by step_census.gd db** (that rewrites every row). move_s comes from author.py's
  own windows.
- **The ruler gained a split** (tools/walk_split.gd) and the `inorder` diagnostic switch. walk_ruler.gd stays at 299
  lines. Phase 1's proof is unchanged: the broken take still reads worse.

## For Claude (outside this task's files)
1. **FREE PLAY's one-frame body lag** (scripts/freeplay/FreeRing.gd `_process` -> FreeBoxer.tick -> RootPath.place,
   which reads `ap.current_animation_position` before the child AnimationPlayer advances). The minimal fix is the tick
   order: `process_priority = 10` on the ring, exactly what the ruler's `inorder` arm sets. Effect on the new takes:
   inside the steps 0.26 -> 0.09, joins 0.25-0.30 -> 0.11-0.13. The v2 fight places bodies with the same RootPath.place;
   whether its caller has the same order was not checked.
2. **The bounce (st_wait) slides its own feet** (0.33 p95 in the bounce, 0.41 at the stop, 0.48-0.59 at the start).
   That is the critics' top defect. The same route re-keys it in one more take: frame 0 unchanged, feet pinned, a 2-4 cm
   bob at about 2 a second.
3. **Switch FREE PLAY to the new takes** (FreeKeys.gd, four names) once you have looked at the films.
4. **The pivots** (phase 1's second item) for the circle.

## Files
New: tools/walk2b_pose.gd (55 lines), tools/walk2b_bake.gd (95), tools/walk2b_probe.gd (61), tools/walk_split.gd (54),
ops/Tools/cascadeur/walk2b/ (pose_fbx.py, import_rig.py, load.py, author.py, readback.py, dump.py, foot_db_add.py,
film.py, README.md), assets/anim/baked/steps/st_in_c / st_out_c / st_l_c / st_r_c.res, docs/walk2b/.
Changed: tools/walk_ruler.gd (the split, `inorder`; 299 lines), assets/data/foot_db.json (+4 rows).
Work files outside git: E:/FightCamp/wt_tmp/WALK2B (guard.fbx, guard_rigged.casc, step_*.casc, rb_*.json, films' frames).

## Tests (watchdog GREEN at each start, through godot_slot)
RESULT: tests/walk_ruler_test.gd -> WALKRULER failures=0 (with `table notakes set=st_in_c,st_out_c,st_l_c,st_r_c`, and with `inorder`)
RESULT: tests/freeplay_test.gd -> FREEPLAY failures=0
RESULT: tests/ring_steps_test.gd -> RINGSTEPS failures=0
RESULT: tools/walk2b_bake.gd -> WALK2B_BAKE st_in_c / st_out_c / st_l_c / st_r_c frames=22 len=0.700 travel=0.200 m first_pose_err=0.0396 deg OK
RESULT: standing-foot slide inside the steps (p95, as FREE PLAY plays them) -> in 0.261 / out 0.261 / left 0.262 / right 0.259 m/s, all under 0.287
The watchdog went RED (memory 93%, a game running) at the end, so the optional in-order film was not rendered and nothing
else heavy was started.
