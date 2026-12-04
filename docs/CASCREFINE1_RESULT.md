# CASCREFINE1 - the bought Animo takes through Cascadeur, three reaction strengths by damage (S596-S597, console worker)

Brief: ops/research/TASK_CASCREFINE1.md, plus the owner's 21:45 addition ("human, not robots"). METHOD: NATURAL_SCOPE_S596. The fixes
are in the takes and the renders. No new timing layer: the screen picks a strength in one lookup.
Worktree: E:/FightCamp/wt/cascrefine1 holds the 144 new runs, the tables and the lookup. No picture folders are committed until
SHARPMEN1 has shipped (brief).

## For the owner, in plain words
Every landed punch now has three reactions instead of one:
- **light:** a quick head snap and a small step;
- **heavy** (10+ damage): a bigger snap, held for a moment;
- **crit:** a real stagger. Several steps back, the gloves drop, then the guard comes back.

The crit hook's knee buckle is the one moment the critic called heavy.

The uppercut's ugly pop is gone: 99 px down to 27 px.

The fresh critic still says "puppets", 4 out of 10. The main reason is something we found tonight. When the hit man leans back,
his boots lift off the floor (21-58 px). The takes themselves keep his feet on the ground (checked in Blender: hips at 0.80 m the
whole way). The lift happens when our render puts the take onto our boxer, and every Animo reaction already in the game has it.
That is the next fix. It belongs to the render tool, not to these takes.

## What was built
- **The route** (committed in ops/Tools/cascadeur/cascrefine1/):
  1. **Blender split** (`split_take.py`). The 121-take pack crashes Cascadeur's import, so one take is cut out at a time, with:
     - `cap`: in-betweens on a snap, the head never moving more than cap cm in a frame;
     - `amp`: bigger or smaller;
     - `hold`: a held peak.
     The root node's motion is kept, and the path is checked against the source: 112 -> 112 cm.
  2. **Cascadeur** on its hidden desktop:
     - `import_take.py`;
     - `rig.py`: Biped quick rig, 43 points, 21 rigid bodies, centre of mass;
     - `clean.py`: feet planted and eased back into guard; for staggers, `end=0` keeps the steps;
     - `export.py`.
  3. **Bake** with `tools/animo_bake.gd fbx=<file>`.
- **AutoPhysics:**
  - It converges on these takes but moved the head 0.0 cm on every Get_Hit take, so it brought nothing.
  - Its "Apply AutoPhysics" box also blocks the Cascadeur server: 7 stacked boxes needed a restart.
  - Final bakes skip it (`phys:false`).
  - `answer_dialog.py` can find a box on the hidden desktop, but posted keys and clicks do not close it in 2026.3.
- **Takes chosen** (all from the bought pack; speed is the render speed):

| strength | straights, uppercut | lead hook | rear hook / overhand | body | speed |
|---|---|---|---|---|---|
| light | Get_Hit_03 x0.65 | Get_Hit_04_R x0.65 | Get_Hit_06_L x0.65 | Get_Hit_11 x0.65 | 2.0 |
| heavy | Get_Hit_02 / 03 x1.0, hold 3 | Get_Hit_04_R x1.0, hold 3 | Get_Hit_06_L x1.0, hold 3 | Get_Hit_11 x1.0, hold 3 | 1.8 |
| crit | Stagger_07_Head | Stagger_08_Head_R | Stagger_09_Head_L | Stagger_10_Upperbody | 1.4 |

  The jab's light reaction is Get_Hit_02 x0.65. The heavy strength first used the short staggers (Stagger_01-04). The critic
  called that "a stiff plank, floating, snapped back", so it was rebuilt from the full-strength hit takes, which end in guard
  with the feet planted (feet off at the end: 0.0 cm).
- **Renders:**
  - 144 runs: 8 families x 3 strengths x 3 ranges x both colours, men.
  - The overhand plays the rear-hook runs (alias, as before).
  - 0 refused, 0 gate failures.
  - Tables written by exchflow_close: Fight4Pics.gd, Fight4LayerData.gd (RUNS, POS, FRONT) and assets/fight4/men.
