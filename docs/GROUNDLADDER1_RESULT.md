# GROUNDLADDER1 - the ground ladder and STRIKE / PASS / SUBMIT / TAKEDOWN under his ATTACK (S612)

Brief: ops/research/TASK_GROUNDLADDER1.md (his Q-S294-454 "Yes, ladder + words"). Branch `groundladder1` (worktree wt/cage3d1), pushed,
not merged. GROUND3D1 had built the game's ladder strip; this task restyled it, put the ladder on the page, and measured and shipped the word.

## In plain words
- **The ladder** (display only, no rule): on the ground a slim strip shows the top man's road GUARD -> HALF GUARD -> SIDE CONTROL ->
  MOUNT -> BACK, the place lit (CLOSED GUARD when it is closed), YOU ON TOP / HE IS ON TOP, the move on each arrow (Guard Pass,
  Half-Guard Pass, Mount Advance, Take the Back), the finishes as red words under their place (Armbar + Triangle from the bottom of the
  guard, Armbar at Mount, Rear Naked Choke at the Back), and **the bottom man's ways out** of the place he is in (e.g. at Mount: Hip
  Escape -> Half Guard, Bridge Escape -> Guard, Technical Stand-Up -> feet). All of it is read from the content (source_positions /
  destination_position_on_success / kind): a renamed card renames its arrow, a new submission gets its tag (checked).
  Hover a place: its words (POS_TIP), in our own hover panel. No plate, no glow.
  - **Page**: at the top of the stage, right of the position line (at the bottom it sat on the men's feet in the open guard).
  - **Game**: at the bottom of the 3D band, right of the LOG line (in the 3D band the men fill the top). GROUND3D1's 1556 x 66 plate is
    gone (it covered ~8% of the stage); only the five small boxes cover anything now.
- **The word** (`rules.tellGround`, off by default): his hidden ATTACK on the ground (and his takedowns) says what kind it is:
  **STRIKE** (ground strikes, upkick), **PASS** (guard / half-guard pass, mount advance, take the back, scissor sweep, close guard, follow
  down), **SUBMIT** (armbar, triangle, rear naked choke), **TAKEDOWN** (single / double leg, bodylock throw, Pull Guard). The clinch
  entry stays GRAPPLE, the cage cut PUSH. The bots read the same word the player sees (their belief filter uses it).
  **Measured first, then shipped to TEST 2.1** (test21.json, page and game the same file). LIVE 1.9 is unchanged; LIVE only on his yes.

## The measurement (KD20's instrument on TEST 2.1, same seeds)
One-rep trial first (50 bouts Wrestler v BJJ, LOOKAHEAD v LOOKAHEAD): off 13/50 finishes, on 15/50; no bout over its activations, no
turn with 0 legal cards (`node groundladder1/run_gl1.mjs onerep --arm BRM+SND+FLS+BRE[+TG] --n 50 --pair wrestler,bjj`).
Then the full instrument, two lanes (pairs 4,800 + premium 2,400 + policies + the whole fixed-plan grid + the picked plans re-run).
Runner: proto/mmaduel/engine/groundladder1/run_gl1.mjs (= kd20/run_k20.mjs + the arm part `TG`). Rows: E:/FightCamp/wt_tmp/GROUNDLADDER1/rows.
Tables: docs/groundladder1/tables_tellground.md. The control's pairs rows are byte-for-byte the size of S611's TEST 2.1 rows: off = TEST 2.1 as it was.

| | TEST 2.1 (tellGround off) | TEST 2.1 + tellGround |
|---|---:|---:|
| release gates | 9/10 | **10/10** |
| READCARD1 bar | 6/7 | **7/7** |
| finishes (gate 25-60) | 60.2 (fail) | 59.5 |
| Read premium | 10.9 | 11.4 (it did not shrink) |
| fighters B / K / W / BJJ | 51.2 / 47.3 / 49.3 / 52.2 | 50.9 / 46.5 / 50.0 / 52.5 |
| worst pairing | BJJ v Wrestler 58.2 | Wrestler v Kickboxer 58.3 |
| strikers v grapplers | 48.4 | 47.5 |
| submissions | 12.8 | 12.9 |
| LOOKAHEAD v GREEDY | 79.2 | 78.8 |
| best fixed plan (worst deck) | 41.0 | 41.0 |
| first-knockdown scorer wins | 90.5 | 90.3 |
| no-attack turns / E+S | 4.3 / 3.6 | 4.4 / 3.5 |
| beats all three (side check, not a release gate) | none | **BJJ** (v Kickboxer 51.3, v Boxer 51.7, v Wrestler 57.1) |

Reading: the word costs the attacker little - the ground's answers were already few, and the defender's one answer per turn still has
to be spent. The finish rate falls 0.7 and comes back under the bar; the Read premium rises (knowing PASS v SUBMIT makes a Read on
the ground more useful, not less). The one flag: BJJ edges the Kickboxer 51.3 to 48.7 (it was 49.6 off) - inside the noise of 1,200
bouts a pairing (SE ~1.4), but it makes BJJ "beat all three" on this seed set. Watch it on his play; not a reason to hold the TEST.

## What changed (files)
| file | what |
|---|---|
| proto/mmaduel/engine/v12/view.mjs | `groundWord(c)`; `kindBand(c, rules)` gives it when rules.tellGround; publicStrip passes st.rules |
| proto/mmaduel/engine/v12/bots.mjs | the belief filter compares kindBand(c, st.rules) (the bots read the same word) |
| scripts/rules/mmaduel/MDView.gd, MDBotDef.gd | the same in the game (`ground_word`, `kind_band(c, rules)`) |
| proto/mmaduel/web/turnui.mjs, scripts/ui/mmaduel/PCBoard.gd | the ? shows the word (labels SUBMIT / PASS / TAKEDOWN) |
| proto/mmaduel/web/groundladder.mjs / .css (new), mmaduel.html (css link), hudclean.mjs (one render call) | the page's ladder |
| scripts/ui/mmaduel/PCGroundLadder.gd | restyled: no plate, ways out, a hover per place, outlined words, text clamped inside the strip |
| proto/mmaduel/engine/test21.json = assets/data/mmaduel_test21.json | + `tellGround: 1` with its why |
| proto/mmaduel/web/loader.mjs, scripts/rules/mmaduel/MDContent.gd | T21_KEYS + tellGround; TEST 2.1's rules line says it |
| proto/mmaduel/web/words.mjs | HOW TO PLAY "HIS TURN" names the TEST 2.1 words |
| proto/mmaduel/web/version.mjs, PCText.gd, PCText4.gd | v0.609.25 line; regenerated (`node tests/fixtures/mmaduel/gen_pc_front.mjs`) |
| tests/fixtures/mmaduel/v19t21*.json | TEST 2.1 fixtures re-dumped (`node proto/mmaduel/engine/dump/dump_fixtures.mjs --sets v19t21`) - the bots read the word |
| proto/mmaduel/engine/check_groundladder1.mjs (new, RED_TEST) | G1-G4 the ladder from the content (incl. a renamed / removed / added card), G5 the words, G6 LIVE / TEST 2.0 off and TEST 2.1 on in both homes, G7 the page's ?, G8 24 live bouts with the key on: the strip's word = the hidden card's word, the belief never mixes words. Red on main: groundladder.mjs and the ground word do not exist there |
| proto/mmaduel/engine/groundladder1/run_gl1.mjs (new) | the measuring runner |
| docs/groundladder1/ | stills, shots_gl1.py (page stills, headless Edge), word_still_gl1.gd, shots_page.json, tables_tellground.md |

**Merge note:** origin/main moved to v0.609.24 while this ran; version.mjs (my line is 0.609.25) and the generated PCText.gd / PCText4.gd will
conflict - keep both changelog lines and re-run `node tests/fixtures/mmaduel/gen_pc_front.mjs` after the merge.

## Stills (opened)
Page (headless Edge, TEST 2.1, 1920x1080): docs/groundladder1/open_guard_page.png (closed guard lit), half_guard_page.png, mount_page.png
(he is on top: YOUR WAY OUT), standing_page.png (no ladder), word_tg_page.png (his ? on the ground: ATTACK · STRIKE / NO ATTACK / ATTACK · PASS).
Stage cover on the ground (HUDCLEAN1's measure): 4.3 / 3.6 / 4.1% (under 6%; the ladder's boxes alone 1.95%); standing 1.3%; nothing cut.
Game (hidden desktop, camera A): open_guard_godot.png, closed_guard_godot.png, half_guard_godot.png, mount_godot.png (the 3D band),
real_ground_godot.png (the real fight screen on the ground), standing_godot.png (the real screen standing: no ladder). The men are
uncovered in every still, every word whole.
Not shot: the word on the game's real screen - docs/groundladder1/word_still_gl1.gd segfaulted at start when windowed (GROUND3D1's still
tool also exits 139). The word's game path is covered by the match test on the re-dumped TEST 2.1 fixtures (the bots read it) and PCBoard's label.

