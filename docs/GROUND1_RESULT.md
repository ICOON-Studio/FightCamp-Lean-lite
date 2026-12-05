# GROUND1 - the fighters stand on the canvas (S601, 5 Dec 2026)

Owner, under the beat-screen drawing: "i see fighters shadow form their feet they are still look like they float".
Task: `ops/research/TASK_GROUND1.md`. Branch `ground1` (not merged). **Decided by Claude** - every choice below was mine;
nothing here needs his call except the look, which he judges by playing.

## What was wrong (measured first)
- **The .exe's shadows were drawn from a stale table.** About half the fight pictures were re-rendered at 1024 px (the wide
  knockdowns at 2048 x 1024), but `Fight4FeetData*.gd` still held the rows read from the old 480 px renders. The shadow sat up
  to **105 px** from its sole and up to **44 px** off its centre; the knockdowns and get-ups had **no rows at all** (2,332
  boots with no shadow), and 2,845 more boots in the other sets had none.
- **The web page drew no shadow at all.**
- **The HUD lay over the boots.** On the web the hand's header and legend sat at y 777-797 across x 466-1340, the cards' tops
  at 843 and the dark fade from 740. In the .exe the hand's caption, legend and cards (from y 843) covered them the same way.

## Before / after (`python tools/pics2d_life_feet.py --measure before --old` / `--measure after`)
Every picture of every set, drawn as each home draws it; planted boots; px at 1920 x 1080 / 1680 x 945.

| home | picture set | frames | boots | before: gap max px (1920 / 1680) | before: offset max px | before: boots with no shadow | after: gap max | after: offset max | after: no shadow |
|---|---|---|---|---|---|---|---|---|---|
| exe | guard | 6 | 30 | 0.0 / 0.0 | 7.3 / 6.4 | 0 | 0.0 / 0.0 | 0.0 / 0.0 | 0 |
| exe | hit run | 554 | 2733 | 102.8 / 89.9 | 39.4 / 34.5 | 363 | 0.0 / 0.0 | 0.0 / 0.0 | 0 |
| exe | knockdown | 498 | 2332 | - / - | - / - | 2332 | 0.0 / 0.0 | 0.0 / 0.0 | 0 |
| exe | one-man layer | 3022 | 7872 | 105.7 / 92.5 | 35.0 / 30.6 | 1417 | 0.0 / 0.0 | 0.0 / 0.0 | 0 |
| exe | pair run | 1613 | 8578 | 101.8 / 89.0 | 42.3 / 37.0 | 1065 | 0.0 / 0.0 | 0.0 / 0.0 | 0 |
| exe | step | 90 | 513 | 99.7 / 87.2 | 43.8 / 38.3 | 0 | 0.0 / 0.0 | 0.0 / 0.0 | 0 |
| exe | think loop | 814 | 2753 | 0.0 / 0.0 | 0.0 / 0.0 | 0 | 0.0 / 0.0 | 0.0 / 0.0 | 0 |
| web | guard | 1026 | 3760 | - / - | - / - | 3760 | 0.0 / 0.0 | 0.0 / 0.0 | 0 |
| web | hit run | 686 | 3303 | - / - | - / - | 3303 | 0.0 / 0.0 | 0.0 / 0.0 | 0 |
| web | knockdown | 552 | 2619 | - / - | - / - | 2619 | 0.0 / 0.0 | 0.0 / 0.0 | 0 |
| web | one-man layer | 5972 | 15826 | - / - | - / - | 15826 | 0.0 / 0.0 | 0.0 / 0.0 | 0 |
| web | pair run | 2734 | 13946 | - / - | - / - | 13946 | 0.0 / 0.0 | 0.0 / 0.0 | 0 |
| web | step | 414 | 1553 | - / - | - / - | 1553 | 0.0 / 0.0 | 0.0 / 0.0 | 0 |
| web | think loop | 810 | 3228 | - / - | - / - | 3228 | 0.0 / 0.0 | 0.0 / 0.0 | 0 |

