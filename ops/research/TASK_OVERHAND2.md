# OVERHAND2 - the overhand must READ as an overhand from the ring camera (S597)

Kind: animation take + ring pictures, both homes. Model: claude-opus-5-5.
Owner S597 (4 Dec): "the overhand doesnt look good check my board comments". Board Q-S294-384 ("Overhand: lean in, the glove from out
and above behind - OK?") answered "Needs changes", and his mark on the sheet (ops/Feedback/2026-12-04-16/marked.png, mark 1 WRONG)
boxes the LOAD, OVER THE TOP and CONTACT frames of the overhand row (docs/overhand1/ sheet, AgentComms/board_attach/
Q-S294-384_0_overhand1_sheet.png). His earlier words, still the spec: "make the fighter leaning his body in and the punch coming from
out and above behind him".
OVERHAND1 (docs/OVERHAND1_RESULT.md) passed every 3D number (lean 32.6, elbow 27 cm above the shoulder, glove 24 cm behind the head
line) and still does not read: on the SIDE ring camera the out-and-over loop runs in depth, so it is invisible. What the sheet shows:
- load: a crouch with both gloves at the face - no wind-up seen;
- over the top: the red glove at his own forehead, in front of his face - never above the target's eye line;
- contact: the arm arrives level from the shoulder - reads as a cross / rear hook (compare the rows under it on the same sheet).

## METHOD (decided by Claude; CLAUDE.md item 8, feedback_before_after_films_s537 "never claim from numbers")
Judge and measure IN THE PICTURE the game shows (the ring camera's 2D run frames), not in 3D. Re-key the take until these hold in the
rendered red_*overhand* run frames (and the blue mirror), measured by a script on the frames:
1. TOP frame: the rear glove's top edge ABOVE the puncher's own head top (>= 0.25 head heights) and above the target's eye line.
2. The last 3 frames before contact: the glove's path goes DOWN at 25-50 degrees in the image (a cross is ~0, a rear hook ~0 sideways).
3. CONTACT: the glove meets the target's head at the temple / top of the head (upper half of the head box), never the chin; forearm angled
   down, fist turned over.
4. The lean still reads (head forward and down, off the line); the lead glove stays up; the feet stay on the floor (GROUNDLOCK1's lock).
5. It is visibly different from the cross and the rear hook rows at every phase (a side by side sheet, same frames).
Re-key in 3D what the picture needs (a higher loop above the head, the arc turned toward the camera plane a little if the side view
still hides it) - never paint the picture.

## Do
1. FIRST check the reference clips we already have: the 487 Mixamo clips in C:/Users/user/Downloads (list by name: overhand, overhead,
   haymaker, "superman", looping) and the Animo pack takes (ops/Tools/cascadeur/overhand1/list_takes.py). If one reads as an overhand on
   our side camera, use it as the base (our licence: Mixamo / our Animo pack) and say which. A coach's reference may be read for numbers
   only (frames, never copied).
2. Re-key in Cascadeur from OVERHAND1's take (ops/Tools/cascadeur/overhand1/author.py, AutoPhysics), bake with tools/animo_bake.gd, render
   the runs with tools/pics2d_anim_overhand.gd through godot_slot.py (one windowed render at a time: the S596 session's GROUNDLOCK1
   renders too - check tasklist for a windowed Godot / Blender / Cascadeur render before yours).
3. The checker script (tools/overhand_read.py: run frames -> the five checks, numbers printed) - it must go RED on OVERHAND1's shipped
   frames first (prove it can see the fault), then green on yours.
4. Install the runs (OVERHAND1's install.py: web img + .exe assets, the tables), both corners, landed / blocked / missed and the hit
   tiers GROUNDLOCK1 uses (rebase onto its push; never overwrite its other runs).
5. A new sheet in OVERHAND1's layout (before row = OVERHAND1, after row = yours, the cross and rear hook rows under), a short side-camera
   film; open both at full size. Post the sheet on the board: python ops/Tools/agent_comms.py ask "Overhand round 2: glove over the
   top, coming down onto the head - OK?" --options "OK|Needs changes" --attach <the sheet>. Version line + changelog.

## Notes from the S596 session (GROUNDLOCK1 owner), added after launch - follow them
1. The shipped overhand runs were ground-locked in ef66b15bf (tools/ground_lock_shipped.py): run tools/ground_lock.py on your new frames
   the same way so the boots do not float.
2. Hit tiers, named so the one lookup finds them: <colour>_overhand_landed[_rN] = light, _landed_heavy = heavy, _landed_crit = crit
   (Fight4RingRuns.ALT falls back crit -> heavy -> light: a missing tier is safe).
3. GROUNDLOCK1 is paused for RAM and restarts at 8 GB free: one windowed render at a time between you (check tasklist first).

## OWNED FILES
ops/Tools/cascadeur/overhand2/ (new; copy from overhand1), tools/overhand_read.py (new), tools/pics2d_anim_overhand.gd, the overhand runs
only in proto/twohands/img and assets/fight4/men (red_*overhand* / blue_*overhand* - nothing else there), the run tables' overhand rows,
docs/overhand2/, docs/OVERHAND2_RESULT.md, version.js (one line). The baked take stays outside the repo (paid pack).
Own worktree E:/FightCamp/wt/overhand2 off main. Commit by pathspec. Godot only through godot_slot.py; renders on the hidden desktop;
nothing opens on the owner's monitors.

## Test command
python tools/overhand_read.py <run frames dir>  (RED on OVERHAND1, green on OVERHAND2)

## Prior research
docs/OVERHAND1_RESULT.md, feedback_anim_from_research_clips_s537 (name the study + reference clip), feedback_before_after_films_s537,
feedback_watch_pack_preview_before_recommending_s566, reference_s595_traps (487 Mixamo clips on disk - check before downloading),
GROUNDLOCK1 (feet on the floor).

## What would a human do?
An animator checks the punch through the game camera, not the rig view, and exaggerates the arc until the camera can see it.

## Prefab check
Mixamo / Animo clips on disk, OVERHAND1's Cascadeur scripts, bake, render, install and sheet tools.

## Feedback loops
None (animation).

## Acceptance
The checker red on OVERHAND1 and green on yours in both corners; runs installed in both homes; the sheet and film opened; the board
question posted; pushed; print OVERHAND2 DONE.
