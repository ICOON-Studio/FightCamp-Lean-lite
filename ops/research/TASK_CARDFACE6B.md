# CARDFACE6B - build the holo sheet he approved (S600)

Kind: card look, the BUILD of CARDFACE6. Model: claude-opus-5-5. Discipline: card face design for a fight HUD.
Read first, whole: `ops/research/TASK_CARDFACE6.md` (the brief, its rules and contract) and `docs/CARDFACE6_RESULT.md`.

Steps 1 to 3 of that brief are DONE. The owner answered **"OK"** on the sheet `docs/cardface6/sheet.png` (board Q-S294-395,
"Holo on every card: red where it lands, blue where it covers - OK?"). His OK covers both halves: build the web half first,
then the .exe half, exactly as the section "If he says OK" of the result page lists them.

## What to build (the picked sheet, nothing else)
- Small faces (150 x 106): our holo at 22 x 33 on the right edge under HIT, the landing place red.
- Defence cards: the figure dimmed a little, the covered part lit BLUE (head for Block / Slip / Roll, belly for Block low, head
  and body for Guard, the arms for Clinch). Red = where a punch lands, blue = what a defence covers.
- No glow, no new figure, no added text. Our muscle holo is his ruling and is never replaced.

## Since the brief was written
- Main moved today: RESOLVE2 is merged (page v0.600.7; new files proto/twohands/f4_resolve_why.js,
  scripts/ui/fight4/Fight4ResolveWhy.gd) and the lead ribbon's hover changed (fight4_hud.js leadTip, Fight4Watch.lead_help).
  Do not touch those.
- A new colour in the .exe is a named constant in scripts/ui/Palette.gd (palette_guard_test). Every script stays under 500 lines.
- Your version.js line is the next number after 0.600.7.

## OWNED FILES
proto/twohands/cardface.js, proto/twohands/f4_holo.js, proto/twohands/f4_hand.js, proto/twohands/version.js (one line),
scripts/ui/fight4/Fight4CardFace.gd, scripts/ui/fight4/Fight4CardSeat.gd, scripts/ui/fight4/Fight4HandLay.gd,
scripts/ui/fight4/holo_part.gdshader, scripts/ui/Palette.gd (constants only), tests/fight4_cardface_test.gd,
docs/cardface6b/, docs/CARDFACE6B_RESULT.md.
Worktree: the existing seeded E:/FightCamp/wt/kickfight3 (not a new one), branch `cardface6b` off origin/main.
You are the ONLY worker editing the fight screen. LOCK1A edits the rules (proto/twohands/core) in the main checkout: do not
touch rules in either home.

## Test command
node --check on every JS file you touch; then
TESTS="fight4_cardface_test fight4_screen_test palette_guard_test file_limits_test" JOBS=2 sh tools/run_tests.sh

## Contract
- OWNS: the files above
- RED_TEST: tests/fight4_cardface_test.gd (a small face has a holo seat; a defence face lights its covered part)
- REGRESSION: tests/fight4_screen_test.gd, tests/palette_guard_test.gd, tests/file_limits_test.gd
- VISUAL: docs/cardface6b/ stills of the real hand, web and .exe, at 1920 x 1080 and 1920 x 945, boxing and kickboxing decks,
  every card kind - photographed off-screen and opened by you at full size. At most 2 MB of stills in git, no frame pictures.

## Prior research
`python ops/Tools/prior_research.py holo card face`: docs/CARDFACE2-6_RESULT.md, feedback_no_glow_s597, feedback_holo_is_his_s597,
feedback_web_page_lags_exe_s597 (a look goes to BOTH homes, web first).

## What would a human do?
One icon language on every card: the same figure, red where a punch lands, blue where a defence covers.

## Prefab check
cardface.js figure() / faceRow(), f4_holo.js holoFig and Fight4CardSeat.seat already draw the holo: reuse them, no new art.

## Feedback loops
None: a look change, no game value.

## PC rules
Godot only through `python ops/Tools/godot_slot.py run --who CARDFACE6B -- ...`; windowed only through tools/hidden_desktop.py;
the watchdog before each heavy job; nothing opens on the monitors (pictures with the file tool only).

## Acceptance
Both halves built to the sheet, the stills opened, the tests' RESULT lines, docs/CARDFACE6B_RESULT.md, commits by pathspec, the
branch pushed, NOT merged. End with CARDFACE6B DONE or CARDFACE6B FAILED: bar.
