# TASK MMAPORT3 - Puncher's Chance in the game: the web fight page ported 1:1 into our Godot HUD, its layout editable (S607)

Status: DONE (S607, collected; S610 marked it so the visual-gate check stops listing a finished brief)

Kind: port (GDScript rules catch-up + one game screen + tests + stills). Model: Opus 5.5, high.
Discipline: deterministic port, Godot UI (Control nodes, our own theme), game feel. Seat: console worker (PC).
Read first, whole: `ops/research/WORKER_S566.md`, `ops/research/GDSCRIPT_TRAPS.md`, `docs/MMAPORT1_RESULT.md`,
`docs/MMAPORT2_RESULT.md`, `docs/MMAWEB1_RESULT.md`, `docs/READCARD1_RESULT.md` (the v14 rules), `docs/V15MIX1_RESULT.md` (v15).

Work in a NEW worktree `E:/FightCamp/wt/mmaport3`, branch `mmaport3`, cut from origin/main (v15 merged, page v0.607.1).
Seed it first (`ops\Tools\seed_godot_cache.ps1 -Worktree E:\FightCamp\wt\mmaport3`). Every Godot run through
`python E:/FightCamp/Lean/ops/Tools/godot_slot.py run --who MMAPORT3 -- <godot> --headless --audio-driver Dummy --path . --script res://tests/<t>.gd`.
Headless only, never `_console.exe`; windowed only on the hidden desktop (`python tools/hidden_desktop.py run ...`). The watchdog
before every batch (RED = wait 5 min). At most 2 node processes. Never a whole-project `--export-pack` in the worktree (MMAPORT1).
Nothing opens on the owner's monitors: open stills with the file tool only.

## Why (the owner, S607, verbatim)
He played http://127.0.0.1:8797/mmaduel/web/mmaduel.html: "it plays nice , can you make our hud editable so i can drag,move,rezise
things etc . Can you port the html to our existing hud ?" Then: "also cut the 4th place in the stripe" (done: engine/rulings.json,
slots 3), "add a hint button to reveal suggestions instead of writing it on the cards" (done on the page), "add option to select
versions that are not retired" (done: LIVE 1.4 / TEST 1.5). The page is the spec now (v0.607.1): its structure, words, numbers,
tooltips and behaviour. The game is a Godot .exe; the page was the prototype (memory: feedback_html_is_prototype).
Name: everything he sees says PUNCHER'S CHANCE (never "MMA Duel" / "Ring Switches"); internal ids keep MD / mmaduel.

