# OVERHAND4 - the overhand, round 4: every pose beside a REAL film frame (S602, 6 Dec 2026)

Status: **poses only, waits for his eye**. Nothing is installed: no runs rendered for the game, no table changed, no film.
The shipped overhand is still round 2. Branch `overhand4`, never merged.

METHOD (the task's, quoted): "EACH POSE IS MATCHED TO A REAL FILM FRAME, ON THE SAME CAMERA ANGLE, SIDE BY SIDE. Not a ruler of
ours, not a description." Restarted after a PC crash; the first run's reader, measure, 8 variants (a-h) and the real reads were
kept (they were sound) and their key settings recovered from that session's log (table below).

## The sheet
`docs/overhand4/overhand4_poses.jpg` (1580 x 2715, 443 KB). Columns: load / over the top / coming down / CONTACT / after.
Rows: three REAL overhands (the coach film) / round 3 as he saw it / ROUND 4 (variant l) / ROUND 4b (variant n) / round 4
from the front as sticks. Each picture is cropped to the puncher by his own read joints; the line under it gives the time
from contact and the two arm angles. Footage stills are on this sheet only, never shipped.

## How it was measured
- Real: 7 overhand rights, side view, from the coach film `oFzdYw3fHbA` (on disk: E:/FightCamp/wt_tmp/OVERHAND4/vid), every frame
  read by rtmlib RTMPose (`tools/overhand4_pose.py`). One demonstrator, slow teaching speed: a narrow population.
- Ours: the take baked and rendered on the ring camera (`pics2d_anim_overhand.gd`, range 2, 20 frames at 30 fps, hidden desktop,
  `ops/Tools/cascadeur/overhand4/render.sh`), read by the SAME reader.
- Moments are found by events, the same way on both (`tools/overhand4_measure.py`): load = glove furthest back, over the top =
  elbow highest, coming down = half way, CONTACT = 95% of the furthest reach, after = contact + 0.12 s.
- Measures (2D, lengths in torso lengths): lean, arm_up (upper arm v trunk, 90 = level), elbow (180 = straight), el_gl (elbow
  above glove), el_sh (elbow above shoulder), gl_sh (glove above shoulder).

## Targets table (real spread v round 3 v round 4)
| moment | measure | real spread (7 reps) | round 3 | round 4 | round 4b |
|---|---|---|---|---|---|
| load | lean | 2 to 14 | 13 | 4 | 5 |
| load | arm_up | 53 to 138 | **23 RED** | 54 | 59 |
| load | elbow | 19 to 158 | **12 RED** | 96 | 146 |
| load | el_gl | -0.14 to 0.23 | **-0.43 RED** | 0.02 | 0.07 |
| load | el_sh | -0.29 to 0.28 | **-0.41 RED** | -0.24 | -0.18 |
| load | gl_sh | -0.52 to 0.42 | 0.02 | -0.26 | -0.26 |
| over the top | lean | -1 to 15 | **22 RED** | 10 | 8 |
| over the top | arm_up | 133 to 180 | **106 RED** | 134 | 142 |
| over the top | elbow | 55 to 169 | 138 | 159 | **174 RED** |
| over the top | el_gl | -0.31 to 0.05 | -0.23 | -0.10 | **-0.31 RED** |
| over the top | el_sh | 0.19 to 0.42 | **-0.04 RED** | 0.26 | 0.27 |
| over the top | gl_sh | 0.32 to 0.70 | **0.19 RED** | 0.36 | 0.58 |
| coming down | lean | -3 to 12 | **22 RED** | 10 | 11 |
| coming down | arm_up | 114 to 156 | **106 RED** | 134 | 129 |
| coming down | elbow | 119 to 176 | 138 | 159 | 176 |
| coming down | el_gl | -0.17 to 0.11 | **-0.23 RED** | -0.10 | **-0.20 RED** |
| coming down | el_sh | 0.15 to 0.34 | **-0.04 RED** | 0.26 | 0.21 |
| coming down | gl_sh | 0.20 to 0.42 | **0.19 RED** | 0.36 | 0.41 |
| CONTACT | lean | 1 to 12 | **25 RED** | 9 | 2 |
| CONTACT | arm_up | 107 to 142 | 140 | 132 | 122 |
| CONTACT | elbow | 127 to 172 | 166 | 156 | 164 |
| CONTACT | el_gl | -0.18 to 0.12 | -0.09 | -0.07 | -0.12 |
| CONTACT | el_sh | 0.14 to 0.34 | 0.17 | 0.29 | 0.23 |
| CONTACT | gl_sh | 0.10 to 0.47 | 0.26 | 0.36 | 0.34 |
| after | lean | 2 to 12 | **12 RED** | 3 | 3 |
| after | arm_up | 103 to 145 | **80 RED** | **73 RED** | **56 RED** |
| after | elbow | 122 to 179 | **85 RED** | **31 RED** | **52 RED** |
| after | el_gl | -0.18 to 0.12 | **-0.40 RED** | **-0.20 RED** | **-0.40 RED** |
| after | el_sh | 0.10 to 0.31 | **-0.18 RED** | **-0.21 RED** | **-0.40 RED** |
| after | gl_sh | 0.00 to 0.49 | 0.23 | **-0.01 RED** | 0.00 |

## What the numbers say
- RED (round 3 v the real spread): 19 of 30 outside (13 of 30 on the 11-frame sheet render). Round 3's load never takes the
  glove back (arm up 22 deg, elbow folded 11 deg), it leans 22-25 deg where the film leans 1-15, and its elbow never rises
  above the shoulder before the contact.
- Round 4 (variant l): **24 of 24 inside at load, over the top, coming down and contact**; 5 of 6 red at "after".
- Round 4b (variant n): the top is held earlier (-0.17 s, like the film's -0.12 to -0.25 s) and the glove goes above the head;
  3 near-misses (over the top elbow 174 v max 169, el_gl -0.31 v -0.31, coming down el_gl -0.20 v -0.17).
- Control arm: each real rep against the spread of the other six reads 150 of 210 inside (71%): seven reps make a tight hull,
  so a fresh real overhand would itself miss about 3 in 10 - round 4's 24 of 24 is inside what real punches do.
- "AFTER" IS THE GAME, NOT THE TAKE: every variant (a-n) folds the arm to the guard between +0.067 s and +0.100 s. The take still
  holds the glove out at +0.13 s (Cascadeur readback, rb_l.json frames 13-19: hand 40 cm forward); the game's own rule brings
  the arm home 0.08 s after every hook-family contact (`scripts/fight3d/v2/ChoreoRules.gd` ARM_HOME_TURN_S = 0.08, called from
  Player2.gd's "the arm comes home"). The film holds the arm on the pad ~0.12 s+. Not changed here (no game code); if he wants
  the follow-through seen, an overhand-only arm-home of ~0.15 s is the lever, after "Right shape".
- Visual read (Claude): round 4 now loads like the film (glove back and low behind the hip, elbow bent) and lands with the
  elbow above the shoulder and the forearm angled down onto the head; from the front the elbow is out to the side and above the
  shoulder at every moment. Its weakness: our punch is faster than the coach's demo (load to contact 0.23 s v 0.33-0.50 s), so
  in variant l "over the top" and "coming down" are the same frame and look like the contact. Round 4b shows the over-the-top
  picture the film has, at the cost of 3 near-misses.

## Variants (author.py globals; base: LEAN_DEG=20 LAT_CM=18 PELVIS_DOWN=7 HEAD_UP=0.35 KN_MID=8:9.0 SH_UP=7 MID_F=11 HAND_C=-10,142,96 EL_MID=-15,24,14 MID_OFF=-8,22,42 EL_AFTER=-14,22,16 AFTER_F=17)
| variant | changed keys | outside (of 30) |
|---|---|---|
| d | EL_LOAD=-18,-6,-20 LOAD_OFF=-14,-12,-40 EL_TOP=-18,28,-2 TOP_OFF=-10,30,32 C_REACH=43 AFTER_OFF=-6,14,40 | 12 |
| e | EL_LOAD=-16,16,-14 LOAD_OFF=-12,2,-34 EL_TOP=-18,26,0 TOP_OFF=-10,28,34 C_REACH=40 AFTER_OFF=-6,14,38 | 11 |
| f | EL_LOAD=-16,12,-20 LOAD_OFF=-14,8,-40 (e's top) C_REACH=42 AFTER_OFF=-6,14,40 | 8 |
| g | EL_LOAD=-16,24,-16 LOAD_OFF=-14,24,-34 EL_TOP=-18,30,0 TOP_OFF=-10,30,34 | 7 |
| h | EL_LOAD=-8,12,-22 LOAD_OFF=-12,16,-44 (g's top) | 7 |
| i | h + EL_LOAD=-8,18,-24 LOAD_OFF=-12,18,-36 | 8 |
| j | h + EL_LOAD=-8,30,-22 LOAD_OFF=-12,26,-36 EL_C=-13,20,20 | 7 |
| k | h + EL_LOAD=-8,28,-24 LOAD_OFF=-12,16,-42 EL_C=-13,20,20 | 5 |
| **l (ROUND 4)** | h + EL_LOAD=-8,33,-24 LOAD_OFF=-12,19,-42 EL_C=-13,20,20 | **5 (all "after")** |
| m | l + EL_TOP=-18,42,-2 TOP_OFF=-10,40,26 EL_MID=-15,36,10 MID_OFF=-8,30,40 | 9 |
| n (ROUND 4b) | l + EL_C=-13,22,18 EL_TOP=-18,42,-6 TOP_OFF=-10,34,22 EL_MID=-15,36,6 MID_OFF=-8,28,36 C_REACH=40 | 7 |
(a-c: the first run's early variants, 7-10 outside.) The rendered moments sit ~40 deg lower in the arm than the Cascadeur
readback says (the take's rig and the game's skeleton do not share a rest pose), which is why every key was set by reading the
render, never the readback.

## Files (outside git: derived from the paid Animo pack and the film)
E:/FightCamp/wt_tmp/OVERHAND4: oh4_<v>.fbx, baked_<v>/animo_Overhand.res, r_<v>/ (frames), ours_<v>.json, rb_<v>.json,
real.json, scan_*.json, crops/. Round 4 to install = baked_l (or baked_n if he picks 4b).

## If "Right shape"
Render the 20 overhand runs from baked_l (`oh=E:/FightCamp/wt_tmp/OVERHAND4/baked_l`), install, re-run
`fight4_overhand_runs_test`, decide the overhand's arm-home time (above), film at the fixed side camera, both homes (web first).

## RESULT lines
RESULT: python tools/overhand4_measure.py compare real.json ours_r3d.json r3d -> OH4_POSE_SUM r3d 19 of 30 outside the real spread (7 real reps)
RESULT: python tools/overhand4_measure.py compare real.json ours_r3d.json r3d -> OH4_POSE RED r3d | load arm_up ours 22.90 real 53.24-137.65
RESULT: python tools/overhand4_measure.py compare real.json ours_l.json l -> OH4_POSE_SUM l 5 of 30 outside the real spread (7 real reps)
RESULT: python tools/overhand4_measure.py compare real.json ours_n.json n -> OH4_POSE_SUM n 7 of 30 outside the real spread (7 real reps)
RESULT: python tools/overhand4_measure.py control real.json -> OH4_CONTROL_SUM 150 of 210 real readings inside the spread of the other real reps
RESULT: python tools/overhand4_sheet.py + ops/Tools/cascadeur/overhand4/front.py -> docs/overhand4/overhand4_poses.jpg (1580, 2715)
RESULT: tests/fight4_overhand_runs_test.gd (main's take, untouched) -> FIGHT4_OVERHAND_RUNS PASS runs=20 checks=667 fails=0
