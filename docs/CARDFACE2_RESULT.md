# CARDFACE2 - the fight cards: a small body holo + game fonts (S597)

His board marks of 3 Dec (ops/Feedback/2026-12-03-10, -08 mark 4):
- "REPLACE THIS WITH A SMALL HUMAN POSE HOLO AND HIGHLIGHT THE ARE THAT IT HITS and power maybe with colour" (the FAST - HEAD line)
- "same here consistent show which part of body it defends" (the Guard card's DEFENCE line)
- "can you change the text fonts something more glamorous game-like" (HIT box, card name); "better fonts please and headers"

Sheet (before / after, 1920 wide, both homes): **docs/cardface2/sheet.webp** (png: ops/previews/s597_cardface2/sheet.png).
All 22 card faces before / after: docs/cardface2/all_cards.webp. The .exe figures alone: docs/cardface2/exe_figures.webp.

## What changed on the cards
- **The kind line is gone; a small holo body takes its place** (38 x 55 px on a dark holo plate, the plates' cyan, the word beside it).
  - **A punch lights where it lands** on a man facing you: Jab / Stiff Jab / Cross the face; Left Hook and Check Hook the side of his
    head (his right side, your left), Right Hook the other side; Overhand over the top; Uppercut the chin; Body Jab / Body Cross the
    gut; Left Body Hook the ribs. A small spark marks the impact.
  - **Its POWER is the colour**, one scale on every card from the printed damage: **yellow LIGHT** (2-3: Jab, Stiff Jab, Body Jab),
    **orange MEDIUM** (4-7: Cross, Body Cross, the hooks), **red HEAVY** (9: Overhand, Uppercut). The speed word sits beside it in
    the same colour: FAST / MID / SLOW.
  - **A defence lights what it covers, in blue**: Guard head + body front, Block high the head (gloves up), Block low the body
    (elbows down), Slip the head moved off the line (where it was: dashed), Roll the head dipped under, Clinch the arms wrapping,
    Take it: nothing lit, the figure dim.
  - **Steps light the legs in green** (Step in: bigger, the old place dashed behind; Step back: smaller; Circle out: moved aside).
  - **The Feint shows what he looks at, dashed purple.**
  - A reaction punch keeps its extra word under the figure (COUNTER - YOU LEAD, FIRE BACK, PRESS). Hover still gives every number.
  - Corner cards (Water and a breath, Rub the ribs, Ice and the towel) have no figure: they are not a punch or a defence.
- **Game fonts.** One display family: **Bebas Neue** (OFL; already in assets/fonts with its licence; the web copy in
  proto/twohands/fonts) - heavy, condensed, leaning like look C - for card names, the HIT / STOPS / big numbers and the cost. Small
  labels (DAMAGE, CRIT, the effect line) stay upright **Barlow SemiBold** (OFL), as HUDC1 found slanted type under ~20 px blurs.
  No new font file was added to the project; no system font is used on the cards.

## Where
- Web (his brother plays it, done first): proto/twohands/cardface.js (figure SVG + font CSS, pure), hooked in fight4_hud.js pcard
  (every picture card gets it; .cf on the page turns the fonts on), demo page proto/twohands/cardface.html (all 22 cards before /
  after), version.js v0.597.5.
- .exe: scripts/ui/fight4/Fight4CardFace.gd (the same figure drawn in Godot, same shapes and colours), wired in Fight4CardArt.gd
  (a face_row over the name; the kind line no longer falls back under it; names 26 / numbers 25 in the display type; slot names
  20); Fight4Kit.gd: DISPLAY_FONT + display_font() + font_of("display") - **HUDC2 takes the plate headers' font from here**.

## Checks
- tests/fight4_cardface_test.gd: `CARDFACE figures=23 failures=0` (every punch lights the right part in the right power colour
  with the right speed word; every defence / step / feint has its figure and word; an unknown id gets none).
- tests/fight4_screen_test.gd: `FIGHT4_SCREEN failures=0 exchanges=16 rounds=2`, `CARDS painted=9 missing=0 corners_bad=0`.
  (One earlier run failed on `BOUNDS end ... Holo1/Head` 0.7 px above the screen - the plate holo, not a card file; the same run
  on HEAD's card files passed and the re-run with mine passed: a timing flake of the plate jolt, told here for HUDC2.)
- .exe stills on the hidden desktop (tools/fight4_still.gd): the hand and the answer cards opened and checked (sheet rows).
- Web, played like a player (ops/previews/s597_cardface2/cf_play.py = hudc1_play.py + a card check): **6 bouts** (3 at his 1920x945,
  2 at 1080, 1 more at 945 after the last CSS change) - **0 page errors, 0 console errors, 0 404s**, **no card part cut** (name,
  figure, numbers, buttons, line all inside every card), 897 of 919 cards with a figure (the rest are the 3 corner cards).
- The play script still reports things NOT on the cards (not mine, for the main session): the narrator pop-ups `npb pop` /
  `chs pop` / `who` reach 14-24 px past the right edge in the react window (NARRATE3's area), and the ring picture, the arena
  image and the THROW button end 4 px below the stage at your lead (HUDC2's layout). One react screen at 945 had 3 card paintings
  not loaded yet when it was shot (the page server under load, the known serve.py queue).

## Decided (and why)
- Power from the printed damage (not the boxer-adjusted one) so the same card always has the same colour.
- A lead hook lands on HIS right side = YOUR left on the figure (he faces you), a rear hook the other side.
- On cards with answer buttons (Block high / low, Slip / Roll, Trade) the figure is a bit smaller (30 x 43) so the name stays clear
  of the number box at 945.
- Bebas Neue over adding a new font: it is OFL, already in the project for Godot, condensed caps read as "sports game", and one
  family in both homes was the brief. The board question asks whether he likes it.

Board: Q-S294-376 "Cards: the small body holo + new fonts - OK?" (OK | Needs changes) with docs/cardface2/sheet.webp attached.

CARDFACE2 DONE
