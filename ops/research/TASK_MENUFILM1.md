# TASK MENUFILM1 - the menu background as a film of OUR 3D fighters (page + .exe) (S611)

Kind: film + front end. Model: Opus 5.5, high. Discipline: Godot camera / lighting film, web video layer, Godot VideoStreamPlayer.
Seat: console worker (PC - windowed Godot on the hidden desktop only). Small-to-medium task.

## Why (the owner, S610 board Q-S294-452, word for word)
Asked "Menu background as real moving footage: free stock fight video, your own clips, or our 3D fighters filmed?":
"try our 3d fighters first then we see if free footqage is better". So: a film of our own men fighting, behind the menus, that he
can put beside free stock footage and pick.

## Do
1. FILM. Two of our fighters in their MMA kit (MMAGEAR1D: shorts, 4 oz gloves, bare feet) in the cage, trading: jabs, a cross, a
   kick, a clinch break - using the takes the game already plays (no new animation work). Base the tool on the existing film tools
   (`tools/men_fight_film.gd`, `tools/human_fight_film.gd`, `tools/fight3d_film.gd`, `tools/menubg2_film.gd`) - a NEW tool
   `tools/menufilm1_film.gd`. Camera: a slow broadcast orbit / push-in, low angle, the men large in frame, fight-night lighting
   (dark crowd, bright canvas, red / blue corner light). 16-20 s that LOOPS (the last frame flows into the first: same pose, same
   camera). 1920x1080, 30 fps.
2. GRADE for a background: darker and a little soft so the menu words read on every frame (the menu words' contrast checked on the
   brightest frame), no glow, no text in the film.
3. ENCODE light: page `proto/mmaduel/web/img/menufilm1.webm` (VP9, <= 8 MB) + an mp4 fallback (<= 8 MB); game
   `assets/video/menufilm1.ogv` (Ogg Theora - Godot 4 plays only that; <= 12 MB). ffmpeg is on the PC.
4. WIRE it as a background MODE beside today's painted fight night (menubg.mjs / PCFrontBg.gd stay as they are): page - a `<video
   muted loop playsinline autoplay>` layer under the existing haze / grain / vignette layers; game - a VideoStreamPlayer under the
   same layers in PCFrontBg.gd. A switch in Options ("Menu background: Film / Painted"), default Film; reduced motion = Painted
   still. The online copy is published by Claude after the check, not by you.
5. Page version + a changelog line; PCText regenerated (proto/mmaduel/engine/dump/gen_pc_text.mjs) if any word changes.

## Feedback loops
None: a menu background.

## VISUAL GATE
The film itself (opened, file tool only), a contact sheet of 8 frames of it, a 10 s capture of the page menu and of the game menu
with it running (hidden desktop), the menu words readable on every frame. Men head to feet in frame, no feet-only shots, no sliding
feet (his S600 "so much sliding": if a take slides, cut it out of the film).

## Not allowed
No stock footage, no generated art, no Ludo (his rules: our own art). No glow. Nothing near or over the menu words. Never
`git add -A`. Never two windowed Godots at once: every Godot job through `ops/Tools/godot_slot.py`; windowed Godot ONLY through
`python tools/hidden_desktop.py run ...` (nothing opens on his monitors; never `_console.exe`; `--audio-driver Dummy`). Images and
videos opened with the file tool only. Before a heavy job: `powershell -NoProfile -ExecutionPolicy Bypass -File
ops\Tools\pc_watchdog.ps1 -Once` (RED = wait). Do not touch the fight screen files (HUDCLEAN1 owns turnui / board / play / hud /
stage*) or the fighters' takes (FEETFIX1).

## Work
The worktree Claude names in your launch prompt. `git fetch --no-write-fetch-head origin`, `git switch -c menufilm1 origin/main`.
In a fresh worktree run the Godot import BEFORE any render (memory: MmaGloves skips the gloves silently otherwise). Commit by
explicit paths, push the branch, never merge. E: is low on space (~11 GB): keep raw frames in one folder, delete them once encoded.

## Contract
- OWNS: tools/menufilm1_film.gd, assets/video/menufilm1.ogv, proto/mmaduel/web/img/menufilm1.webm, proto/mmaduel/web/img/menufilm1.mp4,
  proto/mmaduel/web/menubg.mjs (the film layer + mode only), proto/mmaduel/web/menu.css (background layer only),
  proto/mmaduel/web/options.mjs (the one switch), proto/mmaduel/web/version.mjs, scripts/ui/mmaduel/PCFrontBg.gd,
  scripts/ui/mmaduel/PCText.gd (regenerated), docs/MENUFILM1_RESULT.md, docs/menufilm1/
- RED_TEST: none (look); proto/mmaduel/web/check_web.mjs and tests/mmaduel_screen_test.gd stay green
- REGRESSION: `node proto/mmaduel/web/check_web.mjs`, `tests/mmaduel_screen_test.gd`, `tests/mmaduel_data_sync_test.gd`
- VISUAL: docs/menufilm1/sheet_film.jpg, docs/menufilm1/menu_web.mp4, docs/menufilm1/menu_game.mp4 (opened)

Test command (one at a time): `%LOCALAPPDATA%\Programs\Godot\Godot_v4.7.2-stable_win64.exe --headless --audio-driver Dummy --path .
--script res://tests/mmaduel_screen_test.gd` after a parse check (`--headless --check-only --script <file>` on every .gd you edit).

## Result
`docs/MENUFILM1_RESULT.md`: what was filmed, sizes, the sheet, the two captures, and
`RESULT: tests/mmaduel_screen_test.gd -> <exact pass line>`. Last line `MENUFILM1 DONE`.

## Prior research
S607 front end (menu.mjs / menubg.mjs), MENUBG2 (S608: the painted fight night, his "barely move need something more lively"),
MMAGEAR1D (S610: our men in MMA kit), memory: our own art only, no glow, motion is filmed before he sees it (S600 sliding).

## What would a human do?
A trailer editor cuts the best 20 seconds of the game's own fighters into a slow, dark, looping arena shot - the way fight games put
their own roster behind the title menu - and keeps the menu words clean.

## Prefab check
None needed: our own men, our own takes, our own film tools; ffmpeg (LGPL) for the encode.
