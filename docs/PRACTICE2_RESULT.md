# PRACTICE2 (S615) - the practice room he can actually play

**Every punch closes to its own reach and then lands (the uppercut included), W / S / A / D mean toward him / away /
circle him no matter where the camera is, V flips between the lens behind his shoulder and the side-on one, and the whole
keyboard and pad are on one card that is drawn from the same table the keys come from.**

The study the work follows: `docs/PRACTICE2_CONTROLS_STUDY.md` (two hands on two buttons, modifiers for the punch type,
forward means toward the other man, a camera that looks after itself) with `docs/PRACTICE1_RESULT.md` (this room's own
lens, take library and film pattern), `docs/CAGEWALK1_RESULT.md` (a hold as chained step takes),
`docs/FIGHT3D2_RESULT.md` (a step in before a punch), `docs/RINGMOVE1_RESULT.md` (what makes a planted foot slide) and
`ops/research/GDSCRIPT_TRAPS.md` - and `FIGHTPLAYER2` (the fight player's own method: a punch aims, the plan stands the
puncher at the take's measured reach and a step in closes the rest) and `J51_FIGHT_CAMERA_CRAFT.md` (what a broadcast
camera does, which is what camera B is). `python ops/Tools/prior_research.py practice room controls camera step in
reach` names both.

Branch `practice2`, one commit per part: `372755025` (reach), `3daaa067b` (movement), `7ff79283d` (cameras), `828995d27`
(keys), then `0dadeacbb` (the CAMPAD1 probe re-aimed at the brief's frame) and `12ed34514` (the films, the still tool and
this file). Nothing outside `scripts/freeplay`, `tests/`, `tools/practice2_stills.py` and `docs/practice2/` was touched.

---

## 1. THE REACH TABLE - measured, not typed

Measured by `scripts/freeplay/Practice2Reach.gd` (a probe, the same one on both trees): the dummy is stepped away from
0.62 m (main) / 0.56 m (this branch) to 2.00 m in 5 cm steps and every punch row is thrown from each cell; a cell is
"landed" when the room's own outcome event says landed. BEFORE = `origin/main` (S615 merge `0da3e4999`).

| punch | BEFORE lands from .. to | AFTER lands from .. to | AFTER the room's own measured band |
|---|---|---|---|
| jab / head | 0.62 .. 0.92 | **0.56 .. 1.31** | 0.58 .. 1.24 |
| jab / body | 0.62 .. 1.12 | **0.56 .. 1.41** | 0.56 .. 1.41 |
| cross / head | 0.62 .. 0.97 | **0.56 .. 1.31** | 0.56 .. 1.25 |
| cross / body | 0.62 .. 1.07 | **0.56 .. 1.41** | 0.56 .. 1.39 |
| lead hook / head | 0.62 .. 1.02 | **0.56 .. 1.36** | 0.69 .. 1.26 |
| lead hook / body | 0.62 .. 0.77 | **0.56 .. 1.11** | 0.56 .. 1.02 |
| rear hook / head | 0.62 .. 0.92 | **0.56 .. 1.26** | 0.56 .. 1.20 |
| rear hook / body | 0.62 .. 1.07 | **0.56 .. 1.41** | 0.56 .. 1.39 |
| rear uppercut / head | 0.62 .. 0.77 | **0.56 .. 1.06** | 0.56 .. 1.04 |
| rear uppercut / body | no take | **no take (GAP)** | - |
| **lead uppercut / head** | **lands at NO distance** | **0.56 .. 0.96** | 0.56 .. 0.98 |
| lead uppercut / body | no take | no take (GAP) | - |
| overhand / head | 0.62 .. 0.77 | **0.56 .. 1.11** | 0.56 .. 1.02 |
| overhand / body | no take | no take (GAP) | - |

