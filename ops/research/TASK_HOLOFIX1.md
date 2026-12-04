# HOLOFIX1 - OUR holo everywhere: the muscle holo picture, never a figure drawn from circles and lines (S597)

Kind: art + UI, both homes (web first). Model: claude-opus-5-5.
Owner S597 (4 Dec): "i saw some pictures with our holo few sessions earlier and now it dissapeared form everywhere and you use your
stupid tube like holo can you fix the holo everywhere show me our holo first".
OUR HOLO = the bought ecorche muscle figure (S353, feedback_real_muscle_holo_s353: "stop doing tubes"): assets/ui/body/holo_m.png and
holo_f.png (587 x 1022), part masks holo_m_mask.png / holo_f_mask.png (L levels 0..192, one level a part), anchors holo_m.json /
holo_f.json (head, ribs, track = shoulders / arms / core / legs). The approved look on screen: HOLOHUD2 (4910f1496,
Fight4Holo.gd HoloFig extends BodyFigure.gd) - reference stills ops/previews/s596_holohud2/zoom_after_head_shot.png and
zoom_after_body_hurt.png (the hurt part lit whole: head red, body amber; a thin line to its number). Women get holo_f, men holo_m.

## Where the tube figure is today (drawn from circles / paths / polylines instead of the picture)
- web fight page plates: proto/twohands/f4_strip.js holoC() :27 (head circle + torso path + stroke limbs, feGaussianBlur glow);
  fight4_hud.js holo() :49 (the older one; find who still calls it).
- web card faces: proto/twohands/cardface.js :70-:140 ("OUR HOLO, front-on" is an SVG drawing) - every deck.
- .exe card faces: scripts/ui/fight4/Fight4CardFace.gd _body / _part / _outline (:169-:255) and Fight4CardSeat.gd.
- .exe fight plate: main still shows the picture (Fight4Holo.gd), BUT the running HUDC6 worker (worktree E:/FightCamp/wt/hudc6)
  hides it (fig.self_modulate alpha 0) and draws a FlatBody (head disc + torso block) - a brief error of mine. It will land on main.
Grep for any other (decks screen, card browser, result page, corner card) and list it in the result.

## Do
PHASE 1 (now - nothing HUDC6 owns):
1. tools/holo_web.py: from the two pictures + masks write proto/twohands/img/holo/holo_m.webp, holo_f.webp (about 300 px tall,
   transparent) and one mask PNG per part (head, body = both ribs + core, arms, legs) at the same size, for CSS mask-image.
2. proto/twohands/f4_holo.js (new): holoFig({sex, h, lit: {head|body|arms|legs: 'red'|'amber'|'white'}, flash}) -> HTML: the picture,
   the lit part as a flat colour layer through its mask (HOLOHUD2's colours), a white flash for a fresh hit. NO blur, no drop-shadow
   glow (owner: "no glow anywhere"): the picture's own light is the look.
3. Cards, both homes: the card's small holo (bottom-right seat) is the picture; the punch's TARGET part lit red through the mask; the
   path mark (arrow / hook arc / uppercut) stays as a short hard line over the picture. cardface.js + Fight4CardFace.gd (draw the
   texture + a part mask in a shader or a pre-cut part PNG - choose; the .exe part PNGs can be the same cut). Damage red, stamina green.
PHASE 2 (start only after HUDC6 is on main: `git log origin/main --oneline --grep HUDC6`; rebase onto it):
4. .exe plate: remove HUDC6's FlatBody; the HOLOHUD2 figure visible again (its tests checked). Keep every other HUDC6 change.
5. web plate: holoC() draws f4_holo.js holoFig (the HEAD / BODY rings beside it stay); remove the SVG figure and its glow filter.
6. Delete the dead tube code (fight4_hud.js holo() if unused, the SVG figure in cardface.js, the polyline body in Fight4CardFace.gd).

## Checks
- A web check (node): the fight page and the card faces carry no SVG body figure (no <circle> head / torso path in a holo) and load
  img/holo/*; both sexes. fight4_screen_test, the holo check (tests/fight4_holo_check.gd) and the card face test green through
  godot_slot.py.
- Stills: web 1080 plates + a hand of cards + the deck screen; .exe plate + cards on the hidden desktop. Open each at full size.
  A before / after sheet docs/holofix1/sheet.png (before = today's tube, after = our holo) - he asked to SEE it.
- Version line + changelog (version.js, no apostrophes, node --check).

## OWNED FILES
tools/holo_web.py (new), proto/twohands/img/holo/ (new), proto/twohands/f4_holo.js (new), proto/twohands/cardface.js (holo part),
proto/twohands/fight4_hud.js holo(), proto/twohands/f4_strip.js holoC() (phase 2), scripts/ui/fight4/Fight4CardFace.gd,
Fight4CardSeat.gd (holo part), Fight4Holo.gd (phase 2: the FlatBody removal only), their tests, docs/holofix1/,
docs/HOLOFIX1_RESULT.md, version.js (one line). NOT fight4.html (HUDC6 then RESOLVE1 own it: inject any CSS from f4_holo.js),
NOT assets/fight4/men, Fight4Show.gd, Fight4RingRuns.gd, Fight4Pics.gd (the S596 session). The raw ecorche model stays outside the
repo (licensed, E:/FightCamp/licensed); only the baked pictures are used.
Own worktree E:/FightCamp/wt/holofix1 off main. Commit by pathspec. Godot only through python ops/Tools/godot_slot.py; stills on the
hidden desktop; nothing opens on the owner's monitors.

## Test command
python ops/Tools/godot_slot.py run --who HOLOFIX1 -- <godot> --headless --audio-driver Dummy --path . --script res://tests/fight4_screen_test.gd

## Prior research
feedback_real_muscle_holo_s353 (the tubes ruling), project_holo_back_s405, HOLOHUD1/2 results (docs/HOLOHUD2_RESULT.md),
feedback_no_glow_s597 ("our holo small on cards"), CARDFACE5.

## What would a human do?
Use the one approved asset everywhere and delete the hand-drawn stand-ins, so there is only one look to keep right.

## Prefab check
The baked holo pictures, masks and anchors already exist (bake_holo_figure.py); BodyFigure.gd already lights parts from the mask.

## Feedback loops
None (pictures and layout).

## Acceptance
Phase 1 and 2 done in both homes, the sheet, tests green, pushed; print HOLOFIX1 DONE. If HUDC6 has not landed when phase 1 is done,
commit and push phase 1, print HOLOFIX1 PHASE1 DONE, then wait for it (check every 10 min) and do phase 2.
