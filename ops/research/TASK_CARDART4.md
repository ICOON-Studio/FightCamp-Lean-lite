# CARDART4 - paint the other 17 fight cards the way CARDART3 painted Jab / Guard / Feint (S596)

Kind: art (painted card pictures from our own rig; no game code). Model: claude-opus-5-5. Discipline: boxing (fight4 cards).
Read first: ops/research/WORKER_S566.md, this brief, ops/research/CARDART3_RESULT.md (the route and the three picks),
ops/research/CARDART_STUDY_S596.md, the tools in ops/previews/s596_cardart3/ (crop.py, paint.py, sheet.py - copy them,
do not edit them), ops/previews/s591_cardart/repaint_connect.py (what each punch's prompt must say so it LANDS: CARDS,
HOOK_ARM, P_SWAP) and the memory rule: a card picture is OUR rig in the move's pose repainted, never a text prompt; NO
reference image; the punch must be SEEN landing (the hit man's guard open, the glove on the target); trace both arms
shoulder-elbow-wrist-glove; never call a picture good from a thumbnail.

## Why
The owner (2 Dec): "i want real [art] on the cards". CARDART3 settled the PAINTING style (soft painterly, arena light,
crowd) on Jab, Guard and Feint; his pick of the card FRAME (Q-S294-371) does not change the paintings, so the other cards
are painted now.

## Do
1. The cards (Fight4Kit.ART): stiff, cross, hook, check, rhook, upper, over, bjab, bhook, stepin, back, circle, blockhigh,
   blocklow, slip, roll, clinch, takeit (bcross uses bjab). For each, pick the run from proto/twohands/img/anim/frames.json
   (blue_* runs: our blue man does the move; for a defence, the red man's punch that the blue man answers, e.g.
   red_jab_blocked for blockhigh, red_body_jab_blocked for blocklow; hooks: the S593 lesson - a hook seen from behind the
   puncher reads as a straight; use the rig render at yaw -40 (pose/rhook4C.png route) or HOOK_ARM words).
2. Portrait 2:3 crop (crop.py rule: both men whole, room above for the lights), then `paint.py <card>:paint` with a MOVE
   line per card in its style (copy paint.py to ops/previews/s596_cardart4/ and add the lines there). 4 takes a card.
3. Contact sheet per card, open the takes FULL SIZE, pick one; re-run (at most 2 more rounds a card) when the punch does
   not land, a glove is wrong, letters are painted on the trunks or the arm shape is not the move. A card that still fails
   after 3 rounds: name it and keep today's picture.
4. Save the picks as ops/previews/s596_cardart4/art/<card>.webp (1024 x 1536) + one sheet of all 20 picks (with Jab, Guard,
   Feint from s596_cardart3/art) at hand size: picks_sheet.png. Put the sheet on the review board (`python
   ops/Tools/review_add.py --stage S596 --rating "<how many passed>" --title "All fight cards painted" <sheet>`).

## Feedback loops
None between game systems (pictures only).

## Not allowed
No edit to scripts/, scenes/, tests/, assets/ (the game takes the pictures with the frame, after his pick). No text prompt
as the source of a fighter picture. No image viewer or browser on his screens: the file tool only. No Godot render while
ArcheAgeChronicles runs (check Get-Process first). No questions.

## Contract
- OWNS: ops/previews/s596_cardart4/, ops/research/CARDART4_RESULT.md
- RED_TEST / REGRESSION: none (pictures)
- VISUAL: the picks sheet, opened by the worker, then by the main session

## End
ops/research/CARDART4_RESULT.md: per card the run, frame, take picked, rounds, what was fixed, the cards kept on old art and
why, credits used. Last line `CARDART4 DONE`. Commit your paths by pathspec (previews are git-ignored: commit the result
page), push, stop.

## Prior research
CARDART3_RESULT.md, CARDART_STUDY_S596.md, s591_cardart/ (S591-S595 repaint rounds and their failures).

## What would a human do?
An art director with one approved painting style runs the rest of the set through the same pipeline, checks each picture
at full size, and reworks the misses.

## Prefab check
Our rig and the Ludo account the project already uses.
