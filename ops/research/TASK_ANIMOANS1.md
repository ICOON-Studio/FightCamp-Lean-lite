# TASK ANIMOANS1 - the bought boxing pack in the pictures: the retarget route, then the ANSWERS (S591)

Kind: build (a retarget route + renders + contact sheets). Model: claude-opus-5-5. Discipline: boxing (Puncher's
Chance). Seat: console worker (PC) - read `ops/research/WORKER_S566.md` first (commits by pathspec, no questions, the
watchdog). Estimate: 3-4 hours.

## Why
Owner S591: "should we start with cascadeur subscription and the animations i purchased ?" -> "Yes, start it". The
Animo "Boxing Additional" pack (bought 27 Nov, `assets/anim/animo_boxing/AA_Boxing_Additional_Motion.fbx`, 121 takes,
list `ops/research/ANIMO_PACK_S570.md`) has been used only to help cut the one-man pictures. On
`proto/twohands/fight4.html` the ANSWERS now decide exchanges (a Slip or Roll that works ends the combination, v0.591.10)
and they have the thinnest pictures: a slip, a roll, a block are today's `*_slipped`, `*_rolled`, `*_blocked` runs of
the two-man takes. The pack has what a boxer really does there: Shoulder_Roll, Lay_Back, Bend_At_Waist,
Bend_Waist_n_Smother, Rear_Parry, Rear_Catch, Forearm_Deflect, Lead_Wedge_Block, Rear_Elbow_Block (Philly shell set).
What blocked it in S572 (`docs/LAYERS1_RESULT.md`, "Not done: item 2"): the pack is on a 3ds Max Biped rig
("Robot:Bip01 ...") and our retarget (`scripts/fight3d/RkRetarget.gd`, the kicks' route) reads Mixamo names.

## Do
1. THE ROUTE (the part every later pack task needs). A Biped name table for the retarget, as LAYERS1_RESULT.md lists
   it (Pelvis->Hips, Spine..Spine3->Spine..Spine2, Clavicle->Shoulder, UpperArm->Arm, Forearm->ForeArm, Thigh->UpLeg,
   Calf->Leg, Toe0->ToeBase): the smallest addition that lets a named take of the FBX be baked onto our boxer through
   the hold-bake route (`assets/anim/baked/`). The FBX is `.gdignore`d and paid: copy it to a work folder that Godot
   imports and that git ignores; say where. Bake `Basic_Guard` first and render ONE still beside our own guard
   (`tools/pics2d_anim.gd` or the still tool it uses): both men head to feet, gloves at the chin, feet on the floor,
   no limb through the body. If the guard does not hold up, stop there and write what the rig does wrong.
2. LOOK AT THE TAKES BEFORE CHOOSING (owner S566: never from the clip list). Bake and render a side-on contact sheet
   (8-10 frames) of each candidate: Shoulder_Roll, Lay_Back, Bend_At_Waist, Bend_Waist_n_Smother, Rear_Parry,
   Rear_Catch, Forearm_Deflect, Lead_Wedge_Block, Rear_Elbow_Block, Guard. Open every sheet. For each say in one line
   what the body does and which answer it is: SLIP (off the line of a straight punch), ROLL (under a hook), BLOCK HIGH,
   BLOCK LOW - or "none, because ...".
3. THE FOUR ANSWERS AS ONE-MAN RUNS. For the best take of each answer: a one-man run at each range the page uses
   (Close, Mid, Long: the spots of `blue_guard_bob[_r<d>]`), both colours, in the page's format (the `layers=1` route of
   `docs/FIGHT4PIC_RESULT.md`: picture, part mask, `anim_web.py`, `layers_cut.py`), named `<colour>_ans_<slip|roll|
   blockhigh|blocklow>[_r<d>]`, with a row in `proto/twohands/img/layers/frames.json` (rows added one at a time; the
   table is never rebuilt whole) and the frame where the punch would arrive marked as `contact`.
   Renders: ONE at a time, through `python ops/Tools/godot_slot.py run --who ANIMOANS1 -- python
   tools/hidden_desktop.py run ...` exactly as the lines in FIGHT4PIC_RESULT.md show; before EACH render
   `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once` (exit 1 = wait) and
   `tasklist | grep -i archeage` (a line printed = the owner's game is open: wait 10 minutes and look again; after
   an hour of waiting write BLOCKED with what is done).
