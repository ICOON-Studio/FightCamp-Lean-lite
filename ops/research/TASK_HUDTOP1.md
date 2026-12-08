# TASK HUDTOP1 - the fighter panels at the top of the fight: readable, meters, a cleaner layout (S609)

Kind: page + game UI (look). Model: Opus 5.5, high. Discipline: game HUD / UI art direction (fighting-game and card-battler HUDs).
Seat: console worker on the PC, in the MAIN checkout E:/FightCamp/Lean (commit by pathspec; others work in the same checkout).

## Why (the owner, S609, word for word, with his screenshot of the RANGE KICKBOXER panel)
"this part needs reqork , i cannot read the numbers in black background, remove the background(opaque) and use meters and
improved layout"
What he means, read from his screenshot: the two fighter panels at the top of the fight screen (name, the attribute line POWER 4
SPEED 4 ACCURACY 3 ... , HEAD / BODY / LEGS bars, BREATH, FATIGUE, READ, MOMENTUM, the style meter CHOP / COMBO CHAIN / CONTROL ...
and the two trait chips). The attribute numbers are dark on a dark slanted plate and cannot be read; the plate is an opaque block;
numbers are shown as digits where a meter would read at a glance.

## Do (page first: proto/mmaduel/web hud.mjs + its CSS; then the same in the game: scripts/ui/mmaduel/PCHud.gd and what it uses)
1. NO OPAQUE PLATE: remove the dark opaque slanted background behind each panel. Readability comes from the type itself (light
   text with a thin dark outline / soft shadow, NOT a glow - his rule "no glow anywhere") and, where the arena behind is busy, at most
   a light see-through gradient that fades out (not a block). Check on the real arena background, both corners, and on the ground
   view (top-down mat) too.
2. METERS, NOT DIGITS, for the seven attributes (Power, Speed, Accuracy, Defense, Cardio, Wrestling, Grappling, Composure): a short
   pip meter each (filled pips out of the max, the max read from the data, e.g. 5), its short label above or beside it; the exact
   number in the hover tooltip (our own styled hover panel, never Godot's default tooltip - memory rule). Laid out as a compact grid
   (2 rows of 4), not one long run-on line.
3. IMPROVED LAYOUT: clear grouping and hierarchy - (a) name + portrait; (b) BODY: head / body / legs as health bars with the number
   large enough to read at 1080p; (c) RESOURCES: breath (the biggest, it decides turns), fatigue, read pips, momentum; (d) the style
   meter (CHOP / COMBO CHAIN / CONTROL / SUBMISSION THREAT) and the two trait chips; (e) the status tags (RATTLED, WINDED, LIMPING,
   GASSED, CAGE) only lit when active, dim otherwise. Mirror the red corner exactly. Every bar keeps its animated tween + band pulse
   (memory: animated meters). Nothing moves onto or near the fighters (his rule); the panels keep within their top corners.
4. Every number that remains is readable: at least 18 px for bar values at 1920x1080, contrast 4.5:1 against whatever is behind.
5. Bump the page version + one plain changelog line; PCText regenerated (node proto/mmaduel/engine/dump/gen_pc_text.mjs).

## Feedback loops
None: a look change; no rule, number or bot is touched (check_web logs equal to runMatch proves it).

## VISUAL GATE
Before / after stills, page and game, 1920x1080, opened with the file tool (nothing on his monitors; the game only on the hidden
desktop): standing at long range (both panels), on the ground (top-down), a fighter RATTLED + WINDED, low breath, the hover tooltip
on an attribute meter. Also one 2x crop of each corner panel. Check: every number readable, no opaque plate, no glow, nothing cut by
the screen edges, nothing over the fighters, the red corner mirrored. Put the before / after pair on the review page
(`python ops/Tools/review_add.py --stage S609 --rating "worker check" --title "Fighter panels: before / after" <file>`).

## Not allowed
No rule / card / number change. No generated art, no Ludo, no glow. Do not touch the fighters' frames (MMAGEAR1C is re-rendering
them in wt/combo1), Fight4Life*, the hand / strip / answer panels (RULEFIX1 / DEADTURN2 just landed there). Never git add -A, never a
bare stash / reset --hard / checkout . / clean. Godot headless for tests (--audio-driver Dummy, the plain win64 exe), windowed only
on the hidden desktop (python tools/hidden_desktop.py run ...), the watchdog before each Godot job.

## Contract
- OWNS: proto/mmaduel/web/hud.mjs, proto/mmaduel/web/mmaduel.css (or the CSS file the HUD uses), proto/mmaduel/web/version.mjs,
  scripts/ui/mmaduel/PCHud.gd (+ a new helper script if the 500-line rule needs it), scripts/ui/mmaduel/PCText.gd (regenerated),
  tests/mmaduel_screen_test.gd (+ a helper check file), docs/HUDTOP1_RESULT.md, docs/hudtop1/
- RED_TEST: a new check in tests/mmaduel_screen_test.gd (or its helper): the attribute row is meters (no plain digit labels), no opaque
  panel background (the panel's style box alpha 0 or a fading gradient), value text >= 18 px - red on main
- REGRESSION: node proto/mmaduel/web/check_web.mjs (+ WEB_RULES=v16), check_ff1 (in check_web), tests mmaduel_screen_test,
  mmaduel_data_sync_test, golden_path_test
- VISUAL: docs/hudtop1/*_web.png, docs/hudtop1/*_godot.png (opened)

Every result line `RESULT: <check> -> <exact pass line>`. Last line `HUDTOP1 DONE`.

## Prior research
`python ops/Tools/prior_research.py hud fighter panel stats meters readability`: M_HUD2_MARIA (menu look: hierarchy, panel weight),
research/topics/camera_broadcast.md (HUD); memory rules: no glow, animated meters, our own tooltips, nothing near the fighters,
little text + tooltip.

## What would a human do?
A HUD artist on a fighting game (UFC, Tekken, Street Fighter 6 corner HUDs) puts light outlined type straight over the arena, turns
stats into short meters, groups by what the player decides on (health, breath), and keeps the exact numbers for the hover.

## Prefab check
None needed: our own HUD (DOM + Godot Controls).
