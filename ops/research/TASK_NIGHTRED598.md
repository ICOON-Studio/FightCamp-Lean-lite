# NIGHTRED598 - the ten tests the card fight turned red (nightly 4 Dec: 526 pass, 60 fail lines, 137 min)

Kind: test repair. Model: claude-opus-5-5. Discipline: boxing. Assigned 2026-12-04 (S598).
The nightly was green (506 / 0, ~26 min) through 2 Dec; 3 Dec was not reviewed; 4 Dec has ten red tests, all from the S596 / S597
card-fight screens landing in the .exe. Source: ops/AgentComms/nightly/latest.txt and suite_2026-12-04.log (read them first).

## The reds
1. palette_guard_test - raw colours in new files: scripts/ui/decks/ (DeckCards 3, DeckPanel 7, DecksData 7, DecksScreen 3) and
   scripts/ui/fight4/ (Fight4Kit 30, Fight4Fx 19, Fight4Hud 19, Fight4CardSeat 17, Fight4FxLooks 13, Fight4Over 11, Fight4CardFace 9,
   Hand 5, Holo 5, LookC 5, WatchPick 5, Shadows 4, Answer 2, Bottom 2, Gauge 2, WatchBar 2, Panels 1, Watch 1). Move each colour
   into Palette.gd under a named constant - the SAME colour value (a look he picked must not change by one bit).
2. grey_reason_test - "no reason on a grey button: 19_card_fight | Card3 / Card8": a card he cannot play must say why (his S584 rule).
3. no_pronoun_test - "no she/her in a script's text: 9 found".
4. sound_bank_test (3 failures), side_panel_test, corner_bar_test, one_look_test, ko_continues_test, file_limits_test (a script over
   500 lines: split it, never raise the limit), first_hour_walk_test (exit 9, "boot: no fight view": fight night now opens the card
   fight - make the walk follow the game as he plays it, do not bring the old view back).
5. The suite took 137 min (was 26): name the tests that grew and why (a hang at the timeout counts as a defect).

## Rules
Reproduce each red on main first (one headless run each, through ops/Tools/godot_slot.py), fix the CAUSE in the game or - only where
the game is right and the test describes the old game - the test, and say which and why per test. Never loosen a bar, never delete a
test. No visual change: any colour move is byte-identical in value. One worker edits scripts/ui/fight4 at a time: start only when
the main session says KICKFIGHT2 and RESOLVE1 are merged; rebase on main first.

## OWNED FILES
scripts/ui/Palette.gd, scripts/ui/decks/*.gd, scripts/ui/fight4/*.gd (colour constants and the grey reason only), the scripts the
pronoun and file-limit tests name, tests/first_hour_walk_test.gd, docs/NIGHTRED598_RESULT.md.

## Test command
`sh tools/run_tests.sh` with ONLY the ten tests above (JOBS=2), never the full suite.

## Contract
- OWNS: scripts/ui/Palette.gd, scripts/ui/decks/DeckCards.gd, scripts/ui/decks/DeckPanel.gd, scripts/ui/decks/DecksData.gd, scripts/ui/decks/DecksScreen.gd, tests/first_hour_walk_test.gd
- RED_TEST: tests/palette_guard_test.gd
- REGRESSION: tests/grey_reason_test.gd, tests/no_pronoun_test.gd, tests/sound_bank_test.gd, tests/side_panel_test.gd, tests/corner_bar_test.gd, tests/one_look_test.gd, tests/ko_continues_test.gd, tests/file_limits_test.gd, tests/first_hour_walk_test.gd
- VISUAL: none (no look changes; one before / after still of the fight screen proves it)

## Prior research
searched: `python ops/Tools/prior_research.py nightly red palette guard` not run (S598: the disk was stalled); the source is the
nightly log itself and ops/AgentComms/nightly/reviews.md (green through 2 Dec).

## What would a human do?
A developer fixes the build the day it goes red: reproduce, read the assertion, fix the cause, and keep the guard tests (palette,
file size, wording) because they are the house rules written as code.

## Prefab check
None: these are our own tests and screens.

## Feedback loops
None: no game value changes.

## Acceptance
`RESULT: tests/<x>_test.gd -> <exact pass line>` for all ten, the per-test cause table, the still pair, and a DONE line.
