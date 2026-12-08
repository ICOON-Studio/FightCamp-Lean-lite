# HUDTOP1 result (S609) - the fighter panels at the top: no plate, meters, a cleaner layout

His words: "this part needs reqork , i cannot read the numbers in black background, remove the background(opaque) and use meters
and improved layout" (screenshot docs/hudtop1/owner_screenshot_s609.png).

## What changed (page v0.609.3 and the game, the same layout)
- NO PLATE: the black slanted plate behind each panel is gone. Type is light with a thin dark outline and a soft dark drop under
  it (no glow). Behind it only a see-through shade, darkest at the outer top corner (62%), fading to nothing toward the middle
  and toward the bottom, so it never shows as a block (page: `.pan::before` side gradient under a top-down mask; game:
  `PCMeters.shade`, a 128x32 image with the same fall-off).
- METERS: the eight attributes (power, speed, accuracy, defense, cardio, wrestling, grappling, composure) are short pip meters in
  two rows of four, label over pips; the length is the most any fighter has (read from the data, 5 now). The exact number is in
  our own hover panel: "POWER  4 / 5" + what it does (tip key `stat:<KEY>:<v>:<max>`, page turnui.mjs tipFor, game PCTips).
- LAYOUT: (a) holo + name + YOU / CPU with his colour under the name; (b) HEAD / BODY / LEGS one bar a row (value 26 px, /max
  17 px), BREATH the biggest bar and number (32 px), the status marks kept; (c) the five threshold statuses (dim until on, lit
  red when on), the attribute meters, FATIGUE / READ / MOMENTUM label over pips; (d) the style meter (see-through now), the two
  trait chips, the Guard and the short-lived statuses (FOCUS, COMBO, OFF BALANCE...) at the far end of the row under.
- MIRROR: the red corner is the mirror of the blue - columns swapped, bars and attribute pips fill from the outside edge.
- Bars still tween; the game's bars now tween too (0.35 s from the last picture) and pulse once when they cross a band.
- No rule, card, number or bot touched. Panel boxes unchanged (720 x 132 / 162), so EDIT HUD layouts still fit.

## Evidence
- Page stills 1920x1080 (headless Edge, docs/hudtop1/shots_hudtop1.py): A long range, B ground, C rattled + winded, D low
  breath, E the hover on POWER - each checked: nothing cut by the frame, no digit labels in the attribute row, every number
  in the panels >= 18 px. Before: A_long_range_before_web.png.
- Game stills on the hidden desktop (docs/hudtop1/stills_hudtop1.gd): the same five states, "bad": [] "over": [] each, no label
  past a panel. Before: A_long_range_before_godot.png (the RULEFIX1 still of the old plate).
- Before / after pairs, 2x crops of each corner: PAIR_web_you.png, PAIR_web_him.png, PAIR_godot_you.png, PAIR_godot_him.png.
- Numbers on light ground (B_ground_godot.png, the grey mat): readable through the outline; the shade fades out with no edge.

## Tests
- tests/mmaduel_hudtop_checks.gd (from tests/mmaduel_screen_test.gd, on a TEST 1.5 bout): no opaque plate, the shade fades to
  0 at the bottom and the inner edge, eight attribute meters with no digit labels, the four bar values >= 18 px and outlined,
  nothing outside the panel box, the red corner mirrored, the meter's hover gives its number. Red on main by construction: main's
  panel has the opaque Polygon2D plate, no "shade" and no attr_* meters (not run on a main checkout - the shared checkout cannot
  be switched).
- RESULT lines: see the end of the worker's report.

## Files
proto/mmaduel/web/hud.mjs, mmaduel.css (HUDTOP1 block at the end), version.mjs (0.609.3), turnui.mjs (one line: the stat tip),
scripts/ui/mmaduel/PCHud.gd, PCMeters.gd (new, the pieces), PCTips.gd (the stat tip), PCText.gd (regenerated),
tests/mmaduel_hudtop_checks.gd (new), tests/mmaduel_screen_test.gd (one call), docs/hudtop1/.