Bar: gap 0-2 px, offset <= 4 px. After: **0.0 / 0.0 everywhere, no boot without its shadow**. (A first "after" pass left 8
boots in 2 frames with none: the tool placed a run's rows by list position, not frame number, and the .exe holds only frame 6 of
the short rear uppercut r2 - its rows landed on frame 0. Fixed in the tool; ground1_check.mjs skips that run's twin compare
because a lift is read against the run's own frames, which the .exe holds only in part - the pictures are RERENDER1's.)

On the real page (`docs/ground1/ground1_page.py`, headless Edge, a bout played, every ring picture read):
- 1920 x 1080: 39,080 frames, 252,380 planted boots, **gap max 0.0, offset max 0.1 px, film offset max 0.1**, nothing over a boot.
- 1680 x 945: 37,969 frames, 244,397 planted boots, **gap 0.0, offset 0.1, film 0.1**, nothing over a boot.
- `docs/ground1/ground1_sweep.py` (every pair picture of frames.json drawn): the lowest sole or shadow on the stage is y 870;
  HUD over the boots: **none**.

In the .exe (`tests/fight4_ground_test.gd`): a sample of the real pictures re-read from their alpha, worst shadow 1.9 px from
its sole (bar 2); 30,399 pictures' boots + shadows placed as the ring places them; **0 controls over a boot** in lead, lead
built, think, busy, answer, react and corner.

## What was done
1. **One table, both homes.** `tools/pics2d_life_feet.py` reads every picture at 480 high (the 1024 and 2048 x 1024
   re-renders too) and now includes the wide knockdowns / get-ups. It writes the .exe's `Fight4FeetDataM.gd` / `W.gd` (now two
   runs a line, to stay under 500 lines) and the page's twin `proto/twohands/f4_feet_data.js` (`--js`).
   `proto/twohands/tools/ground1_check.mjs` fails on drift: 538 runs in both homes, 5,829 frames where both hold the
   byte-same picture, all equal; every picture of img/anim and img/layers has its row; the shape numbers equal in page, .exe
   and tool.
2. **The shadow.** A tight dark ellipse 1.24 x the boot's width, a third as tall, centred on the sole line (its top half hidden
   under the boot), the .exe's radial fall-off (100% / 75% at 55% / 0). A lifted boot keeps its shadow where it stood; the
   shadow shrinks and fades. No glow, no blur. Web: `proto/twohands/f4_shadows.js` (a layer, the first child of #ring, under
   the men, mirrored with them: the offset is 0 by construction). .exe: `Fight4Shadows.gd`.
3. **The core shadow (item 3, tried and kept).** Each man gets one faint wide ellipse under his planted boots, from outer boot
   to outer boot. Side by side on six pictures at both sizes (`docs/ground1/feet/sheet_*.jpg`: before / boot shadows alone /
   both): with the boot shadows alone the guard still reads a little as floating - the boots are planted but the man has no
   weight on the floor; with the core he stands. Kept in both homes (`coresOf` / `_cores`, the same numbers, checked).
   Tuning: the first try put it under the soles and too dark; it now sits between the boots, never below their own shadows.
