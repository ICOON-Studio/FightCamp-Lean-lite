# TASK MENUBG2 - a livelier main menu background (page + .exe) (S608)

Kind: front-end animation (page canvas + its Godot port). Model: Opus 5.5, high. Discipline: motion design, web canvas, Godot 2D.
Seat: console worker (PC). Small task.

## Why (the owner, S608, word for word, on the .exe's main menu)
"also the animated background barely move need something more lively". Today (S607, proto/mmaduel/web/menubg.mjs and its port
scripts/ui/mmaduel/PCFrontBg.gd): the two fighters' paintings drift slowly from their corners, haze rolls, dust hangs, grain and a
vignette - so slow it reads as a still.

## Do (page first, then the same in the game; the same look in both)
Make it feel like fight night - motion you notice within a second, calm enough to read the menu over:
1. A slow camera life: a continuous push-in / pull-out and a small parallax between the two fighters and the arena layers (each
   layer its own speed), not just drift.
2. The fighters ALIVE: every few seconds one corner's painting "throws" - a quick lunge toward the centre (scale + shift, a short
   impact shake and a white flash of the arena lights, no glow on text), then settles; the corners alternate; now and then both meet
   in the middle (a clash beat with the impact sound if sound is on).
3. The arena: moving overhead light beams sweeping across the haze, camera flashes popping in the crowd (small, random, many),
   haze rolling faster; red / blue corner light breathing in time.
4. A cycle: every ~8 s the pairing changes (cross-fade to another two of the four fighters' paintings we own), so the menu shows the
   roster.
5. Keep: our own art only (the paintings and layers already in proto/mmaduel/web/img, no generators, no Ludo), NO GLOW on text or
   buttons (his rule - light is a wash on the picture only), nothing over the menu words, reduced-motion = one still frame, the menu
   stays readable (contrast checked on the words over the brightest frame), 60 fps on this PC, no more than ~5% CPU in the browser.
6. Page version + a changelog line; the game's PCText regenerated (proto/mmaduel/engine/dump/gen_pc_text.mjs).

## Feedback loops
None: a menu background.

## VISUAL GATE
A 10 s film of the page menu and of the game menu (hidden desktop), before / after, the same size, opened (file tool only, nothing on
his monitors); a contact sheet of 8 frames each; the menu words readable on every frame.

## Not allowed
No generated art, no Ludo, no glow, nothing near or over the menu text. Never `git add -A`. Do not touch the fight screen files
(FIVEFIX1 owns turnui / board / play / hud) or the fighters' frames (MMAGEAR1).

## Work
The EXISTING worktree `E:/FightCamp/wt/anim30a` (merged): `git fetch --no-write-fetch-head origin`, `git switch -c menubg2 origin/main`.
Commit by explicit paths, push the branch, never merge. Godot jobs through `ops/Tools/godot_slot.py`.

## Contract
- OWNS: proto/mmaduel/web/menubg.mjs, proto/mmaduel/web/menu.css (background layer only), proto/mmaduel/web/version.mjs,
  scripts/ui/mmaduel/PCFrontBg.gd, scripts/ui/mmaduel/PCText.gd (regenerated), docs/MENUBG2_RESULT.md, docs/menubg2/
- RED_TEST: none (look); proto/mmaduel/web/check_web.mjs and tests/mmaduel_screen_test.gd stay green
- REGRESSION: check_web v14 / v15, mmaduel_screen_test, mmaduel_data_sync_test
- VISUAL: docs/menubg2/before_after_web.mp4, before_after_game.mp4, sheet_web.jpg, sheet_game.jpg (opened)

## Result
`docs/MENUBG2_RESULT.md`; the films for his eye. Last line `MENUBG2 DONE`.

## Prior research
S607 front end (menu.mjs / menubg.mjs, his "use special effects, motion, animate background, fading, blur ... Impress me" and "good
job ... the intro"), MMAART1 / MMAART2 (our paintings and SVG assets), memory: no glow anywhere; our own art.

## What would a human do?
A UI motion designer makes the title screen feel like the arena before a fight - lights, flashes, fighters trading - while keeping
the menu words calm and readable.

## Prefab check
None: our own paintings and code-drawn effects.
