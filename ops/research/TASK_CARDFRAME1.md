# CARDFRAME1 - the fight cards in look B (full art), the owner's pick (S596)

Kind: build (Godot fight cards). Model: claude-opus-5-5. Discipline: boxing (fight4 in the .exe).
START AFTER CARDART4 (the paintings) AND HOLOHUD1 (both edit scripts/ui/fight4/). Read first: ops/research/WORKER_S566.md,
this brief, ops/research/CARDART3_RESULT.md, ops/previews/s596_cardart3/look_B.png + make_pages.py (the look he picked:
card_B and CSS_B), ops/research/CARDART4_RESULT.md, scripts/ui/fight4/Fight4Kit.gd card() / slot().

## Why
The owner picked B on the board (Q-S294-371, "B: full art"): the painting is the whole card, a thin frame in the card's
family colour (punch red-orange, trick purple, defence blue, move green), the cost gem top-left, HIT top-right, the name with
DAMAGE and CRIT on a dark strip at the bottom, one short line under; the rest on hover (owner S545: details in the tooltip).

## Do
1. Copy the 20 paintings (s596_cardart3/art + s596_cardart4/art, 1024x1536 webp) into assets/fight4/cards_b/ at the size
   the card needs (about 2x the card's height for sharpness), `--headless --import` once.
2. Fight4Kit.card() draws look B for every card in the hand, the combination slots and the answer cards: the art fills the
   card (a focus point per card so faces and gloves sit in view), corners and strip as in look_B.png; a grey card stays grey
   with its red reason line; the enlarged hover view shows every number (cost, hit, damage, crit, crit damage, speed,
   target, reach, the combo line). Every value a word and a number.
3. Nothing cut at 1080 or 1920x945; card numbers readable at hand size (no font under Kit.MIN_TEXT).
4. Tests: fight4_screen_test checks every card in hand has its painting (no missing texture) and its four corner values
   match D.CARDS / the odds; fight4_career_test, fight4_she_test, fight4_rules_match_test stay 0.
5. Stills (hidden desktop, never while ArcheAgeChronicles runs): the hand at the lead, a hover on the Jab, a grey card;
   opened, copied to ops/previews/s596_cardframe/.

## Feedback loops
None (pictures and readouts).

## Not allowed
No rules edit. No text on the fighters. No export. No questions.

## Contract
- OWNS: assets/fight4/cards_b/, scripts/ui/fight4/Fight4Kit.gd (card / slot), Fight4Hand.gd, tests/fight4_screen_test.gd,
  ops/previews/s596_cardframe/, docs/CARDFRAME1_RESULT.md
- RED_TEST: fight4_screen_test -> `CARDS painted=N missing=0` (red today)
- REGRESSION: as above

## Prior research
CARDART_STUDY_S596.md (Hearthstone, Snap, Spire, Runeterra, Magic), CARDART3_RESULT.md.

## What would a human do?
Build the frame he picked from the mock-up, card by card, and check it at hand size.

## Prefab check
Our own paintings.

## End
docs/CARDFRAME1_RESULT.md. Last line `CARDFRAME1 DONE`. Commit by pathspec, push, stop.

## S596 03:00 - start now (owner: "speed things up")
CARDART4 landed (all 21 paintings: ops/previews/s596_cardart3/art + s596_cardart4/art; bcross uses bjab's). Do not wait for
HOLOHUD1: you own Fight4Kit.card() / slot() drawing only; TIPS1 (running) owns the tooltip lines in Fight4Kit.gd /
Fight4Hand.gd and adds checks to tests/fight4_screen_test.gd; THINKLIFE1 adds checks there too. `git pull --rebase` before
each commit, commit by pathspec, add your test checks at the end of the file. Colours / sizes from Kit tokens (HUDFX2 restyles).
Known flaw to answer: Hook and Check Hook paintings look alike (same rig run) - note it, do not repaint.
