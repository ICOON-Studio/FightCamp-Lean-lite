# TASK CAGE3D1 - a real MMA cage in the 3D fight; the ring with 3 lower ropes for boxing (S611, scope phase 3)

Kind: build (3D environment). Model: Opus 5.5, high. Discipline: Godot 3D modelling in code (meshes, materials), the fight stage.

## Why (the owner, word for word)
On the S610 still: "you need to fix the bakcground ring , it should also show arena cage ,fighters still look like they are flying.
the ropes on the ring are way to high,use 3 ropes not 4". Then "Yes, go 3D" (Q-456), "Yes, go on" (Q-457: camera, cage, ground)
and his camera pick "B low side-on, close" (Q-458, in the game since d7c37d622: scripts/ui/mmaduel/PC3DCam.gd).
Plan: ops/research/FIGHT3D_SCOPE_S611.md phase 3. CAGEART1 (2D) is replaced by this task.

## Do
1. THE CAGE for the MMA fight (Puncher's Chance's fight screen, scripts/ui/mmaduel/PC3D.gd builds the stage): an eight-sided
   cage around the canvas - black-coated chain-link fence (see-through: a mesh texture with alpha, the crowd shows through),
   padded black posts at the corners, a padded top rail, the canvas with a printed centre logo area (our own, plain shapes, no
   real brand). Real size from a primary source, cited in the result (a common large cage is about 30 ft across, fence about
   5.5-6 ft high; check and cite). The fence stands where the ropes stood today, the men keep the room they have (RING_M or as
   close as the octagon allows - say what you chose).
2. Camera B (PC3DCam) sees through the near fence: the near fence panels fade like the ropes do today (RopeFade or the same
   idea), so the men are never behind a wall of mesh.
3. THE RING for boxing bouts (anything still using FightStage's ring): 3 ropes, not 4, the top rope at about the men's chest -
   his "way too high". Keep it working for the old boxing fight (fight4) and REPLAY A FIGHT.
4. Men ON the canvas: each foot's lowest point on the floor (0-3 cm) in the stills - measure it (his "look like they are flying").
5. No glow. Our own art only (code-built meshes and plain textures; no Ludo, no generator, no store asset).

## Feedback loops
None (environment only).

## VISUAL GATE
Stills through camera B on the hidden desktop (tools/fight3d1_stills.gd; Godot jobs through ops/Tools/godot_slot.py; one
windowed Godot at a time): the cage at LONG / MID / CLOSE, a kick, a knockdown, the men against the fence; the boxing ring (3
ropes) once; the feet-to-floor numbers. Opened by you (file tool only, nothing on the owner's screens).

## Not allowed
No new 2D art. No new correction layer re-bending poses. Never `git add -A`, `reset --hard`, `checkout .`, `clean` or a bare
stash. Do not touch scripts/rules or the HUD.

## Work
Worktree: the one Claude names in the launch prompt (full checkout with assets, imported). Commit by explicit paths, push the
branch, never merge. The owner may be playing games on this PC: windowed renders only when the watchdog reads RAM under 80%.

## Contract
- OWNS: scripts/fight3d/CageSet.gd (new), scripts/fight3d/RingSet.gd, scripts/fight3d/RingRopes.gd, scripts/fight3d/RopeFade.gd,
  scripts/fight3d/FightStage.gd (the cage / ring switch only), scripts/ui/mmaduel/PC3D.gd (asks for the cage), tests/cage_set_test.gd
  (new), docs/CAGE3D1_RESULT.md, docs/cage3d1/
- RED_TEST: tests/cage_set_test.gd (the MMA stage has a cage of 8 sides and no ropes; the ring has 3 ropes with the top under
  1.4 m - red on main)
- REGRESSION: tests/mmaduel_screen_test.gd, tests/md_clip_test.gd, tests/md_beatlist_test.gd, tests/fight4_screen_test.gd
- VISUAL: docs/cage3d1/*.png (opened)

Test command (one at a time, parse check first on every edited .gd):
`python ops/Tools/godot_slot.py run --who cage3d1 -- "%LOCALAPPDATA%\Programs\Godot\Godot_v4.7.2-stable_win64.exe" --headless
--audio-driver Dummy --path . --script res://tests/cage_set_test.gd`

## Result
docs/CAGE3D1_RESULT.md: the sizes with their source, the stills, the feet-to-floor table, `RESULT:` lines. Last line `CAGE3D1 DONE`.

## Prior research
FIGHT3D_SCOPE_S611.md, FIGHT3D1/2_RESULT.md, ops/research/WORLDLOOK1_DOLA.md (venue looks; its rope counts are unverified),
memory: our own art only, no glow.

## What would a human do?
An environment artist blocks the cage in greyscale at real size, checks it through the game camera with the fighters in place,
fades what stands between the lens and the fighters, then dresses it.
