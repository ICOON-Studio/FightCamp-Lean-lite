# TASK GROUNDART1 - the ground on OUR fighters, with a real camera move into it and out of it (S608)

Kind: asset render + page build (the fight page; the .exe follows if the frames are small). Model: Opus 5.5, high.
Discipline: 3D-to-2D render pipeline (Godot, our MetaHuman men), grappling motion (GrappleMap data), web front end (the stage).
Seat: Agent SDK worker on the PC (billed to the API credit, `ops/Tools/sdk_run.py`), GPU renders on the hidden desktop only.

## Why (the owner, S608, word for word)
"can you fix the animation and the camera for transition to the ground" and "also why the grappling is not mapped on our
fighters yet ?". Today (page v0.607.5): when the bout goes to the ground the page CROSS-FADES from our rendered standing men to
flat red / blue stick shapes on a tilted mat (proto/mmaduel/web/stage_mat.mjs, S607's quick answer to his C587 "we already have
the camera transition effect, why you do not use it for top-down or isometric view"), and fades back on the stand-up. There is
no takedown, no guard pull, no stand-up motion, and the men on the ground are not our men.
Then, S608: **"i want smooth transition of the camera when the fight goes to the ground from top down and the same smoothness
when they stand up"** - the ground camera is TOP-DOWN, and the move into it and back out of it is one smooth eased move both ways.
Why it was not done: until 6 Dec only 9 of 195 ground moves were clean on our bodies; GROUNDFIX5-7 brought that to 165 of 203
positions and 89 of 195 moves passing (merged S608, `docs/GROUNDFIX7_RESULT.md`), and the ground view was never briefed onto them.

## Read first
`docs/GROUNDFIX7_RESULT.md` (what passes; `assets/grapplemap/authored/*.json` = the cleaned keys), `scripts/grapple/` (how the
game plays a GrappleMap position / move on our men), tools/grapple_still.gd, tools/pics2d_render.gd + pics2d_camera.gd /
pics2d_camera.json + pics2d_set.gd + pics2d_down.gd (how the page's standing frames of our men were made: the same camera, light,
men, shorts, skin, size), `docs/MMAART1_RESULT.md` (the page's rendered men), proto/mmaduel/web/stage.mjs, stage_mat.mjs,
stage_art.mjs, clips.mjs (how frames are played), `ops/research/GDSCRIPT_TRAPS.md`, memory rules quoted in the brief below.

## Do
1. MAP the engine's ground states to cleaned GrappleMap data (a table in the result): the positions CLOSED_GUARD, OPEN_GUARD,
   HALF_GUARD, MOUNT, SIDE_CONTROL, BACK_CONTROL with who is on top (both ways), and the moves between them that the rules use:
   the takedown / shot -> guard or side, PULL_GUARD, guard pass, sweep, the referee stand-up / technical stand-up back to the
   feet, the knockdown follow-down. Use only data that PASSES GROUNDFIX7's check; where none passes, say which and use the
   nearest passing one (never a body through a body or through the mat).
2. RENDER them on OUR men with the page's look: the same two fighters, shorts, skin and light as the standing frames. Holds as
   short breathing loops (both men alive, 1-2 s); moves as frame runs at the page's frame rate. The camera for the ground: TOP-DOWN
   (his S608 words), straight above the mat (a few degrees off vertical only if needed to read who is on top), the same for every
   ground picture. Size and pixels in line with the standing frames; webp; total size reported.
3. THE CAMERA MOVE on the page: no cross-fade to a second picture. When the bout goes down, the takedown / pull frames play
   while the camera moves continuously from the side view to the ground angle (one smooth eased move, ~0.8-1.2 s, no jump, no
   fade, no pause; the side view and the top-down view must meet: the men's 3D positions continue through the move, rendered as
   in-between camera frames if the CSS tilt alone cannot do it), the men landing in the hold; on the stand-up the reverse with the SAME smoothness (his words): the stand-up frames play while the camera comes
   back down to the side view. Position changes on the ground play their move frames with no camera cut. Nothing written on or near the
   men (his rule); the ground labels stay in the panels. The flat stick shapes are retired (kept only as a fallback when an image
   fails to load).
4. Page version bump + a changelog line (his rule); `check_web.mjs` v14 and v15 green; the online copy is published by Claude after
   checking, not by you.
5. THE .EXE: if the ground frames total under 25 MB, port the same frames and camera move into the game's stage
   (scripts/ui/mmaduel PCStage) with its screen test green; if over, say so and stop at the page (the game's stage goes 3D).

## Feedback loops
None: renders and a page view of fixed rules; nothing here feeds back into the fight's numbers.

## VISUAL GATE
- RED first: a film of today's ground transition (down and back up) on the page, the same capture tool and size as the after film.
- Films (one tool, fixed size): takedown into closed guard and back up; guard pull; a pass to side control and to mount; back
  control. Contact sheets of every hold and every move. OPEN every sheet and film yourself (file tool only - nothing opens on his
  monitors) and say what you saw: contact kept, nobody through the mat or the other man, no limb stretched, both men head to feet
  in frame, who is on top readable.
- Before / after side by side for him; closed only by his eye (Claude posts them to 8787/review).

## Not allowed
No generated art, no Ludo, no text prompts for pictures (his rule: our own renders only). No glow. No change to rules or the
engine. Never `git add -A`. Windowed Godot only on the hidden desktop (`python tools/hidden_desktop.py run ...`), Godot jobs through
`ops/Tools/godot_slot.py`, one at a time; the watchdog before each render batch (RED = stop). E: is low (~14 GB free): frame dumps go
to E:/FightCamp/wt_tmp/GROUNDART1/ and are deleted at the end; keep only what ships.

## Work
A NEW worktree `E:/FightCamp/wt/groundart1`, branch `groundart1`, from origin/main, seeded first
(`ops\Tools\seed_godot_cache.ps1 -Worktree E:\FightCamp\wt\groundart1`). Commit by explicit paths, push the branch, never merge.

## Contract
- OWNS: proto/mmaduel/web/stage.mjs, proto/mmaduel/web/stage_mat.mjs, proto/mmaduel/web/stage_art.mjs, proto/mmaduel/web/clips.mjs,
  proto/mmaduel/web/mmaduel.css, proto/mmaduel/web/version.mjs, proto/mmaduel/web/img/ground/, tools/groundart1_*.gd,
  tools/groundart1_*.py, scripts/ui/mmaduel/PCStage.gd (step 5 only), assets/ui/mmaduel/ground/ (step 5 only),
  docs/GROUNDART1_RESULT.md, docs/groundart1/
- RED_TEST: tools/groundart1_check.gd (loads the ground map; every engine ground state and move has frames; no frame pair with a
  body through a body or the mat by GROUNDFIX7's measure)
- REGRESSION: proto/mmaduel/web/check_web.mjs (v14 and v15), tests/mmaduel_screen_test.gd, tests/golden_path_test.gd
- VISUAL: docs/groundart1/before_after.mp4, docs/groundart1/sheet_holds.jpg, docs/groundart1/sheet_moves.jpg (opened)

## Result
`docs/GROUNDART1_RESULT.md`: the map table, what was rendered, sizes, the camera move, the films and sheets, what did not pass and
why. RESULT lines: `RESULT: tools/groundart1_check.gd -> <pass line>`, `RESULT: check_web v14 / v15 -> <lines>`,
`RESULT: ground frames <n> files, <x> MB`, `RESULT: .exe port -> done | skipped (<x> MB)`. Last line `GROUNDART1 DONE`.

## Prior research
GROUNDFIX1-7 (the ground data cleaned on our bodies), GROUNDVIEW1 / memory "his ground ask: top-down camera on the mat",
MMAART1 (the page's rendered men), PICS2D tools (the standing frames), C587 (his camera comment), ANIMLIB1 (the ground pieces:
I_closed_guard, I_open_guard, I_half, A_sprawl_deny, G_single_leg_st, G_standup_guard are first-30 pieces - name which this covers).

## What would a human do?
An animator puts the real grappling poses on the same fighters the player has been watching, and moves the camera with the
takedown so the player never loses track of who went down and where.

## Prefab check
Our own data and men: GrappleMap (open data, licence in assets/grapplemap), our MetaHuman fighters, our render tools.
