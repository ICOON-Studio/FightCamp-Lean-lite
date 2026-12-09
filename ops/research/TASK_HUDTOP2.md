# TASK HUDTOP2 - the attributes leave the fight screen and go into a fighter profile card (S609)

Kind: page + game UI. Model: Opus 5.5, high. Discipline: game HUD / UI. Seat: console worker, MAIN checkout (commit by pathspec).

## Why (the owner, S609, word for word, with a crop of the top panel's attribute meters and status tags)
"there is no need for these to be shown on the fight screen these should be inside the players profile card"
Read: the eight attribute meters (POWER SPEED ACCURACY DEFENSE / CARDIO WRESTLING GRAPPLING COMPOSURE) that HUDTOP1 (S609,
docs/HUDTOP1_RESULT.md) put in the top panels are fixed numbers - they do not need fight-screen room. The STATUS TAGS (RATTLED,
WINDED, LIMPING, GASSED, CAGE) change during the bout and stay on the fight screen (Claude's call, said to him; he may move them too).

## Do (page first: proto/mmaduel/web hud.mjs + its CSS; then the game: scripts/ui/mmaduel/PCHud.gd and its helpers)
1. Remove the attribute meters from both top panels. Use the freed room so the panel reads cleaner (health / breath / resources /
   style meter / traits / statuses) - no new clutter, nothing moved onto or near the fighters, panel boxes may shrink.
2. A FIGHTER PROFILE CARD for each fighter: it opens on a click (and our own hover hint "his card") on that fighter's holo portrait
   or name in the top panel, and closes on a click outside / ESC / a close mark. It is a decision-screen-quality card (memory rules:
   a picture of the fighter - his rendered portrait or our holo, never generated art; plain words; little text, numbers first):
   name, art / style, record if the page has one, the 8 attributes as pip meters WITH the number beside each (e.g. POWER 4/5) and a
   one-line hover of what each does (the existing words.mjs / PCTips texts), the two trait chips, his style meter (Chop, Combo
   chain, Control, Submission threat) with what it does, his signature / kit cards if the rules give him any (TEST 1.7 kit).
   Both corners: yours and his (his shows the same - the attributes are public).
3. It must not pause or hide the turn controls in a way that loses input: opening it during your turn keeps the strip; closing
   returns exactly where you were. Works in the Gauntlet too.
4. Version bump + one plain changelog line; PCText regenerated (node proto/mmaduel/engine/dump/gen_pc_text.mjs).

## Feedback loops
None: a look change; no rule, number or bot touched (check_web logs equal to runMatch).

## VISUAL GATE
Page and game, 1920x1080, opened with the file tool (nothing on his monitors; game on the hidden desktop): the fight screen without
the meters (both corners), the profile card open for you and for him, a hover on one attribute in the card. Nothing cut by the screen
edges, no glow, nothing near the fighters, little text. Before / after pair on the review page
(`python ops/Tools/review_add.py --stage S609 --rating "worker check" --title "Profile card" <file>`).

## Not allowed
No rule / card / number change. No generated art, no Ludo, no glow. Do not touch the fighters' frames, the hand / strip / answer
panels, Fight4Life*. Never git add -A, reset --hard, checkout ., clean or a bare stash. Godot headless for tests (--audio-driver
Dummy, the plain win64 exe), windowed only on the hidden desktop, the watchdog before each Godot job, jobs through godot_slot.py.

## Contract
- OWNS: proto/mmaduel/web/hud.mjs, proto/mmaduel/web/profile.mjs (new), proto/mmaduel/web/mmaduel.css, proto/mmaduel/web/version.mjs,
  scripts/ui/mmaduel/PCHud.gd, scripts/ui/mmaduel/PCProfile.gd (new), scripts/ui/mmaduel/PCMeters.gd, scripts/ui/mmaduel/PCText.gd,
  tests/mmaduel_hudtop_checks.gd, tests/mmaduel_screen_test.gd, docs/HUDTOP2_RESULT.md, docs/hudtop2/
- RED_TEST: tests/mmaduel_hudtop_checks.gd - no attribute meters in the fight panels; a click on the holo opens a card listing all 8
  attributes with numbers; red on main
- REGRESSION: node proto/mmaduel/web/check_web.mjs (+ WEB_RULES=v16), tests mmaduel_screen_test, mmaduel_data_sync_test,
  golden_path_test
- VISUAL: docs/hudtop2/*_web.png, docs/hudtop2/*_godot.png (opened)

Every result line `RESULT: <check> -> <exact pass line>`. Last line `HUDTOP2 DONE`.

## Prior research
docs/HUDTOP1_RESULT.md (the panels as they are), memory: a decision screen is a scene (S544), our own tooltips (S596), no glow,
nothing near the fighters.

## What would a human do?
A HUD designer keeps only what changes during the fight on screen and puts the fixed sheet one click away, on a card you open
from the fighter's portrait.

## Prefab check
None: our own HUD.
