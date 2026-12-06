# OVERHAND4 - the overhand, round 4: every pose beside a REAL film frame (S602; poses only, nothing installed)

Kind: animation take (Cascadeur) + ONE pose sheet for the owner. No runs rendered or installed. No game code.
Model: claude-opus-5-5.
Discipline: boxing punch mechanics, read through the game's ring camera.
Worktree: E:/FightCamp/wt/walk2b is taken (LIVEGUARD3) and wt/kickfight3 too (GROUNDFIX2): make E:/FightCamp/wt/overhand4
(`git worktree add E:/FightCamp/wt/overhand4 -b overhand4 origin/main` from E:/FightCamp/Lean after `git fetch --no-write-fetch-head
origin main`), seed it (`ops\Tools\seed_godot_cache.ps1 -Worktree E:/FightCamp/wt/overhand4`).

## Why (his words, verbatim)
- Round 2 (Q-S294-392, "Needs changes"): "tewrriblethe elbow needs to extend to the outside not like your angle", "wtf is that", "lmao wtf".
- Round 3 (Q-S294-393, sheet ops/AgentComms/board_attach/Q-S294-393_0_overhand3_poses.png - OPEN IT): **"Still wrong"**.
- His spec since S597: "make the fighter leaning his body in and the punch coming from out and above behind him".
Claude's read of round 3 on the ring camera: it is a leaning CROSS - the arm goes straight forward at shoulder height; there is no
loop, no hump of the elbow over the top, the glove never comes from above and behind.

## METHOD (two rounds keyed from words and numbers failed; quote it in the result)
EACH POSE IS MATCHED TO A REAL FILM FRAME, ON THE SAME CAMERA ANGLE, SIDE BY SIDE. Not a ruler of ours, not a description:
1. Find 3+ REAL overhand rights in the reference fight films REFHIT1 used (docs/REFHIT1_RESULT.md, tools/refhit_*.py; LIVEGUARD3 found
   the footage on disk this session) or other footage on disk, seen from the side (the ring camera's angle). Cut the load / over the
   top / coming down / contact / after frames of each (5 frames, timed from contact like round 3's sheet).
2. Read their 2D joints with the pose reader already installed (rtmlib / RTMPose, `python -c "import rtmlib"` works on this PC):
   shoulder, elbow, wrist of the punching arm, both hips, head, per frame. Normalise by shoulder width. These 2D angles (upper arm
   v torso, elbow bend, elbow height v glove height, torso lean) are the TARGETS, on the side view, per moment.
3. Key the take (ops/Tools/cascadeur/overhand3/author.py - copy to overhand4/, keep the elbow keys) until our render's 2D joints,
   read by the SAME reader on the ring camera picture, sit within the real overhands' spread at every moment. The reader on our
   round-3 render must first read OUTSIDE the spread at least at one moment (the red), the reader on a real frame must read inside
   (the control arm).
4. THE SHEET for him: per moment, the real frame (cropped to the puncher, small) BESIDE our pose, same angle, for round 3 and round 4.
   Plus the front stick row. Footage stills are for our sheet only, never shipped.
5. STOP at the sheet. No runs rendered, no install, no film until his "Right shape".

## Contract
OWNS: ops/Tools/cascadeur/overhand4/**, tools/overhand4_*.py, docs/OVERHAND4_RESULT.md, docs/overhand4/**
(The sheet stays under 2 MB.)
RED_TEST: the reader on round 3's render v the real spread prints `OH4_POSE RED <moment> <measure> ours <x> real <lo-hi>`.
REGRESSION: tools/overhand_read.py (LEAN / feet only), tests/fight4_overhand_runs_test.gd untouched and still passing on main's take.
VISUAL: the sheet, opened by you at full size, real beside ours at every moment.

## Prior research
python ops/Tools/prior_research.py overhand elbow (run it). docs/OVERHAND3_RESULT.md, ops/research/TASK_OVERHAND3.md (the real
overhand description and REFERENCE_PUNCH_TARGETS_S439's numbers), docs/REFHIT1_RESULT.md, memory: feedback_overhand_elbow_out_poses_first_s600,
project_refhit1_film_numbers_s600 (REAL FILM is the ruler for every punch take).
## What would a human do?
An animator puts the reference video frame next to the viewport at the same angle and matches the silhouette, moment by moment.
## Prefab check
Cascadeur (`python ops/Tools/cascadeur/ensure_server.py --hidden`, then cascrefine1/send.py), the paid Animo overhand source in
E:/FightCamp/wt_tmp/OVERHAND3, tools/pics2d_anim_overhand.gd for the ring-camera stills, rtmlib for 2D joints.

## Rules
Nothing opens on his monitors: windowed Godot only on the hidden desktop, pictures with the file tool. Cascadeur holds ~2 GB: stop
your own instance (by PID) after the export. Watchdog before each heavy job (RED = stop). One Godot job at a time through
ops/Tools/godot_slot.py. No script over 500 lines. Commit by pathspec on overhand4, push, never merge.

## End
RESULT lines (`RESULT: <command> -> <exact line>`), the targets table (real spread v round 3 v round 4 per moment), the sheet path,
and `OVERHAND4 DONE` or `OVERHAND4 FAILED: <reason>`.