## Checks
- RESULT: proto/mmaduel/engine/check_groundladder1.mjs -> GROUNDLADDER1 CHECK: 1384/1384
- RESULT: tests/mmaduel_rules_match_test.gd -> MMADUEL MATCH: 1088 bouts, 239470 lines, 0 failures (20994 plan lists checked)
- RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 3894 checks, 0 failures (the "Lambda capture ... freed" lines are old: they are in the FF1 logs too)
- RESULT: tests/md_ground3d_test.gd -> MD GROUND3D: 0 failures
- RESULT: proto/mmaduel/web/check_web.mjs -> MMAWEB CHECK: 15174/15174
- RESULT: proto/mmaduel/web/check_hudclean1.mjs -> HUDCLEAN1 CHECK: 544/544
- RESULT: proto/mmaduel/engine/check_kd20.mjs -> 19/19 passed
- RESULT: proto/mmaduel/engine/check_rulecheck1.mjs -> RULECHECK1: 23/25 - the two FAILs are not this key: the known flow tidy-up list
  (fields declared but not read, HIGH_KICK / PUSH with no specialist answer) and a Recover Breath "nothing happened" log line
- Parse: PCGroundLadder.gd, MDView.gd, MDBotDef.gd, PCBoard.gd --check-only clean
- RAM rule kept: the two lanes were suspended while RAM was over 80% (his game) and resumed under 78%

GROUNDLADDER1 DONE