## Do - phase A: the rules catch up (no screen until A is green)
1. MDRules / MD* (`scripts/rules/mmaduel/`) cover v13 today. Port, flag-gated exactly like the JS, line for line:
   - v14 (READCARD1): the Study Him card (effect STUDY), readEarnLand / readEarnFeint / readEarnStop / readEarnRound, reads0,
     readsPerRound, readStakes 3 - `proto/mmaduel/engine/v14/` + the hooks in `v12/*.mjs` they switch on.
   - v15 (V15MIX1): the Guard pool (`v15g/guard.mjs`: GUARD_SET / GUARD_SOAK, guardPool / guardPerHit / guardCtrl) and the four
     style meters (`v15s/sig.mjs`: METER / METER_PAY, sigStyle from the fighters' signatures, traits).
   - The owner's rulings: `proto/mmaduel/engine/rulings.json` applied on top of any loaded ruleset (web: loader.mjs applyRulings).
2. Game data: copy rules_v14.json, content_v14.json, rules_v15.json, content_v15.json, rulings.json to `assets/data/mmaduel_*`.
   A test checks each copy is byte-equal (CRLF ignored) to its proto/ source, so a later rules round cannot leave the game behind.
3. Fixtures: extend `proto/mmaduel/engine/dump/` with `v14` and `v15` sets (rules and bots, both with the rulings applied) and
   make `tests/mmaduel_rules_match_test.gd` + `tests/mmaduel_bots_match_test.gd` play them: 0 failures, the v12 / v13 sets
   byte-identical. Print lines keep their form.

## Do - phase B: the screen (the page, 1:1, in our HUD)
4. A new screen `scenes/mmaduel/PunchersChance.tscn` + `scripts/ui/mmaduel/*.gd` (each file < 500 lines; one controller that
   asks MDRules the engine's own questions in the engine's order: commit -> read -> react -> discard, like play.mjs). Port each
   web module to its own GDScript file: hud.mjs (the two top panels: stats, HEAD/BODY/LEGS bars with threshold marks, BREATH,
   FATIGUE, READ, MOMENTUM, statuses, the v15 meter + traits row), the round box, the position badge (position, range, YOU
   REACH, submission, cage), flog.mjs (the log that stays), the turn line, turnui.mjs (left panel: the target list, the PICK A
   CARD list, the card's alternatives, YOUR HAND, the answer panel with fits / stops / sure stop / Guard; right panel: GO / PASS,
   points and slots left, breath now -> after, TAKE IT / GO ON, YOUR CARDS, HINT, SPEED), board.mjs (two rows of 3 places, the ?
   cells with ATTACK / NO ATTACK, CLICK: READ, stamps, odds), screens.mjs (pick screen with RULES LIVE 1.4 / TEST 1.5 and the end
   screen), gauntlet.mjs (THE GAUNTLET), help.mjs (HOW TO PLAY, opens itself the first time), fx.mjs (ribbons, floating numbers).
   Every tooltip of the page, word for word (words.mjs, tipFor), through OUR styled hover panel (reuse `Fight4Tip.attach`):
   never Godot's default tooltip (memory: feedback_tooltips_designed). No glow anywhere (owner S597).
5. "Our existing hud": build it from the Fight4 HUD's parts and look - its theme, fonts (Bebas / Barlow, already in assets),
   card faces (`Fight4CardFace` / `Fight4CardArt` where a card has art), `Fight4Tip`, the sounds of `Fight4Sound`. The stage
   between the panels: port stage.mjs (the 2D fighters, positions, ranges, click his head / body / legs, the floor, yourself) as
   a Control that draws them; if one of our existing Fight4 ring views can show every MMA position the page shows (standing
   ranges, clinch, the 7 ground positions, knockdown), use it instead and say which in the result.
6. THE EDITABLE HUD (his first ask): the nine pieces the page's editor moves (`proto/mmaduel/web/hudedit.mjs` PIECES: your panel,
   round box, his panel, position, fight log, turn line, choices panel, the strip, go panel) are placed from
   `assets/data/fight_hud_layout.json` (the same format as the page's `hud_layout.json`: 1920x1080 frame coordinates, x y w h,
   s = scale, hidden; a copy kept equal to proto/mmaduel/web/hud_layout.json by the same byte test). In the game: an EDIT HUD
   button (bottom right) and the E key do what the page does - drag to move, the 8 handles resize, the wheel or + / - scales,
   H hides / shows, arrows nudge (Shift 10), snap to 4 px (Alt = free), RESET THIS / RESET ALL, DONE. Saved at once to
   `user://hud_layout.json` (read first when it exists); a COPY button puts the JSON on the clipboard.
