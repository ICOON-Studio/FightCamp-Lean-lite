# FREEPLAY1 - free control of your boxer in an empty ring (S597)

**What he gets:** TITLE > FREE PLAY. The 3D ring, one boxer (the default body; a spec can pass his gym's boxer), a heavy bag
in the middle that swings when hit, a counter top-left (punches, landed, per minute), a key card bottom-left (hides after
10 s, H brings it back). ESC goes back to the title. Mouse wheel zooms. A sandbox: no rules read, no save written.

**Keys:** W/S step in/out, A/D circle the bag, SHIFT quicker step, J jab, K cross, U lead hook, I rear hook, O uppercut,
L body shot, S held + a punch = to the body, SPACE guard. A pad works too (decided: it cost a few lines of input map):
left stick moves, X jab, Y cross, LB lead hook, RB rear hook, B uppercut, A body shot, RT guard, Start back, Back = key card.

## Prior research followed
`python ops/Tools/prior_research.py free control sandbox bag clips` -> FIGHTPLAYER2_SCOPE_S510 (and its critic round):
the bought clips alone on our body score 7.0, the ~25 correction layers take the fight to 4.5. Verdict followed: the takes
play RAW. After BoxerBuild every pose layer is switched off except JoinSmoother, MetaHumanTwist, the corrective joints
and FloorStand (the test prints `LAYERS on=["JoinSmoother", "FloorStand", "MetaHumanTwist"]`). The takes load untouched
(FightClips.untouched, only for this build, so the shipped fight loads what it always loaded); their own hip travel moves
the body (v2 RootPath); a punch starts at the census start_s (clip data); steps chain from their foot-move window
(foot_db move_s). **Nothing in scripts/fight3d changed** - no hook was needed.

Punch while moving: NOT built. The bought takes are whole-body and an upper-body mask over the step legs would be a new
layer, so it is stop, punch, go: a punch key cuts the step at once (through the join) and the step key, still held, carries
on after the punch.

## Files
- scripts/freeplay/FreePlay.gd (the screen, keys read), FreeRing.gd (ring, boxer, lens), FreeBoxer.gd (takes, steps,
  touch on the bag), FreeBag.gd (pendulum bag), FreeKeys.gd (input map, key -> take), FreeHud.gd (counter, key card),
  FreeFilm.gd (the scripted film), scenes/freeplay/FreePlay.tscn, one line in scripts/ui/TitleScreen.gd.
- tests/freeplay_test.gd - `Godot --headless --audio-driver Dummy --fixed-fps 30 --path . --script res://tests/freeplay_test.gd`
  -> `FREEPLAY failures=0`: every brief key on its action, 0 takes missing, W walks in (1.80 -> 1.22 m), A circles (32 deg),
  every punch (and S + jab / cross to the body) lands on the bag from its own distance, bag hits = landed, SPACE raises the
  guard, the counter shows the landed, ESC closes it, the title menu with FREE PLAY is 1029 px of 1080 (no save).

## Film and stills
Film: docs/freeplay1/freeplay1_film.mp4 (a copy in the main checkout's ignored ops/previews/s597_freeplay1/; 30 s at real speed, --fixed-fps 30, the hidden desktop, 940
pictures; scripted keys: walk in, jab-cross, jab-cross-lead hook, step in + rear hook, step in + uppercut, body shot,
S + jab to the body, circle left, jab, guard, circle right, jab-cross-hook, quick step out). 13 punches thrown, 9 landed
on the bag (the misses are honest: a rear hook from 0.9 m, a body shot from too far). Three rounds were filmed: round 1
had the lens outside the ropes (a white band of faded rope over his legs) and a 0.2 m/s walk, round 2 cut the boots off
the bottom; both fixed (lens inside the ropes, aimed lower; steps chained from their foot-move window).
What I saw in the frames: a boxer's stance and bounce between moves, the steps carry the body, the punches are the bought
takes and read as punches, the bag swings away and back. Weak: the jab is slow to arrive; the guard take lifts both
gloves high above the face (pro_block_loop); circling turns the whole body rather than pivoting.
Stills: docs/freeplay1/freeplay_1_jab_cross.jpg, _2_lead_hook.jpg, _3_uppercut.jpg, _4_guard.jpg (each FRAMED ok: head and
feet inside the picture). I opened the stills and a 1-a-second contact sheet of the film myself.

## Critic (for the main session to run - one fresh critic, MOTION and CONTROL, bar 7, no fun score)
```
python tools/video_critic_frames.py docs/freeplay1/freeplay1_film.mp4 --brief docs/freeplay1/critic_brief.md --fps 4 --width 960 --out docs/freeplay1/critic_r1.md
```
Not run here (the brief: print it for the main session). Bar: MOTION 7 and CONTROL 7; no fun score until he has played it.

## Keys whose take is MISSING or POOR on our rig (for the animation buy list)
MISSING (no take in what we own):
- **S + I - rear body hook**: the Punch PRO pack has no rear hook to the body; it falls back on the body cross.
- **S + O - body uppercut**: none; it stays the head uppercut.
- **SPACE with S held - low guard / elbow block**: only the high block (pro_idle_to_block / block_loop / block_to_idle).
- **SHIFT - a real quick step / step-in lunge / step-out**: none captured; the quick step is the medium Mixamo step played
  1.25x faster.
- **Punch while stepping**: no upper-body takes that sit on step legs (or step takes with a punch in them): stop, punch, go.
- **Pivot / turn step (A/D around the bag)**: circling is side steps plus a turn of the whole body; our pivot takes
  (st_pivot_*) were never refitted onto the guard stance.
- **Lead uppercut**: no key in the brief, and pro_left_uppercut lifts the glove over the crown 15 frames (clip_db).
- **Bag-work takes**: every take is aimed at a man's head (the bag is hit at head height or body height only).
POOR (we have it, it is weak for a key that must answer at once):
- **J jab (pro_left_jab)**: 0.50 s from the key to the contact (a real jab ~0.2-0.3 s) and a 1.07 s take; the quicker
  jab takes _b / _c hold the worst head jumps in the r14 rulers.
- **I rear hook (pro_right_hook)**: 2.03 s long, contact 0.80 s (0.60 s after its start_s 0.2), home at 0.9 s - slow.
- **O uppercut (pro_right_uppercut)**: contact 0.78 s (0.6 s after start), lands only from about 0.95 m.
- **L body shot (pro_body_shot)**: a lead body hook whose hips go back; it lands only from ~0.78 m (closer than every
  other punch) - a body shot at jab range needs another take.
- **S + J body jab (pro_body_jab)**: the census switched it off in the fight (played false).
- **SPACE guard (pro_block_loop)**: a 4.2 s loop with the head moving; the face tips up 22 deg coming out of it
  (pro_block_to_idle, clip_db dropped).
- **W/S/A/D steps (st_*_s)**: Mixamo steps refitted at 0.45-1.0 stride; a 1.0 s take of which 0.65 s moves; walking in
  reads at ~0.4 m/s.

## Notes for the main session
- Export the .exe (`sh tools/export.sh`) so he can play TITLE > FREE PLAY.
- The title menu: with a save on disk it has 12 rows (RESUME and LOAD CAREER come back) - 1029 + 2 x 76 = ~1181 px, taller
  than 1080. It was already ~1105 px with a save before this row. Not my file beyond the entry line: the title needs
  shorter rows or two columns (a defect for the main session).
- Step 2 of the brief (a sparring partner who stands and blocks) is not built.

FREEPLAY1 DONE
