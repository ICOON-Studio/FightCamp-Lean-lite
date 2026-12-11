# TASK FENCE2 - on the fence, next: the ground stays inside, a lean on the wire, a push on the Cage Cut (S615)

Kind: build (3D view of settled rules; no rule change). Model: Opus 5.5, high. Discipline: Godot 3D choreography on the v2 fight
player (scripts/fight3d/v2) and the MMA duel's 3D view (scripts/ui/mmaduel/PC3D*.gd), game-camera stills.

## Why
CAGEWALK1 (S614, merged, v0.609.28) walks the 3D pair to the fence when the rules put a man there. Its result
(docs/CAGEWALK1_RESULT.md, "Not shown yet / next") lists what is still missing, and this task is that list:
1. a later GROUND move near the fence is not re-checked against the wire (only the first lay-down from the feet is);
2. the man on the fence has no "back on the wire" pose of his own - he stands in his guard 0.55 m in;
3. the Cage Cut (the card) is still a plain step in by the pusher - no push.
Owner METHOD (Q-S294-456 "Yes, go 3D"): the 3D scene plays what the rules decided; fix the source, never a layer on top.

## His words on CAGEWALK1's film and stills (S616, 8787/review) - part of this task
- C609 on walk.mp4: **"looks better , the forward and backward lunges look good , nbeed more variations of that and add
  leaning in and head movement simultaneously too."** -> Part 4 below.
- C608 on takedown_fence.png: "they are flying ?" - FIXED by Claude in S616 (5820a7938, PC3DGround.fire: a fall from the feet
  now plays GrappleTiming.key_times_shape at LANDS_S, real speed; it played the data's even spacing stretched to 3 s and the
  thrown man hung in the air). Keep it: part 1's re-place must not undo it; docs/s616_fall/ has the after stills.

