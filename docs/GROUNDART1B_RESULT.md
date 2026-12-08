# GROUNDART1B - the ground on our men and the smooth top-down camera IN THE GAME (.exe) (S608; branch `groundart1b`)

`ops/research/TASK_GROUNDART1B.md`. The owner (S607): "update everything so everything is synced and we stick to the latest design
... do the same for the exe". The page (v0.608.1, GROUNDART1) is unchanged; its frames are copied as they are.

## In plain words

- **The game plays the page's ground.** Same 1,836 frames and the same `frames.json`, now in `assets/ui/mmaduel/ground/`.
  A takedown or guard pull plays in the side view, then the camera turns in one move to straight above. Holds breathe, moves on
  the ground play between holds, and the stand-up turns the camera back to the side view, where the standing men take over.
  No cut, no fade: the camera is inside the frames, as on the page.
- **The floor moves with the camera** the page's way: the canvas picture is drawn in each frame's own camera, below the arena
  picture's floor line, and the arena picture (and its shade) slides up as the camera tips down.
- **Clicks on the ground** use the hold's own joints (his head, body, legs; yourself), the page's `matZones` shapes. A hit on the
  ground draws the strike lines at the joint, as on the page.
- **Fallback only:** the old mat from above (PCMat) with its stick men shows only if the ground pictures fail to load.
  It never shows, and never tilts away, beside our men. The film caught this on the first try: PCMat flashed during the
  stand-up. Fixed in `PCStage.draw_state`.
- **Timing keeps the page's clock:** each frame waits until its own time in the run (the page's chain of `setTimeout` calls). A
  slow frame is skipped, never stretched. My first cut, a timer per frame, ran about 1 s late over a 4.3 s takedown.
- Fast speeds (8x and up) skip the runs and jump to the hold, as the page does.

## Port map (stage_mat.mjs GroundArt / stage_art.mjs / stage.mjs -> the game)

| page | game |
|---|---|
| `GroundArt.load / jobFor / variant / frame / play / hold / zonesFor / on / off` | `scripts/ui/mmaduel/PCGround.gd` (same names: `job_for`, `variant`, `frame`, `play`, `hold`, `zones_for`, `on`, `off`) |
| `StageArt.setState` ground job into the clip chain | `PCArt.set_state` -> `enqueue({"ground": job})`; `PCArt._play` awaits `ground.play` |
| `hideStand` / `#stage.gnd` | `PCGround.on/off` hides / shows `PCArt.cam()` (the standing men) |
| `#ringbg` slide by `cam * 900` | `RingBg` and `Shade` (named in `PCArt.build`) slid up |
| `#gwrap` (bg colour, clip at the floor line) + `#gmat` matrix | `PCGround/Floor` (clips at frame y `522 - rise`, fills `mat.bg`, draws `mat.webp` with the frame's affine) |
| `#gimg` in the mirrored `#ring` box | `PCGround/Men` draws the cropped frame mirrored at `RX 1318, top 128, 640/render_px` |
| `Stage.drawGroundZones` / `matZones` | `PCStage` (`gart`, `gz`, `_gz_shapes`) |

Not ported, on purpose: **on the page, the floor picture covers the top HUD** (both fighters' panels and the round box)
while the men are on the ground. See `docs/groundart1b/pairs/2_hold.jpg`, right side. That reads as a page defect, not
the design, so the game keeps its HUD on top. For Claude to decide whether the page should get the same fix.

## Checks

RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 1330 checks, 0 failures (the ground checks are `tests/mmaduel_ground_checks.gd`,
split out for the 500-line rule: the game's manifest == the page's; all 1,836 frames + the mat imported; a hold with click zones per
position and colour; every engine move on, to or off the ground has a run (tools/groundart1_check.gd's list); the screen driven
down -> hold -> half guard -> up plays `td_open`, `open_half`, `up_half`, the camera 0 -> 1 -> 0 with the largest step 0.113
(no cut), the standing men hidden on the ground and back after)
RESULT: RED on main -> MMADUEL SCREEN: 1310 checks, 1 failures ("the screen has the rendered ground (PCArt.ground ok)": main's
PCArt has no ground; run with main's PCArt / PCStage / PunchersChance and no PCGround.gd)
RESULT: tests/mmaduel_data_sync_test.gd -> MMADUEL DATA SYNC: 58 files, 0 different
RESULT: tests/golden_path_test.gd -> GOLDEN_PATH failures=0
RESULT: tests/credits_test.gd -> CREDITS checks=14 failures=0
RESULT: import -> 1,838 files (1,836 frames, mat.webp, frames.json), 42.2 MB of source webp, imported lossy (compress/mode=1, as
assets/fight4/men); 1,837 textures imported = 51.5 MB in .godot/imported (what the .pck grows by, about)

(The "Lambda capture at index 2 was freed" error lines in the screen test also show on main; they are not from this work.)

## The visual gate (game beside page, 1920x1080, opened by me with the file tool)

`docs/groundart1b/pairs/`: `1_going_down.jpg` (3.8 s into the takedown, the camera turning), `2_hold.jpg` (the open guard from
above), `3_position_change.jpg` (0.4 s into the pass to half guard), `4_standing_up.jpg` (0.6 s into the stand-up). Left the game,
right the page. `docs/groundart1b/game_v_page.mp4`: the whole way down, the hold, the pass, the way up, game left, page right, both
960x540 (the page's video timing is loose by about 0.3 s on the way up).

What I saw: the same frames at the same moments. The men land in the same place, the hold and the floor match, and the camera
turns and turns back smoothly with no cut. The men stay whole, and none goes through the mat or the other man (these are
GROUNDART1's measured frames). The game keeps its HUD on top on the ground, where the page covers it (above). The owner's eye
closes the gate.

How to make them:

    python tools/groundart1b_page.py <out>/page                       # headless Edge, the page served at 127.0.0.1:8806
    python tools/hidden_desktop.py run --timeout=600 <godot.exe> --path . --windowed --resolution 1920x1080 --audio-driver Dummy \
        --script res://tools/groundart1b_film.gd -- <out>/game        # the game, frames + times.json + the four moments

## Notes

- The worktree's import also refreshed other assets' `.import` files. Those are not committed: only the ground's own
  `.import` files are.
- E: went RED (9.8 GB free, from other jobs) during the import. I suspended the import (`proc_pause.ps1`) and resumed it at
  AMBER.

GROUNDART1B DONE
