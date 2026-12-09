# HUDCLEAN1 result (S610) - the fight scene, not the menus

Branch `hudclean1` (cut from origin/main after REVIEWFIX2). Page v0.609.15 and the .exe (scripts/ui/mmaduel). No rule, bot or
number changed.

## The numbers

Share of the stage (the band between the top bar and the bottom panel, y 184-640, 1920x1080) covered by panels, sampled on a
20 px grid. Page: `docs/hudclean1/shots_hudclean1.py` (headless Edge). Game: `scripts/ui/mmaduel/PCStillsHC1.gd` (hidden
desktop, windowed 1920x1080). Before = main's page / main's game scripts, same seeds, same tool.

| moment | page before | page after | game before | game after |
|---|---|---|---|---|
| LONG | 20.7% | 2.6% | 20.7% | 2.7% |
| MID | 20.7% | 1.0% | 20.7% | 2.7% |
| CLOSE | 20.7% | 1.4% | 20.7% | 2.7% |
| the ground | 18.3% | 1.6% | 20.7% | 2.9% |
| a Guard up (meter on) | 21.8% | 3.3% | 21.8% | 4.6% |
| the LOG window open (asked for) | - | 42.6% | - | 54.5% |

Target was under 10%: met at every range and on the ground, page and game.

The men: drawn 10% bigger (one scale, x1.1 about their feet, +6 px) - the men's pictures, their click zones, the ground pictures
and the hit points move together, so IDLEFIX1's waiting take and the MMA pictures stay aligned. Height in px (you / him):
page before 334-336 / 320, after 365-374 / 340-354; game before 348-351 / 333, after 348-387 / 348-365. (Before = the guard
picture's fixed box; after = measured from the picture on screen, so it moves a little with the take.) The ring painting and
the crowd/ropes sit 60 px lower: the red top rope now runs just under the top bar (y ~185), above the men's heads (~220-245),
not across the top third behind the HUD.

Not met as written: "heads at about 40% of the screen height". With the feet on the bottom panel's top edge (y 640) a head at
y 432 makes the men ~200 px tall - smaller, against "bigger". I kept bigger; heads sit at ~21-23% of the screen.

## 1. The white rectangle and circle (the stray box)

Cause: the click zones' hover outline. The zones (his head circle, his body / legs boxes, your whole-man box) were placed once
from the GUARD picture's fixed box (clips.mjs FIG / PCText4 FIG), but the waiting take (IDLEFIX1) walks the men about, and the
Mid take is slid back by 0.308 m - so the box sat in the gap between the men and its hover drew a white box + white circle
there (main's still: `docs/hudclean1/hover_body_before_godot.png`, `zones_debug_before.png`).
Fix: the zones are measured from the pixels of the picture shown, picture by picture (page `stage_art.mjs menBoxes` +
`stage.mjs follow`; game `PCClean.men_boxes / live_boxes`, read by `PCStage`), so they sit ON his head / body / legs; the
hover is a soft gold tint on him (blue on you), no white box, no dashes. Stills: `zones_debug_after.png`,
`hover_body_after_godot.png`, `hover_self_after_godot.png`.

## Each panel's new home

| was | now |
|---|---|
| STANDING / range / reach box (520 x 130 over the ring) | one slim line under the top bar: position (+ who is on top on the ground) · range chips · ON THE CAGE n/3 and a submission n/3 only while on. Its hover: who is where, what you reach, what is off range, the place's own words |
| FIGHT LOG panel (400 x 300 over the ring) | a window: the LOG button (bottom-left of the ring, with the last line beside it, small) or L opens it; Esc, L, the close mark or a click outside shuts it; a new bout or the end shuts it |
| five grey status chips a side, always shown | only the ones that are on (RATTLED / WINDED / LIMPING / GASSED / ON THE CAGE) |
| trait chips under each panel ("+ Takes you down...", "- Plain hands") | the profile card (HUDTOP2) and the name's hover |
| GUARD pips in the panel row | a Guard meter beside the man whose Guard is up: GUARD n / 3, one block a point (draining hit by hit), "took 1 · Body Jab". Nothing when no Guard is up. The Guard card's hover shows the same meter |
| Guard Pass etc. with a generic hover | every ground / takedown / escape / stand-up card says it from its own fields: "On top in his open or closed guard -> half guard (a step toward mount)." works 50%, on your grappling v his, points, breath, then the place's own words |
| ANSWERS / NOT NOW names under the hand (no hover) | each name has its card's hover (page and game) |

Still on screen every turn (item 4): the reach line ("You are at MID. Work from here...") over the hand, the range chips, his ?
strip, your strip, the hand, the answer counter. Our own hover panel only (no default Godot tooltip), no glow, nothing cut by
1080 (`cut: []` page, `bad: []` game on every still).

## Files
- Page: `hudclean.mjs` (new), `hudclean.css` (new, linked from mmaduel.html), `stage.mjs`, `stage_art.mjs`, `play.mjs`,
  `turnui.mjs`, `hud.mjs`, `profile.mjs`, `arena.mjs`, `version.mjs` (0.609.15), `check_hudclean1.mjs` (new).
- Game: `PCClean.gd` (new), `PCStage.gd`, `PCArt.gd`, `PCArena.gd`, `PCCorner.gd`, `PCHud.gd`, `PCTips.gd`, `PCPanels.gd`,
  `PCLayout.gd` (badge / flog defaults), `PCActs.gd` (L), `PCFront.gd` (Esc shuts the log first), `PunchersChance.gd` (the
  stage holder, setup, render hook), `PCText.gd` (regenerated by gen_pc_text.mjs: v0.609.15), `PCStillsHC1.gd` (new stills).
- Test: `tests/mmaduel_screen_test.gd` "RESET ALL puts every piece back" now accepts the FIGHT LOG piece hidden (it is a window,
  shut until L) - the only test edit.

## Checks
- RESULT: proto/mmaduel/web/check_hudclean1.mjs -> HUDCLEAN1 CHECK: 544/544 (red on main: 256/544 - C1 0/4, C2 0/2, C3 0/2,
  C4 141/282, C6 114/133, C7 0/120)
- RESULT: proto/mmaduel/web/check_web.mjs -> MMAWEB CHECK: 15174/15174
- RESULT: proto/mmaduel/web/check_reviewfix2.mjs -> REVIEWFIX2 CHECK: 310/310
- RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 3894 checks, 0 failures
- RESULT: tests/fight4_screen_test.gd -> FIGHT4_SCREEN failures=0 exchanges=23 rounds=3
- RESULT: tests/mmaduel_data_sync_test.gd -> MMADUEL DATA SYNC: 76 files, 0 different
- Parse check (Godot --check-only) clean on all 13 edited / new game scripts.

## Stills (docs/hudclean1, all opened)
Page `<moment>_before.png` / `_after.png`: long, mid, close, ground, guard, zones_debug (+ after: log_modal, hover = the Guard
Pass hover). Game `<moment>_before_godot.png` / `_after_godot.png`: long, mid, close, ground, guard, hover_body, hover_self
(+ after: log_window, tip_guardpass). The game stills now draw the men (the stills tool gives the ring player its pace after
the quiet play-out; the REVIEWFIX2 stills had none).

## Left for later (not done here)
- EDIT HUD still lists the FIGHT LOG piece; it is hidden until L, so dragging it there works only while it is open.
- The Godot hover's Guard meter is drawn as ●●○ text (Fight4Tip rows are text); the stage meter is a drawn bar.
- The visual gate closes only on his eye (his review board).

HUDCLEAN1 DONE
