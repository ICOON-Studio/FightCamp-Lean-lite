# GROUNDART1 - the ground on OUR fighters, with one camera move down and back up (S608; branch `groundart1`)

`ops/research/TASK_GROUNDART1.md`. The owner's words: "can you fix the animation and the camera for transition to the ground",
"also why the grappling is not mapped on our fighters yet ?", "i want smooth transition of the camera when the fight goes to the
ground from top down and the same smoothness when they stand up". The page is v0.608.1 with a changelog line. Nothing in
`scripts/` changed, and the rules and the engine are untouched.

## In plain words

- **The ground is our two men now**: the page's own two boxers, in the same kit, skin, toon look, light and pixel size as the
  standing frames (`tools/groundart1_render.gd` builds on `tools/pics2d_set.gd`). The flat red and blue shapes only come back
  if a picture fails to load.
- **One camera move, both ways.** On a takedown, a throw or a guard pull, the move plays in the standing side camera. In its
  last 1.1 s the camera turns in one eased move (smootherstep: no jerk at either end) to straight above, and the men land in the
  hold. On a stand-up it is the reverse: straight above, back down to the side over the first 1.1 s, and the men end where the
  standing pictures stand them. There is no cut and no fade. The camera is inside the frames: they are rendered from the
  in-between cameras.
- **The floor moves with the camera.** Every frame records where the canvas lies in its camera. The page draws a canvas
  picture there (`#gmat`, tinted to the arena picture's floor grey so the floor the men stood on carries on), and slides the
  arena picture up as the camera tips down. Straight above, the canvas fills the stage.
- **Straight above, the man underneath lies along the picture with his head to his own corner's side** (blue to the page's
  left, red to the right), so every hold reads the same way. The man on top is on top; both colourways are rendered.
- **Positions change on the ground with no camera cut**: on the ground the camera eases from the start position's framing to
  the end's while the move plays.
- **Holds breathe**: 7 frames, played forth and back by the page (about 1.6 s a loop), both men alive.
- **Click zones on the ground** come from the rendered hold's own joints (his head, body, legs; yourself). Nothing is written
  on or near the men.
- **What it took**: GROUNDFIX7's passing moves do not link up into a ladder (the 89 passes form 13 small islands: no guard
  pass, no side control to mount, no mount to back passes), and most of the map's never-cleaned moves fail (about 9 in 10 of
  the 124 tried). So most moves on the ground are blends between two clean positions. The man on top rides over at the blend's
  middle, lifted 8-50 cm by run (`LIFT_M`, the smallest lift that passes), so limbs pass over the other body instead of
  through it. Every hold and every run passes GROUNDFIX7's measure on the men; see the table.

## The map (`tools/groundart1_runs.gd`; measured by `tools/groundart1_check.gd`)