- **Screen:** `screen_lookup.patch`:
  - Fight4Show.tier(e, out) gives crit -> landed_crit; damage >= BIG -> landed_heavy; otherwise landed.
  - Fight4RingRuns.ALT falls back crit -> heavy -> light, so a missing run never breaks.
  - One lookup, no timer.
  - Applied in the worktree only (scripts/ui is not this brief's file). Apply it together with the pictures once SHARPMEN1 has shipped.

## Defects, before -> after (numbers)
| defect | before | after |
|---|---|---|
| uppercut hit-man jump inside the run (step 1, bar < 50 px) | 99 px | 27 px (light), heavy max 58, crit 55-66 |
| heavy strength, max jump over all 48 runs | - | 58 px (3 runs over 50) |
| light strength, max jump over all 48 runs | - | 56 px (body cross / body jab, 4 runs over 50) |
| crit strength, max jump over all 48 runs | - | 66 px (rear hook / uppercut, 9 runs over 50; the denser crit frames cut 69 -> 66) |
| heads check (exchflow_frames heads) | - | offenders 0 of 197 runs, after exchflow_fix heads --write |
| feet off the floor during a reaction | (also in shipped runs) | still there: 21 px (light, our take) / 46-58 px (pack take untouched) - render side, see below |

## The film and the critic
- **Films:** ops/previews/s596_cascrefine1/{before,after,after2}/film.mp4 (18.2 s, seed 77, fixed side camera, hidden desktop).
  - before = origin/main 4f9eb57a1;
  - after = the three strengths with staggers for heavy;
  - after2 = heavy rebuilt from the hit takes.
  - Contact sheets and the critic texts sit beside each film. The brief is critic_brief.md: the EXCHFLOW brief plus "props /
    puppets / robots?".
- **A fresh critic per film** (video_critic_frames.py, claude-opus-5-5, frames only):

| film | FLOW | CONTACT | REACTIONS | OVERALL |
|---|---|---|---|---|
| before | 4 | 3 | 4 | 4 |
| after | 4 | 4 | 4 | 4 |
| after2 | 4 | 3 | 4 | 4 |

- The critic's most robotic thing, in all three films: **the hit reaction**.
  - The hit man is frozen until the glove arrives.
  - He switches into one pose in a frame, **often with both boots above their shadows**, holds it, then switches back to guard
    in one frame.
  - The punches land on the raised guard glove, not the head.
  - In after2 the jab still passes through a head (00:12.00).
- **Checked:**
  - The float is not in the takes. In Blender, root and pelvis stay at 0.80 m in the split FBX and in the Cascadeur FBX.
  - It appears when the take is put onto our boxer. The same run rendered with the untouched pack take lifts the boots 46-58 px;
    with ours, 35-38 px. In the layer of red_cross_landed_r2 blue, the bottom edge goes 358 -> 337 px at frames 6-8.
  - So it lives in the render (tools/pics2d_anim.gd / FightClips retarget) and is in every shipped Animo reaction.
  - Fixing it means a ground lock in the renderer: the lowest foot on the floor each frame. That renderer is not this brief's
    file, and the main session should brief it as the next item.

## Not done / needs a new take
- **Lay_Back / Rear_Parry feet** (last frame within 3 px of the guard) and the **Close lean**: not reached. The night went to
  the 144 runs, two film rounds and the float hunt. They are still open; the Close versions of block high / low / slip need
  new takes (the pack's blocks are all Long-range stances).
- **Side steps / bounce:**
  - The pack has Philly_Shell_Side_Step (1.8 s), Philly_Shell_Step_Away (1.7 s) and the idle bounce loops, not wired here.
  - The Mixamo side steps in Downloads (Boxing_Side_Step_Walk, Short/Medium/Long Left/Right_Boxing_Side_Step) fit as the
    next source.
- **Push:**
  - Not in the pack: no clinch take at all.
  - Downloads only has shove *reactions* (Shove_Reaction__Standing_Reaction_To_Shove, ..._Getting_Shoved_While_Walking).
  - There is no clip of a man pushing, so it needs a new take. Not faked with a timer.
- **Women:** not re-rendered (men first, as the brief's order put it).
- **Contact on the guard glove** (critic, all films) is the punch takes' aim, not the reactions.

## Regression
- `TESTS="fight4_screen_test fight4_she_test" JOBS=1` via godot_slot.
  - Worktree with the new runs and the lookup: **both PASS**.
  - Clean origin/main 4f9eb57a1: fight4_screen_test **FAIL "4 controls outside (1920, 1080) at corner"**. That is main's own
    defect: the same test passes on the worktree's older base. fight4_she_test PASS.
- `exchflow_frames.py heads`: offenders 0.

CASCREFINE1 DONE
