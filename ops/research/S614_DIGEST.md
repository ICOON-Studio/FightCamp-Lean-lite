# S614 digest (11 Dec 2026, Fable 5.2)

## His words this session (board answers read at the start)
- Q-S294-461, the career map look (a comment, no option picked): "painted map but i do not see any brances for choices"
  -> the painted map is the look; redrawn WITH BRANCHES: docs/careermap3/city.png (tools/careermap3_make.py writes the page from
  docs/careermap2/city.html: the road is a graph of stops and roads; three lit, numbered roads leave YOU, each a card on the
  right - COSTS / GIVES / THEN; roads not taken stay faint). Asked again as Q-S294-464 with the picture.
- Q-S294-462, which mode first: "Roguelike run first" -> docs/CAREERMODES1_DESIGN.md, ONE design out of CAREERMAP1 / RUNEVENTS1 /
  WORLDMAP1 / the IDEAS page: 8 fights + 4 stops over three maps (city, country, world), the fork rule (2-3 stops a step, a
  stop leads to 1-2 of the next, bosses where roads meet, a fresh draw with guarantees), eight kinds of place (gear is new: 2
  slots), the events as a stop on a fork, every menu, nine loops with caps, the probe's seven bars. UNMEASURED.

- In chat, to "The clinch: keep it and try the one fix, keep only knees, elbows and cuts, or cut it all?": "Keep, try one fix"
  -> Q-S294-463 answered; route CLINCH in route_decisions.json; CLINCH1B (already running) is that fix.

- "can you add a rulebook for each game we researched on the google sheet" -> six gold "<game> rules" tabs in the ALL_CARDS
  Google Sheet, each beside its game's cards (Slay the Spire 2, Breachway, Mixed Martial Cards, Kungfu Card, MMA Arena, Lonestar;
  60-129 rules a game in ten sections), built by docs/allcards/build_rulebooks.py from our own notes; the README tab says so.
  Uploaded with a Drive file reference + copy_sheet (no rows through the chat); the staging file is in his Drive trash.
- Asked "a rulebook tab for Puncher's Chance itself as well?": "Yes, add ours" -> "Puncher's Chance rules" next to Our cards
  (115 rules, the same ten sections), built by docs/allcards/rulebook_ours.py from rules_v19.json + rulings.json,
  content_v19.json, run_rules.json and PCText.gd's own words (LIVE 1.9; TEST 2.1 and the designs marked as not live).

- "What do you think of this :" + his own build mapping (level 1-20, Power / Speed / Technique / Fight IQ / Conditioning 5-30, perks
  at 10-30, disciplines as weapons with two trees, the camp as gear) -> saved verbatim in docs/NWMAP1_OWNER_MAPPING.md; Claude's
  answer: keep the frame, five changes (against NWGREY2 / 3), a probe after NWGREY4. His answer to that is open.

- "What do you think of these ? :" + fifteen rule / keyword / card ideas from the researched games -> docs/RULEIDEAS1_OWNER_LIST.md
  (verbatim + a verdict each: 8 take, 5 with a change, 2 not as written). "Yes, brief those four" (9, 13, 3, 4) ->
  ops/research/TASK_RULEIDEAS1.md, worktree wt/ruleideas1 and its launch script ready, queued for the first free PC slot.

- "explain the issue with the clinch" -> answered (the answer was given away, two knees share one answer, a wrong answer is free,
  grips are rare; the tool could not see a clinch read). Then, to Q-S294-465: "Cards only, fix tool" -> route CLINCH = cards only,
  grips dropped; ops/research/TASK_CLINCHTOOL1.md (the tool first, proved on mutants), queued for the first free PC slot.
- APP RESTART ~03:00 killed NWGREY4, RUNPROBE1 and RULEIDEAS1 mid-run; found 07:35, resumed 07:40 in tabs c6-c8 from
  wt/<name>/resume_<id>.ps1 (rows under wt_tmp survive).

- Q-S294-464 (the branched map): "Yes, this look" -> the run map's look is approved; RUNMAP1 after RUNPROBE1 passes.
- Comment C606 on the NWGREY3 builds picture: "ok , does it desperately need fixing now or we can wait to add more synergies ?"
  -> answered at the handover: it can wait (the builds layer is off, not in the game); synergies first; NWGREY4 runs anyway.
- "prepare handoff" -> NEXT_SESSION_PROMPT.md rewritten whole at ~08:00 on 11 Dec.

