# CARDART3 - real art on the fight cards: three card looks with painted, full-size move pictures, for the owner to pick (S596)

Kind: art + mock-up (painted card pictures from our own rig, three card frames as 1920x1080 pages; no game code).
Model: claude-opus-5-5. Discipline: boxing (Puncher's Chance, the fight4 cards).
Read first: ops/research/WORKER_S566.md, this brief, `ops/research/CARDART_STUDY_S596.md` (how Hearthstone, Marvel Snap,
Slay the Spire, Legends of Runeterra and Magic put art on a card, and the decisions for ours), the memory note quoted below,
the `ludo` skill (.claude skills: generate / edit images with the ludo CLI).

## Why (the owner, 2 Dec)
"i want real [art] on the cards . check how hearthstone and other card games have nice art on their cards". Today a fight card
is a 360 x 240 crop in its top third and a five-row number table under it (assets/fight4/cards/*.webp; the card is drawn by
scripts/ui/fight4/Fight4Hand.gd / Fight4Kit.gd; see ops/previews/s596_fight4c/fight4_l_panels_lead.jpg). Card games make the
PICTURE the card: painted, one subject, 55-100% of the face, two to four numbers in fixed corners, the rest on hover.

## Prior research
- ops/research/CARDART_STUDY_S596.md (the study and our decisions - follow them).
- How our card art is made and the traps (memory feedback_card_art_from_our_poses_s591, verbatim rules): a card picture is
  OUR rig in the move's pose, repainted - never a text prompt; `ludo image edit --image-type generic` with NO reference image
  ("do not change composition, camera or any pose") - a reference image made every repaint copy the jab; the punch must be
  SEEN landing (the hit man's guard open, the glove on the target); trace both arms shoulder-elbow-wrist-glove (an uppercut =
  elbow low, forearm in one line with the glove); never call a move picture good from a thumbnail. Rig renders:
  tools/pics2d_anim.gd (`only=<run> offs=0.0 south=blue range=2 yaw=<deg>`) through godot_slot on the hidden desktop.
- ops/previews/s591_cardart/ (the first repaint round), assets/fight4/cards/ (today's 20 pictures).
- Owner rules: nothing written on the fighters; every value a word and a number; little text, details in the tooltip (S545);
  "looks like spreadheet you need to use art you are an experienced AAA game designer" (S544).

## What would a human do?
An art director: pick three moves (a punch that lands, a defence, a trick), get one strong portrait painting of each from our
own poses, then lay the same three paintings into three different card frames and show the hand at game size beside one card
enlarged, so the owner picks a look by seeing it.

## Prefab check
Our own rig and the Ludo account the project already uses (assets only). Higgsfield is allowed for images (owner S559: "you
can use higgsfield for anything you need") - same rule: our pose in, restyle only.

## Do
1. Three PAINTINGS, portrait 2:3 at 1024 x 1536 or more: Jab (landed), Guard (blocking a punch), Feint (the fake that makes
   him flinch). Render each pose from our rig on the hidden desktop (portrait framing, the move's best angle, both men head to
   at least the hips; the art crop is the card's face, not the ring), then repaint painterly (a richer, lit painting than
   today's flat cel - try TWO styles on the Jab: a painted-illustration look and a bold comic-ink look; pick the better for
   the other two and say why). Check each against the rules above before it goes on a card.
2. THREE CARD LOOKS (HTML, our own frames - nothing traced from any game), each with the same three paintings:
   A. Window: the painting in a big window (65% of the face), the name on a banner across its bottom, cost gem top-left,
      HIT % badge top-right, DAMAGE / CRIT badges in the bottom corners, one short line under the banner.
   B. Full-bleed: the painting is the whole card, a thin family-colour frame, cost top-left, HIT % top-right, the name and
      DAMAGE / CRIT on a dark strip at the bottom; the rest on hover.
   C. Framed: a framed painting with an ornamented border in the family colour (punch red-orange, move green, defence blue,
      trick purple), the numbers in a row of four labelled badges under the art (as small as legible), the name on top.
   Every value a word and a number (e.g. "HIT 87%", "DAMAGE 3", "COST 1 stamina").
3. For each look ONE 1920x1080 page: the bottom of today's fight screen at game size (the hand of 8 cards - use the three new
   paintings + today's pictures enlarged for the rest, marked "old art"), and the Jab card enlarged (the hover view with the
   full numbers: SPEED, CRIT DAMAGE, the target, the combo line). Render with `python tools/render_mockup.py <page>.html`.
   OPEN every PNG; nothing cut at 1080, the numbers readable at hand size, nothing written on the fighters.
4. Put the three pages on the review board and the map (`python ops/Tools/review_add.py --stage S596 --rating "<your pick and
   why>" --title "Fight cards with real art - three looks" <png>...`; `python ops/Tools/opsboard/map_board.py gallery
   s596_cardart3 "Fight cards with real art - three looks" --row "Fight in the game" <globs>`), and ask him on the board ONE
   question (at most 20 words, options at most 5 words, the three pages attached with absolute paths):
   `python ops/Tools/agent_comms.py ask "Which card look for the fight cards?" --options "A: art window|B: full art|C: framed art" --attach "<A.png>|<B.png>|<C.png>"`
   (--attach takes pipe-separated paths; use absolute paths).

## Feedback loops
None between game systems (art and mock-ups only).

## Not allowed
- No edit to scripts/, scenes/, tests/, assets/fight4/ (the game changes only after his pick). No real fighter's face or name,
  no game's frame, logo or card copied. No text prompt as the source of a fighter picture (our pose in, restyle only).
- Never an image viewer or browser on his screens: the file tool only. Every Godot run through
  `python ops/Tools/godot_slot.py run --who CARDART3 -- python tools/hidden_desktop.py run ...`. No questions besides the one
  board question above.

## Contract
- OWNS: ops/previews/s596_cardart3/ (paintings, pages, PNGs), ops/research/CARDART3_RESULT.md
- RED_TEST: none (mock-ups)
- REGRESSION: none (no game file touched)
- VISUAL: the three pages + the paintings, opened by the worker, then by the main session

## End
ops/research/CARDART3_RESULT.md: the paintings (paths, which style won and why, what you fixed after tracing the arms), the
three pages, the board question id, the credits used. Last line `CARDART3 DONE`. Commit your paths by pathspec, push, stop.
