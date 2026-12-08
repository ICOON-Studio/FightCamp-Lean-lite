# MENUBG2 - a livelier main menu background (page + .exe) - S608

His words: "also the animated background barely move need something more lively".

## What changed (page v0.608.5 and the game, the same timeline in both)
- **The fighters trade.** Every 2 s one corner's painting throws: a quick lunge toward the middle (115 px + 7% bigger), a short
  impact shake and a white wash of the arena lights at the contact point, then it settles (1.2 s). Blue and red take turns;
  every fifth beat both meet in the middle (the clash: stronger shake and wash, and the punch sound at 30% volume when sound is
  on - menu and intro screens only, never settings).
- **The roster shows.** Every 8 s the pair cross-fades (0.75 s, between throws) to two other fighters of the four paintings we
  own (boxing, BJJ, kickboxing, wrestling); the chosen pair comes first, six pairs in a loop.
- **The arena moves.** Four overhead light beams sweep across the haze (each its own speed), camera flashes pop in the crowd
  (60 small flashes, about 2-3 lit at any time), the haze rolls three times faster, the dust drifts faster, and the red and blue
  corner lights breathe in time with the beat (the thrower's corner a touch brighter).
- **A slow camera.** A push-in / pull-out (4.5%, 12 s) and a pan; each layer takes its own share of it (back 0.45, blue 0.9,
  red 1.1, haze and dust 1.3), so the corners and the arena slide past each other.
- Kept: our own paintings only (no new art, no generator, no Ludo), no glow on text or buttons (light is a wash on the picture),
  nothing over the menu words, reduced motion = one still frame (measured: the reduced-motion film's brightness is the same on
  all 30 sampled frames).

## Files
- `proto/mmaduel/web/menubg.mjs` (173 lines): the timeline is pure and exported (`state(t)`, `throwShape`, `impact`,
  `beatKind`, `pairList`, `BG` numbers). Each painting is now baked ONCE per corner (filter + tint + side fades) and drawn
  with one transform a frame, so the fade at its edges moves with it (it used to be a fixed screen mask).
- `scripts/ui/mmaduel/PCFrontBg.gd` (337 lines): the same numbers and functions (`state`, `throw_shape`, `impact`,
  `beat_kind`, `pair_list`); two TextureRects per corner for the cross-fade; the pc_paint shader's fade (x0 / half_w) follows
  the painting each frame - no shader change. Loads the roster with DeckPics.tex (cached). The clash sound goes through
  PCFront._snd (its sound setting, its headless / instant guard). PCFront.gd unchanged.
- `proto/mmaduel/web/version.mjs` (0.608.5 line) and `scripts/ui/mmaduel/PCText.gd` regenerated (gen_pc_text.mjs).
- Film tools: `docs/menubg2/film_web.py` (headless Edge, 10 s of the main menu + the background's own script cost) and
  `tools/menubg2_film.gd` (the game's 1920x1080 off-screen frames at 30 fps, hidden desktop; it sits in tools/ like every other
  film tool because docs/menubg2 carries a .gdignore so Godot does not import the films).
- Not touched: menu.css (the background needed no CSS change), the fight screen files, the fighters' frames.

## Evidence (VISUAL gate) - docs/menubg2/, all opened by the worker
- `before_after_web.mp4`, `before_after_game.mp4`: 10 s of the main menu, before (left) and after (right), the same size
  (960x540 each), BEFORE / AFTER in the bottom corner.
- `sheet_web.jpg`, `sheet_game.jpg`: 8 frames of the after film (every 1.27 s): the throws, the beams, the clash wash, the pair
  change (frames 6-7) - the menu words readable on every frame.
- Page and game look the same frame for frame (same beams, clash wash at the same beat, same pair change).

## Measurements
- Readability, the menu words' column (title, list, footer; x 60-440 of the 1280 film), brightest background over 100 frames
  each, contrast of the words against it:
  | | white words | dim list words (50% white) |
  |---|---|---|
  | page before / after | 7.4 / 7.3 | 4.2 / 4.2 |
  | game before / after | 5.5 / 5.5 | 3.2 / 3.2 |
  Unchanged: the new light stays right of the words (a first version moved the blue corner light, the left beam and the
  flashes out of the column after a wider measurement showed them reaching it). The dim list words are 82 px Bebas (large text:
  3:1 is the bar).
- Speed: the page background's own script costs 0.55-0.61 ms a frame (headless Edge, measured in the page over the film: about
  3.5% of one core at 60 fps; the drawing itself runs on the GPU). The game's background: 4 textures, ~230 draw calls a frame
  in one CanvasItem, no new shaders.
- Clash brightness peaks every 10 s; single throws every 2 s (frame brightness of the arena side: 38 at rest, 46-50 at a throw,
  55 at a clash).

## Tests (worktree, Godot through godot_slot)
RESULT: node proto/mmaduel/web/check_web.mjs -> MMAWEB CHECK: 14023/14023
RESULT: WEB_RULES=v15 node proto/mmaduel/web/check_web.mjs -> MMAWEB CHECK: 13554/13554 (rules v15)
RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 1386 checks, 0 failures (its two "Lambda capture at index 2 was freed"
  lines are on main too: the same run in E:/FightCamp/Lean printed them)
RESULT: tests/mmaduel_data_sync_test.gd -> 9 PASS
Parse: PCFrontBg.gd --check-only clean.

His look and his play close the gate.

MENUBG2 DONE
