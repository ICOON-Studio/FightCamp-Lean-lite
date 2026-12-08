# NIGHTRED609 - palette_guard: the Puncher's Chance port's raw colours (nightly 8 Dec: 511 pass, 44 fail lines)

Status: QUEUED (nightly review 2026-12-08). Kind: test repair. Model: claude-opus-5-5. Discipline: MMA (Puncher's Chance).
Source: ops/AgentComms/nightly/latest.txt and suite_2026-12-08.log (UTF-16; read with python). Last green palette_guard:
nightly review 2026-12-06 (commit 9adb012da). Cause: MMAPORT3 (82686877b), MMAPORT4 (75a6a18f3, 58a3f98b2) and REVIEWFIX1
(c739d0d03) ported the web fight page into scripts/ui/mmaduel/ with literal colours.

## The red
palette_guard_test: 19 new files with raw colours, about 280 in all - PCBoard 52, PCHud 41, PCKit 28, PCGauntlet 24,
PCFront 21, PCPanels 12, PCStage 12, PCMat 11, PCHudEdit 9, PCMenuItem 8, PCText 8, PCScreens 6, PCArena 5, PCArt 5,
PCCorner 4, PCHitFx 4, PCLog 4, PunchersChance 4, PCFx 2 (re-count on main: later commits may add more).

## The rule
Move each colour into scripts/ui/Palette.gd under a named constant (prefix PC_), the SAME value - a look he approved must not
change by one bit (the S606 web page and the .exe must still match). Do NOT use tools/palette_sweep.py --write: it snaps to the
NEAREST palette colour, which changes the look. A colour already on Palette.gd with the exact same value reuses that name.
A 3D material line (StandardMaterial3D / ShaderMaterial / ORMMaterial3D) is already exempt by the guard - leave it.
PCText.gd is GENERATED (see its header): change the generator and regenerate, never hand-edit it.
Never add a file to EXEMPT_FILES, never refresh the baseline to hide them, never change the guard.
If Palette.gd passes 500 lines, put the PC_ colours in a new scripts/ui/PalettePC.gd (const-only) and refer to it.

## Contract
OWNS: scripts/ui/mmaduel/*.gd, scripts/ui/Palette.gd (append only), scripts/ui/PalettePC.gd (new, if needed), the PCText generator
RED_TEST: tests/palette_guard_test.gd -> PALETTE_GUARD ... new=0 over=0
REGRESSION: mmaduel_screen_test, mmaduel_data_sync_test, mmaduel_run_match_test, mmaduel_rules_match_test, file_limits_test,
  sound_bank_test, one_look_test
VISUAL: yes - one before/after still of the fight screen and the title from tools/layout_snapshot.gd on the hidden desktop; they
  must be pixel-identical (compare with python, report the max channel difference: it must be 0)

## Prior research
`python ops/Tools/prior_research.py palette raw colours`. TASK_NIGHTRED598.md did the same for scripts/ui/fight4 (149 named, same values).

## What would a human do?
Give each colour of the screen a name in the one palette file, without changing what the screen looks like.

## Prefab check
None needed.

## Feedback loops
None: a refactor of constants; it feeds nothing.

## Rules for this seat
One worker edits scripts/ui/mmaduel at a time: start only when the main session says the running mmaduel work (MMAGEAR1 / TOURNEY1
port, REVIEWFIX rounds) is merged; rebase on main first. Godot only through `python ops/Tools/godot_slot.py run --who <seat> -- ...`,
headless, `--audio-driver Dummy`. Parse check before any test. Nothing opens on his screens. Under 500 lines per file.
Report: `RESULT: tests/palette_guard_test.gd -> <exact PALETTE_GUARD line>` and one RESULT line per REGRESSION test.
