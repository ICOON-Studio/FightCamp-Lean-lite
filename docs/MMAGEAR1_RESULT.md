# MMAGEAR1 result - MMA gear on our fighters (S608)

Task: `ops/research/TASK_MMAGEAR1.md`. Branch `mmagear1` (worktree E:/FightCamp/wt/groundart1). Stage 1 and stage 2 done (stage 2 after his
Q-441 answer "different colour gloves for each fighter"). What was made, the kit switch and the checks: `docs/mmagear1/STAGE1.md`.

## Stage 1
RESULT: tools/mmagear1_check.gd -> MMAGEAR1_CHECK pass=56 fail=0 (mutant=swap: fails, pad 2.2 cm on the palm side)
RESULT: glove 2496 tris, 55 KB (each of mma_glove_l.glb / mma_glove_r.glb)
RESULT: stage 1 stills -> docs/mmagear1/glove_close.jpg, glove_close_b.jpg, men_mma_kit.jpg, before_after.jpg (+ women_mma_kit.jpg)
RESULT: tests/golden_path_test.gd -> GOLDEN_PATH failures=0
RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 1386 checks, 0 failures

The one place that picks the kit: `scripts/rules/FightKit.gd` (`pick` / `kit` / `kit_for`); `BoxerBuild.build` dresses from it.
Files: tools/mmagear1_glove.py (+ the reference hand: tools/mmagear1_hand02_left.txt, _arm02_left.txt, _joints02_left.json),
tools/mmagear1_probe.gd, tools/mmagear1_check.gd, tools/mmagear1_close.gd, scripts/rules/FightKit.gd,
scripts/fight3d/MmaGloves.gd, HandCurl.gd, KitTrunks.gd, BoxerBuild.gd (kit), tools/pics2d_set.gd (`gear=`),
assets/models/gloves/mma_glove_l.glb, mma_glove_r.glb, CREDITS.md.

## Stage 2 (S608, his Q-441: "different colour gloves for each fighter")
RESULT: tools/mmagear1_check.gd -> MMAGEAR1_CHECK pass=61 fail=0 (mutant=swap: fails, pass=43 fail=16)
RESULT: glove 3804 tris, 83 KB (each; cleaned: smooth pad rim at the thumb, round finger loops and grip bar, clean strap rim)
RESULT: glove close stills -> docs/mmagear1/glove_close_s2_red.jpg, glove_close_s2_blue.jpg (opened)
RESULT: re-rendered 183 of the page's 271 men runs (1,875 two-man + 3,750 one-man pictures) + 1,838 ground files
RESULT: stage before / after -> docs/mmagear1/stage_before_after.jpg; ground -> docs/mmagear1/sheet_holds.jpg, sheet_moves.jpg (opened)
RESULT: proto/mmaduel/web/check_web.mjs -> MMAWEB CHECK: 15173/15173
RESULT: tests/golden_path_test.gd -> GOLDEN_PATH failures=0
RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 1663 checks, 0 failures

### What changed
- THE GLOVE CLEANED (his close still): the pad's reach is read on a grid, grown (no skin through it) and smoothed both ways,
  rims taper to a round lip - no jagged edge at the thumb; finger loops are round tubes (were 12 flat sides); the grip bar
  and the strap's top rim smoothed; the pad ends 2.2 cm past the knuckles (sooner on the little finger, so every finger
  stays out of the pad in the open hand).
- ONE GLOVE COLOUR A FIGHTER: `FightKit.GLOVE_COLOURS` (one slot per fighter; the page's four - Isaiah, Victor, Lucy, Priya -
  "corner") + `FightKit.glove_colour(spec, corner)`: a spec `glove_colour` ("#rrggbb") wins, then his slot, else his
  corner's colour (FightStage.CORNERS). BoxerBuild mounts the MMA gloves in it. A school or identity colour later is one value.
- THE MEN'S PICTURES: every picture tool took `gear=mma` already (pics2d_set passes it to the fighter). The shipped runs had
  picture-space passes after their render (ground lock, heads fix), and the page's tables follow them, so a new render is
  not shipped as drawn: `tools/mmagear1_align.py` moves each man onto his shipped place by torso + head (pixels the shipped
  arms and boxing gloves covered do not count) and ships a run whole only when every frame matches (IoU >= 0.80; a second
  pass at 0.75 for 18 runs whose take changed since: lead hook landed x6, teeps x10, low kick landed x2 - same body place,
  the arm or leg path a little different). Queue: `tools/mmagear1_batch.py` (each run's own tool and args, one windowed
  render at a time, renders deleted once shipped). Log of every run: docs/mmagear1/align_log.jsonl.
