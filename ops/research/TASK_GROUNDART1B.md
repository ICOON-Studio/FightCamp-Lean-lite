# TASK GROUNDART1B - the ground on our men and the smooth top-down camera IN THE GAME (.exe), as on the page v0.608.1 (S608)

Kind: port (Godot). Model: Opus 5.5, high. Discipline: Godot 2D stage, asset import. Seat: Agent SDK worker on the PC (API credit).

## Why
The owner (S607): "update everything so everything is synced and we stick to the latest design ... do the same for the exe".
GROUNDART1 (merged S608, docs/GROUNDART1_RESULT.md) put the ground on our men with one smooth camera move to top-down and back on the
PAGE (proto/mmaduel/web/img/ground/: 1836 frames, 42.4 MB, frames.json manifest; stage.mjs / stage_mat.mjs / stage_art.mjs) and
skipped the .exe because of a 25 MB line Claude set. Claude's decision (S608): port it - the .pck is already ~780 MB, the import is
1,838 small webp files, not the 5,500-file import that ran the PC out of memory in MMAPORT4 run 1.

## Do
1. Import the ground frames into the game under assets/ui/mmaduel/ground/ (the same names and frames.json), headless import ONCE
   through `ops/Tools/godot_slot.py` (`--import`), watching memory (the watchdog before; stop if RED).
2. scripts/ui/mmaduel/PCStage.gd (+ the files it needs) plays them exactly as stage.mjs does: the takedown / pull frames in the side
   view, the camera turn inside the frames (no cut, no fade), the holds as breathing loops, the moves between positions, the stand-up
   back to the side view; the drawn mat / stick men only when a picture fails to load. Read stage.mjs / stage_mat.mjs first; port
   the logic line for line where it is logic.
3. tests/mmaduel_screen_test.gd: checks that every engine ground state and move has frames in the game and the camera state goes
   side -> top -> side with no cut (red on main first). Stills: the game beside the page at 4 moments (going down, a hold, a
   position change, standing up), opened by you.
4. The game's version line already reads 0.608.1 (PCText regenerated from the page); nothing else to change in the text.

## Feedback loops
None: a port of fixed pictures and a view.

## VISUAL GATE
Game beside page at the four moments, 1920x1080, opened (file tool only, nothing on his monitors); a short film of the game's way
down and back up next to the page's (same size, docs/groundart1b/); no man through the mat or the other man; closed by his eye.

## Not allowed
No change to the page or the frames. No generated art, no glow. Never `git add -A`. Windowed Godot only on the hidden desktop.

## Work
The EXISTING worktree `E:/FightCamp/wt/groundart1` (merged; E: is low): `git fetch --no-write-fetch-head origin`, then
`git switch -c groundart1b origin/main` there. Commit by explicit paths, push the branch, never merge.

## Contract
- OWNS: assets/ui/mmaduel/ground/, scripts/ui/mmaduel/PCStage.gd (+ PCGround*.gd if split for the 500-line rule),
  tests/mmaduel_screen_test.gd, docs/GROUNDART1B_RESULT.md, docs/groundart1b/
- RED_TEST: tests/mmaduel_screen_test.gd ground checks (red on main)
- REGRESSION: mmaduel_screen_test (all), mmaduel_data_sync_test, golden_path_test, credits_test
- VISUAL: docs/groundart1b/pairs/*.jpg, docs/groundart1b/game_v_page.mp4 (opened)

## Result
`docs/GROUNDART1B_RESULT.md`; RESULT lines per test and the import size; last line `GROUNDART1B DONE`.

## Prior research
GROUNDART1 (the frames, the map, the camera), MMAPORT4 (the port pattern; addendum 2: the memory trap), MMAPORT3 (PCStage).

## What would a human do?
Port the finished page feature into the game the same day so the player sees one design everywhere.

## Prefab check
None: our own frames.
