# CARDFACE4 - the card's mark in the painting, a medallion seat, speed as streaks, one thin frame (S597)

Built by CARDFACE4 (both card faces + the seat test, stopped on low RAM) and finished by CARDFACE4B (this page). Both homes:
the web fight page (proto/twohands/cardface.js, cardface.html) and the game (scripts/ui/fight4/Fight4CardFace.gd,
Fight4CardArt.gd, the new Fight4CardSeat.gd). No rules change. Version v0.597.12 (main had reached v0.597.11 with NARRATE6 and DECKS1).

Sheet (before / after, web and game, 1080 and his 1920x945 window, 2x row): **docs/cardface4/sheet.webp**
(png: ops/previews/s597_cardface4/sheet.png). All 22 cards: docs/cardface4/all_cards.webp. Stills: web_lead_1080.webp,
web_answer_945.webp, exe_lead_1080.webp, exe_answer_1080.webp.

## What was built (his note a-e, then the critic's list 1-8)
- a. ONE thin frame in the punch's power colour (defence blue, trick purple, step green); the painting edge to edge inside.
- b. HIT / STOPS / CHANCE a big plain number on a soft dark corner fade of the painting - no box.
- c. The cost coin inside the card's top-left corner.
- d. The stats are three numbers with icons (damage fist, crit star, crit-damage burst), the word on hover (our styled panel);
  the extra line is ONE line in the game (cut with "...", the card's hover has it whole) and at most two in the web.
- e. The slot card is the hand card, smaller: same frame, same crop, the glow, the number coin - nothing stacked on the art.
- 1. A gold-rimmed medallion seat (the coin's metal) at the card's right edge, on the dark name band at the foot of the card -
  never over a fighter (the test checks the rect against every painting's fighter boxes). Note: the critic asked "above the
  name band"; it sits beside the name / stats instead, because above the band it lands on the blue fighter's legs in most
  paintings.
- 2. The hit is IN the painting: a soft flare in the power colour on the spot the punch lands (one x,y per painting).
- 3. The figure is 36 x 54 at hand size, front-on with zones; hooks an arc from their side, the uppercut an up arrow,
  straights the centre.
- 4. One shape per defence: Block bar high, Block low bar at the belly, Guard shield, Slip ghost head + side arrow, Roll
  U-arc, Clinch arms, Take it empty.
- 5. Speed = 3 cream streaks above the name (lit = fast); gold is only cost now.
- 6. .exe: the medallion is drawn on the card button, not the dimmed body, so a dimmed card keeps its fill and full gold rim.
- 7. A one-line legend over the hand for the first three fights (web: localStorage; game: user:// config), then the hover of a
  streak or the medallion says it. (The .exe stills on this PC show no legend: this machine has opened more than three fights.)
- 8. The seat test in both homes: tests/fight4_cardface_test.gd (CARDFACE4_SEAT) and the web check in cf_play.py.

## Fixed in the finishing pass (CARDFACE4B)
- The new stat / speed hover panels opened over the next card (fight4_screen_test: 134 "card panels over another card"):
  they now open above their own card.
- Game: the third stat ran under the medallion and the extra line was cut mid-word ("once an"). Cause: under 20 px the game
  swaps the slanted display type for a wide bold one. The stats now use the display face upright (sharp at small sizes) and
  the biggest size that fits left of the medallion (21 down to 16 px); the extra line is one line with "...".
- Web: same overflow at 21 px (and the crit "up" arrow took width): the numbers are 18 px, the arrow is a superscript that
  takes no room, the extra line ends in "..." instead of being cut at a word.

## Tests and checks
- tests/fight4_cardface_test.gd: CARDFACE figures=23 failures=0; CARDFACE4_SEAT cards=352 failures=0.
- tests/fight4_screen_test.gd: FIGHT4_SCREEN failures=0; TIPS builtin=0 overlap=0 outside=0 ring=0 hovers=478.
- Web, played like a player (ops/previews/s597_cardface4/cf_play.py, headless Edge): 3 bouts (2 at his 1920x945, 1 at 1080),
  109 turns, page errors 0, medallion / flare check on 741 cards: 0 bad.
- The script's stage-bounds check still flags things that are NOT the cards and are the same on main before this change
  (measured on both): the THROW button ends 4 px below the stage, the strip's pair pictures (pr / IMG) after an exchange and
  the narrator's pop (npb / chs) right of the stage. Owners: fight4.html layout (HUDC4 / NARRATE6), not this task.

## Stills, opened at full size (what I saw)
- Game 1080, your lead: thin power frames, the glow on each painting's hit, the medallion bottom-right on the dark band clear
  of the men, three cream streaks over the names; "7 27% 12" fits on every card. The slot cards (JAB, BODY JAB) carry
  "IN SLOT n" bands on the hand card, nothing on the art.
- Game 1080, the answer: Block / Slip-Roll / Step back / Trade / Clinch / Take it each show their own defence shape; the
  sub-buttons sit above the line; nothing cut by the bottom.
- Game in his 945 window: the same hand, scaled; nothing outside the window.
- Web 1080 / 945: the same face; the legend strip ("speed / where it lands / what it covers / the target") over the hand.

## Critic (round 2) - for the main session
This console does not start critics. Command (one FRESH Opus critic, docs/cardface4/critic_brief.md; bar 7 on BELONGS / READS /
SPEED, no FUN score):
```
powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\claude_cm.ps1 --model claude-opus-5-5 "You are CARDFACE4C, a FRESH critic (S597). Read ops/research/WORKER_S566.md, then follow docs/cardface4/critic_brief.md exactly: scores BELONGS / READS / SPEED (bar 7, no FUN score), THE LIST TO 10/10, your 10/10 hand drawn as docs/cardface4/critic_10.html rendered to docs/cardface4/critic_10.png with tools/render_mockup.py. Write docs/cardface4/critic_review.md, commit by pathspec, push, end with CARDFACE4C DONE."
```
The review goes to docs/cardface4/critic_review.md.

## Board
Q: "Cards v3: medallion + glow on the hit - OK?" (OK | Needs changes), docs/cardface4/sheet.webp attached.

CARDFACE4 DONE
