# S602 handover (written 2026-12-06 ~00:00 by S601, Fable 5.2). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page. Digest: ops/research/S601_DIGEST.md.
The page as it stood at midday (his 12:30 message, the long RUNS list): ops/research/HANDOVER_S601_MIDDAY.md. Older:
ops/research/HANDOVERS_S586_S597.md.

## WHERE S601 ENDED (say this first)
- HIS NEW DIRECTION (5 Dec night, scope ops/research/RINGCLICK_SCOPE_S601.md - read it whole): build the turn by CLICKING the
  men (head / body; a click offers every strike the rules allow, the most likely to land first; change it in the strip slot;
  defence = click your own man), on a REAL RING (10 cm grid, side steps, each punch a sweet spot), with a turn whose size can
  change, three set cameras, and then REAL TIME WITH PAUSE (the men move on their own, the game pauses at each decision; a
  standing-order card "press forward" once or twice a round). His words and every interview answer are in the scope page.
  "Yes, film first": RINGMOVE1 decides whether real time is possible; if the film slides the fight stays turn by turn.
  Nothing replaces fight4 before he has played the page. The approved plan order still stands beside it.
- BIG CODE GOES TO ARENA, DOLA, ZIVA FIRST (his words: "assign big tasks to arena,dola for code to save your tokens", "ziva
  too"; memory feedback_big_code_to_outside_seats_s601). Arena = node / JS on the public mirror, sent from the pane (arena.ai ->
  Mode: Agent -> the repo selector already shows FightCamp-Lean-lite / main -> a short prompt naming the TASK file; run
  `python ops/Tools/lite_mirror.py push` first). Dola = self-contained JS + node test, no repo. Ziva = GDScript in wt/ZIVA_LEAN.
- STANCES: "Yes, add stances" - in the second synergy set (TASK_SYNERGY1.md "STANCES"); the set's scope is
  ops/research/EFFECTS_SCOPE_S601.md (John's eight effects + Kalli's gym week), asked as Q-S294-408.
- GROUND: "yes it looks fine" on the top-down view. GROUNDFIX1 MERGED (7f8d84cde): the shrimp escape 989 clean (8.3 -> 1.3 cm)
  in 7 minutes with the tool; positions must be authored FIRST (side control itself is 5.3 cm in); projection 6 h for the first
  15 moves, 70 h for all 182. Next honest step, NOT launched: one HARD move (a sweep, 15+ cm) + position 99, same clock.
- BOARD: a x on every jump button removes it ("removed (n) - show" puts it back; ops/AgentComms/board_jumps_hidden.json); a
  film attached to a question now plays on the roadmap (it said "attachment not found" - Q-397 and Q-407 could not be watched).
- THE .EXE: he asked "can i see that now on the exe ?" (walking). A fresh build is in Builds/ (exe 23:43, pck 23:51 on 5 Dec):
  TITLE > FREE PLAY, W A S D, has the walking merged on 5 Dec. WHAT_TO_TRY.txt was NOT updated for it.
- TOURNAMENT (he asked): only round 1 played; Fable 9-3, John 4-5, Opus 3-9; the current fight scored best (6.3 / 6.3 / 5.3 /
  7.3); round 2 waits on the fix copy's early endings (29 -> 42%).

