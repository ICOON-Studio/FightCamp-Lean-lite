# CARDART3 - real art on the fight cards: three looks (S596, done by the main session - all three worker seats were busy)

The owner, 2 Dec: "i want real [art] on the cards . check how hearthstone and other card games have nice art on their cards".
Study: ops/research/CARDART_STUDY_S596.md. Brief: ops/research/TASK_CARDART3.md.

## The paintings (ops/previews/s596_cardart3/)
- Source: our own rig frames (proto/twohands/img/anim, 480 px), cropped portrait 2:3 with both men whole (crop.py -> pose/).
  Runs: Jab = blue_jab_landed_r2 contact frame 6; Guard = red_jab_blocked frame 6 (our blue man blocks); Feint = blue_feint frame 3.
- Repaint: `ludo image edit --image-type card-art`, NO reference image, our pose kept, the hit man's guard opened in words
  (paint.py). 4 takes a job, 0.5 credits a take: 16 takes = 8 credits (469 -> ~461).
- Two styles tried on the Jab (sheet_jab_paint.png, sheet_jab_ink.png): the PAINTED illustration won - it reads like the
  premium card games (soft light, crowd, real anatomy); two of the four ink takes painted their own rounded card frame.
- Picks, opened full size and traced: Jab paint take 1 (the blue glove flush on the red man's mouth, his own right glove at
  his chin, arm straight - lands), Guard take 2 (the red glove stopped on the blue gloves, nothing on the blue face), Feint
  take 2 (half jab in the air with a ghost glove, the red man flinching behind both gloves, the blue man smiling).
- Known flaw: a few tiny letters painted on the trunks' waistbands (Guard, Jab). Fix with a masked edit before they ship.

## The three looks (1920x1080, over today's fight screen; the Jab enlarged as the hover view with every number)
- look_A.png - A: art window (painting in a window, name banner, cost gem, HIT top-right, DAMAGE / CRIT bottom corners)
- look_B.png - B: full art (painting is the card, thin family-colour frame, numbers in the corners, name on a dark strip)
- look_C.png - C: framed art (name on top, framed painting, COST / HIT / DAMAGE / CRIT in a row of labelled boxes)
Family colours: punch red-orange, trick purple, defence blue, move green. The five other cards show today's pictures, marked
"old art". Pages: make_pages.py -> look_*.html, rendered with tools/render_mockup.py. Nothing cut at 1080, nothing on the fighters.

My pick: B - the biggest painting and closest to what he asked for; the numbers still read at hand size. C reads best at a
glance but shrinks the picture.

## On the board
Review board 2026-12-02_2306; map frame s596_cardart3; question Q-S294-371 "Which card look for the fight cards?".

## Next (after his pick)
Paint the other 17 cards the same way (our pose, repainted, punch seen landing; a masked fix for the trunk letters), then a
worker builds the chosen frame in scripts/ui/fight4 (Fight4Hand / Fight4Kit) with the paintings in assets/fight4/cards/.

CARDART3 DONE