4. SHOW THEM AGAINST A PUNCH, NOT ON THE PAGE. A contact sheet per answer and range: the attacker from his own run
   (`red_jab_*`, `red_cross_*`, `red_lead_hook_*`, `red_body_jab_*` one-man layers) and the defender from the new run,
   lined up on the contact, drawn with the page's own placement (`proto/twohands/fight4_layers.js` `tradePlan` is the
   model: each man on his spot, own movement only). Sheets under `ops/previews/s591_animoans1/`. The glove must MISS
   the head on a slip and a roll and MEET the glove or forearm on a block; say for each sheet whether it does.
5. `python proto/twohands/tools/layers_specks.py`: with_specks must not rise.
   `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 250 31`: 0 errors (the page is untouched; this
   proves the table still loads).
6. RESULT `docs/ANIMOANS1_RESULT.md`: the route and how to bake any take of the pack in one command, the one-line
   verdict of every candidate take, the four chosen with their sheets, what does not fit our boxer (stance: the pack is
   Philly shell, ours is a high guard - say what that does at the start and end of each run and how many frames of
   blend you used), what is still not right, and the exact lines for the next task (hits and staggers, then the six
   knockdowns). Last line `ANIMOANS1 DONE` or `ANIMOANS1 BLOCKED: <why>`.

## Feedback loops
None: pictures and a retarget table; no rule and no number of the fight changes.

## Not allowed
- No edit under `proto/twohands/core/`, none to `proto/twohands/fight4.html`, `fight4_layers.js` or `version.js` (the
  main session is working on them and wires the new runs into the page itself after it has looked at the sheets).
- The paid FBX and anything baked from it stay OUT of git (check `git status` before every commit: only pictures,
  masks, the table rows, tools and the result page go in) and out of any AI or web tool. Never the public lite mirror.
- No change to an existing run's pictures or rows. No new punch takes from the pack (its punches are Philly-shell and
  few: ours stay).
- Nothing opens on the owner's monitors: images only with the file tool, windowed Godot only through
  `tools/hidden_desktop.py`, never `_console.exe`. Two renders never at once.
- No new layer in `scripts/fight3d` beyond the name table the retarget needs (METHOD: FIGHTPLAYER2). If the table
  cannot be added without touching the fight code's behaviour, put it in a tool script and say so.
- Commit only your paths (`git commit -m "<message>" -- <paths>`), never `git add -A`, never a bare stash / reset /
  checkout / clean. Push once at the end.

## Contract
- OWNS: tools/ (one new bake / retarget tool script, name it in the result), scripts/fight3d/RkRetarget.gd (a name
  table only, if needed), proto/twohands/img/layers/ (new runs and their frames.json rows only), proto/twohands/img/anim/
  (new runs only), docs/ANIMOANS1_RESULT.md, ops/previews/s591_animoans1/
- RED_TEST: - (pictures: today no run named `*_ans_*` exists)
- REGRESSION: `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 250 31` -> 0 errors;
  `python proto/twohands/tools/layers_specks.py` -> with_specks not higher than before
- VISUAL: every sheet of steps 1, 2 and 4, opened by the worker and again by the launching session

## VISUAL GATE
Red first: no answer run exists; the page shows a slip, a roll and a block with the two-man take's frames. After:
on each sheet of step 4 both men are whole and head to feet, feet on the floor, no limb through a body, the punch
misses the head on a slip and a roll and is met by a glove or forearm on a block, the defender starts and ends in a
guard that reads as ours, no jump over 8 px between the guard picture and the run's first and last frame. Judged on
the sheets, never from numbers alone; the owner closes it when he sees it in play.

## Prior research
`docs/LAYERS1_RESULT.md` (item 2: the Biped names, the plan this task carries out), `docs/LAYERS0_RESULT.md`,
`docs/FIGHT4PIC_RESULT.md` and `docs/FIGHT4PIC4_RESULT.md` (the render, mask and cut route with its exact command
lines; `solo=1`), `ops/research/ANIMO_PACK_S570.md` (the 121 takes), `ops/research/topics/clips_sources.md`,
`ops/research/topics/footwork.md`, memory of S537: every animation brief names its study and reference clip - here the
reference is the pack's own take, shown beside ours. Verdict followed: LAYERS (one man per picture; the page owns each
spot).

## What would a human do?
A boxing coach shows the answer beside the punch: the head comes off the line and the glove goes past the ear, the
shoulder rolls and the hook slides over it, the rear glove catches the jab in front of the chin. An animator takes
the captured move as it is, blends it in and out of the stance the character stands in, and checks it against the
punch it is meant to beat.

## Prefab check
The pack is the prefab: bought, royalty-free for use in a game (RenderHub), raw files never redistributed. Nothing
else to buy or download.
