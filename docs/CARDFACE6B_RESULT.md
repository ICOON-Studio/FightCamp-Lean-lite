# CARDFACE6B - the holo sheet he approved, built in both homes (S600)

His answer **"OK"** on Q-S294-395 ("Holo on every card: red where it lands, blue where it covers - OK?", sheet
`docs/cardface6/sheet.png`). Built to that sheet and nothing else: web first, then the .exe. Branch `cardface6b`, NOT merged.

## What changed
- **Defence cards** (Block, Block low, Guard, Slip, Roll, Clinch): the same holo figure, dimmed a little, and the part the card covers
  lit BLUE (#2f7bff): head for Block / Slip / Roll, belly for Block low, head and body for Guard, the arms for Clinch. The blue marks
  (bar, shield, arrow, U, arms) stay. Before this, the covered part was only whitened (Block / Slip / Roll / Block low) or not lit at
  all (Guard, Clinch). Take it, the steps and the feint are unchanged.
- **Small faces** (the 150 x 106 two-row faces of a big hand): our holo stays on them, 22 x 33 on the right edge under HIT, the place
  the punch lands in red, no speed notches. Before this, they had no holo.
- No glow, no new figure, no added text. Our muscle holo picture is unchanged. Web page version **0.600.8** (changelog line added).

## Files
- Web: `proto/twohands/cardface.js` (COVER, COVERS, figure's cover flag), `f4_holo.js` (`.h4cov`: picture brightness .7 / saturation
  .75, the lit part a 0.5 flat coat with the colour screened over it at 0.85, the numbers from the sheet's page), `f4_hand.js`
  (`#cards.mini` keeps the seat at zoom .66), `version.js`.
- .exe: `Fight4CardFace.gd` (COVERS, the same table as the web; the test compares them), `holo_part.gdshader` (`cover`: the same dim
  and coat numbers, plus the lit part made firmer, alpha mixed 0.6 toward 1, because our holo picture is see-through, alpha ~0.67, while the
  web's coat is an opaque layer), `Fight4CardSeat.gd` (`small_seat()`), `Palette.gd` (`F4_COVER_BLUE`, constants only).
- **Outside the owned list, one line:** `Fight4CardArt.compact()` calls `Seat.small_seat()` (that function builds the small face and
  removed the seat). Comment updated with it.
- **Defect fixed on the way** (`Fight4CardSeat.stat`): the label was measured before it was in the tree, so it read the default 16 px
  font. "DMG" measured 39 px instead of 21, so every .exe card had a wide gap between DMG / CRIT and the number (the web has none), and on
  the small face CRIT ran under the holo (x 108-134 vs the seat at 123). Now it is measured with its own font, the way `stat_w()` already
  does. Every .exe card's DMG / CRIT row is tighter, as on the web.
- Tests: `tests/fight4_cardface_test.gd` new block CARDFACE6_COVER (every defence lights COVERS in COVER blue with the shader's cover on;
  punches / steps / feint / take it never use it; cardface.js COVER and COVERS equal the .exe's; every punch and kick's small face
  has a 22 x 33 seat on its right edge under HIT, lighting its zone, no notches, over no words).
- Still tools: `docs/cardface6b/cf6b_web.py` (headless Edge, the real fight4.html), `docs/cardface6b/cf6b_still.gd` (hidden desktop).

## RESULT
- node --check proto/twohands/cardface.js, f4_holo.js, f4_hand.js, version.js -> ok (all four)
- RESULT: tests/fight4_cardface_test.gd -> CARDFACE figures=28 failures=0; CARDFACE4_SEAT cards=540 failures=0; CARDFACE5_HAND hands=6 failures=0; CARDFACE6_COVER checks=22 failures=0
- RESULT: tests/fight4_screen_test.gd -> FIGHT4_SCREEN failures=0 exchanges=22 rounds=3
- RESULT: tests/palette_guard_test.gd -> PALETTE_GUARD files=438 exempt=35 raw=29 over=0 new=0 shrunk=0
- RESULT: tests/file_limits_test.gd -> FILE_LIMITS failures=0
- RESULT: TESTS="fight4_cardface_test fight4_screen_test palette_guard_test file_limits_test" JOBS=2 sh tools/run_tests.sh -> PASS x4, rc=0
- RED on main: CARDFACE6_COVER fails there (no COVERS / cover look / small seat): the first run here showed it catching a real defect (16 small faces' CRIT under the holo).
- Web (cf6b_web.py, real fight4.html, boxing + kickboxing): `CF6B_WEB 1920x1080 ok`, `CF6B_WEB 1920x945 ok`. Every defence seat seen in
  the cover look (lead 1 + answer 3 a hand), no punch seat in it (8 boxing / 13 kickboxing), small faces 7 / 7 and 12 / 12 with a seat
  (22 x 33 at 1080, 20 x 29 in the 945 window, where the page scales), page errors 0.
- .exe stills: `CF6B_STILL` on the hidden desktop, rc=0, 11 pictures.

## Pictures (opened at full size by me; 1.6 MB in git)
docs/cardface6b/: web_boxing_1080_lead / _answer, web_boxing_945_answer, web_kickboxing_945_lead, web_kickboxing_1080_answer,
web_*_small_faces (1080 kickboxing, 945 boxing), web_*_hand2x (2x close-ups), exe_defence_cards (1x and 2x), exe_small_faces (every
punch and kick, 1x and 2x), exe_fight_1080 / 945 _lead / _answer, exe_hand_boxing / kickboxing, zoom_def_seats (the six .exe defence
holos at 3x).
What they show: the defence holos read as blue on a darker figure in both homes, the small faces carry the red zone and none of their
words are covered, and the fight screens at 1080 and 945 cut nothing.

## For the main session
- **The small faces are not on screen today in either home.** Since HUDC6 the hand is always one row, with a fan when it is full:
  f4_hand.js never adds `.mini`, and Fight4HandLay never calls `Fight4CardArt.compact`. The sheet's part 1 is built and tested and
  shows the moment that layout comes back. The web stills put the real lead cards into the `#cards.mini` layout to photograph it.
- **The homes differ on choice-button cards (from before this task):** the web's Block (high / low) and Slip / Roll answer cards carry
  the holo seat. The .exe's do not (CARDFACE5: "a card with choice buttons has no seat", enforced by the test). So in the .exe answer
  row the blue shows on Clinch / Step back / Take it, and on the full Block / Guard / Slip / Roll cards wherever they are drawn alone.
  Giving those .exe cards a seat is a small follow-up (seat above the two buttons, as the web's `.haspk` does) if he wants it.
- The Teep card still has no painting (TEEPART1, already queued).
- This worktree's index has older versions of NEXT_SESSION_PROMPT.md, roadmap.json, live_runs*.json and S600_DIGEST.md, plus the brief
  marked deleted. I did not make those changes and left them alone; my commits are by pathspec only. Godot's import also rewrote many
  `*.import` files here (not committed).
- Export the .exe (`sh tools/export.sh`) after the merge: the cards changed.

CARDFACE6B DONE
