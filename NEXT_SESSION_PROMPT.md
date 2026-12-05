# S601 handover (written 2026-12-05 ~03:40 by S600, Fable 5.2). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page. Digest: ops/research/S600_DIGEST.md.
Older blocks: ops/research/HANDOVERS_S586_S597.md.

## METHOD (quote in the first message)
- OVERHAND (S600): THE SHAPE COMES FROM A REAL OVERHAND AND THE ELBOW IS KEYED, NOT A RULER OF MINE. Rounds 1 and 2 passed rulers I
  invented and he rejected both (Q-S294-392 "Needs changes": "tewrriblethe elbow needs to extend to the outside not like your
  angle", "wtf is that", "lmao wtf"). Round 3 keys the elbow (ops/Tools/cascadeur/overhand3/author.py: EL_LOAD / EL_TOP / EL_MID /
  EL_C) and went to him as THREE POSES first: **Q-S294-393 is open**. No overhand run is rendered, installed or filmed before his
  "Right shape". A pose sheet of an arm shape carries a FRONT view (the ring camera looks at the puncher's side: an elbow going out
  points at the camera) - ops/Tools/cascadeur/overhand3/front.py.
- THE MIX (S600, five rounds): THE MIX'S READ IS A STRUCTURE PROBLEM, NOT A NUMBER. **v0.600.4 IS LIVE**: all 26 project bars
  (`node proto/twohands/tools/rt/rt_probe.mjs probe=bars bars=3 n=360`) AND the line search (`probe=grid`: best fixed line 43.1%,
  was 83.3; bar 58) - a build passes only with BOTH (twice my own bars passed a build a critic broke in ten minutes). What the
  night changed for a player: an early block at the right height stops 75% and he scores nothing; a fooled feint opens him; the
  clinch costs 6 and only smothers a punch already showing; the opponent clinches and feints smart; a wrong guess costs the 1 s
  lock only. RTMIX4 and RTMIX5 FAILED their full bar sets (docs/RTMIX4_RESULT.md, docs/RTMIX5_RESULT.md): no number makes a read
  pay on a slope (guess right 50 / 70 / 90% = 50.8 / 59.7 / 93.3; the cliff is in the late block; a card margin only added
  draws; scoring by damage makes the slope and breaks the bars), holds the range (always Press 79, Box 31) or gives habits that
  do not cost their owner. NO NEW NUMBERS ROUND ON THE MIX. Next = one of three structural choices in
  ops/research/RTMIX6_SCOPE_S600.md (score by damage and rebuild the bars; a range tool; habits as a bend, shown), ONLY after his
  play notes on v0.600.4 and his answer to Q-396 (new keys and panels are his call).
- DEFENCE / THE READ (S600, DEFENCE5 landed): THE RULES PAY A READ, THE OPPONENT GIVES NOTHING TO READ. Seeing the hidden cards beats
  the hedge 71.0 (hidRead 2: a candidate, NOT ON); reading the panel 50.2. No more panel rounds, no more COVER prices (wear cut).
  Next = DEFENCE6: the house fighters get habits a person can learn (ops/research/DEFENCE_SCOPE_S600.md), AFTER LOCK1A.
- WALKING (S600, rounds 5-7 MERGED 039e20f9c): THE TAKE IS THE FIX, THE GAME MUST PLAY THE TAKE, THE FILM MUST SHOW THE GAME - AND A
  SET IS JUDGED BLIND ON ONE TOOL. The "10 cm skate" that sank two rounds was the old film tool placing him on a filmed frame.
  On tools/walk7_film.gd, scored blind: old main 88, walk6 94, round 7 (st_*_g) 100 of 140 (side 8/7/7/7, front 8/8/8/7, dense 1
  7/6/6, dense 2 8/7/6; bar 7 everywhere, so WALK7 printed FAILED). Merged by S600 as a SQUASH (its branch history held 46 MB of
  frame pictures): better than what he had on 13 of 14 axes; the seven walk tests pass on main at `--fixed-fps 30` (they are not
  in the nightly list). HIS EYE DECIDES: Q-S294-397 with the side-by-side film (ops/previews/s600_walk7/, review page). WALK8
  (ops/research/TASK_WALK8.md, RUNNING): the lift out of a stop, the landing after a chain, the load seen from the front - each
  measured in the game first, blind against V. Still no correction layer in scripts/fight3d or scripts/freeplay. Older line:
