# FIGHT4PIC - the trade in one picture (S588, console worker)

Brief: `ops/research/TASK_FIGHT4PIC.md`. Page: `proto/twohands/fight4.html` v0.588.1 (http://127.0.0.1:8797/fight4.html).
Prior research followed: `docs/LAYERS0_RESULT.md` / `docs/LAYERS1_RESULT.md` (one man per picture, the page places him,
the contact is the render's, layers preloaded, spots read once when a run starts). No render, no Godot, no rule change,
nothing under `proto/twohands/core/` touched.

## What plays now (the rule in three lines)
1. When the log holds his punch followed by the punch of the man who answered "Trade" (same exchange), the two punches are
   ONE scene: each man drawn from his own attack run's one-man layers, the two runs lined up on their contact (offs 0), so
   both gloves travel at once. A trade punch that knocks down or ends the bout plays as before (`koRuns`).
2. After the contact a man who was HIT shows the frames after the contact of the other man's landed run (his reaction); a
   man who was missed keeps his own frames to the end. The man whose punch landed is drawn in front.
3. The men stand on the guard spots of the picture the page shows between exchanges (`blue_guard_bob[_r<d>]`) plus their
   own movement toward each other; both step in at once, so the two steps are scaled to close only the longer one's gap.
   The scene ends with a short hold and 3 guard frames that ease each man back to his spot (x0.45 a frame), so the idle
   picture that follows lands within about a pixel.

Code: `proto/twohands/fight4_layers.js` (58 lines: the plan of the scene - which layer, where) and `fight4.html` (the
trade detection `isTrade`, `playTrade`, two layer pictures in the ring). `?fast=1` pushes both run names into
`window.f4Played`. `window.f4Trades` records each trade: the pair, who was hit, the jump of each man at the scene's start
(`startPx`) and at its end (`endPx`), or why it fell back (`fallback`).

Also fixed on the way (a defect seen while reading the page): the Body Cross (`bcross`) had no picture family, so it
played no picture at all; it now plays the body cross runs.

## The filmed pairs (headless Edge, a shot every ~80-100 ms, sheets opened by the worker)
`python proto/twohands/tools/fight4_page_film.py <out> pairs` plays each named pair through `window.f4.trade` (the same
`playTrade` the bout uses); `... <out> trade 6 7` plays a real bout answering "Trade" whenever it is offered.
Sheets are cropped to the men (the ring's labels hidden for the film only), under `ops/previews/s588_fight4pic/`:

| Pair | Range | Sheet | Edge jumps (px, start / end) | Read by eye |
|---|---|---|---|---|
| jab v jab | Long | `sheet_jab_v_jab_long.jpg` | 0 / 0.1 | both arms out in the same two shots, the jabs cross; both heads snap; no overlap after the step scaling |
| cross v jab | Mid | `sheet_cross_v_jab_mid.jpg` | 0 / 0.3 | blue's cross and red's jab out together; both react |
| hook v cross | Close | `sheet_hook_v_cross_close.jpg` | 0 / 0.4 | red's hook and blue's cross meet at the heads in one shot |
| body jab v cross | Mid | `sheet_bodyjab_v_cross_mid.jpg` | 0 / 1.0 | blue dips with the body jab while red's cross passes over him; red folds |
| overhand v jab | Mid | `sheet_overhand_v_jab_mid.jpg` | 0 / 0.2 | red's overhand and blue's jab out together; both react |
| cross v jab, the trade jab MISSES | Mid | `sheet_cross_v_jab_trade_misses.jpg` | 0 / 0.5 | both throw; only red reacts, blue keeps his cross to the end |
| (extra) cross misses v hook | Close | `sheet_cross_misses_v_hook_close.jpg` | 0 / 0.8 | blue's hook lands, red's cross goes on; red reacts |
| real bout, overhand missed v hook | Close | `sheet_real_bout_overhand_missed_v_hook.jpg` | 0 / 0.5 | from the real rules and log |
| real bout, uppercut v hook | Close | `sheet_real_bout_uppercut_v_hook.jpg` | 0 / 0.3 | both land, both react |
| real bout, jab missed v hook | Mid | `sheet_real_bout_jab_missed_v_hook.jpg` | 0 / 0.5 | only red reacts |

All jumps are well under the 8 px bar (numbers from `window.f4Trades`, `pairs.json` beside the sheets). Both men head
to feet in every shot, the same framing as today's pictures (the heads sit close to the ring's top edge, as before).

## Pairs that fall back to today's two runs
A trade falls back when a run it needs has no one-man layers (`frames.json` has none for these at any range):
- `red_jab_landed_r1`, `blue_jab_landed_r1` (the jab landed at Close) - no layers for either man;
- `red_body_jab_landed_r1`, `blue_body_jab_landed_r1` (the body jab landed at Close);
- `blue_body_hook_landed`, `_r2`, `_r1` (blue's body hook landed, every range).
No stand-in fits: a Mid jab drawn at Close puts the glove through his head, so these play the old two runs. They are
common - in a fast bout answering Trade every time (seed 7), 7 of 11 trades fell back, all red jab / body jab landed at
Close. **Layers for the five runs above (a LAYERS cut, `tools/layers_cut.py`, no new render) would make every trade one
picture**; that is the next step if the owner wants it.

## Test lines
- page module extracted and `node --check`: OK; `node --check proto/twohands/fight4_layers.js`: OK; `node --check proto/twohands/version.js`: OK
- `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 400 11`: `bouts finished 12 ... stage {'w': 1920, 'h': 945, 'low': 912, 'scroll': False}, errors 0`
- `python proto/twohands/tools/fight4_page_play.py <out> 1360 633 300 12`: `bouts finished 10 ... stage {'w': 1286, 'h': 633, 'low': 611, 'scroll': False}, errors 0`
- `node proto/twohands/core/fight4_check.mjs`: `FIGHT4_CHECK ok=67 bad=0` (untouched; the brief said 55 - the launching session added the switch checks in 2a07265f8 meanwhile)
- `?fast=1` bout answering Trade (seed 7): 11 trades, 4 scenes, 7 fallbacks, both run names pushed in order for every scene, 0 page errors
- film runs: 0 page errors; watchdog GREEN before each

## What looked wrong and was left
- A MISSED punch in a trade uses the missed run's attacker frames; those runs were rendered against a man who slipped
  away, so in a trade (where he stands still) a missed cross or overhand passes very close to his head - it can read as
  a graze. A true "trade miss" would need its own render (over the shoulder); not done (no render in this task).
- The attacker's own backward movement in a missed run (the render backed red 0.43 m off on a cross missed at Close) is
  dropped: in the trade he only moves toward the other man.
- At the contact the hit man changes from his punch pose to his reaction pose in one frame (his arm comes back at once);
  at 75 ms a frame it reads as the head snapping, but it is a cut, not a blend.
- The caption shows both lines during the scene ("Iron Jab / You Jab"), then the second line alone, as before.

FIGHT4PIC DONE

## FIGHT4PIC2 - the missing one-man layers (S588, console worker)

Brief: `ops/research/TASK_FIGHT4PIC2.md`. Prior research followed: LAYERS0 / LAYERS1 (one man per picture cut from the
frame's part mask, placed by the page) and FIGHT4PIC above. No render, no Godot, nothing under `proto/twohands/core/`.

### Why each run had no layers (read from `img/anim/frames.json`, `img/layers/frames.json`, LAYERS1_RESULT)
| run | two-man run | masks | why no layers | done |
|---|---|---|---|---|
| `red_jab_landed_r1` | yes, 11 frames | 11 | never cut: the Close runs were rendered with masks in ROLLPIC1 (S584, 14a2df482), after LAYERS1's cut, and nobody ran `layers_cut.py` on them | cut |
| `blue_jab_landed_r1` | yes, 11 | 11 | same | cut |
| `red_body_jab_landed_r1` | yes, 10 | 10 | same | cut |
| `blue_body_jab_landed_r1` | yes, 10 | 10 | same | cut |
| `blue_body_hook_landed` / `_r2` / `_r1` | yes, 11 each | **none** | the south=blue masked render was REFUSED by the picture gate (head 0.570 m from the other body, gate 0.60), so LAYERS1 restored the old unmasked picture | not done (no render in this task) |

Cut: `python proto/twohands/tools/layers_cut.py only=red_jab_landed_r1,blue_jab_landed_r1,red_body_jab_landed_r1,blue_body_jab_landed_r1`
-> `LAYERS_CUT runs=4`, 84 new layer pictures. `git diff` of `img/layers/frames.json`: 348 lines added, 0 removed (8 new
rows, no existing row touched; the camera key rewritten with the same value).

Anchors (as LAYERS1): the run's first gap v the Close hold's (`*_guard_bob_r1` 0.679 / 0.682, `*_guard_r1` 0.659-0.676):
red jab 0.695, blue jab 0.676, red body jab 0.633, blue body jab 0.692 - all within 0.05 m (bar 0.08). The man who stands
moves at most 0.007 m frame to frame before the contact (bar 0.03); after it the hit man's reaction moves him (up to 0.10 m,
the render's snap back). Red's jab at Close moves his feet 0.27 m back over the run, as his jab at Mid does (the render's own).

### Still missing - the render line for a later session (do not run it as is: the same take failed the gate)
`python ops/Tools/godot_slot.py run --who <task> -- python tools/hidden_desktop.py run --timeout=3000 --log=<dir>.log
C:/Users/user/AppData/Local/Programs/Godot/Godot_v4.7.2-stable_win64.exe --path . --windowed --resolution 1920x1080
--audio-driver Dummy --fixed-fps 60 --script res://tools/pics2d_anim.gd -- <dir> art=toon set=m only=blue_body_hook_landed
layers=1 south=blue range=<3|2|1>` (three renders, one at a time), then `anim_web.py` and
`layers_cut.py only=blue_body_hook_landed`. The take put blue's head 0.570 m from red's body (gate 0.60): the pose (or the
gate, the owner's call) has to change first, or the render is refused again.

### On the page (headless Edge, sheets opened by the worker, under `ops/previews/s588_fight4pic/`)
`fight4_page_film.py <out> pairs` gained six pairs (jab v jab Close; body jab v jab Close, red and blue leading; body hook
v cross Close / Mid / Long):
| pair | result | edge jumps start / end (px) | sheet | read by eye |
|---|---|---|---|---|
| jab v jab Close | scene | 0 / 0.3 | `sheet_jab_v_jab_close.jpg` | both jabs out in the same three shots, both heads snap, both back to guard |
| red body jab v blue jab Close | scene | 0 / 0.6 | `sheet_bodyjab_v_jab_close.jpg` | red dips to the body as blue's jab passes over; blue folds, red snaps |
| blue body jab v red jab Close | scene | 0 / 0.9 | `sheet_bodyjab_v_jab_close_blue.jpg` | blue dips in with the body jab, red's jab lands on his head; both react |
| blue body hook v red cross Close / Mid / Long | **fallback** (`blue_body_hook_landed*` has no layers) | - | - | plays the old two runs, as before |
| real bout, red jab Close v blue hook | scene | (f4Trades) | `sheet_real_bout_jab_close_v_hook.jpg` | from the real rules: jab and hook out together, both react |
| real bout, red body jab Close v blue hook | scene | | `sheet_real_bout_bodyjab_close_v_hook.jpg` | body jab under, hook over, both react |
Both men head to feet in every shot, nobody doubles or slides, all edge jumps under 1 px (bar 8). Seen and left: at Close
the men's front feet overlap for two shots of the body jab (the 3D takes stand that close); at the contact a sliver of the
landing glove shows beside the hit man's head (the glove behind his head in the take, the mask cut is right).

Trade bout `fight4_page_film.py <out> trade 6 7`: **7 trades, 7 scenes, 0 fallbacks** (3 of them a red jab / body jab
landed at Close, which fell back before this cut: 4 scenes, 3 fallbacks on the same bout). The FIGHT4PIC ?fast=1 bout
(seed 7, 11 trades) had all 7 of its fallbacks on these Close jab / body jab runs. Only blue's landed body hook still
falls back.

### Test lines
- `node --check proto/twohands/version.js`: OK (0.588.3)
- `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 250 31`: `bouts finished 8 ... stage {'w': 1920, 'h': 945, 'low': 912, 'scroll': False}, errors 0`
- `python proto/twohands/tools/fight4_page_play.py <out> 1360 633 200 32`: `bouts finished 6 ... stage {'w': 1286, 'h': 633, 'low': 611, 'scroll': False}, errors 0`
- `python proto/twohands/tools/core2_page_random.py http://127.0.0.1:8797/core3.html 20 5`: `exchanges played 20 of 20 ... ERRORS []`
- film runs: 0 page errors; watchdog GREEN before each

FIGHT4PIC2 DONE


## FIGHT4PIC3 - blue's landed body hook gets its one-man layers (S589, console worker)

Brief: `ops/research/TASK_FIGHT4PIC3.md`. Prior research followed: FIGHT4PIC2 above (the render line, "the pose moves, the
gate stays"), LAYERS1 (a refused render keeps the old picture), PICSFIX1 (the body hooks read 0.54-0.60 head clear).

### The cause
The "move back by what the gate misses" step was not skipped: it ran, and it went round in a circle. On `pro_body_shot`
(the first take in `pics2d_set.gd` FAMILIES, which the still search had passed) stepping blue back by the head miss made
the glove fall short of red's ribs, and the step in that lands the glove puts blue's head back inside 0.60 - no step along
the line passes both, so the fourth try was kept at 0.569.

### Gate numbers at the contact frame, Long (`STAGE_FIT` lines; masked, south=blue)
| run | take | try | step m | apart_m | feet_m | head_clear_m | hit_m | result |
|---|---|---|---|---|---|---|---|---|
| red body hook (passes) | pro_kidney_shot | 0 | 0.556 | 0.748 | 0.264 | 0.697 | 0.005 | PASS |
| blue body hook, before | pro_body_shot | 0 | 0.410 | 0.651 | 0.176 | **0.556** | 0.003 | head in the other body |
| | | 1 (stepped back) | 0.346 | 0.715 | 0.241 | 0.619 | **0.061** | glove short |
| | | 2 (stepped in) | 0.397 | 0.664 | 0.189 | **0.569** | 0.013 | head in the other body |
| | | 3 | 0.346 | 0.715 | 0.241 | 0.619 | **0.061** | glove short -> refused (0.569 kept) |
| blue body hook, after | pro_kidney_shot | 0 | 0.497 | 0.768 | 0.298 | **0.729** | 0.004 | PASS (all three ranges the same) |

### The fix
Step (b) of the brief: the other take, `pro_kidney_shot` - the take red's body hook already uses and the one the old
unmasked pictures of this run already showed (their table rows said `pro_kidney_shot`), so the picture the page plays is
the same punch; it now has masks. Picked with the tool's existing `take=` argument on the render line: no code path and no
bar changed. The only edit to `tools/pics2d_anim.gd` is one `STAGE_FIT` print in the pose step (the gate's numbers per
try, so the next refusal says why). No lean was needed; `tools/pics2d_gate.gd` untouched.

### Render lines as run (one at a time; watchdog GREEN and no ArcheAge before each)
`python ops/Tools/godot_slot.py run --who FIGHT4PIC3 -- python tools/hidden_desktop.py run --timeout=3000 --log=<dir>.log
C:/Users/user/AppData/Local/Programs/Godot/Godot_v4.7.2-stable_win64.exe --path . --windowed --resolution 1920x1080
--audio-driver Dummy --fixed-fps 60 --script res://tools/pics2d_anim.gd -- <dir> art=toon set=m only=blue_body_hook_landed
layers=1 south=blue range=<3|2|1> take=pro_kidney_shot`
- range=3: `PICS2D_ANIM runs=1 frames=11 refused=0 gate_failed=0`
- range=2: `PICS2D_ANIM runs=1 frames=11 refused=0 gate_failed=0`
- range=1: `PICS2D_ANIM runs=1 frames=11 refused=0 gate_failed=0`
Then `anim_web.py <r3> <r2> <r1> --strips ops/previews/s589_fight4pic3/strips` -> `ANIM_WEB kept=3 skipped=0` (git: the three
rows gained `masks` (+ `range` on the Long row), 40 lines added, 0 removed) and
`layers_cut.py only=blue_body_hook_landed` -> `LAYERS_CUT runs=3`, 66 layer pictures, `img/layers/frames.json` 270 lines
added, 0 removed (three new rows, nothing else touched).

### On the page (headless Edge; sheets opened by the worker, `ops/previews/s589_fight4pic3/`)
| pair | before | after | edge jumps end (px, blue / red) | sheet |
|---|---|---|---|---|
| blue body hook v red cross Close | fallback | **scene** (12 shots) | 0.2 / 1.0 | `sheet_bodyhook_v_cross_close.jpg` |
| blue body hook v red cross Mid | fallback | **scene** (12 shots) | -0.1 / 1.0 | `sheet_bodyhook_v_cross_mid.jpg` |
| blue body hook v red cross Long | fallback | **scene** (11 shots) | 0.2 / 0.9 | `sheet_bodyhook_v_cross_long.jpg` |
Start jumps 0 on all three (bar 8). The other ten pairs: scene before and after. Strips of the three runs:
`ops/previews/s589_fight4pic3/strips/`. Read by eye: both men head to feet in every shot; blue's hook and red's cross out
in the same two shots, blue's glove on red's ribs at the contact, blue's head clear of red's trunk; red folds, blue's head
snaps; both back to guard. Nothing drawn on or near the men.
Trade bout `fight4_page_film.py <out> trade 6 7`: 7 trades, 7 scenes, 0 fallbacks before and after (that bout has no blue
landed body hook; the pairs above are the check for it).

### Seen in the trade scene
- The hit man's reaction is a cut, not a blend: red goes from punching to folded in one shot (shot 5 -> 6), blue's head
  from the cross to the snap the same way.
- A missed punch passes close to the head: still true in the miss pairs (cross misses v hook Close); not touched here.
- New, small: at the contact shot (5) a frayed pink sliver of red's cross glove shows just above blue's head - the glove
  behind his head in the take, cut by the mask (the same kind of sliver FIGHT4PIC2 saw beside the head on the Close jabs).

### Test lines
- `node --check proto/twohands/version.js`: OK (0.589.1)
- `fight4_page_play.py <out> 1920 945 250 31`: `bouts finished 9 ... stage {'w': 1920, 'h': 945, 'low': 912, 'scroll': False}, errors 0`
- `fight4_page_play.py <out> 1360 633 200 32`: `bouts finished 6 ... stage {'w': 1286, 'h': 633, 'low': 611, 'scroll': False}, errors 0`
- `core2_page_random.py http://127.0.0.1:8797/core3.html 20 5`: `exchanges played 20 of 20 ... ERRORS []`
- film runs: `errors []`

FIGHT4PIC3 DONE
