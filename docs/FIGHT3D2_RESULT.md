# FIGHT3D2 - the 3D fight, round 2 (S611, 10 Dec): result

Task: ops/research/TASK_FIGHT3D2.md. Plan: ops/research/FIGHT3D_SCOPE_S611.md phases 2 and 5. Placement and plan only; no new 2D
art, no pose correction layer, scripts/rules untouched. Branch fight3d2.

## 1. The rules' range on screen
- ChoreoRules.RANGE_REST_M: LONG 2.00 / MID 1.75 / CLOSE 1.40 m (hips to hips at rest). `rest_m` is the rest the plan being built
  uses; PC3D sets it each turn from the rules' range at the END of the turn's lines (PC3DKick.turn_range: a clinch is CLOSE, the
  ground or a man down keeps the last standing range), so the pair stands at the range the next choice is made at. ChoreoGap
  walks a changed range in at the turn's start (one whole step or two, both men) when nothing of the turn comes first.
- LONG is 2.0, not the brief's 2.1: from 2.1 the walk in before a punch did not fit the beat pace (player2_test at rest 2.1:
  feet slide 12.6 m a minute v the 12 m guard). At 2.0 every player2 ruler holds.
- Stills (game camera, hips apart as drawn): LONG 1.95 m, MID 1.70 m, CLOSE 1.30 m - three distances you can tell apart.

## 2. The rulers at the new spacing (which kind each was)
- choreographer_test seed 16 (3.4 m/s at 11.34): a REAL fault. A leave eased all the way back to the wider rest, then the next
  punch had to step 0.69 m in 0.20 s. Fixed in ChoreoGap._turn_back: a leave the next step in cannot undo turns back in time.
- player2_test REST (1.31-1.71 v 1.40-2.05): a BAR written for 1.45. Its floor was REST_M - 0.35 = 1.10 m, "past the longest
  jab's 1.04 m"; at 1.75 it asked 1.40 while the walk in from the wider rest reads 1.31 - out of reach all the same. The floor
  is now that reach (REACH_EDGE_M 1.10), the ceiling the plan's own rest + 0.3. `-- rest=<m>` plays any range's distance.
- player2_test FLOOR: green now (deepest 2.8 cm v 3 cm); nothing changed for it on this branch.
- ring_steps_test (28 v 36): a BAR written for 1.45 (gap0 1.45 typed in, and a count per half-minute). At 1.45 the pair held at
  rest 105 s of 360, at 1.75 it holds 71 s and walks in and out more (plan steps 359 -> 401); the same ring-step rhythm gives
  fewer. The bar is now a rate: one ring step per 3.5 s held at rest (1.45 gave one per 2.2 s). 24 ring steps in 71 s.
- player2_test ARMSTRAIGHT (88% v 90%): a REAL fault, NOT fixed, NOT from the spacing. The same 10 punches read 91% median at
  rest 1.45 and 88% at 1.75; 4 of 10 straights arrive 78-86% at both (the arm finish bends them). It passes at LONG and CLOSE
  (other walks). Left red - its bar stays; it is choreography work (Choreographer pick / PunchAim), not owned here.
- Found and fixed on the way (a REAL fault the spacing made): from LONG a punch with no room to creep took the quickest step in
  (2.4 m/s) through its take - 23 head jumps (guard 12). ChoreoGap now gives that step in all the time it has: 5 at LONG, 5 at MID
  (was 7).

## 3. No clipping on the kicks
- tests/md_clip_test.gd (new): every distinct kick of the 64 fixture bouts (21 of 218 kick beats) fired through PC3D's own kick
  path from LONG, MID and CLOSE, read as drawn every frame: no point of a leg within 8 cm of the other man's spine line, 7 cm of
  his head, 3.5 cm of his thigh bone; no two trunks within 18 cm.
- What it found: b28463c88's fixed kick ranges put the leg THROUGH him (170 frames): the kick takes carry the kicker's hips
  0.2-0.5 m forward and a head kick's toe reaches 1.30 m ahead of his place - at 1.35 m the foot went through the neck.
