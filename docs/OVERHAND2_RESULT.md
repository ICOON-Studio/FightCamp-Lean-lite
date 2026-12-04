# OVERHAND2 - result (S599, worker OVERHAND2)

The owner marked OVERHAND1's load, over the top and contact WRONG (Q-S294-384). Round 2 re-keys the take so the glove goes up and
back over his own head, then comes over and DOWN onto the top of the other man's head.

## What the owner sees
- Sheet: `docs/overhand2/overhand2_sheet.png` - rows: OVERHAND before (OVERHAND1), OVERHAND now (OVERHAND2), the game's rear hook,
  the game's cross; columns guard / load / over the top / coming down / contact / recover; the reads under it.
- Film: `docs/overhand2/overhand2_film.mp4` - the four side by side, real speed then half speed (ring camera, red throws).
- Board question: "Overhand round 2: glove over the top, coming down onto the head - OK?" with the sheet attached.

## The checker (new): `tools/overhand_read.py <frames dir>`
Reads the ring camera frames plus their part masks, and gives five checks:
1. TOP - before the contact, the glove top rises at least 0.25 of his head height above his own head, and above the target's eye line.
2. DOWN - the way into the contact (two frames before it, to the contact) goes down at 25-50 degrees.
3. CONTACT (landed runs) - the glove lands on the upper half of the head, with the forearm angled down (at least 10 degrees).
4. LEAN - his head goes forward (at least 0.3 head heights, measured against the middle of his own legs so the run's glide
   does not count as a lean) and down (at least 0.12); the lead glove stays above his chin; no boot lifts off the floor.
5. APART - it rises at least 0.35 head heights higher than the cross and the rear hook, and comes in at least 15 degrees steeper.

| men's runs (landed / blocked / missed at 3 ranges + short, both corners) | result |
|---|---|
| OVERHAND1, as shipped (`docs/overhand2/overhand1_read.txt`) | **FAIL 20 of 20** (no top, flat way in 0-16 deg, red lands at 0.64 of the head) |
| OVERHAND2, as installed (`docs/overhand2/overhand2_read.txt`) | **PASS 20 of 20** |

Landed, red / blue: glove above his head 1.38 / 0.80 head heights (before 0.39 / 0.11); way in 39.7 / 30.3 deg down (before
8.2 / 13.5); lands at 0.43 / 0.19 of the head from the top (before 0.64 / 0.49). The cross comes in at -9 deg, the rear hook
sweeps UP at -71 deg. The blocked runs read lowest on the way in (25-29 deg), still inside the band.

## How it was made
- No Mixamo clip has an overhand, haymaker or superman punch (all 487 clips in Downloads checked), so the take was keyed in
  Cascadeur from OVERHAND1's base (the cross): `ops/Tools/cascadeur/overhand2/author.py` (the keys come in as globals; the final
  take: LEAN_DEG=28 LAT_CM=14 PELVIS_DOWN=10 HEAD_UP=0.3 KN_MID=8:9.0 SH_UP=7 LOAD_OFF=-12,40,-6 TOP_OFF=4,44,27 MID_F=11
  MID_OFF=5,41,37 HAND_C=-12,149,96). In short: the body drives forward earlier, the rear shoulder rolls up, the glove goes high
  and forward at the top, the contact is near full reach, the hips drop.
- AutoPhysics was run (select / on / snap / off). It moved the take by 0.0 cm: the keys were already balanced.
- Baked with `tools/animo_bake.gd`. The take and the bake stay OUTSIDE the repo (`E:/FightCamp/wt_tmp/OVERHAND2/`, the pack is paid).
- Rendered through `godot_slot.py` + the hidden desktop, one windowed render at a time (`run_batches.sh` waits for any other
  windowed Godot): 20 runs, refused 0, gate failed 0. `tools/ground_lock.py` was run on every run before the checker and the install.

## Decided (by me, as the brief asks)
- WHY THE WAY IN WAS FLAT: the game's PunchAim eases a correction into the last 0.22 s, capped at 0.30 m forward, and a head
  punch aims at the lower face. Together they flattened the drop. Fixes: in the take (an earlier body drive, the glove high and
  forward at the top), plus `tools/pics2d_anim_overhand.gd` raising the landed target 0.08 m (to the forehead / temple). Only
  the overhand tool does this; Player2 and PunchAim are unchanged for every other punch.
- DOWN judges the last two frames into the contact (c-2 to c). The three-frame figure is printed (`down3_deg`), not judged: on
  the 3/4 ring camera the start of the drop reads as forward travel.
- The feet check is one-sided (a boot lifting off the floor), the same rule as GROUNDLOCK1.
- Only the light `_landed` tier exists for the overhand on main (Fight4RingRuns.ALT has no heavy/crit tiers landed), so only that
  tier was rendered; a missing tier falls back safely to it.
- WOMEN'S RUNS ARE NOT CHANGED: their tables were outside this task's files. Follow-up: render the women's set with the same take
  (`install.py w`), then the checker.
- The install changes the overhand rows only (verified: 20 runs in anim/frames.json, 40 in layers/frames.json, 10 in front.json,
  70 rows in Fight4LayerData.gd, nothing else). The web table's camera entry was restored to main's after the install script
  rewrote it.

## Tests
- `tests/fight4_overhand_runs_test.gd` -> `FIGHT4_OVERHAND_RUNS PASS runs=20 checks=667 fails=0`
- `tests/fight4_screen_test.gd` -> `FIGHT4_SCREEN failures=0 exchanges=22 rounds=3`, `RUNS missing=0` (men and women)
- `python tools/overhand_read.py proto/twohands/img/anim` -> `OVERHAND_READ PASS runs=20 fails=0`
- the same on OVERHAND1's frames from git HEAD -> `OVERHAND_READ FAIL runs=20 fails=20`

Version 0.597.37.
