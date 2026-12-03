# WOMENART1 - the card fight draws WOMEN when two women box (S596)

Task: ops/research/TASK_WOMENART1.md (console worker, ops/research/WORKER_S566.md). Started after GODOTFIGHT5 was collected;
Fight4Kit.say (she / her) kept as it was.

## What now plays
- A career fight night between two women (Lucy Jackson v Maria Ortega) draws every run from **assets/fight4/women/**.
  TITLE > NEW FIGHT stays the men's house bout. The set is picked in `Fight4Screen.start_bout` through the new
  `scripts/ui/fight4/Fight4Set.gd`, from the career boxer's sex (the same test that sets Kit.she). Fight4Ring and
  Fight4Layers read every table and folder through Fight4Set. A run the women's set lacks is simply left out of its tables,
  so the ring takes the fallback it already has. **A women's bout never shows a man's frame.**
- **The corner colour (3b).** The career always books HIS boxer in the red corner: fight night's versus page, the headline
  and the result page (FightNight.gd: her side is "red", Broadcast.HERS). The card fight now follows that:
  - HUD, names, bars, tabs, end panel, his-picks panel, "X THROWS" and YOUR COMBINATION use `Kit.ME` / `Kit.HIM`
    (new static colours in Fight4Kit). In career mode ME = red and HIM = blue; in the house bout they stay blue and red.
    Red used as a WARNING (no stamina, the head bar, the count at 8) is not touched.
  - Pictures, women: **rendered with the kits swapped**. New render argument `kit=swap` in tools/pics2d_set.gd (the base of
    every pics2d tool) dresses the woman on red's spot in blue and the woman on blue's spot (his boxer, drawn on the left)
    in red. Run names and places are unchanged. This cost nothing extra: the set was being rendered anyway.
  - Pictures, men in a career bout: **tinted on screen**. scripts/ui/fight4/kit_swap.gdshader swaps saturated kit blue and
    kit red by hue on the ring's three picture rects when `Set.needs_swap()` (career, men). Skin, boots, hair and the
    white trim are left alone. The thresholds (blue: hue 0.55-0.72, sat > 0.45, val > 0.25; red: hue < 0.03 or > 0.95,
    sat > 0.62, val > 0.45) were checked with the same maths in Python on men's frames (blue_jab_landed_6,
    red_lead_hook_ko_5): the trunks and gloves swap cleanly and the dark-skinned boxer's skin and the maroon boots stay as
    they are. A tint is far cheaper than a second men's set (85 MB). **Not yet seen in a Godot still** of a men's career
    bout, because the test club's career jump opens Lucy's bout.
  - Checked: versus page (Lucy red, left), fight HUD (LUCY red, MARIA blue), the ring (Lucy's spot in red), the end panel
    (MARIA WINS in blue). The same boxer has the same colour on all three.

## Runs: list and count
Listed from Fight4Pics.gd (266 runs -> 237 source runs, 2,516 frames) and Fight4LayerData.gd (222 layer rows, 2,546
frames; POS 174 runs; FRONT). Rendered with `set=w kit=swap south=blue layers=1 art=toon` (+ `solo=1` for punch and
answer runs), the same ranges and the same takes the men's table records (`take=pro_kidney_shot` for the landed body
hooks and their knockdowns, `take=pro_right_uppercut_hurt` for red's short uppercut), through godot_slot +
hidden_desktop, one windowed render at a time, with the watchdog and an ArcheAge check before each batch.

| batch | tool | runs | frames | minutes |
|---|---|---|---|---|
| punches Long / Mid / Close | pics2d_anim range=3/2/1 | 46 / 40 / 42 | 498 / 432 / 454 | 15 / 14 / 14 |
| landed body hook (kidney take), 3 ranges | pics2d_anim take= | 6 | 66 | 3 |
| short punches | pics2d_anim short=1 | 12 | 129 | 3 |
| steps, back off, guard, knockdowns at Long | pics2d_anim_more | 30 + 2 | 275 | 14 |
| knockdowns Mid / Close, get-ups | pics2d_down range=2/1/3 | 8 / 10 / 8 | 94 / 116 / 112 | 8 / 9 / 14 |
| circle out (alone), slips / rolls x 3 ranges | pics2d_head | 6 + 26 | 328 | 8 |
| guard bob | pics2d_bob | 3 | 15 | 0 |
| answers Long + Mid (slip, roll, block high, block low) | pics2d_anim_ans | 16 | 300 | ~20 |

Render time about 2 h 15 min on a GREEN PC. ArcheAge was running at the start, so I read and planned and did only
headless work until it closed, about 10 minutes later. Then: the copies of anim_web.py / layers_cut.py / layers_front.py /
layers_specks.py write under E:/FightCamp/wt_tmp/WOMENART1/img (not proto/twohands/img). ANIM_WEB kept=253 skipped=4.
LAYERS_CUT runs=235. LAYERS_FRONT 90 of 235 have an answer. Specks: 0 removable px.
`python tools/pics2d_women_set.py E:/FightCamp/wt_tmp/WOMENART1` writes scripts/ui/fight4/Fight4PicsW.gd and
Fight4LayerDataW.gd (GENERATED) and copies the frames:
`WOMEN_SET runs=261 of 266 rows=212 of 222 pos=171 of 174 front=90 frames=2481 layer_frames=2376`.

## Not in the women's set (the screen falls back; never a man's frame)
- **The clinch** (blue_clinch, which red_clinch also plays): the picture check refused it (head_clear 0.148 < 0.15,
  chest 0.506 > 0.50, arm 0.066 < 0.07). The women are smaller than the men, so the men's clinch gap (0.62 for set w)
  needs a fresh value. Not re-rendered: see the next line.
- **Blue's slipped cross**, all three ranges (gap_m 0.100 < 0.12): it plays as the missed cross, the screen's own
  fallback (slipped -> missed).
- **The four answers at Close** (`*_ans_*_r1`, 8 layer rows): that batch never ran. **The background render runner was
  stopped by Claude Code for low memory** while the Long/Mid answer batch was running. That render finished on its own;
  the runner was not started again (the harness said not to without being asked). At Close, a women's answer plays the
  punch's run alone (the plan's existing fallback). In the test bout: 5 answer scenes in place of 15, 15 fallbacks in place of 5.
- Re-render needed for all three, one batch each, ~25 min total. Answers at Close: `pics2d_anim_ans ... set=w kit=swap
  south=blue layers=1 solo=1 ranges=1 ans=slip:Lay_Back_up,roll:Bend_At_Waist_a50_up,blockhigh:Rear_Parry_up,
  blocklow:Rear_Elbow_Block_a50_up at=blockhigh:0.24,blocklow:0.24`. The clinch with a wider `clinch_gap=`. The slipped
  cross with `slip_deg=` raised for blue. Then rerun anim_web / layers_cut / the generator.

## Pack size
Source webp 59 MB (pairs 30 MB, layers 30 MB). Imported with the men's settings (pairs and layers lossy 0.85; the first
import was lossless at 160 MB): **+59.8 MB in the pack** (pairs 42.4 MB, layers 17.4 MB); the men's set is 73.9 MB. Under
the +160 MB cap. `--headless --import` run.

## Contact sheet (opened)
ops/previews/s596_fight4w/contact_00.jpg .. contact_05.jpg (git-ignored): every run's contact frame, all 215 with a
contact, including the 16 answer runs. I opened all six sheets, and three contact frames at full size (blue_jab_landed,
red_cross_blocked, blue_lead_hook_missed). Both women are head to feet in every picture. Landed punches end on the face or
the body, blocked ones on the guard, missed ones past a moving head. No body goes through a body: the picture gate passed
every shipped run's contact, and the four that failed are listed above. The woman on the player's spot wears red, the
other wears blue.

## Stills (opened) - ops/previews/s596_fight4w/ (git-ignored)
`tools/pics2d_women_still.gd`: a real career fight night, TestJump "fight" = Lucy Jackson (f) v Maria Ortega.
women_p_versus, women_n_lead (her lead at Mid), women_e_knockdown_count (Maria down, count 6), women_i_trade_contact (both
punches land; the jab's glove drawn over Lucy's face, her cross behind Maria's head), women_h_slip_contact,
women_q_end_panel. Printed: `WOMEN_STILL set women=true red_me=true me=ff5d5d him=5aa0ff` and
`saved=6 missing_runs=0 dirs={"res://assets/fight4/women/":286,"res://assets/fight4/women/layers/":236}`.

## For the main session's eye
- **The woman on the player's spot is Priya Nair's body (14), not Lucy's (11).** The set's pair is SETS["w"] =
  ["11", "14"] with index 0 on red's spot. Lucy's own body (braids) is drawn as the OPPONENT in blue, while the versus page
  shows Lucy with braids in red. Renaming sides is not possible: a fix is the same render with the pair reversed (a new
  set key with ["14", "11"], about 2.5 h). The men's set has the same limit: its two house men are drawn whoever the
  career boxer is.
- The card art in the hand and the small beat-strip pictures are still the men's card art (CARDART tasks, not this one).

## Pass lines
- `FIGHT4_SCREEN failures=0 exchanges=30 rounds=3`
- `RUNS missing=0 played=61 punches=62 trades=6 answers=15 fallbacks=5 knockdowns=0` (men, unchanged)
- `RUNS women missing=0 played=61 punches=62 trades=6 answers=5 fallbacks=15 knockdowns=0`
- `SET women frames_from_men=0 frames_from_women=574 log=178 exchanges=30 (men: log=178 exchanges=30)`: the same seed
  plays the same log with either set.
- RED first: before the renders, the same test printed `SET women frames_from_men=0 frames_from_women=0` and failed.
- `FIGHT4_CAREER failures=0`

## Files
scripts/ui/fight4/Fight4Set.gd (new), Fight4PicsW.gd + Fight4LayerDataW.gd (generated), kit_swap.gdshader (new),
Fight4Ring.gd / Fight4Layers.gd (tables through Fight4Set, the tint, the folder count `dirs`), Fight4Screen.gd (one line,
481), Fight4Kit.gd (ME / HIM), Fight4Hud / Over / Answer / Bottom / Panels / Hand (side colours -> ME / HIM),
tools/pics2d_set.gd (`kit=swap`), tools/pics2d_women_set.py (new, the generator), tools/pics2d_women_still.gd (new),
tests/fight4_screen_test.gd (the women's bout), assets/fight4/women/ (2,481 + 2,376 webp + imports). Not touched:
scripts/rules/fight4, proto/twohands/core, BoutFinish, any non-fight screen. No export.

WOMENART1 DONE
