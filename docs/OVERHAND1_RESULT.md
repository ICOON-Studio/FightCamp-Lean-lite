# OVERHAND1 - the overhand, keyed by us in Cascadeur, now has its own ring pictures (S597)

Owner S597: "do it your self , make the fighter leaning his body in and the punch coming from out and above behind him".
Brief: ops/research/TASK_OVERHAND1.md. Two workers: the first one keyed the take in Cascadeur and queued the renders; its
worktree was retired by mistake (fixed in ops/Tools/worktree_retire.py) and its files were salvaged. The second one (this
page) made a clean worktree off main (E:/FightCamp/wt/overhand1b), copied the salvaged files in, restarted the render
queues through godot_slot.py, put the pictures into the tables, and made the film, the sheet and the test.

## The take (keyed by the first worker)
- Base: OUR Animo Philly_Shell_Cross take (better weight shift onto the lead leg than the rear hook; the rear hook's
  turn is a horizontal swing, the overhand needs the cross's drive forward). Split in Blender, rigged in Cascadeur
  (Animo_Biped quick-rig), re-keyed by ops/Tools/cascadeur/overhand1/author.py, AutoPhysics on, exported, baked onto our
  boxer with tools/animo_bake.gd -> E:/FightCamp/wt_tmp/OVERHAND1/baked/animo_Overhand.res (outside the repo: the pack is paid).
- Numbers (readback of the take, analyse.py), beside the brief and the reference:

| | ours | brief | reference (coach's overhand, YouTube short, frames only, 3/4 front, read at 10 fps) |
|---|---|---|---|
| trunk lean at contact | 32.6 deg (guard 7.5) | 25-35 | ~35-40 deg |
| rear elbow above shoulder | 20 cm on the load, 27 cm at the top | 15-25 | at / a little above the shoulder |
| glove on the load | 24 cm behind the head line, 16 cm out | behind the head line | beside / behind the ear, out to the side |
| forearm down at contact | 24 deg | 20-40 | ~20-30 deg, fist turned over |
| load / arc / back to guard | 0.20 / 0.23 / 0.47 s | 0.15-0.2 / 0.18-0.25 / 0.35-0.5 | load+arc ~0.3 s, back ~0.5 s |
| head at contact | 40 cm forward, 15 down, 11 to the lead side | forward and down, off the line | forward and down |
| lead glove | at the chin every frame | up the whole time | up |
| feet | lead foot planted; rear heel lifts 4.5 cm and turns | heel turns and lifts | heel up |

Nothing of the reference was copied: its frames were read for the numbers only (E:/FightCamp/wt_tmp/OVERHAND1/ref_frames).

## The pictures
- tools/pics2d_anim_overhand.gd (new): pics2d_anim_react.gd with one change - the rear hook's runs made with the overhand
  take as the puncher's clip and saved under the overhand's names (same camera, offsets, gate, answers, masks, solo layers).
- Rendered on the hidden desktop through godot_slot (ops/Tools/cascadeur/overhand1/run_batches.sh, one windowed Godot at a
  time, watchdog-gated), px=1024, art=toon, layers=1 solo=1, as the other punch runs:
  - men: 20 runs (red + blue; landed / blocked / missed at Long, Mid, Close; the short one) - 4 batches, refused=0 gate_failed=0
  - women: 20 runs (set=w kit=swap, the same names), 4 batches, refused=0 gate_failed=0
  - film: red_overhand_landed and the rear hook + cross landed at 1/30 s around the contact (layers=0)
- ops/Tools/cascadeur/overhand1/install.py (new) puts them in: anim_web.py / layers_cut.py / layers_front.py for the web
  (proto/twohands/img/anim + img/layers; only the 20 overhand rows change, the overhand's "same_as" alias to the rear hook
  is gone), assets/fight4/men + men/layers (220 pair frames, 440 one-man frames, with .import files at the set's settings),
  and the overhand rows of Fight4Pics.gd (each run plays ITS OWN frames now) and Fight4LayerData.gd (40 layer rows, 20 POS,
  13 FRONT). Every other row of these generated tables is byte for byte as before (checked against HEAD). Women: the same
  into assets/fight4/women and Fight4PicsW.gd / Fight4LayerDataW.gd (the women's web tables are not kept in the repo since
  WOMENART2, so the tools ran on a staging copy under wt_tmp).
- Not changed: the overhand's knockout / get-up / rolled runs (they keep their rows), the screen's lookup code.

## Test
tests/fight4_overhand_runs_test.gd: every overhand punch run is in the .exe table and plays its own frames, every frame is on
disk, the contact is a frame, both men's layer rows exist, the web row is its own (no same_as), made with animo_Overhand,
passed the picture gate, and the landed contact is not the rear hook's picture.
Pass lines (worktree off main c19507661, after the import):
- `FIGHT4_OVERHAND_RUNS PASS runs=20 checks=667 fails=0` (men and women)
- tests/fight4_screen_test.gd (reads the changed tables): `FIGHT4_SCREEN failures=0 exchanges=22 rounds=3`, `RUNS missing=0` (men) and `RUNS women missing=0`

## Film and sheet
- docs/overhand1/overhand1_film.mp4 - overhand | rear hook | cross side by side, real speed then half speed.
- docs/overhand1/overhand1_sheet.png - guard / load / over the top / contact / recover for the three, and the numbers.
- docs/overhand1/overhand1_side_sticks.png - the take from the side and the front as sticks (the ring camera is 3/4, so
  the load's "glove behind the head" reads best here).

## What I looked at (contact frames, full size)
All 20 men's contact frames: landed - the red glove on the blue man's head (and the blue glove on red's), the puncher
leaning in over his lead leg; blocked - the glove on the raised guard; missed - the glove passes over the ducking head;
short - the glove short of the head with a clear gap. All 20 women's contact frames: the same reads (landed on the head, blocked on the guard, missed over the duck, short clear).
Seen weak spots (for the critic and the next round): at the ring camera's 3/4 angle the load (glove out and up behind the
head) is less visible than from the side; the landed contact reads more "over the guard" than a steep downward chop.

## Critic (for the main session to run)
```
python tools/video_critic_frames.py docs/overhand1/overhand1_film.mp4 --brief docs/overhand1/critic_brief.md --fps 10 --dense 1,3 --out docs/overhand1/overhand1_film.critic.md
```
Bar 7. The brief asks: does it read as an overhand (lean in, glove from out and above behind, landing over the top), does
it look human, is the landing seen, is it different from the rear hook, and what to change to reach 10.

## Board
Question posted (Q-S294-384): "Overhand: lean in, the glove from out and above behind - OK?" (OK | Needs changes), the sheet attached.

## For the main session
Export a build (sh tools/export.sh) after collecting: the overhand card now plays its own pictures in the .exe and on the web page.

OVERHAND1 DONE