- WALKING (S599): THE TAKE IS THE FIX, AND IT IS WORKING. WALK4 is merged (every ruler bar passes; critics side 8/8/7/8, front
  8/7/8/8). HIS RULING: "Fix the stop first" -> WALK5 (ops/research/TASK_WALK5.md). No layer, timer or offset in scripts/fight3d or
  scripts/freeplay. The practice room waits for a walk he accepts ("i still have not seen a good simple walking animation from you").
- THE CARD-GAME RULES TEST IS CLOSED (S599): "drop the 31", "drop match the last card too". The current boxing fight is the one we
  lock. CUP ROUND 1, READ (S600): fun 6.3 / mechanics 6.3 / depth 5.3 / clarity 7.3; Fable, John and Opus name the SAME three faults:
  the 80% clinch answers everything, the tired house bot throws lone jabs that are free to trade into, stacked crit bonuses decide
  bouts -> LOCK1A (ops/research/TASK_LOCK1A.md, a probe; no rule goes ON before its bars pass on both bot levels).
- PROGRESSION (S599, S600): A STAT STEP ON ONE CARD IS A DEAD LEVER (PROGRESS2 + 3 failed). An upgrade is stamina, or it moves a
  family of cards. PROGRESS4 (landed, docs/PROGRESS4_RESULT.md): the -1 stamina step passes (57.0 / 54.8 / 52.7), Heavy hands +1
  58.0 (early endings +7.9: needs a cap), Engine +2 56.5, pairs 47-55; SHARP HANDS AS +HIT DOES NOT SHOW (52.3): NO BIGGER HIT STEP.
  Its by-style reading is NOT carried (a per-man share holds the man's own level: control row silk 61.9 / iron 39.1). Next:
  ops/research/TASK_PROGRESS5.md (briefed). The scale-up build waits for PROGRESS5 + two critics at 7.
- Earlier METHOD lines still in force: the section at the bottom.

## WAITING ON HIM
- Q-S294-393 "Overhand round 3, poses only: the elbow out and over - right shape?" (docs/overhand3/overhand3_poses.png,
  docs/OVERHAND3_RESULT.md). "Right shape" -> start the hidden Cascadeur only if the take must change; else render the 20 runs with
  `oh=E:/FightCamp/wt_tmp/OVERHAND3/baked` (tools/pics2d_anim_overhand.gd; the worktree E:/FightCamp/wt/overhand2 is imported),
  install, TESTS="fight4_overhand_runs_test", film on the fixed side camera, web first then the .exe. "Still wrong" -> the elbow
  ABOVE the glove at contact (a hump seen from the side), poses again. My own read: no raised hand any more, but from the side it
  sits close to a leaning cross.
- Q-S294-396 "Mix critic's 10/10 screen: jab, counter, switch-feint and circle keys, a his-habits panel. Build toward it?"
  (docs/rtmix1/critic_a_10.png; Yes, toward this / Habits panel first / I play first).
- His play of THE MIX v0.600.4 (S600: blocks pay for a read, the feint works, the clinch has a price and the opponent clinches too; http://127.0.0.1:8797/rt.html, board button THE MIX): combos in, screen fits any window. His first
  play: "cant see anything", "and they fly", "why all punches go to cooldown , how you do ccombos ?" - all three fixed in .5.
- Q-S294-397 "New walk beside the old one (13 s film, side camera). Is the new one better?" (Yes, keep it / No, old one back /
  Both still wrong). "No" = revert 039e20f9c's FreeKeys take names to st_*_d / st_wait_d and stop WALK8; "Both" = his marks first.
- Q-S294-394 "Boots stay on the floor when a punch lands (before / after films on the review page) - OK?".
- Q-S294-395 "Holo on every card: small faces get it, defence shows the covered part in blue - OK?" (docs/cardface6/sheet.png,
  docs/CARDFACE6_RESULT.md; mock-up page proto/twohands/cardface6.html). OK -> build the web half, then the .exe (the result page
  lists the files); the brief ops/research/TASK_CARDFACE6.md steps 1-3 are DONE by S600.
- VOICE2 money call (Google credits). He said "i dont need the exe now": no export unless he asks. No public site push without his
  word.

## RUNS (check each at the source before calling it running)
- KICKFIGHT3: LANDED, FAILED narrowly after 3 rounds (reading his kicks pays +5.4, bar +6; ended by legs 1.9%, hurt legs 40%).
  Nothing ported; its rules are docs/kickfight3/rules_round3.patch (3 switches OFF); result on main (4c57df03e). Kicks are a
  PARKED row: no round 4 without his word. Its critic brief (docs/kickfight3/critic_brief.md) is not run.
- DEFENCE5: LANDED and collected (FAILED on the reader bar; see the DEFENCE line above). Its two critic briefs
  (ops/research/defence5/CRITIC_BRIEF_A.md / _B.md) are NOT run: the round failed its own bars, DEFENCE6 comes first.
- RTMIX3: LANDED in 25 min, v0.600.2 live (see THE MIX above).
- LOCK1A: LAUNCHED 05:08, S600 terminal tab c3 (main checkout). Collect docs/LOCK1A_RESULT.md; a pass is ported to BOTH homes.
- RTMIX_CRIT_A: LANDED (4 / 4, see THE MIX above).
- RTMIX4: LANDED 05:57, FAILED its full bar set; its set 01 is live as v0.600.3 (see THE MIX above). Tab closed.
- NIGHTRED598: LANDED 07:11, DONE and MERGED (fc35df7e9): the ten red nightly tests are green on main (run by S600). Colours
  moved to Palette.gd with the same values; nine scripts split under 500 lines - Fight4LayerData* / Fight4FeetData* are now PAIRS
  read and written through tools/layerdata_io.py (never edit one half by hand). Kept, his to overturn: she / her in women's bouts
  (Fight4Kit only); three tests still open the old 3D fight view the player no longer reaches. The crit frames' .import files are
  not in git: a fresh checkout or an export from a clean worktree needs a headless import first.
- RTMIX5: LANDED 07:45, FAILED; its candidate is live as v0.600.4 (see THE MIX above). Tab closed. The mix has NO worker now.
- CHECKWF1: LANDED 08:16, DONE and MERGED (9288b1af8): `python ops/Tools/check_workflow.py branch <name|origin/name|sha> <TASK>
  [--no-tests]` works here again (exit 0 MERGEABLE, 1 NOT, 2 the gate crashed). It reads OWNED FILES + Contract OWNS only: files a
  brief gives in prose ("their tests") print as outside - write them into OWNS. A branch stacked on an unmerged one lists that one's files.
- RESOLVE2: LAUNCHED 08:20, S600 terminal tab (worktree E:/FightCamp/wt/resolve1 reused, branch resolve2 off main; the ONLY worker
  on the fight screen; does not merge). Collect docs/RESOLVE2_RESULT.md there: open the stills, run the gate, merge.
- PROGRESS4: LANDED and collected (522377b6d; see the PROGRESSION line above) -> PROGRESS5 briefed.
- WALK5: LANDED, FAILED on its critics, not merged (see WALKING above); its before / after film is on the review page.
- WALK6 / WALK7: LANDED and MERGED together (see WALKING above). Tabs closed.
- WALK8: LAUNCHED 07:58, S600 terminal tab (worktree E:/FightCamp/wt/walk2b, branch walk8 off main; holds Cascadeur; does not
  merge; prints WALK8 HELD if Q-397 is answered anything but "Yes, keep it"). Collect docs/WALK8_RESULT.md there: open the
  strips and pull frames from the films yourself (ffmpeg), merge as a squash if frame pictures got into its history.
  The S599 session's old worker tabs are all finished (this session cannot close them).
- RTMIX_CRIT_B: LANDED (Kalli 4 / 4, ops/research/RTMIX1_CRITIC_BRIEF_B_KALLI.md) -> RTMIX2 (see METHOD). RTMIX2 is node-only
  (20 s a bars run): the session does it itself when the seats are full. RTMIX_CRIT_A waits for RTMIX2.
- GROUNDLOCK1: MERGED (f725d4eff). S600: its pictures imported on main; fight4_screen_test failures=0 (22 exchanges),
  fight4_she_test failures=0, fight4_overhand_runs_test PASS 20 runs (each test's own line read). The worker's before / after films
  (ops/previews/s596_groundlock1/, fixed side camera) are on the review page: **Q-S294-394 open**. Its critic (3/4/4/4/3) names
  the frozen upper-body guard next.
- CUP598: round 1 done and read (ops/research/cup598/r1/table.md + ratings). Round 2 = after LOCK1A's fix is ported.
- BRIEFED, NOT LAUNCHED (the three PC seats were full all S600, PC RED beside his game) - in this order as seats free:
  1. PROGRESS5 (ops/research/TASK_PROGRESS5.md): node only, main checkout - AFTER LOCK1A lands (both touch the card fight's
     rule files in proto/twohands/core).
  3. DEFENCE6: brief it from ops/research/DEFENCE_SCOPE_S600.md once LOCK1A's numbers are ported.
  5. CARDFACE6: the mock-up is on the board (Q-395); the build (step 4 of the brief) only after his OK.
  6. RESOLVE2 (ops/research/TASK_RESOLVE2.md): one worker on the fight screen at a time (not beside CARDFACE6's web half).
  Launch line (from E:/FightCamp/Lean, a terminal tab): `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\claude_cm.ps1
  --model claude-opus-5-5 --permission-mode auto "<prompt naming the TASK file and its worktree>"`; watchdog first; live_runs.json.

## THE MIX (S599) - BUILT, PLAYABLE
Read docs/RTMIX1_RESULT.md first. He chose "Only the mix" (the fighter boxes alone, the player casts skills; "my ideas are not
rules"). Bot bars all pass at round 15. NEXT: his play notes -> fix -> both critics (DEPTH + BALANCE only, bar 7) -> only then talk
about it replacing the card fight. No card-fight worker is stopped. A rules change: proto/twohands/rt/rt_data.mjs, then
`node proto/twohands/tools/rt/rt_probe.mjs probe=bars n=360` (20 s).

## THE WHOLE PLAN (approved S599: "go with your plan", Q-391 "Yes, that order")
ops/research/PUNCHERS_CHANCE_PLAN_S599.md: lock the boxing fight (cup -> LOCK1A -> cup again, stop at 7.5-8 or three rounds) -> the
fighter scale-up (ops/research/PROGRESSION_SCOPE_S597.md, after PROGRESS5 passes + two critics at 7) -> a 2-hour .exe -> five
strangers. Pivot / specials / kick extras / ground rows are parked on the board.

## HIS OLDER ASKS, NOT STARTED
Q-386 / 388 / 389 "make your own with our art" and Q-381 "this look like ai slop , we need to use our own art and assets" (deck
pictures from our rig, no Ludo credits); Q-374 narrator "a with my comments" (METHOD: NARRATE7's audit first). The v2 3D fight
stage's frame order (WALK3 "For Claude" 1): parked - scripts/fight3d, needs a red check first.

## PC AND DISK
- He played ArcheAge through S600: RAM 67-93%, watchdog RED three times (RAM twice, CPU 92% once with the import + five probes).
  No launch on RED; running workers are not paused (his rule: pause only on his word).
- E: 27 GB free (AMBER under 20). Eight finished S599 console workers still sit idle in that session's tabs (~2.4 GB RAM): only
  he or that session can close them - mention it once if memory is the blocker.

## TRAPS
- rule_guard blocks a shell command whose TEXT contains engine / launch words while the watchdog is RED: write files with the file
  tool, run python from a script file.
- The S599 session may still be alive and committing to main: `git log` before assuming a branch is unmerged (GROUNDLOCK1 was).
- agent_comms.py ask --attach wants a FULL path (a repo-relative one fails "attachment not found"). Board questions: 20 words,
  options 5 words.
- The terminal launcher refuses a worker prompt that lets the worker merge to main, and a cwd outside the session folders.
- Bash `cd` sticks between calls: start every command with `cd /e/FightCamp/Lean`.
- Cascadeur: `python ops/Tools/cascadeur/ensure_server.py --hidden`, then `cascrefine1/send.py <file.py> VAR=value`; it holds ~2 GB -
  stop your own instance (by PID) after the export when memory is tight. roadmap.json keeps its \u escapes and indent 1.

## METHOD lines still in force from S595-S597
- METHOD (S597, NARRATE6 critic 6/10): THE NARRATOR'S WHY COMES FROM THE RULES, NOT FROM THE LOG. The rules engine writes a `cause` record where the roll is made; the narrator only words it; sizes are proven in the DOM. No new guessing layer in narrate4.js / F4Narrate*.gd before NARRATE7 (ops/research/TASK_NARRATE7.md: audit first) is scored.
- METHOD (S596, NATURAL - "make the animations more natural", "i wnat more punch on the hits and reactions"): THE FIGHT PICTURES ARE FIXED IN THE TAKES AND THE RENDERS, NOT THE ORDER. No new ordering / cut / timer layer in Fight4Ring / Fight4Show / Fight4Life for naturalness; the bought Animo takes go through Cascadeur first. Plan: ops/research/NATURAL_SCOPE_S596.md.
- METHOD (S596, THINKLIFE3): THE WAITING FIGHTERS ARE FIXED IN THE TAKES, NOT THE SCHEDULE. No new beat / timer / offset layer in Fight4Life / Fight4Ring before re-authored loop takes are scored. GROUNDLOCK1's critic (3/4/4/4/3) names the frozen upper-body guard next.
- METHOD (S596, MMACRIT4): A GROUND ANSWER MUST BE A WAY ON THE MAP, NOT A LOOKUP. No number tuning of the map before the counter-ways are built (TASK_GRAPPLEMAP3.md REDIRECT).
- METHOD (S596 HUD + effects): "your visual effects are not so good , what are we missing ?", "the hud needs to be slicker" -> ops/research/HUDFX_SCOPE_S596.md. No new visual layer in scripts/ui/fight4 until HUDFX1's mock-ups are picked (CARDFACE6 adds no layer: it carries the picked card holo to the cards that lack it).
- METHOD (S595, PLANWATCH2): A FIGHTER WHO ANSWERS EVERYTHING HIMSELF LEAVES THE PLAN ABOUT 6 POINTS (target 30). The player's skill lives in the CORNER. No plan page before PLANWATCH3 has measured the plan by experience and two fresh critics score it.
- METHOD (S595, CORNER3): THE SIZE OF A BONUS IS A LEVER BEFORE THE CHOICE OF IT. Read the fixed picks AND the early endings on both bots before a rule goes ON.
- METHOD (S595, KICKSPEC1, his idea): A SPECIAL MOVE IS WORTH WHAT THE ANSWERS TO IT ARE. Each style needs three cards it can use where it fights.

## OLDER BLOCKS
S586 - S597 day-1 handovers: ops/research/HANDOVERS_S586_S597.md (not read at start; grep it when needed).
RULE: this file is REWRITTEN at each handover, never appended to. Keep it under 25 KB.