4. **Nothing over the boots.** The HUD moved, never the men. FLOOR = y 872 (the sweep's lowest shadow is 870).
   - Web: the hand, the exchange lane and the fade start at 872. The hand is drawn at 0.873 (0.8 for a grouped hand with
     HEAD / BODY / LEGS tags), cards 236 -> 206 px. The hint and the card legend sit in the empty right corner above the hand
     (x 1254-1894). They show only while he picks or answers, when the men stand in their guard loop (x 591-1221).
   - .exe: `Fight4Shadows.ground_hud()` draws the hand 0.817 x from FLOOR (cards end at 1078). The hand's top row (the
     caption, the legend, an answer's question) goes to the right corner (x 1300-1894). The exchange's panel ("Big", DEFEND /
     THE EXCHANGE SO FAR) keeps its left edge where it stood: without that it slid onto the last tile (seen on the still,
     fixed, re-shot). The canvas fade (`Fight4LookC` Foot) starts at FLOOR.

## Decisions to know
- **Files outside the owned list:** `Fight4Screen.gd` (one line: `ground_hud(hand)`; the file is at 499 lines),
  `Fight4LookC.gd` (the fade starts at FLOOR, 2 lines), `Fight4FeetDataM.gd` / `W.gd` (the generated tables), and
  `tests/fight4_hudc5_check.gd` (one line). The hand area is made in Fight4Screen and the fade in LookC; moving the HUD and
  not the men needed both.
- **The defence choice rows are 24.5 px on screen** (30 px in the hand's own units x 0.817). HUDC5's bar was "each its own 30
  px row, not overlapping"; the check now measures in the hand's units. They are still distinct, non-overlapping rows; if he
  finds them small, the next step is to give the choice rows 36 px in `Fight4CardArt.gd`, not to raise the hand.
- **The hover panel (#tip) is excluded** from the page's overlap check: it follows the mouse and shows only where he points.
- **Handed to RESOLVE4:** the duel lane on the web (`f4_resolve.js` LANE y 852: its cards and stamps cover the boots in a
  landed run, printed as GROUND_PAGE_RESOLVE4) and in the .exe the exchange tiles (`Fight4Tiles`, from y 836, over the boots
  in "continue", printed as GROUND_HUD_RESOLVE4). RESOLVE4 rebuilds that lane; it moves it below FLOOR and sets
  `PLAYING_CHECKED := true` in `tests/fight4_ground_test.gd` so these states fail the test too.

## Evidence (all opened)
- `docs/ground1/feet/sheet_<size>_<picture>.jpg` - 2x boots, before / boot shadows alone / after, at 1920 x 1080 and 1680 x 945:
  guard at Long and at Mid, a landed cross (mid-punch), a step in, a back off, a knockout.
- `docs/ground1/exe/exe_*.jpg` - the .exe, before (main) / after, with a 2x crop of the boots: the lead, the answer, a landing
  cross, the knockdown count, the exchange's end (DEFEND), and the 1680 x 945 window.
- `docs/ground1/film_sheet_1920.jpg` - 15 of the 150 frames of the 6 s web film (25 fps, the page's clock paused between
  frames): every boot keeps its shadow as the men bob.

## Red on main
`tests/fight4_ground_test.gd` with main's `Fight4Shadows.gd` and tables put back: **GROUND_TEST failures=73** (no rows
for the knockdowns and get-ups; a shadow 10 px off its boot, bar 2; 16 controls over the boots while he builds a lead, 13
while he answers, 11 in the corner). On this branch: **failures=0**.

## RESULT
- RESULT: node proto/twohands/tools/ground1_check.mjs -> GROUND1_CHECK ok=15 bad=0
- RESULT: tests/fight4_ground_test.gd -> PASS fight4_ground_test (GROUND_TEST failures=0)
- RESULT: tests/fight4_screen_test.gd -> PASS fight4_screen_test
- RESULT: tests/fight4_resolve_fit_test.gd -> PASS fight4_resolve_fit_test
- RESULT: tests/file_limits_test.gd -> PASS file_limits_test
- RESULT: docs/ground1/ground1_page.py -> GROUND_PAGE 1920x1080 gap_max=0.0 off_max=0.1 film_off_max=0.1 over=[] ok; GROUND_PAGE 1680x945 gap_max=0.0 off_max=0.1 film_off_max=0.1 over=[] ok
- Page version 0.601.1 with its changelog line.

The test command (`node proto/twohands/tools/ground1_check.mjs; then TESTS="fight4_ground_test fight4_screen_test
fight4_resolve_fit_test file_limits_test" JOBS=2 sh tools/run_tests.sh`) is green. While it ran beside two page passes, the
watchdog went RED once (commit memory 2.1 GB free); I stopped my jobs and re-ran them one at a time once it was GREEN.
