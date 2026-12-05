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
- WALKING (S599): THE TAKE IS THE FIX, AND IT IS WORKING. WALK4 is merged (every ruler bar passes; critics side 8/8/7/8, front
  8/7/8/8). HIS RULING: "Fix the stop first" -> WALK5 (ops/research/TASK_WALK5.md). No layer, timer or offset in scripts/fight3d or
  scripts/freeplay. The practice room waits for a walk he accepts ("i still have not seen a good simple walking animation from you").
- THE CARD-GAME RULES TEST IS CLOSED (S599): "drop the 31", "drop match the last card too". The current boxing fight is the one we
  lock. CUP ROUND 1, READ (S600): fun 6.3 / mechanics 6.3 / depth 5.3 / clarity 7.3; Fable, John and Opus name the SAME three faults:
  the 80% clinch answers everything, the tired house bot throws lone jabs that are free to trade into, stacked crit bonuses decide
  bouts -> LOCK1A (ops/research/TASK_LOCK1A.md, a probe; no rule goes ON before its bars pass on both bot levels).
- PROGRESSION (S599): A STAT STEP ON ONE CARD IS A DEAD LEVER (PROGRESS2 + 3 failed). An upgrade is stamina, or it moves a family of
  cards (PROGRESS4 running). The scale-up build waits for a step that passes + two critics at 7.
- Earlier METHOD lines still in force: the section at the bottom.

## WAITING ON HIM
- Q-S294-393 "Overhand round 3, poses only: the elbow out and over - right shape?" (docs/overhand3/overhand3_poses.png,
  docs/OVERHAND3_RESULT.md). "Right shape" -> start the hidden Cascadeur only if the take must change; else render the 20 runs with
  `oh=E:/FightCamp/wt_tmp/OVERHAND3/baked` (tools/pics2d_anim_overhand.gd; the worktree E:/FightCamp/wt/overhand2 is imported),
  install, TESTS="fight4_overhand_runs_test", film on the fixed side camera, web first then the .exe. "Still wrong" -> the elbow
  ABOVE the glove at contact (a hump seen from the side), poses again. My own read: no raised hand any more, but from the side it
  sits close to a leaning cross.
- His play of THE MIX v0.599.5 (http://127.0.0.1:8797/rt.html, board button THE MIX): combos in, screen fits any window. His first
  play: "cant see anything", "and they fly", "why all punches go to cooldown , how you do ccombos ?" - all three fixed in .5.
- VOICE2 money call (Google credits). He said "i dont need the exe now": no export unless he asks. No public site push without his
  word.

## RUNS (check each at the source before calling it running)
- KICKFIGHT3 (worktree E:/FightCamp/wt/kickfight3, scratch E:/FightCamp/wt_tmp/kickfight3; kicks are a PARKED row): probe first.
  Collect docs/KICKFIGHT3_RESULT.md in its worktree. Alive at 03:25 (two kb_probe node processes).
- DEFENCE5 (main checkout, probe only; ops/research/defence5/): collect docs/DEFENCE5_RESULT.md. Alive at 03:25.
- PROGRESS4 (main checkout, node only; docs/progress4/probe.jsonl): collect docs/PROGRESS4_RESULT.md. Alive at 03:25.
  All three are console workers in the S599 session's tabs (this session cannot see or close those tabs).
- RTMIX_CRIT_B: Kalli, seat queue SQ366, sent. Answer -> ops/research/RTMIX1_CRITIC_BRIEF_B_KALLI.md (`start` prints SEAT ANSWERS).
- GROUNDLOCK1: MERGED (f725d4eff). The import of its ~15k pictures on main was started 03:04 (S600) and the
  tests after it; NO RESULT NOTED HERE YET = not proven: run the import (headless, through ops/Tools/godot_slot.py), then
  TESTS="fight4_screen_test fight4_she_test fight4_overhand_runs_test" JOBS=2 sh tools/run_tests.sh, then a side-camera film for
  his OK (visual gate).
- CUP598: round 1 done and read (ops/research/cup598/r1/table.md + ratings). Round 2 = after LOCK1A's fix is ported.
- BRIEFED, NOT LAUNCHED (the three PC seats were full all S600, PC RED beside his game) - in this order as seats free:
  1. WALK5 (ops/research/TASK_WALK5.md) - his "Fix the stop first".
  2. LOCK1A (ops/research/TASK_LOCK1A.md) - AFTER DEFENCE5 lands (it reads DEFENCE5's result).
  3. NIGHTRED598 (worktree E:/FightCamp/wt/nightred598 seeded): ten red nightly files; keep it off Fight4Show / Fight4RingRuns and
     Fight4AnswerKick. ALSO: scripts/ui/fight4/Fight4LayerData.gd is 933 lines after GROUNDLOCK1 (limit 500) - add it to that task.
  4. RTMIX_CRIT_A (docs/rtmix1/CRITIC_BRIEF_A.md): the mix's code-checked critic.
  5. CARDFACE6 (ops/research/TASK_CARDFACE6.md): his Q-383 "fix better holo on othe card too"; sheet first, then the web half.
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
fighter scale-up (ops/research/PROGRESSION_SCOPE_S597.md, after PROGRESS4 passes + two critics at 7) -> a 2-hour .exe -> five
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