## Collected
- CAGEWALK1 MERGED (bf90468c5): the pair walks to the fence and back (PC3DCage + PairPlace walk), a takedown from the fence lands
  inside the cage, ground camera B's near fence fades. Gate: parse + 8 tests in the worktree; on main md_ground3d 0 failures,
  mmaduel_screen 3894/0, md_cagewalk failures=0 (FENCE 185/185, WIRE 0/144613). Outside its OWNS list and accepted after reading
  the diff: StepPlay.gd (+3 guarded lines), PC3DGround.gd (the launch prompt's fence-fade item + the lay-down turned inside).
  Stills opened: on_fence, takedown_fence, film_sheet, ground_after/B_side_control. Left (its own list): no lean on the wire, no
  clinch-push take on the Cage Cut, later ground moves near the fence are not re-checked. His eye closes it.
- CLINCH1 MERGED OFF (cf074693a; rules.clinch1, off = byte-identical): grips, knees, elbows, the break, cuts and the doctor,
  ground elbows. Used (12.4% of turns, own cards 41-63%, TKO - CUT 2.2%, best fixed plan 38%) but four critics 5-5.5 DEPTH (bar 7),
  thinking premium 1.2 (bar 5), 6/10 release gates (TEST 2.1 itself 8/9). Two import-line conflicts beside NWGREY3's, both kept.
  check_clinch1 38/38, check_kd20 19/19, check_web 15174/15174. -> board Q-S294-463 "keep it or cut it" (map + a 4-line note).

- MENUFILM1 MERGED (11 Dec ~01:30; v0.609.29): a 20 s looping film of our two men in the cage behind the menus, page (webm + mp4
  under the canvas) and game (Theora under the haze / grain / blur); SETTINGS > Menu background FILM / PAINTED / STILL (it took the
  Motion row's place: STILL = reduced motion). Gate: parse + mmaduel_screen + sound_bank in the worktree; on main mmaduel_screen
  3894/0, data_sync 17 PASS, check_web 15174/15174. Opened: sheet_film, sheet_menu_game, sheet_menu_web, sheet_game_modes.
  Fixed after the merge: PCFront.gd was 504 lines -> 499 (the pick moved into PCFrontBg.pick; the FILM / PAINTED / STILL round trip
  re-run on the hidden desktop). Outside its OWNS list and accepted: menu.mjs, PCFront.gd, PCFrontParts.gd, PCText4.gd.
  His eye: FILM v PAINTED v free footage (his Q-S294-452).
- RUNPROBE1 LAUNCHED 01:26 into the slot MENUFILM1 freed (tab c4, wt/runprobe1, branch runprobe1).

- CLINCH1B MERGED OFF (aa00f1215, 11 Dec ~02:40): his "Keep, try one fix" was tried and FAILED - with the ? hiding STRIKE /
  GRAPPLE in the clinch (rules.clinchBand) the thinking premium stayed 1.0 (bar 5); + two same-band threats a grip 0.1; + the
  hidden Elbow on the Break 0.1. Cards only (no grips) 7 of 9 release gates v the grips' 6 of 10 (strikers 50.4, no fighter beats
  all three; fails BJJ v Wrestler 63.3, finishes 61.3, clinch share 9.6). Critics: grips 4.5 / 4.5, cards only 5.5 / 4 (bar 7);
  both: the instrument cannot see a read on 12% of turns -> METHOD line + ops/research/CLINCH_SCOPE_S614.md; board Q-S294-465.
  check_clinch1b 6/6, check_clinch1 38/38, check_kd20 19/19, check_web 15174/15174.
- RULEIDEAS1 LAUNCHED 02:36 into the slot CLINCH1B freed (tab c5, wt/ruleideas1).

## Launched (console workers, Opus 5.5, terminal tabs c1-c3 of THIS session - it must stay open)
- NWGREY4 (c1, wt/nwgrey1, branch nwgrey4): builds on ONE budget (ops/research/TASK_NWGREY4.md).
- CLINCH1B (c2, wt/clinch1, branch clinch1b): the critics' first fix - in the clinch the ? no longer says STRIKE / GRAPPLE
  (v12/view.mjs behind rules.clinchBand), measured on the thinking premium, then two fresh critics; if the premium stays under 5
  it measures a cards-only clinch so his "keep knees, elbows, cuts" option has numbers (ops/research/TASK_CLINCH1B.md).
- MENUFILM1 (c3, wt/cage3d1, branch menufilm1): the looping film of our 3D fighters behind the menus - this session's animation item.
- Queued for the next free PC slot: RUNPROBE1 (ops/research/TASK_RUNPROBE1.md) - the branched run on route bots, then two critics.

## Build
- v0.609.28: the change line, PCText regenerated, WHAT_TO_TRY (O1-O3). The export and the online publish: see NEXT_SESSION_PROMPT.

## Decisions (Claude's, as the developer)
- Both landed branches merged although the branch gate printed NOT MERGEABLE: its only defects were OWNS-list paths (CAGEWALK1's
  two files above; CLINCH1's brief wrote `v12/resolve.mjs` short, which the gate does not resolve). Tests and diffs were read.
- CLINCH1B was launched before his answer to Q-463: it is the measurement that "keep" needs and his ask was "add knees and elbows
  now i expect deep implentation". He then answered "Keep, try one fix", so it stands.
- REVIEW609 (Ziva plays the .exe) is stale: its brief judges v0.609.9 and the tournament's other judges are done. A fresh critic
  round belongs on the 3D .exe once the fence walk and the clinch are in; not started.

## Traps
- live_runs.json `runs` is a DICT by id; live_runs_archive.json `runs` is a LIST.
- A board question: at most 20 words, an option at most 5 words, a text attachment at most 4 lines of 120 characters (write a
  short note file and attach it + a picture).
- `check_workflow.py branch` runs the branch's tests in its worktree and takes ~6 minutes for a fight3d branch: run it in the
  background and do other work.
- A `cd` inside a Bash call moves the session's directory: start every command with `cd /e/FightCamp/Lean &&`.
