# LIVEGUARD1 phase A - guard loops from real idle takes, proven on film, NOTHING installed (S600, 5 Dec 2026)

Brief: ops/research/TASK_LIVEGUARD1.md. Worker: console, worktree E:/FightCamp/wt/walk2b, branch `liveguard1` off origin/main
368e751b0. METHOD followed: NATURAL (S596) and THINKLIFE3 (S596) - the waiting men are fixed in the TAKES and the renders;
no beat, timer or offset layer was added anywhere. Nothing under proto/twohands/img, assets/fight4, scripts/ or tests/ changed.

Prior research and the verdict each choice follows:
- R121_UNDISPUTED_ANIMATION.md (stance and idle are the biggest clip family; several loops, not one pose): four loops a man,
  each from a real idle take.
- THINKLIFE1-4 results / Fight4Life.gd (rhythm layers over ONE held guard picture; the critics kept finding the frozen upper
  body): the loops here are whole TAKES (gloves, shoulders, head all mocap); the rig is used only to hold the boots.
- GROUNDLOCK1 (feet locked on the pictures, tools/ground_lock.py) and CASCREFINE1 (the takes are grounded, the float is in the
  render): every loop went through ground_lock.py as GROUNDLOCK1 did.

## For the owner, in plain words
Today the two men wait in one shared guard drawing: only the knees and heels move, the arms hold one pose. These four loops
are cut from real motion-capture idles, so the gloves, shoulders and head move the way a boxer's do while he waits:
- **bounce** (fresh): light bounce on the balls of the feet, gloves pumping a little;
- **sway** (head off the line): the upper body leans and rolls, the head moves 8-9 px;
- **shell** (after being hit): gloves tight at the face, the head dips and comes back up;
- **tired**: slower, heavier, smaller movement.
The boots stay planted, every loop goes round with no pop, and both men face each other in every frame. NOT in the game yet.
To use them, every punch run has to be re-rendered to start and end on a loop frame (phase B below), because today's runs
start from the old shared guard drawing and would jump 9-26 px out of a loop.

## The takes chosen (all already on our boxer; no purchase, no new take file)
| loop | take (our name) | source clip | licence | window | pictures | why |
|---|---|---|---|---|---|---|
| bounce | st_bounce | Mixamo "Bouncing_Boxing_Idle" (scripts/fight3d/v2/StepClips.gd) | Mixamo (Adobe), free for games | 0.70 + 1.00 s | 12 | a real boxer's bounce, hips dip 8 cm, gloves 11 cm; probe seam 2.0 cm |
| sway | pro_idle_fidget_v8 | MoCap Online Punch Pro, mc_Box1_M3_Idle_Fidget_V8 | MoCap Online Standard License (we ship baked resources only) | 1.70 + 1.40 s | 16 | head 6.8 cm, gloves 19.8 cm in 3D, shoulders turn little (facing held) |
| shell | pro_idle_hurt_v1 | MoCap Online Punch Pro, mc_Box1_M3_Idle_Hurt_V1 | MoCap Online Standard License | 0.00 + 0.80 s | 10 | gloves tight at the face, the head dips and comes up (9-10 px on the picture) |
| tired | pro_idle_really_tired_v2 | MoCap Online Punch Pro, mc_Box1_M3_Idle_Really_Tired_V2 | MoCap Online Standard License | 1.10 + 1.03 s | 12 | slow heavy breathing, seam 1.8 cm, feet still |