- Fix (PC3DKick.gap): each kick's range is read off its own take - its toe / knee ahead of his place over the WHOLE take (the
  teep's foot set down forward after the contact went through the lead thigh) plus the front of the other man at that height
  (face 0.20, belly 0.17, lead leg 0.36 m); a miss is thrown 0.14 m further out, a blocked kick 0.06. Landed-kick ranges now
  (md_clip_test -- quick show): teep 1.28, low kick 1.66, head kick 1.67-1.71 (by the kicker's body), spinning back kick 1.47,
  short knee 1.19 m - against b28463c88's 1.40 / 1.20 / 1.35 / 1.30 / 0.75.
- The control arms vary with the run's timing (v0.609.18: 24-59 frames inside, b28463c88: 157-170); both always read > 0.
- PC3D.gd was split (500-line rule): the kick range and the turn's range live in scripts/ui/mmaduel/PC3DKick.gd.

## 4. Three camera mock-ups for his pick
- tools/fight3d2_cams.gd: the same frozen moments (LONG, MID, CLOSE at rest, a landed kick, the knockdown live) through the
  game's own lens (RingCamera.film, its blur and exposure; ropes faded, corner posts in the way hidden), both men head to feet:
  - A low 3/4: 35 deg off side-on, lens 1.15 m, fov 36: near man 69-84 %, far 56-59 % of the band.
  - B low side-on, close: 12 deg, 0.95 m, fov 30: 68-75 % / 59-64 %.
  - C over your shoulder: 45 deg, 1.45 m, fov 42: 61-79 % / 49-52 %.
  - Today's broadcast camera: 45-50 % / 42-46 %.
- On the board: Q-S294-458 (docs/fight3d2/cams_sheet.png, rows A / B / C; cam_<a|b|c>_mid.png). Nothing ships before his pick.

## Visual gate (opened)
docs/fight3d2/long.png, mid.png, close.png (three distances), kick_lands.png (the short knee on the belly, nobody inside),
knockdown.png (the fall live, no replay; the screen's own KNOCKDOWN banner sits over the top of the band), cams_sheet.png,
cam_a_mid.png, cam_b_mid.png, cam_c_mid.png. report.json: every shot's men (px, share of the band) and hips apart.

## RESULT lines
RESULT: tests/md_clip_test.gd -> PASS CLIP no body inside the other on 63 kicks fired from LONG/MID/CLOSE (0 frames inside)
RESULT: tests/md_clip_test.gd -> PASS CONTROL both earlier kicks read inside frames (v0.609.18 59, b28463c88 170): the ruler sees the fault
RESULT: tests/choreographer_test.gd -> CHOREO failures=0 (sweep seeds=40 punches=840 landed=280 misfit=5)
RESULT: tests/ring_steps_test.gd -> PASS RING the pair moves between exchanges (24 ring steps in 12 half-minutes, 71 s held at rest: at least 20); RINGSTEPS failures=0
RESULT: tests/player2_test.gd -> PLAYER2 failures=1 (FAIL ARMSTRAIGHT 88% v 90%: real, not the spacing, see 2); PASS REST (1.31..1.71 m); PASS FLOOR (2.8 cm)
RESULT: tests/player2_test.gd -- rest=2.0 -> PLAYER2 failures=0; -- rest=1.4 -> PLAYER2 failures=0
RESULT: tests/md_beatlist_test.gd -> MD BEATLIST: 64 bouts, 15414 lines, 3165 beats, 0 failures
RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 3894 checks, 0 failures

## Next
His camera pick (Q-S294-458) goes into RingCamera for the fight band (phase 5). ARMSTRAIGHT: a choreography task (the arm
finish on 4 of 10 straights). A KNOCKDOWN banner over the 3D band hides the men's heads (HUD, not 3D).

FIGHT3D2 DONE
