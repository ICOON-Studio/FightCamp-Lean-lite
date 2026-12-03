# WOMENART2 - the women's set gets the hit reactions and its missing moves (S596)

Brief: ops/research/TASK_WOMENART2.md (console worker, ops/research/WORKER_S566.md). Work dir (outside git):
E:/FightCamp/wt_tmp/WOMENART2 (batches.tsv, progress.txt, r/<batch>.log, copies of anim_web / layers_cut / layers_front /
layers_specks writing under its own img/). No rules, HUD, card, ring or Fight4Life code touched. ArcheAge was not running;
every batch waited on the watchdog (25 RED waits, CPU from other seats), one render at a time, RAM ~10 GB free.

## What now plays in a women's bout
- **Landed punches are seen to land** - the same 46 landed runs FILMANIM1 re-rendered for the men, now for the women's set:
  `tools/pics2d_anim_react.gd ... art=toon set=w kit=swap south=blue layers=1 solo=1 range=<3|2|1> speed=2.0 only=<runs>`
  (+ the body hook with `take=pro_kidney_shot`). Same names, frame counts, times and contact frames. Every call
  `refused=0 gate_failed=0` (s3 14 runs / 148 frames, s2 12 / 126, s1 14 / 148, bh3 / bh2 / bh1 2 / 22 each).
  The bought Animo takes load on the women's rig too: 42 `REACT` lines, e.g. `REACT red jab -> animo_Get_Hit_Type02_Head_x20`,
  body shots -> `Get_Hit_Type11_Upperbody_x20`, hooks -> `Type04_R` / `Type06_L`; no "no baked take" line.
- **The clinch** (blue_clinch, which red_clinch also plays) is in the set.
- **Blue's slipped cross**, all three ranges, is in the set (it played as the missed cross before).
- **The four answers at Close** (slip, roll, block high, block low; 8 runs) are in the set. WOMENART1 thought that batch
  never ran; its runner had in fact finished it (`n_close rc=0 runs=8 frames=150 refused=0 gate_failed=0`, 601 files in
  E:/FightCamp/wt_tmp/WOMENART1/r/n_close). It was only never cut into the set, so I cut those renders and did not render them again.
- Generator: `python tools/pics2d_women_set.py E:/FightCamp/wt_tmp/WOMENART2` ->
  `WOMEN_SET runs=266 of 266 rows=222 of 222 pos=174 of 174 front=90 frames=2517 layer_frames=2546`
  (WOMENART1: runs=261 rows=212 pos=171). **Nothing is left out of the women's set now.**
- anim_web `ANIM_WEB kept=57 skipped=0` + `kept=1` (clinch); layers_cut `runs=57` (solo= the react / answer dirs) + `runs=1`;
  layers_front `90 of 247`; specks 0 removable px.

## How the three missing pieces were made (the picture check was never loosened)
- **Slipped cross** (failed: gap_m 0.100 < 0.12): `pics2d_head ... only=blue_cross_slipped[_r2|_r1] [range=2|1] slip_deg=30,5`
  (default 22,5): `HEAD_GATE blue_cross_slipped ... gap_m 0.137 ... PASS`, all three ranges gate_failed=0.
- **Clinch** (failed in WOMENART1: head_clear 0.148, chest 0.506, arm 0.066). The brief guessed a wider gap would fix it. The
  numbers say it would not, and why:
  1. Clinch.start picks the tie-up's turn side from the stage rng (`_turn`, scripts/fight3d/Clinch.gd), so a clinch rendered
     alone gets a different pose than one at the end of the big batch. In that alone pose chest_m - head_m = 0.528 m on
     every try, so chest <= 0.50 and head >= 0.15 can never both hold (16 tries, gap 0.56-0.64, side -0.03-0.12, all fail).
  2. Rendering `only=red_clinch,blue_clinch` uses up one rng draw first, which gives blue the batch's pose back. There the bars sit on
     a knife edge: gap 0.605 fails arm_m 0.069 < 0.07, gap 0.6075 fails chest_m 0.501 > 0.50 (side 0.08).
  3. **Shipped: clinch_gap=0.607 clinch_side=0.08** (0.6065 passes too; 0.606 fails arm 0.070). So the women need a
     *narrower* gap than the 0.62 the tool assumed (CLINCH_GAP "w"), with blue a little further toward the camera
     (0.08, was 0.07). red_clinch fails the gate and is not shipped (the screen plays blue_clinch for both, as before).
  The pass is 0.0005 m inside the bars. A clinch that holds more firmly needs a women's pair gap in Clinch.gd (fight3d, not
  this task's file).

