# OVERHAND3 - the overhand, round 3: the ELBOW goes out and over (S600)

Kind: animation take (Cascadeur) + ONE pose sheet for the owner. No runs rendered or installed in this task. No game code.
Model: claude-opus-5-5.
Discipline: boxing punch mechanics, read through the game's ring camera.

Owner S600 (5 Dec) on Q-S294-392 "Overhand round 2: glove over the top, coming down onto the head - OK?": **"Needs changes"**, and
three marks on the sheet (ops/Feedback/2026-12-04-19/marked.png - OPEN IT FIRST, full size):
1. WRONG, over the load / over the top / coming down / contact frames of the OVERHAND1 row: **"tewrriblethe elbow needs to extend
   to the outside not like your angle"**
2. WRONG, on OVERHAND2's load frame (the glove held up beside and above his head): **"wtf is that"**
3. WRONG, on OVERHAND2's over-the-top frame (the arm raised straight up, glove a head above his own head): **"lmao wtf"**
His earlier words, still the spec (S597): "make the fighter leaning his body in and the punch coming from out and above behind him".

## METHOD (CLAUDE.md item 8 - two rounds rejected, so the method changes; no third round on the old one)
OVERHAND1 was judged by 3D numbers of mine, OVERHAND2 by a picture ruler of mine ("glove top above his own head", it read 1.38 head
heights and passed 20 of 20). Both passed and both were rejected: the rulers were invented, not taken from a real overhand. And both
takes key only the GLOVE (author.py: LOAD_OFF / TOP_OFF / MID_OFF are glove offsets from the rear shoulder, 36-44 cm UP) and leave
the elbow to the IK, so the arm goes up like a raised hand. Round 3:
- THE ELBOW IS KEYED, the glove follows it. "Out" in his words is the ELBOW going out to the side.
- THE SHAPE COMES FROM A REAL OVERHAND (below), not from a new ruler. tools/overhand_read.py check 1 (TOP: glove above his own head)
  is RETIRED - never tune to it again; the script stays only as a regression read for LEAN / the feet.
- HIS EYE IS THE GATE, ON POSES, BEFORE ANY RUN: three poses on one sheet go to the board. No run frames, no install, no film
  until he says OK (OVERHAND2 rendered and installed 20 runs for a pose he laughed at).

