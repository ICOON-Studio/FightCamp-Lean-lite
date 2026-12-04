# S599 handover (written 2026-12-04 ~17:15 by S598, Fable 5.2). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page. Older blocks: ops/research/HANDOVERS_S586_S597.md.

## METHOD (quote in the first message)
- WALKING (S598, WALK2 phase 1, docs/WALK2_RESULT.md): NO STEP TAKE PASSES (critics 4-6, bar 7; standing-foot slide 0.55-1.32 m/s
  v the 0.287 gate; our conversion slides 1.4-4.7x the raw Mixamo files). THE TAKE IS THE FIX: re-author four takes (in, out,
  left, right) in Cascadeur, first and last frame = the guard's own stance (st_wait frame 0), standing foot IK-pinned; then the
  same ruler (tools/walk_ruler.gd) and films (tools/walk_film.gd), before / after side by side. No layer, timer or offset in
  scripts/fight3d or scripts/freeplay. The practice room waits for a walk he accepts.
- His words (S598): "i still have not seen a good simple walking animation from you are you sure we are ready for that ?";
  the target: "an empty space that can control the fighter like i am playing single player practice in tekken". S399, same
  point: "why do you even care for such detail when you cant even make walking look normal".
- Earlier METHOD lines still in force: the section below.

## FIRST MESSAGE: prototype v game
The product is the .exe (last: BUILD 5, 4 Dec 07:32, has TITLE > FREE PLAY). He said "i dont need the exe now": no export
unless he asks. No public site push without his word.

## RUNS (check each at the source; the S597 session's console tabs are not visible from a new session)
- OVERHAND2 (wt/overhand2): no commit since ~14:40 on 4 Dec; it holds Cascadeur. Find out whether it is alive BEFORE launching
  WALK2 phase 2 (one Cascadeur user at a time).
- DEFENCE4: committing probe results to main (last seen 16:50). KICKFIGHT2: merged main 16:55 - confirm its DONE and critic brief.
- LANDED, NO CRITICS YET (two fresh, bar 7, depth + balance, no fun score): RESOLVE1 (merged), MATCH32, KICKFIGHT2;
  PIVOT2 has a partial probe (8 of 28 runs, stopped on low memory) - rerun before critics.
- CUP598 (tab c3 of S598, main checkout, node only; ops/research/TASK_CUP598.md): his Q-385 / Q-387 cup - five players rate the
  CURRENT version first, then MATCH31 / MATCH32 / hidden-lead; it posts each round's table to the board. Collect docs/CUP598_RESULT.md.
- WALK2 phase 1: collected, merged (fda2276ef), worktree retired. Sheet + film sent and on 8787/review; he has not answered.

## NEXT, IN ORDER
1. WALK2 phase 2 (brief: ops/research/TASK_WALK2.md "Phase 2" + the verdict table in docs/WALK2_RESULT.md s5). Needs Cascadeur.
2. NIGHTRED598 (ops/research/TASK_NIGHTRED598.md): ten tests red since the card fight landed (nightly 4 Dec 526 / 60 fail lines,
   137 min; green through 2 Dec). Launch when no other worker edits scripts/ui/fight4.
3. His board answers of 4 Dec 13:30, NOT STARTED:
   - (RUNNING as CUP598) Q-385 "make a short tourname (fable,opus,ziva,john,gemma) and provide feedback after every round improve it and play next
     round and so on until it it until fun,mechanics,dpeth,clarity, whatver plkayers judge these games about ,target aroung
     7.5-8"; Q-387 "include each version in the tournament and see what everyone say" -> one tournament brief (match / bust at
     31 / hidden-lead versions; a fix round between plays).
   - Q-383 "fix better holo on othe card too". Q-386 / Q-388 / Q-389 "make your own with our art" (deck pictures from our rig,
     no Ludo credits). Q-381 "this look like ai slop , we need to use our own art and assets". Q-374 narrator "a with my comments".
4. Practice mode, Tekken style - only after the walk passes.

## PC AND DISK
- He was playing New World at 17:00: no heavy launch beside his game (memory: lag when he plays).
- E: about 30 GB free and falling ~10 GB an hour under seven workers. Deleted on his word (S598): tmp/fightweek,
  review/_removed, 379 old wt_salvage folders, the orphan folders in E:/FightCamp/wt (see the S598 digest line in roadmap).
  wt_tmp (9.6 GB) NOT yet: delete each worker's folder there once it has landed.

## S598 CHANGES TO THE WORKFLOW (his "context spikes at start of session and your orientation takes too long")
- This file is rewritten, under 25 KB. `start` prints ~15 KB (contract-defect list = count + 5 newest). ops/WORKFLOW.md trimmed
  37 -> 15 KB (his "Yes, trim it"); the full page is ops/research/WORKFLOW_FULL_S597.md.
- live_runs.json was made true (27 stale rows archived). Keep it true at every launch and landing.
- .claude/skills/visual-gate/SKILL.md does not exist in the repo (WALK2's worker searched): the briefs point at a missing file.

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
