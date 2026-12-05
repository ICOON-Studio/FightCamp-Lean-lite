# CARDFACE6 - the holo on the other cards too (S600): the mock-up, waiting for his eye

His words on cards v4 (Q-S294-383): "fix better holo on othe card too". Board question Q-S294-395 with
`docs/cardface6/sheet.png` (page: http://127.0.0.1:8797/cardface6.html). NOTHING is built: the page is a mock-up made from the real
card code (pcard, cardface.js figure, the fight page's own styles), so what it shows is what the build would give.

## What I found first (the list)
HOLOFIX1 (4 Dec, 13:17) already put our muscle holo on every FULL card in both homes, a few hours before his answer (15:31), which
he gave on the older sheet. What is still short of the punch cards:

| card kind | hand, full (150 x 236) | hand, small face (150 x 106, two rows) | what the holo says |
|---|---|---|---|
| punches (11) | our holo, the place it lands RED | **no holo** (f4_hand.js hides the seat) | where it lands |
| Block / Block low / Slip / Roll | our holo, covered part only WHITENED + blue mark | (not in the small rows) | weak: white on a cyan figure |
| Guard / Clinch | our holo, NOTHING lit, blue mark only | - | weakest |
| Feint / steps / Take it | our holo, purple / green / dimmed | - | unchanged here |
The decks page and the play-by-play strip use the same faces (cardface.js), so they follow the hand.

## The proposal on the sheet
1. Small faces: the same holo at 22 x 33 on the right edge under HIT, the landing place red (speed notches left off at that size).
2. Defence cards: the figure dimmed a little and the covered part itself lit BLUE - head for Block / Slip / Roll, belly for Block
   low, head and body for Guard, the arms for Clinch. Red = where a punch lands, blue = what a defence covers. No glow, no new
   figure, no added text.

## If he says OK
Web first: cardface.js face() (the six defence figures: lit colours + a `cover` flag for the dimmed base), f4_holo.js (one CSS rule
for the covered look), f4_hand.js (show the seat on the small faces at 0.66), version.js + changelog; `node --check`; stills of the
hand at 1920 x 1080 and at his 945 window. Then the .exe: Fight4CardFace.gd (the same lit parts through holo_part.gdshader) and
Fight4HandLay.gd's compact face; TESTS="fight4_cardface_test fight4_screen_test".

Trap found: the old sheet page proto/twohands/cardface.html no longer loads fight4_combo.css, so its paintings are cropped wrong
(heads only) - cardface6.html links it. Headless Edge screenshots fail about every other run here: retry in a loop.