- **The red row is the lead uppercut: on main it landed at no distance at all** (the owner's "the uppercut is impossible
  to connect"); the rear uppercut landed only from 0.62 to 0.77 m, closer than the room let him stand for long.
- The 5 cm table is coarser than the room: the room reads each take's own band from its glove path
  (`FreeReach.measure`, all SkeletonModifier3D layers off, the room's own touch window of +0.15 s / -0.08 s and 0.12 m of
  glove slack) - column 4. The two disagree by up to about 0.10 m (a couple of 5 cm cells either way) because the stepped
  table rounds to the cell that lands; the room's own band is what the step in is planned against.
- **How it lands now**: a punch first TURNS him to the opponent about a planted ball (the room's own turn rule, never a
  spin with both feet down), and if the gap is longer than the take's own band he takes ONE of the room's own step takes
  (up to 0.45 m) and throws it as that step's feet land - never a slide, never a bent take, no new take, no correction
  layer. Nothing lands the gap inside the band: he throws it where he stands and it misses (measured above: the "misses"
  column and the REACH lines).
- **The closest two men may stand is now 0.56 m** (`FreeTarget.keep_m` / `player_mark.keep_m`, set at room open from the
  middle of the shortest take's own band), down from 0.62 - so the uppercut and the hooks have somewhere to land. The old
  0.85 m step-in refusal is gone with it.

## 2. THE KEYS - one table, and the card is drawn from it

`FreeKeys.TABLE` is the only place any key is written: `ensure()` turns each row's bindings into Godot's InputMap and
`FreeHud` prints the same rows as the on-screen card (the room's own card, bottom left, H hides / shows it; it fades after
10 s). The card is three columns - the key, what it does, the pad's own key - and then the takes we do not own.

| key / mouse | what it does | the pad |
|---|---|---|
| W / S | **camera A**: toward him / away. **camera B**: away from the camera / toward it (hold: he keeps walking) | left stick up / down |
| A / D | **camera A**: circle him. **camera B**: across the picture - his side closes the gap (hold) | left stick left / right |
| SHIFT + a direction | hold: quick steps (the loose gear). TAP: the defence below | LT + stick |
| V | camera A / camera B - **the move keys are read from the lens you are on** (see the last section) | right stick click |
| LEFT MOUSE / RIGHT MOUSE | the left hand / the right hand: jab / cross | X / Y |
| E + a mouse button | that hand throws a hook | A / B |
| Q + a mouse button | that hand throws an uppercut | A + X / B + Y |
| CTRL (or LB) + any punch | to the body | LB + a punch |
| F | the overhand | RB + Y |
| SPACE (hold) | guard | RT (hold) |
| SHIFT + A / D (tap) | slip left / slip right | LT + stick left / right |
| SHIFT + S (tap) | pull the head back | LT + stick down |
| SHIFT + W (tap) | duck in | LT + stick up |
| V | camera A (behind the shoulder) / B (side-on) | right stick click |
| T | the takes panel | Guide |
| H | this card | Back |
| F1 F2 F3 | the dummy jabs / moves / covers | d-pad up / left / right |
| ESC | back | START |

- **A mouse button is a hand, and E / Q change what that hand throws** - that is why they are held, and why the seven
  letter keys that used to throw punches (J K U I O L P) and the four the old defence sat on (Q E C R) are gone from the
  room. `FreeKeys.mouse_punch` resolves it.
- The pad's face buttons are a CHORD (A + X is the lead uppercut), so they are read in code (`FreeKeys.pad_punch`) and not
  from the map; a single button waits 3 frames (`CHORD_FRAMES`) for its partner so pressing A and X together never throws
  a hook first.
- **How a tap and a hold are told apart**: SHIFT with exactly one direction held starts a clock. Let go inside 0.18 s
  (`FreeKeys.TAP_S`) and the defence plays the moment he lets go; hold longer and it is the quick walk and nothing else
  happens. The step keys walk the whole time, so a defence is never cut by a step. In the film a slip reads as a short
  step into the dodge and back out (frames 42-50 of camera A / B).
- Old letter keys are not merely unbound: `tests/freeplay_test.gd` and `tests/practice2_test.gd` assert that no punch and
  no defence has a keyboard event of its own, and that every key, mouse button, pad button and stick axis the table names
  really is in the map. The room is also played by hand in the test: the real left mouse button, E + left, Q + right and
  CTRL + right are pushed through the room as input events and the punch that comes out is the card's.

## 3. THE CAMERAS (V, and the room remembers)

- **A "behind the shoulder"** (`scripts/freeplay/FreeLens.gd`): 0.90 m behind and 1.15 m to the side of his rear hand,
  1.55 m up, aimed a third of the way from the pair's chests to the opponent's and 0.05 m above it, fov 55. (Round 1
  shipped 1.9 / 0.55 / aimed between the chests - the owner's "CAMERA A HIDES THE OPPONENT"; **see CAMERA A - ROUND 2 at
  the end of this file** for the ruler, the sweep and the new numbers.) It follows the line between the men by
  itself, eased (0.30 s), never swinging quicker than 120 deg/s, never inside a man (0.4 m) or outside the ropes (2.55 m),
  with RopeFade over whatever stands between it and the men. The mouse and the right stick only NUDGE it (up to 25 deg
  round his fighter) and it settles back in 1.2 s. **The old right-mouse drag is gone: the right button is a punch now.**
- **B "side-on"**: today's follow lens - square to the pair, both men in frame, no drag.
- V switches at any time; the room opens on the camera he used last, from its own one-line settings file
  `user://practice_room.cfg` (`[room] camera`), and A the first time. The game's broadcast lens is no longer on a key.
- Camera A also works in free play (one boxer and a bag): the lens falls back to the bag instead of reading a second man
  that is not there.

## 4. THE FILMS (both in `E:/FightCamp/Lean/ops/previews/s615_practice2/`, opened by me)

`scripts/freeplay/Practice2Film.gd`, one lens a run, 55 s, no cuts, `--fixed-fps 30`, 1920x1080 on the hidden desktop,
driven through the REAL keys above (mouse clicks for the hands, E / Q held, CTRL for the body, SHIFT taps, H for the card).
Both runs print the same events:

```
PRACTICE2FILM camera=A frames=1650 secs=55.0 thrown=11 landed=9 blocked=1 rocks=0 his_jabs=0 slipped=0 taken=0
PRACTICE2FILM camera=B frames=1650 secs=55.0 thrown=11 landed=9 blocked=1 rocks=0 his_jabs=0 slipped=0 taken=0
```

Each punch is thrown from 0.15 m BEYOND its own measured band (so the step in is what makes it land): rear uppercut
0.10 m off the leather, lead uppercut 0.11, jab 0.11, cross 0.09, lead hook 0.07, rear hook 0.11, body jab 0.12, body
cross 0.11, overhand 0.04 - then one from beyond a step's own travel that misses by 0.61 m (the honest one) and one into
the dummy's cover that is BLOCKED. Between them: forward / back / both circles / the loose gear, two slipped jabs and a
pull back, the guard, and the dummy's own switches.

- Films: `E:/FightCamp/Lean/ops/previews/s615_practice2/practice2_A.mp4` and `practice2_B.mp4` (not in git).
- Contact sheets, one frame a second, four a sheet: `docs/practice2/sheet_a1_01.jpg` .. `sheet_a3_01.jpg` (the same for
  `b1`..`b3`) - the six 0-47 s sheets of the two lenses. (The brief says `docs/practice2/*.png`; these are .jpg at the
  quality `tools/film_sheets.py` writes, as `docs/practice1/` already is.)
- **Stills of every punch at contact**, camera A beside camera B: `docs/practice2/punches.jpg`, and the 28 singles in
  `docs/practice2/punches_stills/` (`tools/practice2_stills.py` picks the frame one 30th of a second before each event).
- What I saw: on B both men are head to feet in every tile; on A his own fighter is in frame from the knees up and the man
  he faces whole (`CAMERA A ... his own knee out 0` over 1800 frames of scripted play). The glove reaches the leather in
  every still - the uppercut (both hands), the hooks, the body shots and the overhand all read as landed punches. The
  loose gear's shuffle in the film is where the feet are least convincing (see the gaps).

## 5. GAPS - what is not right, and what we do not own

1. **Four+ takes we do not own** - named on the card, never faked by mirroring a take: REAR HOOK TO THE BODY (the body
   cross plays), UPPERCUT TO THE BODY (either hand), OVERHAND TO THE BODY. Pressing them does nothing at all.
2. **The lead uppercut take we DO own is weak**: it lifts the glove over the crown on its way up, so a head shot reads as
   an overhand-ish lift (frames 2 of `punches.jpg` on both lenses). Kept and named on the card rather than hidden.
3. **The loose gear (SHIFT held) drags a planted ball 26-59 mm a step.** Measured on both trees with the same ruler
   (`scripts/freeplay/Practice2Slide.gd`): the numbers are identical in free play, where no practice-room code runs, and
   the gear plays the same refit takes at `FreeBoxer.QUICK_SPEED 1.25`, which this task does not change - so it is the
   takes' own foot data at 1.25x, not this part's step or pair code. The walk the movement uses is clean (below).
4. **A step taken with a side key held (the circle's own correction step) drags 24-39 mm** on about 1 step in 10: the room
   turns him while he circles and, with both balls down, `FreeFeet.pivot` turns about his body rather than about a ball.
   The circle's own two rulers pass (gap drift 0.00-0.10 m over 2 s, bearing turned 12-61 deg).
5. **The step in is capped at 0.45 m** (the brief's limit): past the far end of a band by more than that, he throws in the
   air and misses (measured: jab 1.38 m, cross 1.39, lead uppercut 1.12, rear uppercut 1.18 ...).
6. ~~**Camera A is a wide lens**~~ - **FIXED IN ROUND 2** (the section at the end of this file): the owner found that
   lens hid the man he was fighting behind his own back and legs in 946 of 1800 frames. It now stands 0.90 m behind and
   1.15 m to his side with the aim a third of the way onto the opponent: 0 frames hidden, and the "his own fighter from
   the knees up" gate became from the HIPS up (the owner allowed it: the close lens cuts him at the thigh).
7. **The duck in (SHIFT + W) plays `pro_left_weave`**, the only weave we own - so it reads as a left weave whatever
   direction he ducked. Named here rather than faked.
8. The pad's chords are read from the device every frame, so a controller must be connected for them (keyboard and mouse
   are unaffected); nothing was tested on a physical pad.

## 6. RESULT lines

```
RESULT: tests/practice2_test.gd -> PRACTICE2 failures=0
    REACH jab/head from 0.56 landed, from 1.13 landed, from 1.38 missed; jab/body 0.56 / 1.30 / 1.55 missed;
          cross/head 0.56 / 1.14 / 1.39; cross/body 0.56 / 1.28 / 1.53; lead hook/head 0.56 / 1.15 / 1.40;
          lead hook/body 0.56 / 0.91 / 1.16; rear hook/head 0.56 / 1.09 / 1.34; rear hook/body 0.56 / 1.28 / 1.53;
          rear uppercut/head 0.56 / 0.93 / 1.18; lead uppercut/head 0.56 / 0.87 / 1.12; overhand/head 0.56 / 0.91 / 1.16
          (rear uppercut/body, lead uppercut/body, overhand/body: GAP - no take)
    MOVE forward held 1 s: 1.57 -> 1.22 m (-0.35), 2 steps; back held 1 s: 0.88 -> 1.28 m (+0.40)
    MOVE camera B (S615b): 8 of 8 key-and-lens cases follow the picture, 5 gap cases agree (see the last section)
    MOVE fp_left flat-footed 2 s: gap 0.69 -> 0.77 m (+0.08), bearing turned 44 deg (43 deg with the camera turned 90);
          loose 2 s: +0.01 m, 61 deg (0.00 m, 60 deg)
    MOVE fp_right flat-footed 2 s: gap 0.70 -> 0.61 m (-0.10), bearing turned 12 deg (13 deg turned 90);
          loose 2 s: +0.02 m, 45 deg (-0.08 m, 53 deg)
    STOP forward held at the closest distance 0.61 m: 0 steps, a planted foot moved 0.1 mm, body jitter 2.5 mm a frame
    CAMERA A 60 s: 1800 frames, not framed 0 (his hips are the gate; his knee out 321), inside a man 0, outside the
          ropes 0, worst swing 66 deg/s, nearest 1.25 m; OCCLUSION 0 of 1800 hidden (100% clear)
    CAMERA B 60 s: 1800 frames, not framed 0 (his knee out 0), inside a man 0, outside the ropes 0, worst swing 40 deg/s,
          nearest 1.85 m; OCCLUSION 0 of 1800 hidden (100% clear)
          (the 60 s script drives the room's own steps, so both lenses are asked the same question - S615b)
    CAMERA V: A -> B -> A, saved as B, a fresh room opens on B
    SLIDE judged (the walk and the punch step in): steps=9 median 0.0 mm p95 8.9 mm worst 17.8 mm, 1 over 12 mm
    SLIDE loose (measured, not judged): steps=14 worst 59.4 mm over 12 mm: 11
    SLIDE circle (measured, not judged): steps=10 worst 39.2 mm over 12 mm: 1
    KEYS card rows 17 of 17 shown, gaps named 4 of 4, lens lines 2 of 2 (the lens he is on is marked);
          left mouse -> fp_jab; E + left -> fp_lead_hook;
          Q + right -> fp_uppercut; CTRL + right -> fp_cross (body)
RESULT: tests/practice1_test.gd -> PRACTICE1 failures=0 (SLIDE mh_boxer_11 worst 9.5 mm, mh_boxer_03 worst 3.2 mm;
        JAB key to contact 0.267 s). Its camera ruler moved to V's two lenses; all its own rulers kept.
RESULT: tests/freeplay_test.gd -> FREEPLAY failures=0 (its key ruler is the one table now)
RESULT: tests/campad1_test.gd -> CAMPAD1 failures=0 (camera B: the room's reading follows every key in the PICTURE at
        both camera turns, 8 of 8; the RAW opponent reading goes wrong in 8 of 8 - the S609 bug, shown)
RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 3898 checks, 0 failures
RESULT: tests/player2_test.gd -> PLAYER2 failures=4 - UNCHANGED: the same four lines at the same numbers on the merge
        base 0da3e4999 and on this branch (LANDS median 0.329 m, 0 of 14 within 0.12 m, ARMSTRAIGHT 80% least 74%,
        JUMPS 22). Red before this task started, not a regression of it.
RESULT: scripts/freeplay/Practice2Film.gd A and B -> PRACTICE2FILM camera=A frames=2735 secs=91.2 thrown=11 landed=9
        blocked=1; camera=B frames=2695 secs=89.9 thrown=11 landed=9 blocked=1 (re-shot in S615b: the latest numbers)
RESULT: scripts/freeplay/Practice2Reach.gd on origin/main and on this branch -> the table in section 1
RESULT: scripts/freeplay/Practice2Slide.gd practice vs free play -> the same loose-gear numbers in both rooms
```

## 7. What I decided alone (nobody to ask inside the run)

- Keep the movement keys read from the OPPONENT, never the camera (`FreePlay.steps_for` and the screen-relative mapping
  are retired from the room and kept only for `tests/campad1_test.gd`, which measures them as the old bug). This is what
  the brief asks, and it is the opposite of CAMPAD1's screen-relative answer - both cannot be true.
- The body modifier is CTRL (and LB), replacing "S held": S is the backward step and holding it while punching was the
  only thing that made the old body shot reachable.
- SHIFT is both gears and the defence modifier (tap vs hold, 0.18 s), because the brief gives SHIFT the quick steps and
  wants the four defences off the letter keys the mouse hands now need.
- The stance's "keep" distance (0.56 m) is set from the shortest take's own band rather than typed, so a punch that can
  reach is never refused a step in.
- Cards name the gaps instead of hiding them, and the loose gear's and the circle's slide are printed as measured-not-judged
  numbers rather than passed over: they are older than this task and the brief's own bar (practice1_test's 12 mm) is not
  written for either.
- Practice films live in `scripts/freeplay/Practice2Film.gd` (the `PracticeFilm.gd` pattern the brief names for the visual
  gate) rather than `tools/`, and the stills tool is `tools/practice2_stills.py`.

## 8. What still feels wrong, honestly

- **The loose gear skates.** Holding SHIFT for the quick shuffle is the one thing on the card I would not show as finished:
  a planted ball slides 26-59 mm a step, and it looks it in the film. Fixing it means re-authoring the refit quick takes
  (or their root travel) at 1.25x - a Cascadeur job outside this sandbox.
- The circle's correction step is the same story on a smaller scale (24-39 mm, one step in ten).
- Camera A now shows the man he is punching (round 2: the opponent is never behind him, and his own fighter is the left
  third of the picture), but it pays for it by standing close: his own body is large on the left and cut at the thigh, and
  a corner moves the lens (the rope clamp). B is still the cleaner picture of the two men; A is the one to punch from.


- The lead uppercut take lifts the glove over the crown. It reaches and it lands, but it is not a clean uppercut, and no
  take we own is better.
- `player2_test` is red with the same four lines it was red with before this branch existed - it needs its own session.
- Nothing here is a rule, a save or a fight-screen change: the practice room is still a sandbox.

PRACTICE2 DONE


---

## CAMERA A - ROUND 2 (S615b) - the opponent is no longer behind his own back

The owner, on `docs/practice2/sheet_a1_01.jpg` (round 1's camera A): **"in 12 of its 16 frames the blue man is behind the
red man's back and legs - only a glove and a shoulder show. Both men are inside the frame (your test passes) but the player
covers the man he is fighting, so the owner cannot see what he is punching."** He is right, and the old framing gates could
not see it: the opponent's head cleared the player's shoulder (so `not framed 0`) while his chest and hips sat behind the
player's back and legs.

### 1. The ruler (written first, and RED on the lens as it shipped)

`scripts/freeplay/FreeOcclude.gd` - one man's body projected to the screen as CIRCLES (20 parts, each with its radius in
metres at its own depth: chest 0.18, pelvis 0.17, head 0.13, upper arm 0.07, glove 0.08, thigh 0.09, calf 0.075, foot
0.06 - the bones between them are close enough that the union of the circles is the silhouette), and a point of the other
man is hidden when a circle stands at least 0.10 m nearer the lens and covers that point's screen position.
`tests/practice2_test.gd` reads the opponent's HEAD, CHEST and HIPS every frame and gates on `OCC_BAR 0.05` (95% clear).

MEASURED, the same 60 s script, 1800 frames, on the lens as it shipped (1.9 back / 0.55 side / aimed between the chests):

```
CAMERA A OCCLUSION: the man he faces is behind his own body in 946 of 1800 frames (47.4% clear; head 0, chest 836, hips 865)
FAIL camera A hides the man he is fighting in 946 of 1800 frames (47% clear, bar 95%): head 0, chest 836, hips 865
CAMERA B OCCLUSION: 0 of 1800 frames (100.0% clear; head 0, chest 0, hips 0)
```

The head is never hidden - it peeks over his shoulder, which is why every framing gate passed - while the chest and hips
are behind his back and legs. 47% clear is the owner's "12 of 16 frames". Camera B (side-on, square to the pair) was never
the problem. This red run is committed as `1876effa9` so the history shows the defect measured before it was fixed.

### 2. The sweep (why these numbers are the numbers)

`scripts/freeplay/Practice2Aim.gd` holds the test's own script and sweeps the lens geometry through `FreeLens`' per-instance
fields (`back_m / side_m / up_m / fov_a / aim_mix / aim_up_m`). "clear" = the same ruler; "his head x" / "opp head x" = where
each man's head lands across the picture (0 = left edge, 1 = right edge). The side offset ALONE is not enough: from 1.9 m
back the two men are only ~11 deg apart on screen, and the fix is standing CLOSE to him and off his line.

| lens (side / back / aim) | clear | his head x | opp head x | his hips in | his knee in |
|---|---|---|---|---|---|
| round 1: 0.55 / 1.9 / 0.0 | 36.3% | 0.47 | 0.52 | 100% | 100% |
| 1.30 / 1.75 / 0.9 | 98.5% | 0.36 | 0.49 | 100% | 99.3% |
| 1.15 / 1.20 / 0.0 | 99.8% | 0.39 | 0.58 | 100% | 98.8% |
| 1.15 / 0.90 / 0.0 | 99.5% | 0.35 | 0.61 | 100% | 98.0% |
| **1.15 / 0.90 / 0.3, up 0.05** | **100.0%** | **0.31** | **0.57** | **100%** | 95.2% |
| 1.30 / 0.80 / 0.0 | 100.0% | 0.34 | 0.62 | 100% | 98.2% |
| 1.15 / 0.70 / 0.0 | 100.0% | 0.32 | 0.63 | 100% | 97.5% |

The chosen set is the one that hits the owner's composition as well as the ruler: **his own fighter in the left third
(x 0.31) and the man he faces right of centre (x 0.57)**, 100% clear, hips in frame always, and the opponent's feet in
frame in every candidate. (`aim_mix 0.3` = a third of the way from the pair's chests to the opponent's, `aim_up 0.05`.)

### 3. The shipped lens, and the one gate it changed

```
FreeLens.BACK_M   1.9  -> 0.9     # 0.90 m behind his fighter (off the pair's line)
FreeLens.SIDE_M   0.55 -> 1.15    # 1.15 m to the side of his rear hand
FreeLens.UP_M     1.55 -> 1.55    # unchanged
FreeLens.FOV_A    55   -> 55      # unchanged
FreeLens.AIM_MIX  new    0.3      # 0 = between the two chests (round 1), 1 = the man he faces
FreeLens.AIM_UP_M new    0.05     # and a little above that aim point
```

- The easing, the lock on the pair, the 120 deg/s swing cap, the mouse / right-stick nudge and its 1.2 s settle, the rope
  fade, never inside a man, never outside the ropes, and V are all unchanged. The geometry is per-instance now, so the
  sweep can be re-run on any future lens.
- **The framing gate dropped from "his own fighter from the knees up" to FROM THE HIPS UP**, as the owner allowed ("drop
  that gate to from the hips up if you must, and say so"): the close lens is what buys the separation and it cuts him at the
  thigh - his knee is out of frame in 321 of 1800 frames (17.8%), his hips in 0. The knee is still counted and printed
  beside the gate, so the number is never hidden.

### 4. After (the same 60 s script)

```
CAMERA A 60 s: 1800 frames, not framed 0 (his hips are the gate; his knee out 321), lens inside a man 0, outside the
        ropes 0, worst swing 66 deg/s, nearest a man 1.25 m
CAMERA A OCCLUSION: the man he faces is behind his own body in 0 of 1800 frames (100.0% clear; head 0, chest 0, hips 0)
CAMERA B OCCLUSION: 0 of 1800 frames (100.0% clear)
PRACTICE2 failures=0
```

946 hidden frames -> **0**. The worst swing went 81 -> 66 deg/s (a closer lens has less room to swing).

### 5. The film, re-shot and opened

`scripts/freeplay/Practice2Film.gd` on camera A again (55 s, hidden desktop, the same plan): every event is identical to
round 1's film - the lens does not change the play (`PRACTICE2FILM camera=A frames=1650 secs=55.0 thrown=11 landed=9
blocked=1`). Sheets at one frame a second: `docs/practice2/sheet_a2r2_01.jpg` (0-15 s), `sheet_a2r2b_01.jpg` (16-31 s - the
whole punch sequence), `sheet_a2r2c_01.jpg` (32-47 s); all three opened by me, and `docs/practice2/punches.jpg` (every
punch at its contact frame, camera A beside camera B) refreshed from the new film.

**What I see: the blue man whole in every tile of all three sheets** - head, torso, legs - standing to the right of the red
man, who is now the left third of the picture. That holds through the four closest moments (the two uppercuts at 17-18 s,
the jab and cross at 19-22 s, the hooks at 24-27 s) where the old lens showed only a glove and a shoulder. In
`punches.jpg` the A column now shows the glove arriving with the opponent's head and body visible beside it. The film
`E:/FightCamp/Lean/ops/previews/s615_practice2/practice2_A.mp4` is replaced; camera B's film, sheets and column are untouched.

### 6. Still wrong (round 2's own gaps)

- His own fighter is large on the left and cut at the thigh. "From the hips up" is a working gate, not a pretty picture.
- The lens stands 1.46 m from him, so when the pair works a corner the rope clamp (2.55 m) moves it and the composition
  shifts for a moment. Nothing gates that yet.
- The ruler knows the head, the chest and the hips. A glove in front of the opponent's jaw at the moment of a punch is
  still "clear": it measures the defect the owner reported, not every possible cover.

RESULT: scripts/freeplay/FreeOcclude.gd + tests/practice2_test.gd OCCLUSION, round 1's lens -> CAMERA A 946 of 1800 frames
        hidden (47.4% clear; head 0, chest 836, hips 865) -> PRACTICE2 failures=1
RESULT: the same ruler, the round-2 lens -> CAMERA A 0 of 1800 frames hidden (100.0% clear), hips in frame 1800/1800,
        knee 1479/1800 -> PRACTICE2 failures=0 (REACH, MOVE, STOP, SLIDE, CAMERA V and KEYS all unchanged from round 1)
RESULT: scripts/freeplay/Practice2Aim.gd sweep -> the table in section 2 (side 0.9-1.3 x back 0.7-2.1 x aim 0-1, 600 frames each)
RESULT: scripts/freeplay/Practice2Film.gd camera=A -> PRACTICE2FILM camera=A frames=1650 secs=55.0 thrown=11 landed=9
        blocked=1 (identical events to round 1) + sheet_a2r2_01.jpg / sheet_a2r2b_01.jpg / sheet_a2r2c_01.jpg + punches.jpg

## THE KEYS FOLLOW THE PICTURE (S615b) - the owner's own S609 complaint, fixed the way he asked

His words in S609 were *"in the practice room when i press w it goes left and to move forward i need to press d."* Round 1
answered that by reading the move keys **from the opponent on every lens** ("forward closes, back opens, left / right
circle"). On camera A that is right: the lens is locked on the pair's own line, so `W` means "at him" and the picture
agrees. On **camera B (side-on) it reproduces his bug exactly** - the lens looks across the pair, so the opponent's line
runs across the screen and `W` walks his fighter sideways through the picture. The rule is now one line per lens, and the
card says so:

| lens | what the four move keys mean | where it is read |
| --- | --- | --- |
| **A** - behind his shoulder, locked on the opponent | `W` / `S` = toward him / away, `A` / `D` = circle him | from the **man** (`raw`), as round 1 had it |
| **B** - side-on to the pair | `W` = away from the camera, `S` = toward it, `A` / `D` = across the picture; the key on his side of the screen closes the gap | from the **picture** (`FreePlay.steps_for`, CAMPAD1's own mapping) |

- `FreePlay._process` reads the keys for the lens it is on (`raw` on A, `steps_for` on anything else). `V` re-reads the
  keys held at that moment on the next frame: a held key only decides which step is taken next, so nothing is re-pressed
  and nothing jumps.
- **The circle-drift correction stands down on a picture lens** (`FreeBoxer._circle_wanted`): on camera A a side key *is*
  "circle him and keep the gap", so the room takes a correction step when a circle drifts; on camera B a side key is a walk
  across the screen and that drift is what the player asked for. Before this the correction fought the walk and the key did
  not go where the picture said (measured: `fp_back` from a side-on lens travelled like `fp_right`, 2 of 8 cases wrong).
- **The card states it in one line per lens** (`FreeKeys.LENS_KEYS`), and the lens he is on is marked `-> CAMERA x` in gold
  (`FreeHud`). The card still draws every row from the one table.
- `tests/practice2_test.gd` MOVE now has one arm per lens, `tests/campad1_test.gd` is back to its S609 meaning (camera B,
  the picture), and the test **pins the lens** it is measuring: the room opens on the camera the owner last used, so a test
  that reads keys has to say which lens it reads them on (and it never writes his settings file).

MEASURED, all through the real keys (`Input.action_press`), camera B turned square and a quarter round:

```
MOVE B fp_forward  lens   0 deg: screen (-0.05, +0.38) m = 0.99 of the picture, gap +0.03 m, 2 steps
MOVE B fp_back     lens   0 deg: screen (+0.03, -0.39) m = 1.00 of the picture, gap +0.12 m, 2 steps
MOVE B fp_left     lens   0 deg: screen (-0.39, -0.08) m = 0.98 of the picture, gap +0.40 m, 2 steps
MOVE B fp_right    lens   0 deg: screen (+0.34, +0.09) m = 0.96 of the picture, gap -0.35 m, 2 steps
MOVE B fp_forward  lens  90 deg: screen (-0.11, +0.38) m = 0.96 of the picture, gap +0.40 m, 2 steps
MOVE B fp_back     lens  90 deg: screen (+0.10, -0.34) m = 0.96 of the picture, gap -0.35 m, 2 steps
MOVE B fp_left     lens  90 deg: screen (-0.39, -0.03) m = 1.00 of the picture, gap +0.12 m, 2 steps
MOVE B fp_right    lens  90 deg: screen (+0.38, +0.04) m = 0.99 of the picture, gap +0.03 m, 2 steps
MOVE B side-on: 8 of 8 key-and-lens cases follow the picture; 5 gap cases agree with it
CAMERA V RE-READ: W on A closed -0.24 m (picture -0.21, +0.11); across the V the lens is B and W goes +0.02 +0.20 =
        1.00 of the picture (gap +0.29 m), he moved 0.027 m on the switch frame
KEYS card rows 17 of 17 shown, gaps named 4 of 4, lens lines 2 of 2 (CAMERA A marked)
CAMPAD1: the room's reading follows every key in the PICTURE at both camera turns, 8 of 8; the RAW opponent reading
        goes wrong in 8 of 8 - the S609 bug, shown
```

The travel is read in the camera's own frame **as it stood when the key went down** (that is the picture the player steers
by); the follow lens eases with 0.45 s / 0.9 s constants, so the lens is given a second to arrive before anything is
measured. The V re-read holds one key across the switch: on A it closes 0.24 m of the gap, and after the V the same held
key walks him 1.00 of camera B's "away from the camera" - with 0.027 m of movement on the frame of the switch itself (the
lens may ease, the man may not jump).

**Found while fixing this - the rope clamp.** On camera B the picture keys can walk the pair into a rope, and the follow
lens used to be clamped *towards* them (it could end up 0.15 m from the pair, a man behind the lens): 362 of the test's
1800 scripted frames had a man out of frame. The lens now keeps its **picture width**: when the ropes take distance away,
the fov answers for it (`FreeRing.CAM_FOV_WIDE` 78 deg), and camera B is 0 of 1800 frames with a man out of frame again.
The camera ruler's 60 s script now drives the room's own steps (`boxer.hold`) instead of the keys, so camera A and camera B
are asked the same question - with the picture keys a scripted hold walks a man across the ring, and a script that parks
two men at a rope would measure the clamp, not the lens.

THE FILM, both lenses re-shot (the walk asks the picture which key is "at him" on the lens it is on, so a film that pressed
`fp_forward` on B would show him walking sideways - the bug):

```
PRACTICE2FILM camera=A frames=2735 secs=91.2 thrown=11 landed=9 blocked=1 rocks=0 his_jabs=0 slipped=0 taken=0
PRACTICE2FILM camera=B frames=2695 secs=89.9 thrown=11 landed=9 blocked=1 rocks=0 his_jabs=0 slipped=0 taken=0
```

Identical events on both lenses (11 thrown, 9 landed, 1 blocked, 1 deliberately thrown from beyond a step's travel).
Sheets, one a second, camera A: `docs/practice2/sheet_a2b_01.jpg` (0-29 s), `sheet_a2c_01.jpg` (30-59 s), `sheet_a2d_01.jpg`
(60-89 s); the same for camera B as `sheet_b2b/b2c/b2d_01.jpg`. All six opened by me: on camera A the blue man is whole
in **every** tile, on camera B both men are whole in every tile. `docs/practice2/punches.jpg` (every punch at its contact
frame, camera A beside camera B) and `docs/practice2/control_card.png` (the card, cut from the film, camera B marked: both
lens lines legible) are refreshed. The MP4s replace `practice2_A.mp4` / `practice2_B.mp4` in
`E:/FightCamp/Lean/ops/previews/s615_practice2/`.

RESULT: tests/practice2_test.gd (MOVE per lens, V re-read, card lens lines) -> PRACTICE2 failures=0
RESULT: tests/campad1_test.gd -> CAMPAD1 failures=0 (the picture 8 of 8, the RAW reading wrong 8 of 8)
RESULT: scripts/freeplay/Practice2Film.gd A and B -> PRACTICE2FILM camera=A frames=2735 secs=91.2 thrown=11 landed=9
        blocked=1; camera=B frames=2695 secs=89.9 thrown=11 landed=9 blocked=1
RESULT: scripts/freeplay/FreeBoxer.gd + FreeRing.gd -> the circle correction stands down on a picture lens; the rope clamp
        keeps the lens's picture width (camera B: 362 -> 0 of 1800 frames with a man out of frame)
RESULT: tests/practice1_test.gd / freeplay_test.gd / mmaduel_screen_test.gd -> unchanged (see section 6)

STILL WRONG, honestly:

- The picture keys cannot line a man up as precisely as camera A's: on B the film walks out a step past its target and
  comes back in, because a step in flight finishes after the key is let go (aimed at the distance itself the two lenses
  stopped up to 0.2 m short of it and rows missed). A player gets the same feel: on B you line up on the screen.
- Camera A's menu key (`T`) and the old letter keys (J K U I O L P, Q E C R as moves) stay gone - the one table is the only
  source, and the card says so.
- The judged slide's worst step is 17.8 mm on one of its nine (p95 8.9 mm, median 0.0 mm, unchanged from round 2); the
  loose gear (14 steps, worst 59.4 mm) and the circle correction (10 steps, worst 39.2 mm) are measured but not judged.

PRACTICE2B DONE
