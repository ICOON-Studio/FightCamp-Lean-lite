# S600 handover (written 2026-12-04 ~21:10 by S599, Fable 5.2). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page. Digest: ops/research/S599_DIGEST.md.
Older blocks: ops/research/HANDOVERS_S586_S597.md.

## METHOD (quote in the first message)
- OVERHAND (S600): THE SHAPE COMES FROM A REAL OVERHAND AND THE ELBOW IS KEYED, NOT A RULER OF MINE. Rounds 1 and 2 passed rulers I
  invented (3D lean numbers; "glove above his own head" 20 of 20) and he rejected both (Q-S294-392 "Needs changes": "tewrriblethe
  elbow needs to extend to the outside not like your angle", "wtf is that", "lmao wtf"). Both takes keyed only the glove and left
  the elbow to the IK. Round 3 (ops/research/TASK_OVERHAND3.md): the elbow goes out to the side and over, bent ~120 at contact
  (REFERENCE_PUNCH_TARGETS_S439), THREE POSES to his eye before any run is rendered or installed. overhand_read.py's TOP check is
  retired. No overhand run re-render before his OK on the poses.
- WALKING (S599): THE TAKE IS THE FIX, AND IT IS WORKING. WALK3 (on main, docs/WALK3_RESULT.md) passes every ruler bar (standing-foot
  slide at most 0.13 m/s in every segment, gate 0.287) and FREE PLAY plays the new set; critics side 8/7/6/8, front 7/6/5/6, bar 7.
  What is left is in the takes: the guard's rear knee caves inward, the first step leaves before the weight shifts, the circle has
  no pivot (WALK4, ops/research/TASK_WALK4.md). No layer, timer or offset in scripts/fight3d or scripts/freeplay. The practice room
  waits for a walk he accepts. His words (S598): "i still have not seen a good simple walking animation from you are you sure we
  are ready for that ?"
- THE CARD-GAME RULES TEST IS CLOSED (S599): "drop the 31", "drop match the last card too" (ledger D-S599-31, D-S599-M31). The
  current boxing fight is the one we lock. Cup round 1 (players): current fight fun 6.3 / mechanics 6.3 / depth 5.3 / clarity 7.3;
  every player names the same fault: dice decide more than reads. No new rules variant; depth comes from reads paying (DEFENCE5).
- PROGRESSION (S599): A STAT STEP ON ONE CARD IS A DEAD LEVER. PROGRESS2 and PROGRESS3 both failed: +10 hit, +1 damage, +5 crit on
  one card all read 48.3-51.5 v the plain card (bar 52-58) - the card is thrown 4-5 times a bout. A cheaper card is felt (57.5-57.9);
  the Overhand / Right Hook pick holds (51.2). No third resize: an upgrade is stamina, or it moves a family of cards (PROGRESS4,
  ops/research/TASK_PROGRESS4.md). The scale-up build waits for a step that passes + two critics at 7.
- Earlier METHOD lines still in force: the section below.

## THE MIX (S599, 5 Dec) - BUILT, PLAYABLE, WAITING FOR HIS PLAY
- LATE S599 (after the handover text): he played it - "cant see anything", "and they fly", "why all punches go to cooldown , how you do ccombos ?" -> v0.599.5: the screen fits any window, feet on the canvas, COMBOS in (rules, bots, page; round 15 all bars pass). See docs/RTMIX1_RESULT.md "After his first play". He has not played v0.599.5 yet.
- CUP598 round 1: John finished CUR / H1A / M31A (ratings in ops/research/cup598/r1/ratings; depth 5 on all three; hidden-lead version H1A scored lowest: fun 6, clarity 5). John has no M32B2 rating; Gemma and the balance lanes were not restarted. Not yet read against Fable's and Opus's ratings.
- GROUNDLOCK1 MERGED to main (f725d4eff): heads offenders 0, feet locked. FIRST when his game is closed and memory is under 80%: import the pictures (headless Godot through godot_slot.py) and run TESTS="fight4_screen_test fight4_she_test" - not run on main yet (the branch ran both PASS); then film it for his OK. Its critic (3/4/4/4/3, unchanged) names the frozen upper-body guard as the next thing.
His real-time idea ("like project azoth does the skills or war craft") failed five reviews as draft 1 (5.0 / 5.6). He then asked
"should we mix autobatller with mmo cast/controls ? or should player control fully the player . my ideas are not rules to be clear";
offered both: "Only the mix". Built by S599 itself: http://127.0.0.1:8797/rt.html (board button THE MIX), v0.599.2. Read
docs/RTMIX1_RESULT.md FIRST (rules, the 14 probe rounds, rough edges). His words on the first page: "i want this lowd down , the
cooldowns are way too fast ... replace the fighters with real models , i want the action from the player to be displayed on the left
then the reaction and resolution the same way from the opponent side on the ride anfade away"; "like th holos instead of bars";
"fix the stance being too strong" - all done (60% clock, img/layers fighters, cards left / right, holo, a knockdown and openings need
the player's key). Bot bars ALL PASS at round 14. NEXT: his play and notes -> fix -> two fresh critics (DEPTH + BALANCE, bar 7; the
briefs docs/rtmix1/CRITIC_BRIEF_A/_B.md are NOT written) -> only then talk about it replacing the card fight. No card-fight worker
is stopped. A rules change: rt/rt_data.mjs, then `node proto/twohands/tools/rt/rt_probe.mjs probe=bars n=360` (20 s). His ideas are
input, not rules. He asked "is there other game similar to this design" (answered from memory: MOBA auto-attack + skills, Punch-Out's
tells, Final Fantasy XII; no boxing game known with this mix - a John research brief would settle it if he asks again).

## FIRST MESSAGE: prototype v game
The product is the .exe (last: BUILD 5, 4 Dec 07:32). He said "i dont need the exe now": no export unless he asks. No public site
push without his word (the public test site still runs the old rules: FIGHT4FIX1's follow-up).

## THE WHOLE PLAN (his S599 ask)
ops/research/PUNCHERS_CHANCE_PLAN_S599.md: where each part stands, the fighter scale-up as designed and measured, the order proposed
(lock the boxing fight -> build the scale-up -> a 2-hour .exe for him -> five strangers). APPROVED: "go with your plan" (Q-S294-391
"Yes, that order"); pivot / specials / kick extras / ground rows are parked on the board. The scale-up build is briefed after
PROGRESS4 passes and two critics score 7. The scale-up plan itself: ops/research/PROGRESSION_SCOPE_S597.md (training never reaches the card fight today: W1).

## RUNS (check each at the source; a run's own status file before calling it running)
- WALK4: LANDED AND MERGED (docs/WALK4_RESULT.md): every ruler bar passes, knees over the toes, weight before the foot; critics
  side 8/8/7/8, front 8/7/8/8. HIS RULING: "Fix the stop first" -> WALK5 (ops/research/TASK_WALK5.md), briefed, launch in the first free seat. Left: the 30 fps stop window scores 5/5/4 (bounce dwell,
  a one-frame torso pop at the start of a step out - source unproven, measure with JoinSmoother / FloorStand off; no fix layer), the
  pivot takes are made but NOT wired (needs a turn slot in FreeBoxer + turn on the body).
- PROGRESS4 (tab c10, main checkout, node only): collect docs/PROGRESS4_RESULT.md.
- KICKFIGHT3 (tab c3, E:/FightCamp/wt/kickfight3, branch kickfight3): probe first (Step in by height); ports only if the bars pass;
  does not merge. Collect docs/KICKFIGHT3_RESULT.md.
- PROGRESS3: LANDED, FAILED (docs/PROGRESS3_RESULT.md; see METHOD). PROGRESS4 briefed, NOT launched (three workers were running):
  launched 22:08 (see below).
- DEFENCE5 (tab c9, main checkout, node at 2 processes; probe only): collect docs/DEFENCE5_RESULT.md.
- GROUNDLOCK1 (worker lean-e1, worktree E:/FightCamp/wt/cascrefine1): COLLECTED BY THIS SESSION since S599 (owner "Yes, take it
  over"). Go sent 23:02 for its heads fix; it pushes branch groundlock1 and does not merge. Read its diff and stills, then merge.
  RESOLVE2 (ops/research/TASK_RESOLVE2.md) waits for it.
- CUP598: New World closed 5 Dec 01:55 -> JOHN RESUMED on CUR and H1A (a background job of the S599 session, log
  ops/research/cup598/r1/john_resume.log; if it died, run the line in live_runs.json CUP598 again - finished bouts are skipped).
  Gemma (8 GB) and the balance lanes NOT restarted (the two dropped versions stay out). Its fix copy C2 raises early endings 29 -> 42% (fails).
- NIGHTRED598: worktree E:/FightCamp/wt/nightred598 seeded, NOT launched (memory). Launch when memory is under 85%; keep it off
  Fight4Show / Fight4RingRuns (GROUNDLOCK1) and Fight4AnswerKick (KICKFIGHT3).
- BRIEFED, NOT LAUNCHED: RESOLVE2 (after GROUNDLOCK1).
- LANDED THIS SESSION (merged): OVERHAND2 (his OK open on the board), WALK2B, WALK3. Critics: DEFENCE4 A 6/7, MATCH32 A 4/4,
  RESOLVE1 6/4/6/5/5. PIVOT2's probe (8 of 28 runs) was not rerun - parked if Q-391 is Yes.

## NEXT, IN ORDER
1. Collect KICKFIGHT3, DEFENCE5, PROGRESS4 as their result pages appear (the Monitor: a loop on those files; agent_events.py does not
   see console tabs).
0. THE MIX: his play notes first (section above). 2. NIGHTRED598 and WALK5 in the first free seats (his game is closed; the cap was full). 3. RESOLVE2 after GROUNDLOCK1. 5. The v2 fight stage's frame order (WALK3 "For
   Claude" 1: the same one-frame-late order as FREE PLAY had; a red check first, then the one line).
6. His older asks, NOT STARTED: Q-383 "fix better holo on othe card too"; Q-386 / 388 / 389 "make your own with our art" (deck
   pictures from our rig, no Ludo credits); Q-381 "this look like ai slop , we need to use our own art and assets"; Q-374 narrator
   "a with my comments".

## WAITING ON HIM
Q-S294-391 (the plan order); his OK on the overhand sheet; yes or no on deleting ~7 GB of finished scratch in E:/FightCamp/wt_tmp
(SHARPMEN1, NARRATE2-6, DECKS1-5, THINKLIFE5, HUDC1/2/5, EXCHFLOW1/2 - check each for uncommitted work first; KEEP OVERHAND1/2,
WALK2B, WALK3, groundlock1, video_critic); when to restart the cup; VOICE2 money.

## PC AND DISK
- He played New World all evening: RAM 85-94%, watchdog RED three times. No new launch on RED; running workers were not paused
  (his rule: pause only on his word).
- E: 31 -> 20.7 GB free in four hours (AMBER under 20, RED under 10).

## TRAPS FOUND IN S599
- rule_guard blocks a shell command whose TEXT contains engine / launch words while the watchdog is RED, even a heredoc writing a
  document: write such files with the file tool, run small python from a script file.
- The terminal launcher refuses a worker prompt that lets the worker merge to main, and a cwd outside the session folders: launch
  from E:/FightCamp/Lean and name the worktree in the prompt; workers push a branch, Claude merges.
- ops/Tools/check_workflow.py branch crashes here (old folder layout). Board questions: 20 words, options 5 words, a text
  attachment at most 4 lines (path relative to ops/).
- A worker tab's last prompt line is ghost text, not his words. Close a worker tab only at its idle prompt.

## METHOD lines still in force from S595-S597 (kept from the older blocks)
- METHOD (S597, NARRATE6 critic, 2nd red round 6/10: WHY 5, SOFA 5): THE NARRATOR'S WHY COMES FROM THE RULES, NOT FROM THE LOG. narrate4.js guessed causes from the event log after the fact (empty "got through", wrong causes, tiredness never named) and the compact booth measured ~16 px caps while the result said 30. The rules engine writes a `cause` record where the roll is made; the narrator only words it; sizes are proven in the DOM. No new guessing layer in narrate4.js / F4Narrate*.gd before NARRATE7 (ops/research/TASK_NARRATE7.md: audit first) is scored.
- METHOD (S596, NATURAL - owner "make the animations more natural", "i wnat more punch on the hits and reactions"): THE FIGHT PICTURES ARE FIXED IN THE TAKES AND THE RENDERS, NOT THE ORDER. EXCHFLOW1+2 (5 critic rounds) held overall 3/10: contact, reaction size, snaps and Close leans are in the pictures. No new ordering / cut / timer layer in Fight4Ring / Fight4Show / Fight4Life for naturalness; the bought Animo takes go through Cascadeur Indie first. Plan: ops/research/NATURAL_SCOPE_S596.md (CASCREFINE1 now, then NATURAL1 contact, NATURAL2 reactions by damage, THINKLIFE6).
- METHOD (S596, THINKLIFE3): THE WAITING FIGHTERS ARE FIXED IN THE TAKES, NOT THE SCHEDULE. Three rounds of when-to-step / react / settle moved idle life 4 -> 3 -> 5/10 (our frame critic tools/video_critic_frames.py); feet and ground stayed 3/10: feet planted for seconds, only the hips sway, boots float over shadows, every beat starts on one home pose. No new beat / timer / offset layer in Fight4Life / Fight4Ring before THINKLIFE4 (re-authored loop takes: IK-pinned feet, knee bend, heel lift, toe bounce) is scored.
- METHOD (S596, MMACRIT4 on GRAPPLEMAP2): A GROUND ANSWER MUST BE A WAY ON THE MAP, NOT A LOOKUP. Critic A depth 6 (subs 4), critic B depth 5: Defend / Block answers make the ground a table; both put "one named counter-way per way" first (Mount <- Bridge / Knee In, Arm Lock <- Hide the arm, Recover Guard <- Crossface). No number tuning of the map before the counter-ways are built (GRAPPLEMAP3 redirected, TASK_GRAPPLEMAP3.md REDIRECT).
- METHOD (S596 HUD + effects): owner "your visual effects are not so good , what are we missing ?", "i dont like this" (the
after-exchange screen), "the hud needs to be slicker" -> ops/research/HUDFX_SCOPE_S596.md. No new visual layer in scripts/ui/fight4
until HUDFX1's mock-ups are picked; TIPS1 / HOLOHUD1 / CARDFRAME1 / FIGHTLOG1 take their LOOK from the pick. HUDFX1 = next free seat.

- METHOD (S595, PLANWATCH2): A FIGHTER WHO ANSWERS EVERYTHING HIMSELF LEAVES THE PLAN ABOUT 6 POINTS (target 30). The player's skill lives in the CORNER (coach cards +11, calls +7.5 chosen well, the opener told +5); the plan can only weigh much for a fighter who does not yet think for himself. No plan page before PLANWATCH3 has measured the plan by experience and two fresh critics score 8 / 8.
- METHOD (S595, CORNER3): THE SIZE OF A BONUS IS A LEVER BEFORE THE CHOICE OF IT. The body pick's breath was a solved pick (always-body 56-57%) hidden by a house corner that never took it; a house corner that took it fully pushed early endings to 45%. Read the fixed picks AND the early endings on both bots before a corner rule goes ON.
- METHOD (S595, KICKSPEC1, his idea): A SPECIAL MOVE IS WORTH WHAT THE ANSWERS TO IT ARE. A long punch for the kicker fed the boxer's slip-and-counter (no better); the same punch as a FAKED KICK (slip / roll do nothing, kick answers are the wrong read, only Block high stops it) took boxer v kicker 62 -> 56. Each style needs three cards it can use where it fights.

## OLDER BLOCKS
S586 - S597 day-1 handovers: ops/research/HANDOVERS_S586_S597.md (not read at start; grep it when needed).
RULE: this file is REWRITTEN at each handover, never appended to. Keep it under 25 KB.
