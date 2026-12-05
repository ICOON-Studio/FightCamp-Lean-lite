# OVERHAND3 - the overhand, round 3: poses only (S600, 5 Dec 2026)

Status: **waits for his eye** - board question Q-S294-393 "Overhand round 3, poses only: the elbow out and over - right shape?"
(sheet: `docs/overhand3/overhand3_poses.png`, also on the review page). Nothing is installed: no run rendered for the game,
no table changed, no film. The shipped overhand is still round 2.

## Why a round 3
His marks on round 2 (Q-S294-392, "Needs changes"): "tewrriblethe elbow needs to extend to the outside not like your angle",
and on the raised-arm frames "wtf is that", "lmao wtf". Rounds 1 and 2 keyed only the glove (36-44 cm above the rear
shoulder) and let the rig place the elbow, so the arm went straight up like a raised hand; both were then judged by rulers
I wrote. METHOD (NEXT_SESSION_PROMPT.md): shape from a real overhand, key the ELBOW, three poses to his eye first.

## What changed in the take
`ops/Tools/cascadeur/overhand3/author.py`: the elbow has its own keys (EL_LOAD / EL_TOP / EL_MID / EL_C / EL_BACK); the
rig's elbow pole is computed from them every frame. The glove no longer rises a head above his own head.

| moment | round 2 | round 3 |
|---|---|---|
| load | glove up beside the head, elbow under it | elbow 24 cm out to the side, 5 cm above the shoulder, 13 cm back; glove 9 cm above the head joint |
| over the top | glove 43 cm above the shoulder, elbow ~0 out, arm 152 deg (almost straight up) | elbow 19 cm out and 19 cm up, arm bent 89 deg |
| contact | arm coming down from above | elbow 13 cm out, 16 cm up, level with the glove, arm bent 119 deg |
| body | - | trunk leans 37 deg, head 44 cm forward, 21 down, 24 to the lead side |

Numbers are joint readbacks from Cascadeur (`rb_b.json`), a regression read only - not the gate.

## The sheet
Row 1: round 2 as shipped. Row 2: round 3, the same six moments, the game's ring camera, red throws at Mid range (rendered
with `tools/pics2d_anim_overhand.gd`, one run, 11 frames, gate_failed 0). Row 3: round 3 from the front as a stick figure,
because the ring camera looks at the puncher's side: an elbow that goes out to the side points at the camera there.

My read (Claude), for him to overrule: on the ring camera round 3 no longer raises the hand; it reads as a looping right
thrown over a dipped head. From the side it sits close to a leaning cross - the "out" of the elbow is only plain in the front
row. If he says "Still wrong", the next lever is the elbow HIGHER than the glove at contact (a visible hump from the side).

## If "Right shape"
Render the 20 overhand runs from this take (`oh=<baked dir>`), install, re-run `fight4_overhand_runs_test`, film at the
fixed side camera, both homes (web first). The baked take stays outside the repo (paid Animo pack source):
`E:/FightCamp/wt_tmp/OVERHAND3/baked/animo_Overhand.res`, FBX `oh3_b.fbx`.

Take globals (variant b): `LEAN_DEG=37 LAT_CM=18 PELVIS_DOWN=7 HEAD_UP=0.35 KN_MID=8:9.0 SH_UP=7 MID_F=11
HAND_C=-10,142,96 EL_C=-13,17,20`.

RESULT: python ops/Tools/cascadeur/overhand3/sheet.py + front.py -> docs/overhand3/overhand3_poses.png (2814 x 1551)
