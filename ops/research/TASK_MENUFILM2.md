# TASK MENUFILM2 - the menu film shows HITS: short cuts of landed shots, slow motion on the knockouts (S616)

Kind: film (re-cut of MENUFILM1; no rule change, no new take). Model: Opus 5.5, high. Discipline: Godot camera / film on the
real fight screen's 3D view, ffmpeg cut and encode. Seat: console worker (PC - windowed Godot on the hidden desktop only).
Small task.

## Why (the owner, word for word)
On docs/menufilm1/menu_web.mp4 at 10.0 s (8787/review, C607, 11 Dec): **"you need to show hits not movement , write short
clips to highlight the hits and maybe slow mo KOs"**. MENUFILM1 (docs/MENUFILM1_RESULT.md, merged in v0.609.29) filmed one
continuous 20 s stretch of a fixture bout: mostly stepping and guards. He wants a highlight reel.

## Do
1. FIND THE SHOTS. From the fixture bouts (tests/fixtures/mmaduel/v19t21.json, as MENUFILM1's tool searches them) list every
   landed punch / kick with its damage, crit, knockdown and finish flag. Pick 8-12 moments: the clean big shots first
   (crits, knockdowns, the finishing shots), at least two kicks, at least two knockdowns or finishes, both men landing.
2. FILM EACH as its own short clip on the real fight screen's 3D view (PC3D, exactly as tools/menufilm1_film.gd plays the
   game; a NEW tool tools/menufilm2_film.gd that imports or copies its lens and light): 1.5-3 s around the contact, the lens
   close and low on the man who is hit (both men head to feet in frame where the shot allows; never feet-only). A knockdown /
   finish: the contact plus the fall, the contact +-0.5 s played at 0.3x (render more frames for that window; no frame
   blending that ghosts the gloves).
3. CUT a 20-30 s reel that LOOPS: hard cuts on the moment before contact (never on a guard or a walk), the slow-motion KO near
   the middle and at the end, the last clip flowing into the first by a cut on contact. Same grade as MENUFILM1 (its
   encode.sh: soft, darker, the menu words' contrast checked on every frame), no glow, no text, no flash frames.
4. ENCODE and REPLACE the film files MENUFILM1 wired (same names, same sizes caps: webm <= 8 MB, mp4 <= 8 MB, ogv <= 12 MB),
   so the FILM background mode plays the reel on the page and in the .exe; no wiring change. Page version + changelog line
   ("Menu film: the hits, slow motion on the knockouts").

## Feedback loops
None: a menu background.

## VISUAL GATE
Before: docs/menufilm1/sheet_film.jpg (mostly movement). After: a contact sheet of every clip's contact frame, a sheet of
each slow-motion KO (every 3rd frame through the contact), the reel itself, 10 s captures of the page and game menus with it
running (hidden desktop, the MENUFILM1 pattern). Every landed glove / shin is SEEN touching (memory S591: "a punch that lands
must be SEEN landing") - a shot whose contact does not read from the lens is cut, not kept. Open every still and the film
with the file tool.

## Not allowed
No stock footage, no generated art, no Ludo (our own art). No glow. No new take, no key edits, no code-bent pose. Nothing near or
over the menu words. Never `git add -A`, `reset --hard`, `checkout .`, `clean`, a bare stash. Godot jobs through
`python ops/Tools/godot_slot.py run --who menufilm2 -- ...`; windowed ONLY through `python tools/hidden_desktop.py run ...`,
one windowed Godot at a time, never `_console.exe`, `--audio-driver Dummy`; `ops\Tools\pc_watchdog.ps1 -Once` before each
batch (RED = wait). Nothing opens on the owner's screens. Not at the same time as another worker filming the fight screen
(FENCE2): Claude launches this after FENCE2 lands. No `tools/export.sh`.

## Work
The worktree Claude names in your launch prompt (full, seeded). Run one headless Godot import before any render. Commit by
explicit paths, push the branch, never merge. Raw frames in one folder, deleted once encoded.

## Contract
- OWNS: tools/menufilm2_film.gd, assets/video/menufilm1.ogv, proto/mmaduel/web/img/menufilm1.webm,
  proto/mmaduel/web/img/menufilm1.mp4, proto/mmaduel/web/version.mjs, docs/MENUFILM2_RESULT.md, docs/menufilm2/
- RED_TEST: none (look); proto/mmaduel/web/check_web.mjs and tests/mmaduel_screen_test.gd stay green
- REGRESSION: `node proto/mmaduel/web/check_web.mjs`, `tests/mmaduel_screen_test.gd`
- VISUAL: docs/menufilm2/sheet_contacts.jpg, docs/menufilm2/sheet_ko_*.jpg, docs/menufilm2/menu_web.mp4,
  docs/menufilm2/menu_game.mp4 (opened)

## Result
docs/MENUFILM2_RESULT.md opening with ONE plain line for the owner; the shots picked (bout, turn, card, damage), the reel's
order and length, sizes, the sheets, `RESULT:` lines. Last line `MENUFILM2 DONE`.

## Prior research
docs/MENUFILM1_RESULT.md (whole: lens, light, loop, grade, encode, the Edge decode defect), docs/menufilm1/encode.sh,
J51_FIGHT_CAMERA_CRAFT.md (broadcast replay craft: the close lens, the slow replay of the big shot), memory S591 (a landed
punch is seen landing), S600 (no sliding: cut a take that slides), Week 5 numbers in CLAUDE.md (a 1.5 s close-up on the big shot).

## What would a human do?
A trailer editor cuts the best shots of the night - each one a couple of seconds, cut on the punch - and slows the knockout
down, the way every fight game's attract mode and every broadcast's highlight package does.

## Prefab check
None needed: our own men and takes, our film tool, ffmpeg (LGPL).
