# TASK MMAGEAR1 - MMA gear on our fighters: our own open-finger MMA gloves, bare feet, MMA trunks; a kit per discipline (S608)

Kind: asset (3D model + fit) + render. Model: Opus 5.5, high. Discipline: 3D modelling (Blender 5.2 headless), character fit
(Godot, our MetaHuman men), the page's render pipeline.
Seat: Agent SDK worker on the PC (API credit, `ops/Tools/sdk_run.py`). Renders on the hidden desktop only.

## Why (the owner, S608, word for word)
"and fix gloves if it is mma fight do not use the boxing gear , make mma gloves and later we will specialize in other disciplines
equipment depending on fight". Puncher's Chance is an MMA fight; our rendered men wear 10 oz boxing gloves
(assets/models/gloves/boxing_glove.glb, CC BY 4.0, Sketchfab) and boxing boots (assets/models/kit/boxing_boot.glb).
His art rule (S607): "do not use ludo for art, i want you to make your own" - the MMA glove is MODELLED BY US (Blender script or
by hand in Blender), never downloaded, never generated.

## Read first
`ops/research/G80_GLOVE_DIMENSIONS.md` (4 oz MMA: 0.19 x 0.10 x 0.06 m, cuff 0.08; OPEN FINGERS: the pad covers the knuckles and the
back of the hand only, fingers and most of the palm exposed - not a closed shell; 6 oz amateur), `ops/research/M37_DRESSING_THE_GENERATED_FIGHTER.md`
(the kit per ruleset: MMA men = trunks, no top, bare feet; women = rash guard / sports bra; the kit table rows 1-5),
`ops/research/GLOVES_HANDOVER_S154.md` + `ops/research/TASK_GLOVEFIT.md` (how the boxing glove was fitted: left / right side trap,
bone, scale), assets/models/gloves/CREDITS.md, tools/pics2d_render.gd / pics2d_set.gd / pics2d_camera.gd (how the page's frames of
our men are rendered), `docs/MMAART1_RESULT.md`, memory: show a large close still EARLY (within ~90 minutes) and ask one line.

## Do
1. MODEL the 4 oz open-finger MMA glove from G80's numbers: knuckle pad, back-of-hand pad, the wrist strap (velcro band) and cuff, a
   finger loop / grip bar, open fingers and palm; left and right (mirror, mind the S154 left/right trap); low poly (under 4k
   triangles each), one material with a colour slot (black default; the colour goes on the trunks in MMA, M37 line 42). Save the
   Blender script AND the .glb (assets/models/gloves/mma_glove_l.glb / _r.glb, or one with both) and a CREDITS line "made by
   FightCamp (Claude), S608, own work".
2. FIT it on our men: the hand bones, the fingers visible and posed as a loose fist / open hand as the pose needs (no finger through the
   pad), both men; bare feet (no boots) and MMA trunks (shorter leg than the boxing shorts; M37 row 1 shape key if it exists, else
   say so). Women: rash guard or sports bra per M37 when a female fighter is rendered.
3. A KIT SWITCH: the render rig and the game's fighter dressing take a kit by discipline - `mma` (this task), `boxing` (today's
   gloves + boots), with a place for kickboxing / muay thai / bjj gi / wrestling singlet later (his "later we will specialize in
   other disciplines equipment depending on fight"). Puncher's Chance bouts use `mma`. Name the one place that picks the kit.
4. FIRST STILLS FOR HIS EYE (early, before any mass re-render): a large close still of both gloves (front, back, side, on a fist and
   an open hand), and the two men full body in MMA kit from the page's camera - stop and hand these to Claude (they go to his
   board as an approval). Write `docs/mmagear1/STAGE1.md` and push the branch at that point.