## Root tables (step 3)
`python tools/layerdata_roots.py` -> `LAYERDATA_ROOTS changed=0 refused=0`: the men's Fight4LayerData.gd already holds
FILMANIM1's roots (commit 99d021e33). That tool reads the men's table and only works on Fight4LayerData.gd. The women's
root tracks are in Fight4LayerDataW.gd, and the generator above wrote that table fresh from the new renders, so no
`--write` was needed (the 46 landed rows' roots changed there: 277 diff lines).
Re-import: `godot_slot.py run --who WOMENART2 -- <godot> --headless --path . --audio-driver Dummy --import` rc=0, 0 errors,
BEFORE any test.

## Checked by eye (opened by me) - ops/previews/s596_womenart2/ (git-ignored)
- strip_red_jab_landed_r2.png (head punch, before / after, 4 frames each): before, the hit woman barely tilts; after,
  her head snaps back at +0.12 s and she is back near guard by +0.30 s.
- strip_red_body_jab_landed_r2.png (body shot): before, she stays upright; after, she folds forward at the waist by +0.30 s.
- Also strip_red_cross_landed, strip_blue_lead_hook_landed_r2 (head turns), strip_blue_body_hook_landed_r2.
- still_clinch.png: both tied up cheek by cheek, arms around each other, no head through a head.
- still_slipped_cross_r2.png: red's cross goes past and over blue's ducked head, so it reads as a miss.
- still_close_red_ans_slip_r1.png: at Close blue lays back out of the punch (Animo Lay_Back_up).
- Fixed after looking: my first Close still was the block-high run's frame 3. No punch could be seen in it, so I swapped
  it for the slip answer at +0.32 s, where the answer is clear. Nothing in the set was changed for this.

## Regression
- `TESTS="fight4_she_test fight4_career_test fight4_rules_match_test" JOBS=2 sh tools/run_tests.sh` (through godot_slot):
  **PASS fight4_she_test, PASS fight4_career_test, PASS fight4_rules_match_test** (failures=0).
- fight4_screen_test (red on main tonight, as the brief says):
  `SET women frames_from_men=0 frames_from_women=798 log=181 exchanges=30 (men: log=181 exchanges=30)` - the same seed
  plays the same log with either set; `RUNS women missing=0 played=62 punches=66 trades=8 answers=11 fallbacks=6` (WOMENART1:
  answers=5 fallbacks=15, so the Close answers now play). `FIGHT4_SCREEN failures=1`, the one failure being
  `FAIL think plan (men): ... reacts=1 ... ; think plan (women): (identical) ; crit burst: the CRITICAL moment played 21 ms
  before the scene ended`. It is the same for men and women and comes from the think / crit timing in other seats'
  uncommitted Fight4Life / Fight4Show / Fight4Fx edits, not from the pictures. Not fixed here, as the brief says.

## Files (committed)
assets/fight4/women/ + women/layers/ (1,203 changed webp of the 57 re-cut runs + blue_clinch; 206 new webp + their .import
for the clinch, slipped cross and Close answers), scripts/ui/fight4/Fight4PicsW.gd + Fight4LayerDataW.gd (GENERATED), this
page. Not committed (another seat's): assets/fight4/women/life/*. No tools/pics2d_* change was needed.

WOMENART2 DONE