## Do - in this order; commit and push after each part
### Part 1 - the ground near the fence stays inside (code only, no new take)
Every ground beat (a pass, a sweep, a reversal, a submission try, the stand-up), not just the first lay-down, keeps every joint
of both men at least 0.2 m inside the fence line. Use what PC3DGround already does for the first lay-down (the yaw nearest the
data's own that keeps them inside, slid in only by what is missing) at each position CHANGE - at the cut between two
positions, never a slide of lying men during a held position. Measure first: if main already shows 0 frames beyond the wire
on the fixtures, say so with the number and go to part 2.

### Part 2 - sources first: a census of what we own for the lean and the push (stills, no wiring yet)
No take is keyed by hand and no pose is made by bending a take in code (METHOD FIGHTPLAYER2; memory
feedback_overhand_from_video_s602). Look ON DISK first: the clip table, assets/anim/animo_boxing, rokoko_combat, kicks,
grapple, baked, the 17 ActorCore moves (ops/research/ACTORCORE_S602.md), the GrappleMap standing positions (scripts/grapple).
For each of the two needs pick up to THREE candidates from what we own and render one game-camera still of each at the
fence (both men head to feet in frame, the real fight screen, 1920x1080, hidden desktop):
- THE LEAN: the pressured man with his back near the wire - covering up, weight back, hands high. A real cover / shell /
  back-foot guard take is a fair candidate; a pose that reads as "standing in the middle, moved" is not.
- THE PUSH: the pusher's hands or forearm on the other man's chest / shoulders, driving him back a step. A stiff arm, a
  frame, a two-hand shove, a body-lock walk from GrappleMap are fair candidates.
Write docs/fence2/SOURCES.md: each candidate (file, clip name, frames used, licence), your pick and why, and - if nothing we
own gives a believable pose for one of them - say so plainly and name up to three things to get (name, where, licence,
price). Do NOT buy or download anything. Open every still yourself before you pick.

### Part 3 - wire your picks (only the ones part 2 found a real source for)
- THE LEAN: while `st.cage.on == i` has held for 1 s and man i has no beat of his own, he plays the lean take with his hips
  0.25-0.45 m from the wire (PC3DCage's place moves in; its two guards still keep every joint off the wire). A beat of his
  (a punch, an answer, a reaction) takes him out of it through the player's own take change - no pose jump. Off the fence
  (pressure 0) he is back in his guard before the walk to the middle starts.
- THE PUSH: the `cage_cut` beat plays the push take on the pusher, timed so the hands meet the other man's chest / shoulders
  as his first back step starts (the walk is still CAGEWALK1's). No hand inside the other man's body (md_clip's ruler).
Each is a row in the card -> take table / the cage place, not a new layer. If a pick cannot be wired without bending the take,
stop that item and report it as a gap.

### Part 4 - his C609: more step variations, with a lean in and head movement in the same step
The forward and backward lunges (the steps CAGEWALK1 chains) are what he liked. In part 2's census also pick, from takes we
OWN, (a) up to four more step variations (a longer lunge in, a half step, a step out on the angle, a pivot step) and (b) steps
that already CARRY a lean in and head movement (a step in behind a slip / bob / weave, a step back with the head off the
line) - a take that moves feet, trunk and head together, never a head or trunk layer added over a plain step (METHOD
FIGHTPLAYER2: no new correction layer). Wire them as more rows of the step pick so the walk to and from the fence and the
middle-ring steps vary (never the same step twice in a row when another fits the distance). Stills of each + 12 s of the
walk again, beside CAGEWALK1's walk.mp4. A variation with no owned source is a named gap (name, where, licence, price), not a
bent take.

## Feedback loops
None in the rules: a view of a settled log. View loops: (a) the lean moves the man's place toward the wire -> the wire guards
push the place back in: capped by PC3DCage's existing guards (the place never passes 0.25 m, the guards only move it IN);
(b) the ground re-place at a position change -> the ground camera B follows -> the fence fade: capped by the existing fade
(RopeFade, place_cam). One-rep trial before the full test: ONE fixture bout with a cage episode and a takedown from the fence,
read frame by frame, before the 64-bout run.

## VISUAL GATE
Red first, on main (v0.609.29): a ground move near the fence with a joint over the wire (if part 1's measure finds one); the
man on the fence standing in his plain guard; the Cage Cut as a plain step in. Then, from the GAME camera (the real fight
screen, 1920x1080, hidden desktop, the tools/cagewalk1_stills.gd pattern): the lean (side on and from camera B), the lean
breaking into his punch, the push at contact, the push half-way through the walk, two ground positions near the fence
(before / after). A 12 s film: Cage Cut -> push -> walk -> lean -> he punches out -> back to the middle (frames -> mp4, no
drawtext) and a contact sheet of it, one frame a second. No feet-only stills. Open every still. The owner's eye closes it.

## Not allowed
No rule / content change. No hand-keyed take, no code-bent pose, no new correction layer in scripts/fight3d. Nothing of the
clinch mechanic (it is OFF on main and cards only - owner Q-S294-465): the push is the Cage Cut's picture, not a clinch.
Never `git add -A`, `reset --hard`, `checkout .`, `clean`, a bare stash. Godot jobs through `python ops/Tools/godot_slot.py run
--who fence2 -- ...`, headless with `--audio-driver Dummy` for tests, windowed only on the hidden desktop
(`python tools/hidden_desktop.py run ...`), one windowed Godot at a time, `ops\Tools\pc_watchdog.ps1 -Once` before each batch
(RED = wait). Never `_console.exe`. Nothing opens on the owner's screens: images with the file tool only. No
`tools/export.sh` (Claude exports after the merge). No download, no purchase. No script over 500 lines (PC3D.gd is at 480:
hand-off lines only).

## Work
Worktree: E:/FightCamp/wt/fence2 (full, seeded, imported), branch fence2 from origin/main. Parse check before any test.
Commit by explicit paths, push the branch, never merge. Read ops/research/GDSCRIPT_TRAPS.md before writing GDScript.

## Contract
- OWNS: scripts/ui/mmaduel/PC3DCage.gd, scripts/ui/mmaduel/PC3DGround.gd, scripts/ui/mmaduel/PC3D.gd (hand-off lines only),
  scripts/fight3d/md/MDBeatList.gd (the cage rows), scripts/fight3d/v2/PairPlace.gd (a place, no take change),
  tests/md_fence2_test.gd, tools/fence2_stills.gd, docs/FENCE2_RESULT.md, docs/fence2/
- RED_TEST: tests/md_fence2_test.gd -> `MDFENCE2 failures=0` with these arms on the 64 fixture bouts: GROUND - every ground
  frame with the pair within 1.5 m of the fence: 0 frames with a joint beyond the fence line, and no lying man moves more
  than 0.05 m inside a held position (CONTROL: the re-place off = main's behaviour, with its count); LEAN - on every cage
  episode of 2 s+ the pressured man is in the lean take within 1.5 s, hips 0.25-0.45 m from the wire, 0 joints beyond it,
  and no bone turns more than the player's own take-change limit in one frame on the way in or out (CONTROL: the lean
  off); PUSH - on every cage_cut beat the pusher's nearer hand is within 0.15 m of the other man's chest / shoulder line at
  contact and never inside his body (CONTROL: main's step in). An arm for an item reported as a gap prints SKIP with the
  reason, never PASS. Red on main first.
- REGRESSION: tests/md_cagewalk_test.gd, tests/md_clip_test.gd, tests/md_beatlist_test.gd, tests/md_kickarm_test.gd,
  tests/md_ground3d_test.gd, tests/mmaduel_screen_test.gd, tests/cage_set_test.gd, tests/player2_test.gd (ARMSTRAIGHT 88%
  is red on main already - report it unchanged, do not chase it)
- VISUAL: docs/fence2/*.png + the film and its contact sheet + the step-variation walk film (opened)

## Result
docs/FENCE2_RESULT.md, opening with ONE plain line for the owner; then what was built per part, docs/fence2/SOURCES.md's
picks, the stills, the test lines as `RESULT: tests/<x>_test.gd -> <exact pass line>`, what is measured honestly (the
controls' numbers), what is still not shown. Last line `FENCE2 DONE`.

## Prior research
docs/CAGEWALK1_RESULT.md (what exists, the two wire guards, the ground yaw rule), docs/CAGE3D1_RESULT.md,
docs/FIGHT3D2_RESULT.md, ops/research/FIGHT3D_SCOPE_S611.md (the METHOD), ops/research/FIGHTPLAYER2_SCOPE_S510.md,
ops/research/ACTORCORE_S602.md (the 17 bought moves), ops/research/topics/clinch.md (fence work in the real sport - for what
the pose should look like, not for rules), scripts/rules/mmaduel/MDCage.gd (the rule). Memory: motion is filmed before he
sees it; view a raw take from the game camera's side first; a take with no clip-table row gets a stray hand in GuardHold
(S612). `python ops/Tools/prior_research.py fence lean wire push ground` first, and say which study the work follows.

## What would a human do?
A fight-game animator blocks the cage the way a broadcast shows it: the pressured man's back finds the wire and he shells
up, the other man's hands are on him as he drives him there, and two men on the mat never lie through the fence. He picks
those poses from captured motion he already owns before he asks for new capture.

## Prefab check
On disk first (part 2 is the check): the Animo pack, the Rokoko combat clips, the 17 ActorCore moves, GrappleMap (public
domain data, already ours through scripts/grapple). Nothing new is fetched in this task; candidates to get are only named.