## RUNS (check each at the source before calling it running; live_runs.json has every id)
| Run | Seat | Where | Collect |
|---|---|---|---|
| RINGMOVE1 | LANDED 00:10 on 6 Dec (tab c10 was still committing: check it is idle, close it), wt/walk2b, branch ringmove1 | WORKER'S VERDICT: DOES NOT HOLD - (1) the only turn is a spin about the root (FreeBoxer.face_bag) that drags planted feet 30-120 mm a step, whoever circles is over the 12 mm bar on 83-100% of steps; (2) the walking takes hold on mh_boxer_01 (5.6 mm) and slide on the smaller mh_boxer_03 (median 11.5, worst 62 mm). Fix named: turning-step takes (10-15 deg about the planted ball) + the takes fitted to the second body | films sent to him and on /review (ops/previews/s601_ringmove1); NOT merged: check_workflow branch origin/ringmove1 RINGMOVE1, merge by diff. HIS EYE DECIDES: ask nothing again - his answer on the films is the ruling (real time with pause waits for turning steps, or stays turn by turn) |
| KICKBAL1 | Claude worker (no tab in the panel; process alive 23:50), wt/kickfight2 | kick balance probes | docs/KICKBAL1_RESULT.md in that worktree |
| RING2D1 | Arena chat 01a24820-79e4-7175-b4dc-1deddbf81334, branch arena/dbf81334-fightcamp-lean-lite | the ring rules probe | a PR on the mirror -> `lite_mirror.py relay`; read the CI log (it deletes tests); check_workflow, merge by diff |
| SYNERGY1B | Arena chat 01a24804-b125-74be-83fd-8ed9c5d61393, branch arena/c5d61393-fightcamp-lean-lite | first synergy set as switches | same |
| RESOLVE4B | Ziva, editor hidden on wt/ZIVA_LEAN, branch ziva/resolve4b, chat at 127.0.0.1:7012 (pane) | the verdict screen's four unbuilt items | docs/RESOLVE4B_RESULT.md there; its page offers "Restart to apply" v3.4.0 - not mid-task. If the editor is gone: `ops\Tools\godot_hidden.ps1 -e --path E:/FightCamp/wt/ZIVA_LEAN` in the background |
| READSTRIP1D | Dola: ANSWERED 6 Dec 00:05 (SQ379), 20 KB | ops/research/READSTRIP1D_DOLA.md: f4_strip.mjs = lines 116-316, the test from line 318 | NOT RUN YET: the test file ends with her page's menu words ("Create Images" ...) - cut after the last line of code, then `node f4_strip_test.mjs`; read the code against TASK_READSTRIP1D.md before it goes into proto/twohands |
- DEFENCE6 is BLOCKED, not running: its worker stopped itself at 17:57 for memory. State in ops/research/defence6 (queue A 13
  jobs left, queues B and C not run; habit rates possibly logged under the wrong label - check first). Node only: brief the
  rest for Arena. READSTRIP1's probe and the "?" strip mock-up wait on it.
- A waiter in the old session watched these; it is gone with the session. Arm new ones (background `until [ -f ... ]`).

## WAITING ON HIM
- Q-S294-408 "Second synergy set: probe Picked Apart, Dead Arm, Cut Off the Ring and stances first?"
- Q-S294-407 "Hands now move while they wait (20 s film...). Enough to re-render every punch?" (Yes, re-render / Hands lower,
  longer / Still robots). RERENDER1 waits on it. The film plays on the board now.
- Q-S294-397 "New walk beside the old one..." (Yes, keep it / No, old one back / Both still wrong). "No" = revert 039e20f9c's
  FreeKeys take names to st_*_d / st_wait_d and stop WALK8.
- Not on the board, asked in chat, unanswered: the duel cards sit BELOW the floor (his mark said "move it above their heads" -
  RESOLVE4's worker put them under; RESOLVE4B does not move them); whether his timing / counter-window note was for the ground,
  the standing fight or both.
- Q-S294-394 is STALE (never re-ask). VOICE2 money call. No public site push without his word.

## NEXT (in this order, every free seat filled; outside seats first for code)
1. Collect what lands (table above). RINGMOVE1's film goes to him the same turn.
2. The CLICK FLOW mock-up: a drawn 1920x1080 page of the fight screen per RINGCLICK_SCOPE (strip, hidden hand behind an icon,
   ring map, the three cameras) - not launched, needs a PC seat.
3. DEFENCE6's remaining runs -> Arena. GROUNDFIX2 (one hard move + position 99). PROGRESS6. KICKFILTER1 (his "way to many
   cards need to use toggle-button-like filters") - the click flow may replace it: say so before building it.
4. OVERHAND4 / RERENDER1 after Q-407.
5. The map still has about 20 old NEXT cards unsorted (python ops/Tools/where_we_are.py show).


## METHOD (quote in the first message)
- OVERHAND (S602, four rounds rejected - Q-411 "Still wrong"): THE OVERHAND IS NOT AUTHORED BY HAND ANY MORE - lift it whole from
  real video with a video-to-3D tool, retarget, compare to the source film (ops/research/OVERHAND_SCOPE_S602.md). No fifth keying round.
- GROUND (S602, GROUNDFIX3 - Ziva): GROUND TRUTH WORK MEASURES THE DATA, NOT THE DRAWN PAIR. GrapplePlayer's carried placement
  and GrappleLimbs were ON inside the tools' "pure" arm, frame-rate dependent, and they decided the numbers (the sweep's 13.2 v 4.0;
  pos_99 1.7 at 30 fps, 5.2 at 240, 7.4 cm with the placement off). GROUNDFIX4 (merged b62cd81a5) fixed the instrument:
  on the data only 9 of 195 are clean (989 6.3 cm, pos_99 7.4, 1359 15.1 parked). Next: time ONE authoring pass of 989 on the pure
  arm (GROUNDFIX5) before any hours are promised; GROUNDFIX1/2's clock and yield table are void.
