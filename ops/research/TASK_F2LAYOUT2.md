# TASK F2LAYOUT2 - the new fight's screen in the .exe, in the new layout (S622)

Kind: screen build (Godot, scripts/ui/fight2). No rule, card or number changes. The page of F2LAYOUT1 is the SPEC.
Model: claude-opus-5-5. Discipline: Godot UI, game HUD.
Seat: one Claude console worker, worktree E:\FightCamp\wt\f2layout1, branch f2layout2 (cut from main). Commit by pathspec after
each numbered step, push the branch, never merge, never touch E:\FightCamp\Lean or main.

## Why (the owner, 13 Dec, word for word)
"whole thing needs redisgn the fight scene needs to be a lot bigger and the other panels reorganised"; on the layout drawn for
him: "build it but some things may need rearranging ,try to overlap anything and th fight is clear" (read as: NOTHING OVERLAPS and
the fight - the two men - stays CLEAR); on the holo: "the holo with head,body,legs is gone for good ?" ... "Yes, bring it back".
The web page has it since TEST 3.6. The product is the .exe: it must look and say the same.

## Read first
- docs/F2LAYOUT1_RESULT.md and docs/fight2/TEST36_S622.md: what moved where, and every new word.
- docs/f2layout1/*_new.jpg (file tool): the page at 20 moments. These are your targets, moment for moment.
- proto/mmaduel/fight2/web/hud.mjs, layout.css, app.mjs, scene.mjs (the tables CLEAR and MEN at its top): the spec in code.
- scripts/ui/fight2/ (F2Hud*.gd, F2Kit.gd, F2Ring.gd, F2Play.gd, F2Show.gd ...), scenes/fight2/Fight2.tscn,
  docs/FIGHT2PORT3B_RESULT.md and docs/FIGHT2PORT3C_RESULT.md (how the screen and the 3D men are built),
  tests/fight2_screen_test.gd, tools/fight2_stills.gd, tools/fight2_film.gd.
- The holo in Godot: scripts/ui/fight4/ (holo_part.gdshader and whoever uses it; assets/ui/body/holo_m.png and its masks) - OUR
  holo, the bought muscle figure, a lit part tinted, no glow. Reuse it; never draw a figure from shapes.
- ops/research/GDSCRIPT_TRAPS.md before writing GDScript.

## Build (scripts/ui/fight2, scenes/fight2 only)
1. THE FIGHT IS THE SCREEN. The 3D cage fills the whole 1920 x 1080 window behind everything; the camera frames the two men
   as large as the page shows them (standing about 620 px tall; on the ground both men whole and large), in every place.
   Every panel moves to where the page has it: one slim plate per man in his top corner, OUR HOLO beside it (head = this turn's
   damage toward the knockdown with nine blocks, amber, red at 7+; body = Winded; legs = Dead Leg; the three lines of words),
   the three lines top centre (round and place; six turn marks and what the bell does; damage, time on top, who leads), the
   Lock as one row under them only when it can matter, the last three log lines low left with WHOLE LOG, this turn's tiles low
   right, the buttons low right, the hand as a low row with the card pointed at standing up, his attack as the question and
   two or three large choices low over the hand, each answer with its price, its chance and what it leaves you.
   The same words as the page (docs/F2LAYOUT1_RESULT.md "Words that changed"); the same stripes for what the pointed card takes.
2. NOTHING OVERLAPS, and no control covers either man (head to feet, as the camera shows them) at 1920 x 1080. Extend
   tools/fight2_stills.gd (it prints BOUNDS) so that for every still it also prints OVERLAPS = pairs of visible controls whose
   rectangles intersect + controls intersecting a man's screen rectangle (project his bones' box through the camera), and ends
   `FIGHT2 STILLS bounds=<n> overlaps=<n>`. Red first: run it on main and keep the line.
3. STILLS on the never-shown desktop at the same 20 moments as docs/f2layout1 (same fighters, seeds and picks where the tool
   allows), into docs/f2layout2/game_<name>.png, each opened by you beside the page's `_new` still. Then two films of whole
   bouts (tools/fight2_film.gd, one standing bout, one that goes to the ground) and a contact sheet of each, opened.
4. tests/fight2_screen_test.gd stays green (extend it for the new nodes: the holo's lit parts, the knockdown blocks, the turn
   marks, an answer's "leaves you" line); tests/fight2_beats_test.gd, fight2_view_match_test.gd, fight2_rules_test.gd,
   palette_guard_test.gd unchanged.

## Not allowed
No change under scripts/rules, scripts/fight3d, proto/, assets/data, or any rule. No new correction layer in scripts/fight3d
(METHOD FIGHTPLAYER2): the camera and the HUD only. No new art, no glow, no default Godot tooltip. No script over 499 lines.
Godot only through `python ops/Tools/godot_slot.py run --who f2layout2 -- <godot> ...` with the plain Godot_v4.7.2-stable_win64.exe
(never the console build: it opens a terminal window); windowed only through `python tools/hidden_desktop.py run ...`, one
windowed Godot at a time; `ops\Tools\pc_watchdog.ps1 -Once` before each heavy job. Nothing opens on the monitors: images and
films with the file tool only. Never `git add -A`.

## Contract
- OWNS: scripts/ui/fight2/, scenes/fight2/, tools/fight2_stills.gd, tests/fight2_screen_test.gd, docs/f2layout2/, docs/F2LAYOUT2_RESULT.md
- RED_TEST: tests/fight2_screen_test.gd (new checks fail on main), and the OVERLAPS line of tools/fight2_stills.gd on main
- REGRESSION: tests/fight2_beats_test.gd, tests/fight2_view_match_test.gd, tests/fight2_rules_test.gd, tests/palette_guard_test.gd,
  tests/file_limits_test.gd (one known red line: scripts/freeplay/FreeBoxer.gd)
- VISUAL: the stills and films of step 3, opened by the worker, by Claude at collect, then the owner in the .exe

## VISUAL GATE
Red first: the overlaps line on main's screen. Stills from the game's own camera at 1920 x 1080 on the hidden desktop at all 20
moments, both men head to feet in each, opened before the step closes; two whole-bout films. The owner closes it in the .exe.

## Result
docs/F2LAYOUT2_RESULT.md: what moved where, the stills lines (main, then yours), the tests' lines, where the game still differs
from the page and why. RESULT lines for each test. Last line `F2LAYOUT2 DONE`.

## Prior research
docs/F2LAYOUT1_RESULT.md, docs/fight2/LEAGUE_S622.md and LEAGUE2_S622.md (what players asked the screen to say),
docs/FIGHT2PORT3B_RESULT.md, FIGHT2PORT3C_RESULT.md. Memory: the holo is his (S597), no glow (S597), a decision screen is a
scene (S544), designed tooltips (S596), BOUNDS at 1080 (S544).

## What would a human do?
Port the approved page in spirit: same places, same words, then look at every state beside the page's still.

## Prefab check
None: our own screen kit (F2Kit), our holo shader, our stills and film tools.
