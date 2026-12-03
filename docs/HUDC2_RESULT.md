# HUDC2 - the .exe fight screen, look C round 2 (S597)

Brief: ops/research/TASK_HUDC2.md. His pick: look C "bold arcade" (Q-S294-373); "i wan tthe best hud version we have".
Stills from the game's own window: ops/previews/s597_hudc2/exe/ (local). Side-by-side sheets with the mock on the left are in
git at half size: docs/hudc2/exe_compare_a.webp, a945, b, c and lead.

## His marks and notes (done first)
| Mark / note | Now |
|---|---|
| 01 / 02 "move the pointer and line next to the body not inside", "same here not in his face" (critic 1: badge ON the chest, number covering the face) | ANSWERED. The HEAD and BODY badges now stand BESIDE the holo figure on the plate's side: the head badge is level with the head and the body badge is level with the chest. Nothing is drawn over the figure except the hurt part's glow. The test checks that each badge is clear of the figure and level with its part (`HOLO numbers_beside=2`, 64 checks, 0 off). |
| 06 the lead effect (critic 1: "lands in EMPTY AIR behind him", rays reach the crowd) | ANSWERED in both homes. The fist (about 90 px, white core, in the leader's colour) rises from behind the leader's head. It flies through the gap ABOVE the two heads with a short tapered trail (under 300 px) and lands ON the other man's head edge. The landing is a small shock ring with 7 short speed lines; the long rays are gone. It stays BEHIND the men (your S596 rule wins over the critic's "draw it in front"), and the path never crosses a man. The web version is in proto/twohands/fx.js (`chev`), with the same numbers, landing on the head on the fight page too. Stills: f_leadme / f_leadhe, web_leadme_150 / web_leadhe_330. |
| 03 gauges | Kept. The pips are now thicker (12 px), and lost pips show dark with a rim, so a drop reads from across the room (critic item 10). |
| 3 Dec "they seem to step outside" | ANSWERED. The men are smaller and stand IN the ring, like the web page: x1.248 instead of x1.51, lifted 155 px. I measured this against the web page's own stills (Silk's hair at y 333, his rear boot at y 815). The canvas floor shows behind them, and their feet stand well in front of its back edge. |
| 3 Dec Step in / Step back "not displayed well" | ANSWERED. Each is now a real green slanted button with a block arrow (the back arrow points back). The name is big and slanted ("STEP IN"), with "to Close · 1 stamina" small under it. When you cannot use it, it turns grey and says why. |

## The do list
1. **Replay words on the ring after an exchange** (mock b). Each man who landed gets three lines on HIS side of the ring: "IRON LANDS" small, "2 HITS" big in his colour, "-12 HEAD  -7 BODY" in white. A dark slab behind them fades toward the middle, so the words stay readable over the corner post. They slide in from his edge and never go over a fighter. The test checks every replay (`HUDC2 replays=60 replay_bad=0`: on the right side, clear of the men, inside the screen).
2. **The lead ribbon says what comes next**: "NEXT: YOU ATTACK" / "NEXT: IRON ATTACKS" after every exchange (`next_ok=81 next_bad=0`). In a watched bout it uses both men's names.
3. **Critic 1's list, item by item:**
   - 1, 2: his marks (above).
   - 3, italic arcade type: FOUND THE CAUSE. Every "slanted" word in the .exe stood upright because the FontVariation lean was on the wrong axis. Godot passes the transform's x-axis y to FreeType as the slant, and the old transform only tilted the baseline. Kit.LEAN_T now leans the glyphs about 12 degrees. The names, the ribbon, the big yellow buttons, the after-line, the tile results, the range tabs, the replay words and CRIT! now use a new "arcade" face: the game display family CARDFACE2 picked (Bebas Neue), bold and leaning.
   - 4, the replay banner: done (item 1 above).
   - 5, the crit: the confetti squares are gone. A white flash with a rim in the thrower's colour appears at the glove contact, behind the men. The ribbon says "YOUR CRIT" / "IRON'S CRIT" instead of CRITICAL, and the slab names the thrower: "YOU - CROSS -15 HEAD".
   - 6, the opponent's read: now one line under HIS PICKS, with "+N more (hover)". The rest is in a hover panel, and the dark box over the red post is gone (thicker outline instead).
   - 7, 8, 9, the slot pictures, the "IN SLOT" marker and the cut card footers: NOT DONE. These live in the card files (Fight4CardArt.gd / Fight4CardFace.gd), which CARDFACE2 owns.
   - 10, thicker pips: done.
   - 11, louder "what just happened": the narrator line is now 23 px white, and the "-N" slab on the plate is 1.5x bigger. It stays until the next exchange starts.
   - 12, the tile row fills its band: tiles grow up to 300 px wide.