7. Opponent: `MDBot.new("LOOKAHEAD", seed, {})` on the chosen ruleset with the rulings. The HINT uses the bots' own value, as the
   page does (options.mjs forTarget / bestFor; answers: the page's score in turnui answerPanel).
8. Entry: a first item on the title screen, "PUNCHER'S CHANCE", subtitle "the card fight, as on the web page" (TitleScreen.gd,
   one line). Fight night is NOT switched to it in this task (his call after he plays).

## Tests
- `tests/mmaduel_screen_test.gd` (new, headless, the golden path): opens the screen on a fixed seed, plays a whole bout through
  the controller with scripted choices (pick a target, PICK A CARD, GO, a Read, an answer, TAKE IT, a discard), with HINT off and
  on, and checks: the bout ends; the log equals MDRules run on the same choices; the strip has 3 places; every piece named in
  PIECES exists and takes a layout from a test JSON (moved, scaled, hidden) and RESET puts it back. Print
  `MMADUEL SCREEN: <checks> checks, <failures> failures`.
- `tests/mmaduel_data_sync_test.gd`: the assets/data copies == proto sources (rules, content, rulings, hud layout).
- Add both to TESTS in tools/run_tests.sh. Regression: mmaduel_rules_match_test, mmaduel_bots_match_test, mmaduel_rules_test,
  fight4_rules_match_test, file_limits_test; `node proto/mmaduel/web/check_web.mjs` unchanged.

## Stills (VISUAL gate)
On the hidden desktop at 1920x1080, side by side with the page at the same moment (the page's shots: `proto/mmaduel/web/shots.py`):
pick screen; your turn (target list); PICK A CARD; a card placed + HINT on; his turn with the ? strip; after a Read with the
answers; the Guard on TEST 1.5; EDIT HUD with one piece moved and one scaled; HOW TO PLAY; the end screen. Open every still
yourself; check no piece is cut by the 1080 bottom and nothing sits on the fighters (memory: nothing near the fighters). Save to
`docs/mmaport3/` as `<n>_<what>_godot.png` + `<n>_<what>_web.png`.

## Feedback loops
None in the rules (a port). The layout loop: the page and the game read one layout file each, kept equal by a test; an edit
saved in the game goes to user:// only, so the test cannot flap on it.

## Not allowed
No change to proto/mmaduel/engine/ outside dump/, to scripts/rules/fight4/, or to the Fight4 screen's behaviour (reuse its parts,
do not edit what Fight4.tscn shows). No rule the page does not have. Never `git add -A`. No questions in the tab: decide, write it
in the result. Nothing opens on the owner's monitors.

## Contract
- OWNS: scripts/rules/mmaduel/, scripts/ui/mmaduel/, scenes/mmaduel/, assets/data/mmaduel_rules_v14.json,
  assets/data/mmaduel_content_v14.json, assets/data/mmaduel_rules_v15.json, assets/data/mmaduel_content_v15.json,
  assets/data/mmaduel_rulings.json, assets/data/fight_hud_layout.json, tests/mmaduel_screen_test.gd,
  tests/mmaduel_data_sync_test.gd, tests/mmaduel_rules_match_test.gd, tests/mmaduel_bots_match_test.gd, tests/fixtures/mmaduel/,
  proto/mmaduel/engine/dump/, scripts/ui/TitleScreen.gd (one item line), tools/run_tests.sh (the TESTS line only),
  docs/MMAPORT3_RESULT.md, docs/mmaport3/
- RED_TEST: tests/mmaduel_screen_test.gd (does not exist on main)
- REGRESSION: mmaduel_rules_match_test (v12 + v13 + all3_spec 0 failures), mmaduel_bots_match_test 0 failures, mmaduel_rules_test,
  fight4_rules_match_test, file_limits_test PASS; node proto/mmaduel/web/check_web.mjs PASS
- VISUAL: docs/mmaport3/*_godot.png beside *_web.png, opened by the worker, then by Claude; the owner's play closes it

## Result
`docs/MMAPORT3_RESULT.md`: phase A (keys ported, match numbers per set), phase B (file list with line counts, what each web module
became, what was reused from Fight4, the stage choice), the edit mode, the stills table, every place the game differs from the
page and why, the LOOKAHEAD time per decision on this PC. RESULT lines:
- `RESULT: tests/mmaduel_rules_match_test.gd -> <exact line>`
- `RESULT: tests/mmaduel_bots_match_test.gd -> <exact line>`
- `RESULT: tests/mmaduel_screen_test.gd -> <exact line>`
- `RESULT: tests/mmaduel_data_sync_test.gd -> <exact line>`
Commit by explicit paths on `mmaport3`, push, last line `MMAPORT3 DONE`.

## Prior research
MMAPORT1 / MMAPORT2 results (the port pattern, JS v GDScript traps, LOOKAHEAD 20 ms median), MMAWEB1 (the page), READCARD1 (v14),
V15MIX1 (v15), GODOTFIGHT1A/B (Fight4's screen in Godot), HUDQ1 (the click board), memory: tooltips designed, no glow, nothing near
the fighters, a decision screen shows what changed.

## What would a human do?
Make the game's screen the page he liked, piece for piece, on the same rules data, and let him move the parts himself instead of
asking him where each one goes.

## Prefab check
Godot has no drag-resize HUD editor built in for a running game (the editor's own canvas is not shipped); the page's editor is
~200 lines - port it. Rules and bots are ours.

## Addendum (S607, after launch)
Page v0.607.2 added the ground seen from above (owner comment C587: "we already have the camera transition effect, why you do not
use it for top-down or isometric view"): `proto/mmaduel/web/stage_mat.mjs` + the camera tilt in stage.mjs / mmaduel.css (origin/main
098749724). Fetch it before phase B and port it with the stage: on the ground the camera tilts up onto the mat, the six positions
drawn from above (`mat_check.html` shows all twelve), and back down when they stand.

## Addendum 2 (S607): page v0.607.4 fixed options.mjs planOptions (a later card offered only if a still-running projection can play it: the engine accepts any card after a possible KO). Port the same filter.