Holds, one GrappleMap position per engine position; each passes as a hold (GROUNDFIX7's measure, our men):

| engine position | GrappleMap position | note |
|---|---|---|
| OPEN_GUARD | 278 distance seated butterfly | passes |
| CLOSED_GUARD | 110 posture broken full guard | passes (376 "closed guard w/ 100%" does not: torso 8.2 cm; it never passed GROUNDFIX2-7) |
| HALF_GUARD | 341 recovered half | authored pos_341 |
| SIDE_CONTROL | 174 low side control w/ arm between legs | authored pos_174 |
| MOUNT | 150 mount | authored pos_150 |
| BACK_CONTROL | 244 straight back w/ seatbelt | the only back position that passes the bodies; the data sits 10 cm under the canvas, lifted rigidly (both men together: `floored`) |
| standing (start / end) | 94 symmetric staggered standing | |

Runs: 22 engine moves, every destination in content_v14 / v15, the ride, the referee's stand-up and the follow-down
(`GA_COVER 22 engine moves, 0 without a run`):

| run | engine move | what plays | length |
|---|---|---|---|
| td_open | single leg, double leg, follow-down -> OPEN_GUARD | **948 far leg takedown** (GROUNDFIX7 PASS), then a blend into the guard (lift 20) | 4.3 s |
| throw_half | body lock throw (clinch) -> HALF_GUARD | 948 takedown, open guard 278, pass to half (lift 26) | 5.1 s |
| pull_closed | pull guard -> CLOSED_GUARD | **940 played backwards** (the map's own: he sits to butterfly), then the legs close (lift 50) | 3.4 s |
| open_closed / closed_open | close guard, hip escape | blend 278 <-> 110 (lift 50 / 26) | 0.8 s |
| open_half / closed_half | guard pass, the ride | blend (lift 26) | 0.7-0.8 s |
| half_side | half guard pass, the ride | blend (lift 40) | 0.9 s |
| side_mount | side control advance, the ride | blend (lift 14) | 0.9 s |
| mount_back | take the back | through side control 174 (lift 40) | 1.8 s |
| half_open / side_half / mount_half / back_side | the escapes | blends (lift 26 / 32 / 8 / 20) | 0.4-0.9 s |
| closed_mount_flip | scissor sweep (the man underneath ends on top) | **1034 push back sweep** (GROUNDFIX7 PASS) via 188 (lift 40) | 4.3 s |
| mount_closed_flip | bridge escape (ends on top in his guard) | **no cleaned bridge-and-roll passes** (1359, 733, 736, 1005 fail; 623 "upa escape" passes but ends with the same man underneath; 1034 backwards misses by 5.2 cm). The nearest passing: a scramble up from under mount (948 backwards), then the other man pulls guard (940 backwards), the legs close (lift 50) | 7.3 s |
| up_open | stand up from the guard | **940 stand up** (the map's own) | 2.6 s |
| up_closed / up_half / up_back | stand up | blend to the open guard 278, then 940 | 3.4-4.4 s |
| up_side / up_mount | stand up | **948 played backwards** (the takedown undone) | 3.7-4.6 s |

ANIMLIB1's first-30 ground pieces this covers: I_closed_guard, I_open_guard, I_half (the holds), G_standup_guard (up_open /
up_closed / up_half). A_sprawl_deny and G_single_leg_st are not covered (no engine state shows them).

How they were chosen (`tools/groundart1_search.gd`, scratch scripts in the work dir): all 428 positions of the six classes
measured as holds (130 pass), the holds picked for readable positions and the closest joins (the same rigid fit as
GrappleGraph.align), then 124 + 159 + 44 + 36 + 18 + 9 + 9 candidate runs measured, and the smallest passing lift kept.

## Sizes

RESULT: ground frames 1838 files, 42.39 MB (1836 frames webp q80 cropped to the men, the canvas picture, the manifest
`proto/mmaduel/web/img/ground/frames.json`). Out of frame: 0 of 1836.

## The .exe

RESULT: .exe port -> skipped (42.4 MB). Over the 25 MB line, so per the brief the work stops at the page and the game's stage
goes 3D (it already runs GrapplePose on the same men).

## The films and sheets (opened, frame strips read through the file tool)

- `docs/groundart1/before_after.mp4`: the same tool and size (headless Edge, 1280x720 of the 1920x1080 page,
  `tools/groundart1_film.py`), bout bjj v wrestler seed 7 played by the page's bots to the ground and back up. Left: v0.607.5,
  the cross-fade to the flat shapes on a tilted mat. Right: v0.608.1.
- `docs/groundart1/after_moves.mp4`: the brief's set, the stage driven through named states: a takedown into open guard, the
  guard closing, the stand-up; the clinch, the guard pull; the pass to half guard, to side control, to mount; back control;
  the referee's stand-up.
- `docs/groundart1/sheet_holds.jpg`: every hold, both colourways. `docs/groundart1/sheet_moves.jpg`: every run at 0, 1/3, 2/3
  and the end.

What I saw. Contact is kept in every hold (the guard player's legs round the man on top, the mount astride, the seatbelt on
the back). Nobody goes through the mat (rigid lift where the data sat low) and nobody goes through the other man by the
measure. Both men are whole in frame in all 1836 frames. The man on top is readable straight above: blue over red and red
over blue are both clear in the sheets.

The camera: the takedown plays in the side view, then the arena picture slides up, the canvas rises in and the camera turns
over the pair as they land. On the stand-up the reverse, and the last frame hands over to the standing guard at close range.

Seen and not hidden:
- the blends on the ground are positions sliding into positions (0.4-0.9 s), not recorded technique;
- the man on top rises noticeably in the 50 cm-lift ones (guard closing, guard pull);
- at the very start of a way down the men change from their boxing guard to the map's square stance in one frame (the camera
  does not jump);
- the follow-down after a knockdown plays the same takedown, so it starts with both men standing;
- the bridge escape is a 7.3 s scramble, not a roll.

## Checks

RESULT: tools/groundart1_check.gd -> GROUNDART1_CHECK PASS 28 holds+runs measured, 22 engine moves covered (GA_COVER 22 engine moves, 0 without a run; GA_MANIFEST 28 entries, 1836 pictures, 0 problems)
RESULT: check_web v14 / v15 -> MMAWEB CHECK: 4738/4738; MMAWEB CHECK: 5141/5141 (rules v15)
RESULT: ground frames 1838 files, 42.39 MB
RESULT: .exe port -> skipped (42.4 MB)

- `PASS golden_path_test`
- `FAIL mmaduel_screen_test`, 1 of 75 checks: "the version tag is the page's top version (v0.607.5)". The game's version
  and changelog (`scripts/ui/mmaduel/PCText.gd` VERSION / CHANGES, not this task's file) mirror the page, and the page is now
  0.608.1. The .exe port was skipped (42 MB), so copying the 0.608.1 line ("the ground is our two fighters now") into the game
  would describe something the game does not have. For Claude to decide: give the game a 0.608.1 entry that says the page only
  (or that the game keeps the mat), or hold the version line. The other 74 checks pass.
- RED before the change: `tools/groundart1_check.gd` on main's page fails at once with `no manifest
  res://proto/mmaduel/web/img/ground/frames.json` (the frames did not exist); the first measure of my first map failed most of its 28
  holds and runs (the holds 376 / 225 / 244 and the long unlifted blends; see the map above for what replaced them).

## How to run

    godot --headless --path . --audio-driver Dummy --script res://tools/groundart1_check.gd            # the RED test
    python tools/hidden_desktop.py run --timeout=3300 --log=<f> <godot.exe> --path . --windowed --resolution 1920x1080 \
        --audio-driver Dummy --fixed-fps 60 --script res://tools/groundart1_render.gd -- <raw> art=toon set=m south=blue px=1024
    python tools/groundart1_pack.py <raw> proto/mmaduel/web/img/ground docs/groundart1
    python tools/groundart1_film.py <out> <name> <page url> [you:him:seed | demo]

(Godot jobs through `ops/Tools/godot_slot.py`; the render on the hidden desktop.)
