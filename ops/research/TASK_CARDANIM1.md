# CARDANIM1 - animated art on the fight cards: a small looping clip of one fighter (S597, probe + pick)

Kind: probe (pictures). Model: claude-opus-5-5. Discipline: boxing (fight4).
Owner S597: "would animated art be possible on the cards ? small scaled single fighter clips on loop?"
Read first: ops/research/WORKER_S566.md, this brief, docs/HUDC1_RESULT.md (look C + the full-art cards, look B - his pick
Q-S294-371), proto/twohands/fight4_hud.js (pcard / art), proto/twohands/img/cards_b/ (the 21 paintings),
proto/twohands/img/layers/ (single-fighter frames: blue_<move>_blue_<n>.webp = the blue man alone, 7,034 files),
the `ludo` skill (spritesheet animation from an image).

## OWNED FILES
proto/twohands/cardanim.html (new demo page), proto/twohands/img/cards_anim/ (new), docs/CARDANIM1_RESULT.md,
ops/previews/s597_cardanim1/. NOT fight4.html / fight4_hud.js (HUDC1 + NARRATE1 own them): the winner goes in after.

## Do
1. Three cards first: Jab, Cross, Guard (a punch, a power punch, a defence). Two ways each, on the card at its real size in
   look B (painting = the whole card, the frame, cost, HIT, name strip):
   A. OUR FRAMES: the blue man's own layer frames of that move (img/layers), cropped to the card, looped (wind-up -> hit ->
      back to guard, 1.0-1.5 s), with a short hold on the guard. Check the style gap against the painted cards.
   B. THE PAINTING MOVES: the card's painting animated with the `ludo` skill (a 6-12 frame spritesheet loop of the same
      move), so the painted style stays. Note the credits used.
2. cardanim.html: the hand of the three cards x two ways, playing as they would in the game - a gentle loop on the card
   under the mouse and on the picked cards, the rest still (or all looping: show both, say which reads better and the CPU).
   Small files: each loop as one sprite-sheet .webp (<150 KB a card); measure page load and frame time with 9 cards.
3. A 10 s screen film of the page (hidden desktop / headless Edge as HUDC1 did) and one still per way; post the question:
   `python ops/Tools/agent_comms.py ask "Animated cards: which way?" --options "A our fighter frames|B the painting moves|Neither" --attach <sheet.png>`.
4. Stop there: no change to the fight page until he picks. Then (a later task) all 21 cards in the picked way, web + .exe.

## Prior research
CARDART3 / CARDART4 results (how the paintings were made from our rig's poses - METHOD S593: our pose restyled, no
reference image), CARDFRAME1 (look B), memory: never call a move picture good from a thumbnail - open it at size.

## What would a human do?
Card games with animated cards (Hearthstone golden cards, Marvel Snap's animated variants, Legends of Runeterra
champions) loop a short subtle motion inside the art frame, only on hover or on rare cards, to keep the hand readable.

## Prefab check
Our own frames and paintings; Ludo for B.

## Feedback loops
None: pictures only.

## Acceptance
cardanim.html with 3 cards x 2 ways, sizes and frame time measured, the film, the board question with the sheet.