- OVERHAND (S600): THE SHAPE COMES FROM A REAL OVERHAND AND THE ELBOW IS KEYED, NOT A RULER OF MINE. Rounds 1 and 2 passed rulers I
  invented and he rejected both (Q-S294-392 "Needs changes": "tewrriblethe elbow needs to extend to the outside not like your
  angle", "wtf is that", "lmao wtf"). Round 3 keys the elbow (ops/Tools/cascadeur/overhand3/author.py: EL_LOAD / EL_TOP / EL_MID /
  EL_C) and went to him as THREE POSES first: **Q-S294-393 is open**. No overhand run is rendered, installed or filmed before his
  "Right shape". A pose sheet of an arm shape carries a FRONT view (the ring camera looks at the puncher's side: an elbow going out
  points at the camera) - ops/Tools/cascadeur/overhand3/front.py.
- THE REAL-TIME FIGHT (THE MIX) IS PARKED BY HIM (S600, asked "Should I run the 3-day test inside the game, or park the real-time
  fight?": "Park it"; before it, on rt.html: "why the fight looks so bad, there is so much sliding", "what am i missing here, i see
  other people on youtube they make games with claude and 3-4 days and they are much better"). The card fight is the game's fight; the
  approved order stands. NO worker, probe, critic or page round on proto/twohands/rt* until he reopens it. If he does: way A of
  ops/research/RTVIEW_SCOPE_S600.md (ready-made clips played whole in the .exe, one distance), never the card-fight pictures (8-11 a
  move, each punch walks the man to its own distance and back); rules state = v0.600.4 numbers + ops/research/RTMIX6_SCOPE_S600.md
  (RTMIX4 / RTMIX5 failed their bars: a structure problem, not a number). rt.html (v0.600.5 feet) and rt_old.html stay up as they are.
  LESSON: film anything that moves off-screen and go through the frames BEFORE asking him to look (memory, S600).
- DEFENCE / THE READ (S600, DEFENCE5 landed): THE RULES PAY A READ, THE OPPONENT GIVES NOTHING TO READ. Seeing the hidden cards beats
  the hedge 71.0 (hidRead 2: a candidate, NOT ON); reading the panel 50.2. No more panel rounds, no more COVER prices (wear cut).
  Next = DEFENCE6: the house fighters get habits a person can learn (ops/research/DEFENCE_SCOPE_S600.md), AFTER LOCK1A.
- WALKING (S600, rounds 5-7 MERGED 039e20f9c): THE TAKE IS THE FIX, THE GAME MUST PLAY THE TAKE, THE FILM MUST SHOW THE GAME - AND A
  SET IS JUDGED BLIND ON ONE TOOL. The "10 cm skate" that sank two rounds was the old film tool placing him on a filmed frame.
  On tools/walk7_film.gd, scored blind: old main 88, walk6 94, round 7 (st_*_g) 100 of 140 (side 8/7/7/7, front 8/8/8/7, dense 1
  7/6/6, dense 2 8/7/6; bar 7 everywhere, so WALK7 printed FAILED). Merged by S600 as a SQUASH (its branch history held 46 MB of
  frame pictures): better than what he had on 13 of 14 axes; the seven walk tests pass on main at `--fixed-fps 30` (they are not
  in the nightly list). HIS EYE DECIDES: Q-S294-397 with the side-by-side film (ops/previews/s600_walk7/, review page). WALK8
  LANDED 10:47 and FAILED its bars, NOT merged (branch walk8 425212488, docs/WALK8_RESULT.md there): blind critics 99 v 100 with a
  measured noise of 4 (level); the catch-up after the first plant is gone and the stop lands, but one ruler got jerkier (walk5_pop
  20 mm v 5.5). The critics cannot tell the rounds apart any more: NO WALK9 until his eye answers Q-S294-397. If he keeps the new
  walk and wants more: WALK8's own next step (a lead-first lift at about 0.3 weight, solved together with the pop turn).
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


## THE MIX (S599) - PARKED S600; REOPENED 5 Dec in a PAUSED form ("Yes, film first"): RINGMOVE1 decides
Result pages if it is reopened: docs/RTMIX1_RESULT.md ... docs/RTMIX5_RESULT.md.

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