## What a real overhand looks like (the reference - read, never copied)
Sources: (a) ops/research/REFERENCE_PUNCH_TARGETS_S439.md, the overhand row (two shipped boxing games, re-decoded key by key):
first movement to contact 0.467 s; the hand loads 39-40 cm from the guard; elbow angle 119-120 deg AT CONTACT (bent, never
straight); the punch carries through contact at ~10 m/s (it does not stop on the head); the head dips forward ~20 cm; the pelvis
travels ~10 cm; the shoulders turn 40-73 deg after a counter-turn; the LEAD glove leaves the face 45-48 cm as a counter-balance.
(b) real side-on stills of coaches and fighters throwing it (Claude looked at several on 5 Dec; any image search "boxing overhand
right" shows the same shape - look at five before keying, note what you saw in the result page):
- LOAD: the rear elbow lifts OUT to the side and a little back (a "chicken wing"), up to shoulder height. The glove stays by the
  cheek / ear. Nothing goes above the head. The body starts to dip toward the lead side.
- OVER (mid-arc): the upper arm is about level with the shoulders or a little above, pointing OUT sideways from the body; the elbow
  is the highest point of the arm or level with the glove; the forearm folds forward over it. The glove passes at about the height
  of his own temple / crown, OUTSIDE the line of his head - never a head-height above it.
- CONTACT: the torso is bent far forward and toward the lead side (the head down at or below the other man's shoulder line, off
  the centre line); the punching arm lies over the top of the other man's lead arm / shoulder, still bent ~120 deg, ELBOW AT OR
  ABOVE THE GLOVE, the fist turned over (thumb down), landing on the temple / side of the head / jaw from above and outside.
- AFTER: the arm carries through down and across his own body; then the guard.
From the ring camera (red on the left facing right, his rear side is the camera side) "elbow out" points TOWARD THE CAMERA: it shows
as a bent arm with the elbow in front of his own shoulder / chest silhouette and the forearm foreshortened, not as a tall arm.
Check the same three poses on the front camera too (tools/fight3d_still.gd style, or the kick_sheet.gd front view): there the
elbow must be clearly outside the body, at shoulder height or above, on all three.

## Do
1. Read docs/OVERHAND2_RESULT.md, ops/Tools/cascadeur/overhand2/author.py and the marked sheet. Copy the folder to
   ops/Tools/cascadeur/overhand3/.
2. In author.py key the rear ELBOW at LOAD / OVER / CONTACT (out sideways and up as above; start: elbow 25-35 cm outside the
   shoulder at shoulder height on OVER), then the glove relative to the elbow with the forearm folded (~120 deg at contact). Keep
   from OVERHAND2 what he did not mark: the forward lean and the hips. Take the raised-arm keys out. Lead glove: swings out as a
   counter-balance (reference 45-48 cm) or stays by the cheek - show whichever reads better, say which.
3. Bake (tools/animo_bake.gd) and take STILLS ONLY of LOAD / OVER / CONTACT with both men, head to feet, on (a) the ring camera
   the fight uses and (b) a front camera, through ops/Tools/godot_slot.py on the hidden desktop. Open every still at full size.
   If a pose looks like a raised hand, a cross or a hook to you, re-key before anything else. At most 6 keying rounds; then stop
   and report what the rig cannot do.
4. ONE sheet, docs/overhand3/overhand3_poses.png: row 1 OVERHAND2 as shipped (the three frames he marked), row 2 OVERHAND3 on the
   ring camera, row 3 OVERHAND3 on the front camera; one plain line under each pose saying where the elbow is. No number table.
5. Post it: `python ops/Tools/agent_comms.py ask "Overhand round 3, poses only: the elbow out and over - right shape?" --options
   "Right shape|Still wrong" --attach <the sheet>` and `python ops/Tools/review_add.py --stage S600 --rating "poses, his eye"
   --title "Overhand round 3: three poses, elbow out and over" <the sheet>`.
6. docs/OVERHAND3_RESULT.md (short: what the five real stills showed, the keys, the sheet, what is NOT done: runs, install, women).
   Commit by pathspec in your worktree, push branch overhand3, do NOT merge. Print OVERHAND3 DONE.

## OWNED FILES
ops/Tools/cascadeur/overhand3/ (new), docs/overhand3/, docs/OVERHAND3_RESULT.md. Nothing in proto/twohands/img, assets/, scripts/.
The baked take stays outside the repo (E:/FightCamp/wt_tmp/OVERHAND3/, the pack is paid).
Own worktree E:/FightCamp/wt/overhand3 off main (seeded: ops\Tools\seed_godot_cache.ps1). Godot only through godot_slot.py; one
windowed render at a time (check for another windowed Godot / Cascadeur first); nothing opens on the owner's monitors - images are
opened with the file tool only. Run pc_watchdog.ps1 -Once before each render: RED = wait, do not start.

## Test command
None that gates (poses for his eye). Regression read only: `python tools/overhand_read.py <frames>` is NOT run in this task.

## Contract
- OWNS: ops/Tools/cascadeur/overhand3/, docs/overhand3/, docs/OVERHAND3_RESULT.md
- RED_TEST: none (the owner's eye on the pose sheet; the shipped OVERHAND2 row on the same sheet is the red)
- REGRESSION: tests/fight4_overhand_runs_test.gd (must read the same as on main: nothing is installed in this task)
- VISUAL: docs/overhand3/overhand3_poses.png - ring camera + front camera, both men head to feet, his OK on the board

## Prior research
`python ops/Tools/prior_research.py overhand elbow` (S600): REFERENCE_PUNCH_TARGETS_S439.md (the verdict this work follows: elbow
119-120 deg at contact, carries through, lead glove leaves the face), C223_DIGEST.md (H2H_Haymaker rejected; overhand = straight +
side bend + over-the-top arc), docs/OVERHAND1_RESULT.md, docs/OVERHAND2_RESULT.md (no Mixamo clip has an overhand: all 487 checked).
Memory: feedback_anim_from_research_clips_s537 ("the power does not come from twisting the knee": name the study + reference),
feedback_before_after_films_s537 (never claim from numbers), feedback_audit_before_more_fix_rounds (two red rounds -> audit).

## What would a human do?
An animator pins three reference photos of the punch beside the viewport, blocks the three key poses, and shows the poses to the
director before animating in-betweens or rendering anything.

## Prefab check
No clip on disk has an overhand (487 Mixamo clips and the Animo pack checked in OVERHAND2). Reuse: overhand2's author / bake /
still tools.

## Feedback loops
None (animation; no game value changes).

## Acceptance
The sheet opened by the worker at full size and posted on the board and the review page; the result page; branch pushed; no run,
table or game file touched; OVERHAND3 DONE.
