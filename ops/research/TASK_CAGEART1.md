# TASK CAGEART1 - RETARGETED TO 3D (S611, Q-S294-456 "Yes, go 3D": no new 2D art - do this in the 3D arena, phase 3 of ops/research/FIGHT3D_SCOPE_S611.md, after FIGHT3D1) - the fight stage: an arena CAGE for MMA, 3 lower ropes for the ring, men standing ON the floor (S611)

Kind: art + front end (our own code-drawn / rendered art; page first, then the game). Model: Opus 5.5, high. Discipline: 2D stage
art in SVG / canvas and its Godot port, side-view composition.

## Why (the owner, word for word, on the S610 still "waiting fighters in the MMA kit", 9 Dec 21:11)
"you need to fix the bakcground ring , it should also show arena cage ,fighters still look like they are flying. the ropes on the
ring are way to high,use 3 ropes not 4". And his markup on the same page still (ops/Feedback/2026-12-09-03): "red fighter doesnt
even stand on the floor and his feet are like a ballet dancer" (the feet themselves are FEETFIX1's - not yours; the FLOOR
contact is yours). HUDCLEAN1 (merged, v0.609.15) already lowered the ring painting 60 px; that was not enough for him.

## Do
1. A CAGE stage for MMA bouts: an arena cage seen from the side (the fence's black-coated chain-link mesh with its top pad and
   posts, the padded posts at the corners of the visible sides, the canvas floor with its printed logo area, the crowd dark behind
   the fence, the overhead lights). The mesh reads as see-through (the crowd shows through it). Real proportions for the side
   view: the fence top around shoulder-to-head height of our men (a real cage fence is about 6 ft / 1.8 m; check it on a primary
   source and cite it in the result). Boxing bouts keep a RING; MMA bouts use the CAGE (the rule set / fighter style decides -
   say how you pick it).
2. The RING: 3 ropes, not 4 (his ruling for our view), set LOWER - the top rope around the men's chest-to-shoulder height, not
   above their heads; posts and turnbuckle pads to match.
3. THE FLOOR: the men stand ON the canvas - a contact shadow under each foot, the feet's lowest point on one floor line for both
   men at every range (LONG / MID / CLOSE), no floating. Measure it: the gap between each man's lowest foot pixel and the floor
   line, page and game, every range and the waiting take; bar: 0-3 px.
4. Our own art only (owner S607: no Ludo, no generator), code-drawn SVG / canvas or our own renders. No glow. Keep the HUD clear
   (HUDCLEAN1's stage cover numbers must not get worse).
5. Page first (proto/mmaduel/web stage / arena files), then the game (scripts/ui/mmaduel PCArena / PCStage), the same look. Version
   line; PCText / PCText4 regenerated if words or tables change.

## Feedback loops
None: art and layout.

## VISUAL GATE
Before / after stills, page and game, 1920x1080: a boxing bout (ring) and an MMA bout (cage), at LONG / MID / CLOSE and on the
ground; the floor-gap numbers in the result; every still opened by you (file tool only). Game stills on the hidden desktop
(`python tools/hidden_desktop.py run ...`, Godot jobs through `ops/Tools/godot_slot.py`, never two windowed Godots at once;
FEETFIX1 also renders - take turns). Nothing opens on the owner's screens.

## Not allowed
No generated or ripped art, no Ludo, no glow. Never `git add -A`, `reset --hard`, `checkout .`, `clean` or a bare stash. Do not
edit the men's takes / frames (FEETFIX1, IDLEFIX1) or the HUD meters / profile (S611).

## Work
Worktree: the one Claude names in your launch prompt (a full checkout: you need assets/). Branch cageart1 from origin/main. Run
the Godot import before any render in a fresh worktree. Commit by explicit paths, push the branch, never merge.

## Contract
- OWNS: proto/mmaduel/web/arena.mjs, proto/mmaduel/web/stage_art.mjs (floor line + shadows only), proto/mmaduel/web/img/arena/,
  proto/mmaduel/web/cage.mjs (new), proto/mmaduel/web/version.mjs, scripts/ui/mmaduel/PCArena.gd, scripts/ui/mmaduel/PCCage.gd
  (new), scripts/ui/mmaduel/PCStage.gd (floor line + shadows only), assets/ui/mmaduel/arena/, scripts/ui/mmaduel/PCText.gd,
  scripts/ui/mmaduel/PCText4.gd, docs/CAGEART1_RESULT.md, docs/cageart1/
- RED_TEST: proto/mmaduel/web/check_cageart1.mjs (floor gap > 3 px on main for the red man at MID - red; ring has 4 ropes - red)
- REGRESSION: `node proto/mmaduel/web/check_web.mjs`, `node proto/mmaduel/web/check_hudclean1.mjs`, tests/mmaduel_screen_test.gd,
  tests/mmaduel_data_sync_test.gd
- VISUAL: docs/cageart1/*_before.png / *_after.png, page and godot (opened)

## Result
docs/CAGEART1_RESULT.md: the floor-gap table (before / after), the cage and ring sizes with their source, the stills. Last line
`CAGEART1 DONE`.

## Prior research
ops/research/WORLDLOOK1_DOLA.md (venue looks; its rope counts are UNVERIFIED), HUDCLEAN1_RESULT.md (stage moved 60 px, cover
numbers), MMAGEAR1D (the men in MMA kit), memory: our own art only, no glow, a punch that lands must be SEEN landing.

## What would a human do?
An environment artist for a 2D fighting game blocks the stage in greyscale first - floor line, fence height against the
characters, ropes against the characters - checks the characters sit on the floor, then paints it.
