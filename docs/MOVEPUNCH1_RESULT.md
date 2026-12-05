# MOVEPUNCH1 - the man who gets hit, at real-film size (PHASE A)

Worker MOVEPUNCH1, branch `movepunch1`, 2026-12-05. Task: `ops/research/TASK_MOVEPUNCH1.md`. Film numbers: `docs/REFHIT1_RESULT.md`.
Nothing is installed: no file under proto/twohands/img, assets/fight4, scripts/ or tests/ was changed, and no table was edited.
The shipped renderer `tools/pics2d_anim_react.gd` is untouched. Everything runs in a new tool, `tools/movepunch_react.gd`, which extends it.

## What was done (method)
Every run renders at Mid (range 2), 1024 px, on the hidden desktop through godot_slot, one at a time, with the watchdog GREEN before each.
The hit man's pose is built in four steps. Each choice and the study verdict it follows:

1. **Blend, not the whole take** (REFHIT1: today's reactions are 2-3x film size).
   `HitBlend`, the first modifier on the skeleton, blends each bone from the hit man's guard toward the hit take.
   Three weights are used: `amp` for head and neck, `trunk` for hips, spine and chest, `arm` for the arms.
   That puts the head travel inside the film range while the trunk moves less than the head.
2. **No stance twist** (CASCREFINE1 / GROUNDLOCK1: the twist was rolled back; the hard gate is trunk turn under 15°).
   The Animo takes carry a 40-47° hip twist against our guard. `noturn` removes the twist about the vertical, so trunk turn is now 2-14°.
   For the hook, the take's own whip is moved to the neck (40%) and head (60%): the **face** turns, the body does not (REFHIT1: the face turns 30-60°).
3. **Lead-in before contact** (REFHIT1: the man is already moving 100-170 ms before contact; S310: an answer in 0.1-0.3 s).
   The `pro_idle_hurt_v1` shell plays from -150 ms at half weight. From contact the blend eases into the reaction over 60 ms (one picture), so there is no jump.
4. **Boots planted** (LIVEGUARD1 `PlantBoth`, two-bone IK).
   The boots are held on the spots of the run's first picture. A first pass took the spots again on every picture, and the stage's footwork layers then carried the rear boot about 25 px on the blue hook, while both the hold and the measurement read 0.
   It was found on the pictures (ground_lock dry run, then the feet opened by eye) and fixed with `PlantKeep`. Hit men now drift 0-2 px.

Takes used: jab and cross use `Get_Hit_Type02_Head` (Animo). The rear uppercut uses `pro_hit_by_uppercut_v1` (MoCap Online, already in the game; the head goes up and back). The lead hook uses `Get_Hit_Type04_Head_R`.
Uppercut takes tried and rejected (head down or sideways, not up and back): Lay_Back, Lay_Back_up, Type01, Type10, pro_hit_by_hook_v5.
K51 (head first): the head leads and the trunk follows at a lower weight.

## Numbers: film / today / new (head travel at peak in head widths, lean change in degrees, head moved in the 200 ms before contact)
"Today" means the shipped reactions rendered by this same tool with `mp=today`. It is pixel-identical to the shipped renderer; see Regression.

| reaction | film (REFHIT1) | today (red punches) | new, red punches (blue hit) | new, blue punches (red hit) |
|---|---|---|---|---|
| jab light | 0.3-0.8 hw, trunk <15°, peak 100-170 ms | 1.29 hw / 32° | 0.40 hw / +9.9° / pre 0.19 | 0.31 hw / +7.3° / pre 0.22 |
| jab heavy | 0.3-0.8 hw | 1.29 hw / 32° | 0.65 hw / +15.8° / pre 0.19 | 0.56 hw / +13.2° / pre 0.22 |
| cross light | 0.5-1.0 hw, trunk 10-20°, upright | 2.05 hw / 66° | 0.54 hw / +12.7° / pre 0.25 | 0.50 hw / +11.6° / pre 0.26 |
| cross heavy | 0.5-1.0 hw, trunk 10-20° | 2.05 hw / 66° | 0.82 hw / +18.5° / pre 0.25 | 0.76 hw / +16.7° / pre 0.26 |
| rear uppercut | 0.5-1.0 hw up and back, lean back 10-15° | 1.91 hw / 65° (Long run) | 0.64 hw / +15.0° / pre 0.24 | 0.55 hw / +12.7° / pre 0.22 |
| lead hook | 0.5-1.0 hw, face turns 30-60°, gloves at guard height | 0.74-0.80 hw / 13°, gloves above the head | 0.59 hw / +9.6° / pre 0.19 | 0.51 hw / +8.6° / pre 0.14 |

- Peaks land at +120 ms, inside the film's 100-170 ms. The heavy cross is the exception: +200 ms (still rising at +120).
- Lead-in: the new head moves 0.14-0.26 hw in the 200 ms before contact; today it moves 0.04-0.08.
- Hook face turn: red -36.8°, blue +59.8° (film 30-60°). The gloves stay at guard height on every picture (sheets A_hook, B_hook).
- Uppercut: the head goes up and back, with a lean back of 12.7-15.0° (film 10-15°).
- Return: at +300 ms the head is at 0.02-0.48 hw. Light hits are almost home; heavy hits are still on the way back (film: back in 170-400 ms).

## Hard gates (measured on the rig, every picture after the stage fit)
| run | trunk turn max | boot slide / lift | legs crossed | knee over boot min | hips drop max | face turn max | picture gate fails |
|---|---|---|---|---|---|---|---|
| r3_jab_light | 1.9° | 0.004 m / 0.000 m | 0 | 0.34 m | 0.048 m | 12.8° | 0 |
| B_jab_light_blue | 11.0° | 0.011 m / 0.000 m | 0 | 0.34 m | 0.037 m | 1.9° | 0 |
| r3_jab_heavy | 2.6° | 0.004 m / 0.000 m | 0 | 0.34 m | 0.063 m | 22.6° | 0 |
| B_jab_heavy_blue | 11.0° | 0.011 m / 0.000 m | 0 | 0.34 m | 0.052 m | -7.8° | 0 |
| r3_cross_light | 2.3° | 0.005 m / 0.000 m | 0 | 0.35 m | 0.053 m | 22.2° | 0 |
| B_cross_light_blue | 13.5° | 0.011 m / 0.002 m | 0 | 0.34 m | 0.035 m | -8.2° | 0 |
| r3_cross_heavy | 2.9° | 0.005 m / 0.000 m | 0 | 0.33 m | 0.112 m | 34.9° | 0 |
| B_cross_heavy_blue | 13.5° | 0.011 m / 0.002 m | 0 | 0.31 m | 0.076 m | -16.1° | 0 |
| r4_rear_uppercut | 6.2° | 0.004 m / 0.000 m | 0 | 0.35 m | 0.047 m | 14.6° | 0 |
| B_rear_uppercut_blue | 10.9° | 0.012 m / 0.002 m | 0 | 0.34 m | 0.040 m | 7.4° | 0 |
| r4_lead_hook | 3.3° | 0.004 m / 0.000 m | 0 | 0.33 m | 0.116 m | -36.8° | 0 |
| B_lead_hook_blue | 8.3° | 0.009 m / 0.001 m | 0 | 0.31 m | 0.110 m | 59.8° | 0 |

All gates pass. Trunk turn is at most 13.5° (gate 15°), boots are planted (at most 12 mm slide; on the pictures 0-2 px), no legs cross, nobody kneels (knee at least 0.31 m over the boot), and nobody shows his back.
At the contact picture the glove touches the head: the contact gap is 1 px on all 12 runs.
Known notes:
- The straights keep a 13-35° face turn. It comes from Type02's head-on-neck setting; the face, not the trunk.
- The Mid rear-uppercut puncher's boots overlap from -80 to 0 ms. That is the puncher's spot, not the hit man's. Today, uppercuts ship only at Long and Inside, so the "today" uppercut row uses the installed Long run.
- The "highest glove over the head" reading is constant at about -0.11 m and is not used; the glove height was judged on the sheets.

## Proof
- Sheets in REFHIT1's layout (film rows, then today, then new), 8 of them (red and blue punches x 4 families): `ops/previews/s600_movepunch1/sheets/{A,B}_{jab,cross,uppercut,hook}.jpg`. They are not in git because they hold film frames.
- Our frames only (today, then new), in git: `docs/movepunch1/{A,B}_{jab,cross,uppercut,hook}.jpg`.
- 12 s film from the fixed side camera, same tool: today's six exchanges, then the new six. File: `ops/previews/s600_movepunch1/film/today_then_new.mp4`; frame strip in `docs/movepunch1/film_today_then_new_frames.jpg`.
  I went through the frames. Today: the hit man folds, turns, and his boots move. New: he is upright, gloves at the face, boots down, and the head snaps and returns.
- Tools: `tools/movepunch_react.gd` (render + RIG/FACE/GLOVES/FEETPX lines), `movepunch_measure.py` (REFHIT measure; it reproduces REFHIT's 1.30 hw / 33° for today's jab), `movepunch_sheet.py`, `movepunch_film.py`, `movepunch_diff.py`.

## Join numbers against LIVEGUARD1 loop frames (`tools/liveguard_join.py`, hit man, px at 1024; frame0 / best frame)
| run | run's own biggest step | bounce entry | bounce exit | sway exit | shell exit | tired exit |
|---|---|---|---|---|---|---|
| TODAY jab | 51.6 | 7.4/3.3 | 18.5/18.5 | 12.5/10.8 | 14.5/14.5 | 12.8/12.8 |
| TODAY cross | 65.8 | 7.5/3.8 | 40.8/39.7 | 28.5/14.7 | 38.6/22.3 | 45.6/37.6 |
| TODAY rear uppercut | 67.8 | 9.0/2.5 | 31.4/30.3 | 19.2/15.0 | 29.2/28.5 | 36.2/28.2 |
| TODAY lead hook | 40.6 | 7.5/3.9 | 17.2/17.2 | 11.2/6.9 | 6.7/6.7 | 11.5/11.5 |
| NEW jab light | 10.7 | 7.7/3.1 | 5.1/2.3 | 12.3/10.3 | 15.7/14.3 | 10.9/1.8 |
| NEW jab heavy | 13.1 | 7.7/3.1 | 10.5/9.4 | 9.0/5.2 | 13.5/12.2 | 15.3/7.3 |
| NEW cross light | 11.7 | 7.8/4.0 | 5.9/4.9 | 9.5/5.7 | 14.1/13.1 | 10.8/2.7 |
| NEW cross heavy | 15.5 | 7.8/4.0 | 15.4/14.3 | 10.0/5.6 | 14.5/14.5 | 20.2/12.2 |
| NEW rear uppercut | 22.0 | 9.3/3.0 | 15.3/14.2 | 10.1/4.6 | 14.7/13.3 | 20.1/12.1 |
| NEW lead hook | 18.7 | 7.8/4.0 | 10.0/10.0 | 13.0/9.5 | 12.1/11.2 | 6.2/5.7 |

The new runs' own biggest step is 11-22 px; today's is 41-68 px. Exits into the loops are 2-15 px at the best loop frame; today's are 7-40 px.
Entries match today, because both start from the same guard. Phase B makes each run start and end on a loop frame (below).
(Join numbers were taken before the boot-hold fix; it changes only the boots, which the join's pose numbers do not read.)

## Regression
- `tools/pics2d_anim_react.gd` rendered against itself twice: 0 px difference over 30 pictures (control).
- The shipped renderer against this tool with `mp=today`: **0 px over 30 pictures**, after the rig print was moved into the draw's own frame. A first version waited one extra frame and showed a 185k px difference; that was found by this check and fixed.
- `git status`: nothing changed under proto/twohands/img, assets/fight4, scripts/ or tests/.

## PHASE B plan - ONE re-render together with LIVEGUARD1 phase B
One pass renders, for every landed reaction:
- the start on a loop frame, the lead-in, the reaction at film size, and the end back on a loop frame;
- strength tiers: **light** (the presets above), **heavy** (the `*_heavy` presets) and **crit** (amp about 1.2x heavy, head travel at the film's top: jab 0.8, cross/uppercut/hook 1.0 hw);
- the same gates as here: trunk <15°, boots held from the first picture, no crossed legs, no kneeling, and the glove on the head at contact.

1. **Renderer change, about half a day.** Add `blend=`/`lead=` options to `pics2d_anim_react.gd` (HitBlend, noturn, PlantKeep, lead-in). With the options absent nothing changes, checked by the 0 px diff above.
   Add the loop entry and exit from LIVEGUARD1 (LoopBlend).
2. **Runs.** 2 sides x 3 ranges x about 15 families x 3 tiers is about 270 hit runs, plus 24 loop runs.
   At about 75 s a run, one at a time, that is **about 6-7 hours** of rendering, then contact sheets per family (opened before any merge).
3. **Gates per run.** RIG lines plus `movepunch_measure.py`, ground_lock dry, and the liveguard join (at most 15 px at the best frame). A failed run is re-rendered, never installed.
4. **Install.** Only after the owner has seen the sheets and the film.

MOVEPUNCH1 DONE