5. AFTER HIS OK (Claude relays it in the brief's addendum): re-render the page's frames of our men in the MMA kit (the standing set,
   the answers / hits / finishes the page plays, the fighter portraits) with the same tools and names, so the page swaps them with no
   code change; check_web v14 and v15 green; page version + changelog line; the .exe gets the same frames where it uses them. If
   GROUNDART1's ground frames are merged by then, re-render those in the MMA kit too.

## Feedback loops
None: assets and renders; nothing here feeds back into the rules or the fight's numbers.

## VISUAL GATE
- Red first: today's still of the men in boxing gloves + boots from the page's camera, same tool and size as the after still.
- Close stills of the glove (four views) and full-body stills of both men, opened by you (file tool only, nothing on his
  monitors): fingers out of the pad, the pad on the knuckles, the strap on the wrist, left glove on the left hand, no glove through
  a body, both men head to feet.
- Closed only by his eye: stage 1 stops for his OK; stage 2 ships only after it.

## Not allowed
No downloaded or generated glove / gear meshes or textures (his rule), no Ludo, no glow. No rules / engine change. Never
`git add -A`. Godot through `ops/Tools/godot_slot.py`, one job at a time; windowed only on the hidden desktop; Blender headless
(`"C:/Program Files/Blender Foundation/Blender 5.2/blender.exe" --background --python <script>`); the watchdog before each render
batch (RED = stop). E: is low (~14 GB): dumps to E:/FightCamp/wt_tmp/MMAGEAR1/, deleted at the end. Another worker (TOURNEY1B) is changing the page's turn UI and stage at the same time: do not touch proto/mmaduel/web/stage*.mjs,
turnui.mjs, words.mjs, version.mjs or scripts/ui/mmaduel/ in stage 1. The ground frames (img/ground/, merged S608) are re-rendered in
stage 2 with the kit, by the same tools (tools/groundart1_render.gd).

## Work
The EXISTING worktree `E:/FightCamp/wt/groundart1` (GROUNDART1B is merged; E: is too full for a new one): `git fetch
--no-write-fetch-head origin`, then `git switch -c mmagear1 origin/main` there. Commit by explicit paths, push the branch, never merge.

## Contract
- OWNS: assets/models/gloves/mma_glove*.glb, assets/models/gloves/CREDITS.md, tools/mmagear1_*.py, tools/mmagear1_*.gd,
  the fighter dressing / kit scripts it names in the result (one place picks the kit), the page's men frames (stage 2 only),
  docs/MMAGEAR1_RESULT.md, docs/mmagear1/
- RED_TEST: tools/mmagear1_check.gd (loads the MMA glove on our man: fingers outside the pad, pad over the knuckles, left on left;
  the kit switch returns mma for a Puncher's Chance bout)
- REGRESSION: tests/golden_path_test.gd, tests/mmaduel_screen_test.gd, proto/mmaduel/web/check_web.mjs (stage 2)
- VISUAL: docs/mmagear1/glove_close.jpg, docs/mmagear1/men_mma_kit.jpg, docs/mmagear1/before_after.jpg (opened)

## Result
`docs/MMAGEAR1_RESULT.md`. RESULT lines: `RESULT: tools/mmagear1_check.gd -> <pass line>`, `RESULT: glove <n> tris, <x> KB`,
`RESULT: stage 1 stills -> docs/mmagear1/...`; at stage 2 `RESULT: re-rendered <n> frames`, check_web lines. Stage 1 ends with
`MMAGEAR1 STAGE1 DONE`; stage 2 with `MMAGEAR1 DONE`.

## Prior research
G80 (real glove sizes), M37 (dressing per ruleset), J_CLOTHES_S207 / J_CLOTHES2_S208 / J_CLOTHES3_S209 (clothes research), GLOVES
S154 / GLOVEFIT / C241 (the boxing glove's fit and its left/right trap), MMAART1 (the page's men).

## What would a human do?
A character artist models the MMA glove from real measurements, fits it on the fighters, shows the art director a close-up before
re-rendering anything, and builds the outfit as a kit that changes with the sport.

## Prefab check
Checked and REFUSED by his rule: downloadable MMA glove models (Sketchfab, Fab) - he wants our own; the boxing glove (CC BY 4.0) stays
for the boxing kit.

## Addendum (S608, after stage 1) - HIS ANSWER, stage 2 goes ahead
Board Q-S294-441 "Our own MMA gloves, bare feet, trunks (stills). Re-render every fighter frame in this kit, or fix the glove
first?" - his answer, typed: **"different colour gloves for each fighter"**. Decision (Claude): each fighter's gloves get his own
colour - by default the CORNER colour of the bout (blue corner blue, red corner red, as the trunks), from one colour slot per fighter
(the kit's data), so a later per-fighter colour (his identity, his school) is one value; the four fighters' defaults in the data.
Before the re-render also clean the glove's defects seen in stage 1's close stills (glove_close.jpg): the jagged edge where the pad
meets the thumb, the jagged finger loops / grip bar - smooth edges, no spikes, no gaps between pad and fingers. Then STAGE 2 as
written (every frame of our men the page plays, the portraits, and the ground frames img/ground/ via tools/groundart1_render.gd), in
the MMA kit with the coloured gloves; check_web green, page version + changelog, the game's copies; the close stills again (the
cleaned glove in both colours) and a before / after of the stage, opened. Last line `MMAGEAR1 DONE`.

## Addendum 2 (S608 end) - MMAGEAR1C: finish the 88 runs, then merge the whole kit at once
Stage 2 (branch mmagear1, a76a40257, $18.39) re-rendered 183 of the page's 271 men runs + all 1,838 ground files in the MMA kit with
corner-colour gloves; the cleaned glove is good (docs/mmagear1/glove_close_s2_*.jpg). NOT MERGED: 88 runs still show the boxing kit
(docs/MMAGEAR1_RESULT.md "Not done"), which would make a bout mix the two kits. Finish them on the same branch: the knockdowns and
get-ups (28, double-width frames: teach the aligner wide frames), the answers blockhigh / blocklow / roll / slip (24), Long knockouts
and knockdowns (18), circle_out (6), check (2), the Long head moves (8), blue_cross_short, red_low_kick_missed - each with its own
tool's arguments. Then the same checks (mmagear1_check, check_web, screen test, golden_path), a stage sheet with EVERY run in the MMA
kit (no boxing glove or boot in any frame - a check that scans the frame set for the boxing gear's colours / boots), merge-ready.
Last line `MMAGEAR1 DONE`.

IDLEFIX1 is on main (S609, the waiting take played in one piece - docs/IDLEFIX1_RESULT.md section 6): merge origin/main into
mmagear1 first. If the re-render touches the game's life_lg .. life_lg6 pieces, keep the six pieces' boundaries and 242 pictures a
man, then re-run `python docs/idlefix1/make_docks.py` (it rewrites scripts/ui/fight4/Fight4LifeDocks.gd) and the IDLEFIX1 checks in
tests/mmaduel_screen_test.gd must stay green. Render life_bodyfeint_blue to end on its first picture if you re-render it.
