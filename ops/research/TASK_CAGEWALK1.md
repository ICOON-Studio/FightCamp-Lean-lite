# TASK CAGEWALK1 - a man "on the fence" stands on the fence: the 3D pair walks there (S612)

Kind: build (3D view of a settled rule; no rule change). Model: Opus 5.5, high. Discipline: Godot 3D choreography on the v2 fight
player (scripts/fight3d/v2), game-camera stills.

## Why
CAGE3D1 (S611, merged) gave the MMA fight a real cage, but the cage RULE is still words only: when the rules put a man on the
fence (cage pressure, `st.cage.on` / the log's CAGE event, the Cage Cut card) the 3D pair stays in the middle of the canvas and a
caption says "<NAME> IS ON THE FENCE". docs/CAGE3D1_RESULT.md "Next": "a cage beat can walk the pair to the fence (fence.png
shows the placement works)". Owner METHOD (Q-456 "Yes, go 3D"): the 3D scene plays what the rules decided.

## Do
1. WHERE THEY STAND. While `st.cage.on == i` (cage pressure 1+), man i stands with his back about 0.35 m from the fence
   (PairPlace.EDGE_IN_M) and the other man in front of him at the rules' range; at pressure 0 (Pivot Out, a knockdown, the
   ground, the bell, a step away to 0) the pair comes back toward the middle. The fence used is the one behind man i along the
   pair's own line (no turn of the pair to reach a far side); the octagon's side, not a post.
2. HOW THEY GET THERE. Walked, never slid: the pusher steps him back with the player's own step takes (StepPlay / the
   distance plan the v2 player already walks), at a walking pace; a Cage Cut (the card) is the walk itself - its beat shows the
   push, not "a step in". If a walk cannot finish before the next beat, the beat plays where they are and the walk goes on after
   it (never a jump).
3. THE CAMERA keeps both men in the band (PC3DCam, his camera B); the near fence already fades (CAGE3D1). A post must not
   fill a frame edge at the fence (CAGE3D1 leftover) - move the lens along the fence, not through it.
4. THE WORDS: the beat's gap lines in MDBeatList ("the pair does not walk to the fence yet") go; the caption stays.
5. The ground on the fence (a takedown from the fence) lands where they stand: PC3DGround places the men where the pair is.

## Feedback loops
None: a view of a settled log. The walk feeds no rule; the only loop is view -> camera -> fade, capped by the existing rope /
fence fade (RopeFade).

## VISUAL GATE
Red first: on v0.609.23 a still at a CAGE beat shows the pair mid-canvas. Then stills from the GAME camera (the real fight
screen, 1920x1080, hidden desktop, `tools/fight3d1_stills.gd` pattern): a man on the fence (both men head to feet in frame),
the walk half-way, a Cage Cut, a punch landed on the fence, back in the middle after a Pivot Out, a takedown from the fence.
A 12 s film of one walk (frames -> mp4, no drawtext). Open every still yourself. The owner's eye closes it.

## Not allowed
No rule / content change. No new correction layer on the takes (METHOD FIGHTPLAYER2): the walk is the player's own steps and
places. Never `git add -A`, `reset --hard`, `checkout .`, `clean`, a bare stash. Godot jobs through `ops/Tools/godot_slot.py`,
windowed only on the hidden desktop, one windowed Godot at a time, the watchdog before each batch. Nothing opens on the owner's
screens. No `tools/export.sh` (Claude exports after the merge).

## Work
Worktree: the one Claude names in your launch prompt (full, imported); branch cagewalk1 from origin/main. Commit by explicit
paths, push the branch, never merge.

## Contract
- OWNS: scripts/ui/mmaduel/PC3DCage.gd (new), scripts/ui/mmaduel/PC3D.gd (the hand-off lines only; it is at the 500-line rule),
  scripts/ui/mmaduel/PC3DCam.gd, scripts/fight3d/md/MDBeatList.gd (the cage rows), scripts/fight3d/v2/PairPlace.gd (a place
  for the pair, no take change), tests/md_cagewalk_test.gd, tools/cagewalk1_stills.gd, docs/CAGEWALK1_RESULT.md, docs/cagewalk1/
- RED_TEST: tests/md_cagewalk_test.gd (every CAGE event of the 64 fixture bouts: within 3 s man `on` has his hips within 0.7 m of
  a fence side and the pair is back within 1.2 m of the middle 3 s after the pressure clears; no joint of either man beyond the
  fence line - 0 frames; feet slide while walking under the player2_test bar; red on main: the pair never leaves the middle)
- REGRESSION: tests/md_clip_test.gd (0 frames inside, kicks and ground), tests/md_beatlist_test.gd, tests/md_kickarm_test.gd,
  tests/md_ground3d_test.gd, tests/mmaduel_screen_test.gd, tests/cage_set_test.gd, tests/player2_test.gd
- VISUAL: docs/cagewalk1/*.png + the film (opened)

## Result
docs/CAGEWALK1_RESULT.md, opening with ONE plain line for the owner; the stills, the test lines as
`RESULT: tests/<x>_test.gd -> <exact pass line>`, what is still not shown. Last line `CAGEWALK1 DONE`.

## Prior research
docs/CAGE3D1_RESULT.md, docs/FIGHT3D2_RESULT.md (the three real distances, PC3DKick.range_for, the pair's `hold`),
ops/research/FIGHT3D_SCOPE_S611.md, scripts/rules/mmaduel/MDCage.gd (the rule), ops/research/GDSCRIPT_TRAPS.md, memory: motion is
filmed before he sees it (S600), no feet-only stills. `python ops/Tools/prior_research.py cage fence walk pair` first.

## What would a human do?
A fight-game animator blocks the scene where the rules say it is: the pressured man is walked back to the fence by the other's
steps, the camera slides along the fence with them, and the centre is retaken when the pressure breaks.

## Prefab check
None needed: the cage (CageSet), the step takes (StepPlay), the pair's places (PairPlace) and the camera (PC3DCam) are ours.
