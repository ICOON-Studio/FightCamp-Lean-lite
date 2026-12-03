# CARDART4 - the other fight cards painted in the owner's style (look B, full art) (S596)

Brief: ops/research/TASK_CARDART4.md. Route and style: CARDART3 (ops/research/CARDART3_RESULT.md), unchanged.
Work: ops/previews/s596_cardart4/ (git-ignored): crop.py + paint.py (copies of s596_cardart3 with the new cards and MOVE
lines), cand.py (frame candidates), grid.py (2x2 take sheets), save_picks.py, picks.json, art/<card>.webp (1024x1536),
picks_sheet.png.

## Route
Our own rig frame for each card (proto/twohands/img/anim, blue man on the right), cropped portrait 2:3 with both men whole,
repainted with `ludo image edit --image-type card-art`, NO reference image, CARDART3's painted style line, a MOVE line per
card (the hit man's guard opened in words for every landing punch; hooks state the L-shaped arm in words - the S593 lesson).
4 takes a job. Every take seen on a 2x2 sheet, every pick then opened FULL SIZE and both arms traced.

## Per card (run : frame -> take picked, rounds)
| card | source | pick | rounds | check |
|---|---|---|---|---|
| stiff | blue_jab_landed : 6 | v1 | 1 | locked straight arm, glove on the forehead, his head rocked back |
| cross | blue_cross_landed_r2 : 5 | v2 | 1 | straight right flush on the mouth, red head snapped back |
| hook | blue_lead_hook_landed_r1 : 6 | v3 | 1 | arm arcs in high from the side, glove on the side of the head |
| check | blue_lead_hook_landed_r2 : 6 | check2 v4 | 2 | round 1 was the hook's twin; round 2 adds the pivot (scuff arc on the canvas, side-on body) |
| rhook | s591 pose/rhook4C.png (rig at yaw -40), padded to 2:3 | rhook4 v1 | 2 | round 1 (game frame from behind) read as straights - rejected; round 2: arm bent like an L, glove on the cheek, red guard at his chest |
| upper | blue_rear_uppercut_landed : 6 | v1 | 1 | glove rising under the chin, head snapped up, red glove down at his chest |
| over | blue_overhand_landed_r2 : 6 | v3 | 1 | arm loops over the top, glove crashing down on the head |
| bjab | blue_body_jab_landed : 5 | v3 | 1 | straight arm, glove sunk in the stomach, flash on the body |
| bhook | blue_body_hook_landed : 6 | v1 | 1 | short bent arm into the ribs under the raised elbow |
| stepin | blue_step_in_r1 : 5 | v1 | 1 | front foot planted forward, dust off the rear foot, nobody hit |
| back | blue_back_off : 5 | v4 | 1 | red jab falls short with a motion trail, blue out of range |
| circle | blue_circle_out : 4 | v4 | 1 | curved step trail round the blue man's feet |
| clinch | blue_clinch : 5 | v4 | 1 | chest to chest, blue arms over red's, both faces seen, four gloves right |
| blockhigh | red_cross_blocked : 5 | v4 | 1 | red glove stopped on the blue gloves, nothing on his face |
| blocklow | red_body_jab_blocked : 6 | v4 | 1 | red body jab stopped on the lowered blue forearm and glove |
| slip | red_jab_slipped : 6 | v3 | 1 | red jab past the blue man's ear, motion trail, no contact |
| roll | red_lead_hook_rolled : 6 | v3 | 1 | red hook sweeps over the blue man's bent back and head |
| takeit | red_cross_landed_r2 : 5 | v2 | 1 | red glove on the blue cheek, blue eyes open and fierce |

bcross uses bjab's picture (Fight4Kit.ART), as before. Rejected on sight: blockhigh v3 (letters "EB" on the waistband),
rhook round 1 (all four read as straights), check round 1 (the same picture as the hook).

## Result
18 of 18 cards passed; no card kept on old art. The sheet (all 21 paintings, with Jab / Guard / Feint from CARDART3):
ops/previews/s596_cardart4/picks_sheet.png - on the review board (S596, "All fight cards painted").

## Known flaws (for the main session)
- Hook and Check Hook come from the same rig run (there is no check-hook run in frames.json); round 2 only adds the pivot
  arc on the canvas. A clearly different Check picture needs a rig render of a pivot (tools/pics2d_anim.gd), not more words.
- In most landing punches the hit man keeps one glove near his face (the paint follows our pose); the punching glove is
  still on bare skin in every pick.
- The red man in the rear hook is drawn a little smaller than the blue man (perspective of the yaw -40 render).
- Boots are painted as lace-up boots in several pictures (CARDART3's picks have the same).

## Credits
Ludo: 18 jobs round 1 (72 takes) + rhook4 (4) + check2 (4) = 80 takes x 0.5 = 40 credits (461.01 -> 421.01).

## Not done (by the brief)
No edit to scripts/, scenes/, tests/ or assets/: the game takes the pictures with the frame after his pick (Q-S294-371).

CARDART4 DONE
