# LAYERCLEAN1 - no frayed scraps beside a man in the trade pictures (S589)

Console worker, 2026-12-01. Brief: `ops/research/TASK_LAYERCLEAN1.md`. Version on the pages: **0.589.4**.

## What was wrong
On fight4.html a trade is drawn from one-man layer pictures (`proto/twohands/img/layers/`). Where the other man covered
a man in the 3D take, the cut kept what was still visible of him: the rim of a glove round the other man's head, a
crescent of glove above it, a boot tip or a few pixels of a glove past a shoulder. In the take those bits sat against the
other man and looked right. On the page each man stands on his own spot, and a trade joins men from two different takes,
so the cover is gone and the bit floats beside the men as a frayed pink sliver. That is what showed above blue's head in
`ops/previews/s589_fight4pic3/sheet_bodyhook_v_cross_close.jpg` / `_mid.jpg` (shot 5): red's cross glove, frames
`red_cross_landed{,_r1,_r2}_red_5.webp`, a 276 px frayed rim left where blue's head and gloves covered the glove.

The cause is not a wrong mask edge (FIGHT4PIC2 / FIGHT4PIC3 already found the mask cut right): it is that a covered
part's leftover is kept at all. So the fix is a rule in the cut.

## The measure (`proto/twohands/tools/layers_specks.py`, rule in `layers_cut.scraps`)
For each layer picture: the pixels with alpha 8 or more, labelled into 8-connected parts (OpenCV, already installed;
scipy is not). A SCRAP is
- a **thin piece**: what an 11 px round opening removes, 20 px or more, with 35% or more of its edge touching the other
  man's pixels in that frame's part mask (`img/anim`, the layer's run `of` and frame k) - a rim left round a cover; or
- a **detached part**: a part more than 3 px from the man's biggest part.

A glove apart from the body in a long punch is joined by the arm, so it is never a detached part (checked on
red_cross_landed_r1_red 0-9, blue_jab_landed_r2_blue 4-7, red_jab_landed_r1_red 4-7: full-reach gloves are one part
with the man).

Removed only when small: a thin piece under 3% of the man's pixels, a detached part under 1.5%. Bigger detached parts
are whole gloves (or a kicking leg, or clinch arms) seen past the other man with the forearm hidden: taking them would
leave a man without a glove, so they stay. The faint fringe (alpha 1-7) that touches a removed scrap goes with it.

Before (red): `LAYERS_SPECKS pictures=6066 with_specks=376 removable=367 kept_parts=90`
After: `LAYERS_SPECKS pictures=6066 with_specks=73 removable=0 kept_parts=90`

## What was changed
- **`layers_cut.py`**: the cut now calls `clean()` on every layer it writes (the other man's mask is at hand), so a
  re-cut can never bring the scraps back. +60 lines, 183 in all.
- **The pictures**: `python proto/twohands/tools/layers_specks.py clean` -> `LAYERS_CLEAN changed=367 pixels=36479`.
  367 pictures in 181 runs, at most 680 px in one picture, same file names, same 480 x 480 size, quality 88 as the cut.
  The scraps were made transparent in the existing pictures rather than re-cutting the runs: the result is the same
  pixels the new cut gives (same rule on the same mask), and `frames.json` stays untouched (no row changed - the feet
  points do not depend on the scraps). Biggest runs: push_blue / push_red (4 pictures each), red_jab_slipped{,_r2}_red,
  blue_lead_uppercut_missed_r1_blue, red_body_hook_landed_r1/r2_red, blue_low_kick_blocked{,_r2}_red,
  blue_body_hook_landed_r1_blue, red_cross_slipped_r1/r2_red, red_cross_landed{,_r1,_r2}_red (frame 5).
  Full list with the pixels per picture: `ops/previews/s589_layerclean/cleaned.txt`; the 73 pictures whose bigger parts
  were kept: `ops/previews/s589_layerclean/kept.txt`.
- No hand edits: every removal went through the same rule.

## Look (`fight4_page_film.py ops/previews/s589_layerclean pairs`)
13 pairs, 13 scenes, 0 fallbacks, scene edges move at most 1 px. All 13 contact sheets opened
(`ops/previews/s589_layerclean/sheet_*.png`). The pink sliver above blue's head in bodyhook_v_cross close / mid shot 5
is gone; no floating scrap beside or above a man in any shot; both men head to feet in every shot.
What is still there, and why it is not a scrap: where a punch goes past the other man's head the puncher's arm ends at
the wrist wrap at the head's edge (bodyhook_v_cross close/mid, bodyjab_v_jab_close_blue, jab_v_jab_close), or a part of
a glove shows just past the head (overhand_v_jab_mid, blue's jab glove behind red's head). These are joined to their own
arm and sit against the other man, where the glove really is in the take. A glove that the take covers cannot be drawn
whole without a new render - that stays for the render route (FIGHT4PIC3 masked renders), not this clean-up.

## Test lines
- `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 250 31`: `FIGHT4_PAGE 1920x945 seed=31: bouts finished 9, ... scroll False, errors 0`
- `python proto/twohands/tools/fight4_page_play.py <out> 1360 633 200 32`: `FIGHT4_PAGE 1360x633 seed=32: bouts finished 6, ... scroll False, errors 0`
- `python proto/twohands/tools/core2_page_random.py http://127.0.0.1:8797/core3.html 20 5`: `exchanges played 20 of 20`, `ERRORS []`
- `node --check proto/twohands/version.js`: OK (0.589.4)
- `python -m py_compile layers_cut.py layers_specks.py`: OK

No edit under proto/twohands/core/ or to fight4.html; no Godot, no render; not pushed.

LAYERCLEAN1 DONE