Rejected, with the reason (tools/liveguard_loops.gd probe=1, 25 candidates measured on our rig; numbers in
ops/previews/s600_liveguard1/probe/*.log):
- `idle` (the old generic idle): shoulders turn 44 deg, hips 82 deg, the LEGS CROSS, the hips drop 21 cm - turns his back.
- `pro_idle_fidget_v6` / `v7`: a deep crouch, hips drop 20-22 cm (the old "duck under a punch nobody threw").
- `pro_idle_fidget_v4` / `v5`: arm-wide fidgets (gloves 0.7 m), no loop window under 9.6 cm seam.
- `ow_bounce_idle`: the body turns 35 deg and the feet slide 16 cm (BOUNCE1 found the same).
- `pro_block_loop` (first shell, rendered and kept as `lg_shellblock*` sheets): reads as a still man, head 2-3 px - replaced.
- The bought Animo idles (Basic_Guard 31 f, Standing_Idle_Loop 41 f) were not baked: the four on-rig takes passed every gate,
  and an Animo bake needs the Cascadeur route (CASCREFINE1). They are the first source if phase B wants more variety.
- No new take file was made, so nothing was added under ops/Tools/cascadeur/cascrefine1/.

## How a loop is made (tools/liveguard_loops.gd, new, 308 lines)
1. Both men are placed as the guard pictures are (`_home_guard`, the red man moved in at Mid / Close), the take is played
   through the game's own player (`Player2._play`, kind "fidget") from 0.5 s before the window, so the join from the guard is
   over before the first picture.
2. LoopBlend (a skeleton modifier): the last 35 % of the loop is eased back onto the loop's FIRST pose, so the last picture
   leads into the first one.
3. The boots: the THINKLIFE4 rig pin (lift cap 1.2 cm) on every loop; on sway / shell / tired also PlantBoth - both boots held
   where they stood on the loop's first picture (two-bone IK, tools/pics2d_life_rig.gd's own solve).
   Why: round 1 (sway / shell without it) - the take's weight shifts slid a boot 5-10 cm in depth, which the side camera
   draws as a sink, and the ease-back slid it again: the red man at Long had an 8-13 px seam and ground_lock had to shift him
   up to 29 px. With PlantBoth: seam 0.5 px, ground_lock shift 0-1 px. The bounce keeps the take's own heel work.
4. Rendered with the ring camera (tools/pics2d_camera.json, the owner's), 1024 px, layers=1 solo=1, one out dir a range, on
   the hidden desktop through godot_slot, one windowed render at a time.

## The numbers (480-px page units, each man on his own solo picture; tools/liveguard_sheet.py)
drift = his lowest drawn row over the loop (bar 3 px); step = the biggest move of his middle / head top / feet between two
pictures; seam = the same from the last picture back to the first (should not exceed an ordinary step).
| loop | range | red drift / step / seam | blue drift / step / seam | ground_lock shift (render px) | boot lift (m, bar 0.017) |
|---|---|---|---|---|---|
| bounce | Long | 0.5 / 4.7 / 0.9 | 0.5 / 4.2 / 0.9 | 2 / 2 | 0.012 |
| bounce | Mid | 0.5 / 4.7 / 0.5 | 0.5 / 4.2 / 0.9 | 2 / 2 | 0.012 |
| bounce | Close | 0.5 / 4.2 / 0.9 | 0.5 / 4.2 / 0.9 | 2 / 2 | 0.012 |
| sway | Long | 0.0 / 3.3 / 0.5 | 0.5 / 3.3 / 0.5 | 1 / 0 | 0.012 |
| sway | Mid | 0.0 / 3.3 / 0.1 | 0.5 / 3.3 / 0.5 | 0 / 0 | 0.012 |
| sway | Close | 0.5 / 3.3 / 0.5 | 0.5 / 3.3 / 0.5 | 0 / 0 | 0.012 |
| shell | Long | 0.5 / 4.2 / 2.3 | 0.5 / 4.2 / 1.9 | 2 / 1 | 0.012 |
| shell | Mid | 0.0 / 4.2 / 1.9 | 0.5 / 4.2 / 1.9 | 1 / 1 | 0.012 |
| shell | Close | 0.5 / 5.1 / 2.7 | 0.5 / 4.2 / 1.9 | 0 / 1 | 0.012 |
| tired | Long | 0.0 / 1.9 / 0.1 | 0.0 / 1.9 / 0.5 | 0 / 0 | 0.012 |
| tired | Mid | 0.0 / 1.9 / 0.5 | 0.0 / 1.9 / 0.1 | 0 / 0 | 0.012 |
| tired | Close | 0.0 / 1.9 / 0.1 | 0.0 / 1.9 / 0.5 | 0 / 0 | 0.012 |
The 3 px drift bar holds on every loop, man and range (worst 0.5 px). Every seam is smaller than the loop's own biggest step.
Render gates: 0 refused, 0 gate fails, LIFE_PIN PASS on all 12 runs.

Loop lengths: bounce 1.00 s, sway 1.40 s, shell 0.80 s, tired 1.03 s (all inside the brief's 0.8-1.4 s).

Facing / legs / kneel (the VISUAL contract), checked by eye on every frame of every sheet: no man shows his back, no crossed
legs, nobody kneels. Probe numbers for the four windows: shoulder turn off the guard 6-20 deg, hips 9-22 deg, hips drop
2-8 cm, legs never cross.

### Gloves against the trunk (does the upper body live?)
Today's rhythm loops (life_hop / life_stalk, rendered here with the same camera) against the new loops, the glove centroid
measured against the man's own trunk over the loop (x / y range, px):
| loop | red | blue |
|---|---|---|
| today life_hop | 1.5 / 3.3 | 2.6 / 4.8 |
| today life_stalk | 1.5 / 2.5 | 0.9 / 1.0 |
| bounce | 1.0 / 2.6 | 2.5 / 4.0 |
| sway | 1.6 / 5.1 | 2.2 / 6.9 |
| shell | 1.6 / 4.0 | 2.8 / 7.1 |
| tired | 1.0 / 4.5 | 1.0 / 6.5 |
Honest reading: at this camera a man is about 200 px tall, so the gain is real but modest: the gloves move against the body
about 1.5-2x what today's rig loops do (sway, shell, tired), the bounce about the same. What changes more is the KIND of
movement (a lean, a head dip, tired shoulders, from mocap) and that there are four of them. Whether that reads as "alive"
is his eye's call, on the film.

## Proof (all opened with the file tool)
- Contact sheets, every frame, both men, flipped as the page shows them, the last cell = frame 0 again (the seam):
  docs/liveguard1/lg_{bounce,sway,shell,tired}{,_r2,_r1}.jpg (Long, Mid, Close), plus lg_shellblock*.jpg (the rejected
  block-loop shell). All under 300 KB.
- Film (fixed side camera = the ring camera, same crop, same compositor, 12 s, 24 fps; tools/liveguard_film.py):
  - before: today's rhythm loops - red life_stalk, blue life_hop, blue 0.43 of a loop out of phase;
    ops/previews/s600_liveguard1/film/before.mp4
  - after: red lg_bounce, blue lg_sway, the same phase offset; ops/previews/s600_liveguard1/film/after.mp4
  - side by side: ops/previews/s600_liveguard1/film/before_after.mp4; strips (a picture every 0.5 s):
    docs/liveguard1/film_before_strip.jpg, film_after_strip.jpg
  - "Today's guard bob" here is the rhythm loop alone; the shipped wait also plays paws, feints and steps (Fight4Life)
    between loops - those are the same in both and not part of this comparison.
- Renders: ops/previews/s600_liveguard1/{loops_r3,loops_r2,loops_r1} (bounce, sway, tired, and the rejected block shell
  as lg_shell there), shell_r3 / shell_r2 / shell_r1 (the chosen shell), before_hop / before_stalk, jab_r2. Not in git.

## The join test (tools/liveguard_join.py) - blue_jab_landed_r2 played from a loop frame and back into one
blue_jab_landed_r2 re-rendered here exactly as GROUNDLOCK1 made it (pics2d_anim_react, light: speed 2.0, react jab:l02@0.27,
CASCREFINE1's baked Animo hit, range 2, 1024 px, ground_lock.py). Per man, after lining up his feet (the page places each
man's layer by his spot), the head and glove jump between the loop frame and the run's first picture (entry) or its last
picture (exit); "best" = the loop frame with the smallest jump. The run's own biggest step between two of its pictures:
red (hit) 14.1 px, blue (puncher) 9.8 px.
| loop (Mid) | red entry frame0 / best | red exit frame0 / best | blue entry frame0 / best | blue exit frame0 / best |
|---|---|---|---|---|
| today life_hop (Long) | 1.3 / 1.3 | 9.8 / 9.8 | 20.4 / 18.5 | 11.4 / 9.8 |
| today life_stalk (Long) | 1.0 / 1.0 | 9.8 / 9.8 | 20.4 / 20.3 | 11.3 / 6.1 |
| bounce | 19.5 / 13.9 | 19.1 / 15.9 | 13.9 / 13.9 | 19.7 / 13.0 |
| sway | 21.8 / 16.7 | 20.3 / 17.8 | 21.4 / 16.4 | 32.0 / 25.9 |
| shell | 15.3 / 12.7 | 19.2 / 15.5 | 19.0 / 14.3 | 21.8 / 19.6 |
| tired | 9.5 / 9.3 | 10.8 / 10.8 | 8.5 / 8.5 | 14.8 / 14.7 |
Where it snaps: mostly the HEAD (+-10-32 px forward/back: the sway leans, the run's guard stands tall) and the GLOVES
(+-11-20 px). The boots do not snap (feet lined up; raw lowest row within 5 px).
Also measured, raw: the man's picture position differs by 45-60 px, because my Mid loops move the RED man in (as the guard
pictures do) while the jab run moves the PUNCHER to his Mid spot. The page places layers by its POS table, but phase B must
render loops and runs on the SAME spot per man and range.
Verdict: played as they are, today's runs out of these loops would snap 9-26 px at the best frame (worse than today's
1-10 px for the man hit, who starts from the shared guard). So the loops cannot be dropped in front of today's runs - every
run must start and end on a loop frame. That is phase B.

## Known defects (seen on the sheets)
- CLOSE: the two lead boots touch or overlap in several frames of every Close loop (lg_*_r1 sheets: bounce frames 0-11,
  tired 0-11, sway, shell). The loops use the guard pictures' Close spacing (the red man moved in 0.55 m); with live feet
  the boots meet. Phase B renders each man on his own run spot, which must keep the boots apart (INSIDE1's feet midpoints
  0.80 m) - a gate on it in phase B, not a fix here.
- SHELL: the rear leg straightens a little at the dip (frames 3-5): the boots are held while the take's hips rise. Within
  the lift bar; his eye decides.
- The sheets carry a frame number under every other man (a cell holds both men); the numbers count pictures.

## PHASE B plan (a new task after his word; nothing of it started)
1. One loop table, ONE place: the four loops a man (this file's LOOPS_LG), rendered for each man on HIS spot at each range
   (the punch runs' spot convention, not the red-moved-in one), red and blue, men first. 12 loop runs a colour.
2. Every run re-rendered to START on a loop frame and END on a loop frame: the renderer (pics2d_anim / _react / _more) gets
   a `from_loop=<loop>@<frame>` / `to_loop=` pair. The run's first picture is that loop frame's pose, the take is entered
   through the player's join from it, and the end is eased back onto the chosen loop frame (the LoopBlend used here).
   Default: in from the loop he was in, out to the loop his state calls for (fresh -> bounce or sway, hit -> shell, low
   stamina -> tired).
3. Reactions end INSIDE a loop: the man hit ends on a shell frame (light / heavy) or a tired frame (crit), not on the guard.
4. The screen: a loop picker in ONE place (Fight4Ring or the run table), chosen from the man's state (fresh / hurt / tired)
   and the frame the last run ended on; the loop plays at its own picture spacing. No timer, no beat, no offset layer
   (THINKLIFE3); Fight4Life's wait moves stay as they are, starting and ending on loop frames instead of the guard picture.
5. Gates: the join numbers of this file on every run (entry / exit <= the run's own biggest step), heads check, ground lock,
   picture gate, the before / after film from the fixed camera and a fresh critic; then his eye before install.
Size: 270 men's runs in assets/fight4/men (52 landed, 52 blocked, 51 missed, 30 ko, 16 short, 14 rolled, 12 slipped, steps,
holds and the rest) + 24 loop runs. At GROUNDLOCK1's measured pace (14 runs in 11 min at 1024 px) about 3.5-4 h of renders,
+ ground lock, heads fix and install about 1.5 h, + 2 film / critic rounds about 1 h: about 6-7 h for the men, one worker
on the PC. The women's set the same again after his OK on the men. The renderer change (step 2) is about half a day before
the first render.

## Files
- tools/liveguard_loops.gd (new): the loops and the probe (probe=1 [clips=<take>[@a+L],...]).
- tools/liveguard_sheet.py (new): sheets + drift / step / seam.
- tools/liveguard_film.py (new): the before / after film from the pictures.
- tools/liveguard_join.py (new): the join numbers.
- docs/liveguard1/: 15 contact sheets + 2 film strips.

## Regression
`git status` on the branch: no change under proto/twohands/img, assets/fight4, scripts/ or tests/ (checked before the commit).
Parse check: tools/liveguard_loops.gd --check-only clean (godot_slot).

LIVEGUARD1 DONE