- WHERE THEY LIVE: proto/mmaduel/web/img/men_mma/{anim,layers} + files.json (the page: stage_art.mjs `url()` draws a listed
  picture from there, else the boxing one) and assets/fight4/men_mma/ (the .exe: Fight4Set.mma, set by PCArt from FightKit -
  Puncher's Chance = mma; the boxing card fight resets it; Fight4Ring loads Set.pic / Set.ld_pic). The boxing page and the
  card fight keep the boxing kit.
- THE GROUND: tools/groundart1_render.gd gear=mma, packed by groundart1_pack.py into img/ground (+ the game's copy
  assets/ui/mmaduel/ground). Page v0.608.9 + changelog (and PCText).

### Stage 2 left 88 runs in the boxing kit (86 of them drawn by the MMA page) - finished in MMAGEAR1C (below)

## MMAGEAR1C (S609): the last 86 page runs, every frame checked
RESULT: tools/mmagear1_scan.py -> MMAGEAR1_SCAN runs=269 frames=3008 layers=4546 fail=0 runs_failing=0 runs_no_gloves=0 worst_grey_white=6/101
RESULT: tools/mmagear1_scan.py mutant=boxing -> fail=7525 runs_failing=269 (the boxing originals: grey boots / white cuffs in every run)
RESULT: tools/mmagear1_scan.py mutant=bare -> fail=944 runs_failing=269 runs_no_gloves=269 (every glove painted skin)
RESULT: tools/mmagear1_sheet.py -> MMAGEAR1_SHEET runs=269 boxing=0 -> docs/mmagear1/stage_all_runs.jpg (opened: every man in MMA gloves, bare feet, short trunks)
RESULT: tools/mmagear1_check.gd -> MMAGEAR1_CHECK pass=61 fail=0 (mutant=swap: pass=45 fail=16)
RESULT: proto/mmaduel/web/check_web.mjs -> MMAWEB CHECK: 15173/15173 (after merging origin/main 071b703a5: 15175/15175)
RESULT: tests/golden_path_test.gd -> GOLDEN_PATH failures=0 (also after the merge)
RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 1667 checks, 0 failures (after the merge: 3830 checks, 0 failures)
RESULT: page v0.609.3 + changelog (version.mjs and PCText.gd; one line for the whole kit, on top of main's 0.609.2 - the branch's 0.608.10 / 0.608.11 lines folded into it at the merge)

### What was done
- THE FIRST RE-RENDER HAD NO GLOVES. The worktree (merged with main after the reboot) had not imported
  assets/models/gloves/mma_glove_l/_r.glb, so `MmaGloves.mount` loaded null and skipped both hands without a word: the men came out
  barefoot in short trunks with bare fists, and a scan for boxing colours alone passed them (32 runs were shipped like that in
  bba050da9 and replaced in 5b2192e00). Fixed by a headless `--import` before rendering; the scan now also checks the gloves
  are ON (below). Lesson for any picture job in a fresh worktree: import first.
- THE FRAME SCAN (`tools/mmagear1_scan.py`): every frame of every run the MMA page draws (docs/mmagear1/page_runs.json, 269 runs)
  and every one-man layer: (1) drawn from men_mma, not the boxing set, and the .exe's copy in assets/fight4/men_mma exists;
  (2) no boots and no white cuffs - grey-leather pixels <= 120 and near-white pixels <= 120 at 480 high (boxing originals: >= 844 /
  >= 246; MMA: <= 9 / <= 27 on stage 2's runs, 6 / 101 worst now); (3) gloves on: each man's corner colour split into pieces, the
  biggest is his trunks, the rest his gloves (bare fists: 0 px in every frame; gloved: 131 - 660 px); a run fails when a man shows
  gloves in under half its frames. 65 single frames (a glove resting on the trunks while he is down, a kicker's glove behind his
  body) are printed as notes, not fails.
- THE ALIGNER, runs with no shipped part masks (the old Long knockouts, knockdowns and head moves, the short cross): stage 2's
  torso + head IoU failed every man lying down or leaning (0.03 - 0.42 where the plain silhouettes overlap 0.86), and its ignore
  zone (old gloves, trunks, boots grown 26 px at 1024) covered nearly both men. Now: one shift for the frame, then each man's own
  shift around it (at most 8 px at 480 off it - the old falls' per-man pass), and a man passes when his new body (arms out) lies
  INSIDE the shipped silhouette and COVERS the shipped pixels nearest him but the gloves, cuffs, trunks and boots, both within
  3 px at 480. Options for runs whose take changed: `slide=1` (one man slides along the floor, never up or down, by the run's
  median: red_rear_uppercut_ko and _r1, the puncher stands 31 px further in today's take), `fixed=1`, `nomask=1`, `alpha=1`
  (a render with no masks either: tools/pics2d_kick_wide.gd's red_low_kick_missed, 0.955). Wide frames (`down()` keeps the
  picture's own proportion) fixed the knockdowns at Mid / Close (stage 2 refused them at 0.35 - 0.40).
- THE RUNS (queue `_mmagear1c/jobs4.json` + jobs5, each run its own tool's args, one hidden render at a time):
  answers blockhigh / blocklow / roll / slip x3 ranges (24, 0.97), circle_out (6, 0.97), check (2, 0.97), knockdowns and get-ups
  at Mid / Close and the Long get-ups (26: 25 at >= 0.80, red_rear_uppercut_ko_r1 by slide), Long knockouts + knockdowns
  (18: 7 at >= 0.80 - red_rear_uppercut_ko by slide -, 11 at 0.65 - 0.79), Long head moves (8, 0.65 - 0.77; rendered WITHOUT range= - range=3 glides the puncher in
  from the Long spot, the shipped ones start close), blue_cross_short (0.65), red_low_kick_missed (0.955). Every run under 0.80 was
  passed only after its contact sheet was opened (shipped over MMA, frames across the run): same places, same motion.
- KNOWN DIFFERENCES (seen, accepted): red_rear_uppercut_ko / _r1 - the first two frames show today's take of the uppercut (a
  straighter arm). Masks of the no-mask runs are not
  written (the page never loads them; the knockdowns have no one-man layers).
- IDLEFIX1: no waiting (life_lg*) picture was re-rendered; Fight4LifeDocks.gd untouched; the screen test's IDLEFIX1 checks pass.
- Tools: tools/mmagear1_scan.py, tools/mmagear1_ship.py (copies an align out dir to the page + the .exe copy, rewrites
  files.json), tools/mmagear1_sheet.py, tools/mmagear1_align.py (above), tools/pics2d_head.gd `any_range=1` (kept from the dead
  run; not used by the shipped head moves). Log of every run: docs/mmagear1/align_log.jsonl.
