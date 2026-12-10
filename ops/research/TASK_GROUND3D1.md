# TASK GROUND3D1 - the ground fight in 3D inside the fight screen (S611, FIGHT3D scope phase 4)

Kind: build (3D integration). Model: Opus 5.5, high. Discipline: Godot 3D, our GrappleMap player (scripts/grapple), the fight
beat list (scripts/fight3d/md).

## Why (the owner, word for word)
"Yes, go 3D" (Q-456), "Yes, go on" (Q-457: camera, cage, ground). His ground asks (S601): "top-down camera on the mat", escapes as
"sequence of right moves to revers or escape and others with worst results", GrappleMap moves. Q-454 "Yes, ladder + words".
Today (v0.609.21) a takedown, every ground position, pass, sweep, submission and stand-up drops the 3D view and shows the old 2D
mat (MDBeatList: "a ground move: the 2D mat (scope phase 4)"). Plan: ops/research/FIGHT3D_SCOPE_S611.md.

## Read first
FIGHT3D1/2_RESULT.md, CAGE3D1_RESULT.md, scripts/fight3d/md/MDBeatList.gd (the ground gaps), scripts/ui/mmaduel/PC3D.gd + PC3DCam.gd,
scripts/grapple/GrapplePlayer.gd, GrappleGraph.gd, GrappleMapDB.gd, GrapplePose.gd (GrappleMap sequences on two of our bodies),
docs/GROUNDFIX6_RESULT.md + GROUNDFIX7_RESULT.md (cleaned positions, head / limb separation), memory project_ground_ask_s601.

## Do
1. THE TAKEDOWN AND THE GROUND IN 3D: each MD ground beat plays on our two 3D men through GrapplePlayer: the takedown / pull guard
   into its position, the position held (breathing), a pass / advance / sweep / take-the-back as the GrappleMap transition between
   the two positions, a ground strike, a submission attempt and its tap or escape, the stand-up / stand away back to standing - in
   the cage, the men's MMA kit, no 2D mat. A card -> GrappleMap sequence table; every move with no clean sequence listed as a GAP
   (shown by the nearest position held, never faked). Use GROUNDFIX6/7's cleaned positions where they are clean; no body inside the
   other (extend tests/md_clip_test.gd to the ground: 0 frames of a head or trunk inside the other).
2. THE GROUND CAMERA: camera B (PC3DCam) stays for standing; on the ground three mock-ups for HIS pick (his S601 ask was top-down on
   the mat): A high top-down, B low side-on like standing, C three-quarter high. Stills of the same moments, on the board with
   `--attach`; until he picks, use A.
3. THE LADDER (GROUNDLADDER1 step 1, display only, no rule change): on the ground a slim strip at the bottom of the band shows the
   top man's road OPEN GUARD -> HALF -> SIDE -> MOUNT -> BACK, the current place lit, the next move's name on its arrow, the finishes
   as small red tags (docs/mockups/s611/ground_ladder.png is his approved picture). The STRIKE / PASS / SUBMIT word under his ATTACK
   is NOT in this task (it changes information: GROUNDLADDER1 step 2 measures it first).

## Feedback loops
None in the rules (3D shows settled turns; the ladder is display only).

## VISUAL GATE
Stills through the game camera on the hidden desktop (tools/fight3d1_stills.gd or a ground still tool you add; one windowed Godot at
a time through ops/Tools/godot_slot.py; RAM under 80% before windowed renders): a takedown, open guard, half guard, side, mount,
back, a submission, a stand-up, each with the ladder; both men in frame, nobody inside the other. Opened by you (file tool only).

## Not allowed
No new 2D art. No new correction layer in scripts/fight3d (METHOD) - fixes go into sequences / the player. No rule change. Never
`git add -A`, `reset --hard`, `checkout .`, `clean` or a bare stash.

## Work
Worktree E:/FightCamp/wt/cage3d1 (full, imported): `git fetch --no-write-fetch-head origin`, `git switch -c ground3d1 origin/main`.
Commit by explicit paths, push the branch, never merge.

## Contract
- OWNS: scripts/fight3d/md/ (MDGround.gd new + MDBeatList ground rows), scripts/ui/mmaduel/PC3D.gd (the ground switch only),
  scripts/ui/mmaduel/PC3DGround.gd (new), scripts/ui/mmaduel/PCGroundLadder.gd (new), scripts/grapple/ (only if a sequence needs it,
  said in the result), tests/md_ground3d_test.gd (new), tests/md_clip_test.gd, tools/ground3d1_stills.gd, docs/GROUND3D1_RESULT.md,
  docs/ground3d1/
- RED_TEST: tests/md_ground3d_test.gd (every ground event of the 64 v19t21 fixture bouts maps to a 3D sequence or a listed gap; the
  ladder's places and moves come from the content - red on main)
- REGRESSION: tests/md_beatlist_test.gd, tests/md_clip_test.gd, tests/mmaduel_screen_test.gd, tests/cage_set_test.gd
- VISUAL: docs/ground3d1/*.png (opened)

## Result
docs/GROUND3D1_RESULT.md: the card -> sequence table with gaps, the camera mock-ups, the stills, `RESULT:` lines. Last line
`GROUND3D1 DONE`.

## Prior research
FIGHT3D_SCOPE_S611.md, GROUNDFIX1-7, GROUNDLOCK1, GROUNDVIEW1, memory project_ground_ask_s601 / project_ground_instrument_s602.

## What would a human do?
A fight-game animator wires the grappling move library to the fight's position states first, lists every move that has no clean
animation instead of faking one, and checks interpenetration and camera on each position before polishing.