## Tests (all through godot_slot, headless)
- tests/fight4_screen_test.gd: `FIGHT4_SCREEN failures=0 exchanges=16 rounds=2`. Its key lines:
  - `HUDC2 replays=60 replay_bad=0 next_ok=81 next_bad=0 step_buttons=63` (new check)
  - `HOLO hurt_lit=1 numbers_beside=2 chips_inside=1` (the check changed from "on the part" to "beside the part")
  - `TIPS builtin=0 overlap=0 outside=0 ring=0`
  - BOUNDS clean at 1080 and 945
- tests/fight4_ringside_test.gd: `failures=0 cases=9`
- tests/fight4_she_test.gd: `failures=0`
- tests/fight4_career_test.gd: `failures=0`
- Parse gate (--check-only) clean on every file I touched.
- Stills: tools/fight4_still.gd on the hidden desktop, 26 shots, 0 script errors, at 1920x1080 and his 945 window.
- Web: fight4.html and fx_demo.html in headless Edge, 0 page errors.

## Critic round 2 - NOT RUN (needs the main session)
The brief is written: docs/hudc2/critic2_brief.md (a copy is in ops/previews/s597_hudc2/exe/). It asks for MATCH, READABILITY, his
four marks and his two 3 Dec notes, and the list to 10/10. The review goes to docs/hudc2/exe_critic2_review.md.

I could not run it myself. Starting a nested `claude -p` from this worker was refused by the permission check, the same as for
HUDC1. ops/Tools/sdk_run.py also fails on this PC: its Python is missing `typing_extensions`
(`ModuleNotFoundError` inside pydantic_core). **MAIN SESSION: run the critic brief.** If MATCH comes back under 8, its list is
the next round.

My own check against the mock sheets:
- **Matches:** the plates, the hexagon, the ribbon (now italic), the range tabs, THROW, the tiles, the replay words, the
  CRIT! slab, and the leaning arcade type.
- **Differs on purpose:** the men are smaller than in the mock (his 3 Dec note wins), and the plate figure is his holo body, not the mock's shirt icon.
- **Still differs:** the card faces (CARDFACE2's area).

## For other workers / the main session
- **CARDFACE2**: `Kit.display_font()` still uses the old transform, `Transform2D(Vector2(1, 0), Vector2(-SLANT, 1), ...)`, so
  the card names stand upright. Use `Kit.LEAN_T` for the lean (one line). I did not edit your function.
- **FIGHTNET2**: the uncommitted `scripts/ui/fight4/Fight4WatchBar.gd:67` does not parse (`var want := ...` with an untyped
  `wm`). It breaks Fight4Watch.gd in the working tree, and with it every script that preloads it. Each test prints "SCRIPT
  ERROR: Parse Error ... want" plus compile errors, though the tests still pass. Writing `var want: bool = ...` fixes it.
- **Uncommitted, not mine:** `Fight4Holo.gd` has another worker's one-line pivot change ("IRON1: the swell poked 0.9 px over
  the top"). I left it alone.
- **Web page** (proto/twohands/fight4.html is not mine): `#arena .fx-c{display:none}` hides every centred effect on the fight
  page. That is why the new thrust uses its own `.fx-thw` wrapper. Also, fx titles sit at y 604 over the men's legs
  (`#arena .fx-title{top:604px}`, e.g. "YOUR LEAD" half behind Iron in web_leadme_150.png), which breaks the S562 rule.
- **MAIN SESSION: export the .exe** (`sh tools/export.sh`) so he can play round 2.

## Files
- **scripts/ui/fight4:**
  - Fight4Kit: RING_SCALE / RING_Y, LEAN_T, arcade_font, the big-button words.
  - Fight4Holo: the badges beside the figure.
  - Fight4Hud: arcade names and ribbon, the replay words, NEXT:, crit_word, the head/body split, a bigger took-slab.
  - Fight4Gauge: thicker pips.
  - Fight4Fx / Fight4FxLooks: the thrust and the crit burst.
  - Fight4Hand: the step buttons.
  - Fight4Bottom: calls the replay, the arcade after-line.
  - Fight4Tiles: the width and the arcade results.
  - Fight4Panels: the read on one line plus hover, and the narrator line size.
- **Tests:** tests/fight4_screen_test.gd (the HUDC2 checks) and tests/fight4_holo_check.gd (numbers_beside).
- **Web:** proto/twohands/fx.js (the `chev` look).
- **Docs:** docs/HUDC2_RESULT.md, docs/hudc2/.
- **Untouched:** no rules change (scripts/rules/fight4) and no card files.

HUDC2 DONE
