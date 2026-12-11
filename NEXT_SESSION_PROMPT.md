# S615 handover (written 2026-12-11 ~00:45 by S614, Fable 5.2). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page. Digests: ops/research/S614_DIGEST.md, S613_DIGEST.md.

## METHOD (owner Q-S294-456 "Yes, go 3D", 10 Dec): the .exe's fight is shown by our 3D scene playing what the rules decided; NO new
2D fight art (renders, re-renders, 2D stage art); the web page stays a rules bench with its pictures. Never build a view on a
source with known faults - fix the source. Plan: ops/research/FIGHT3D_SCOPE_S611.md. (FIGHTPLAYER2's METHOD still holds: no new
correction layer in scripts/fight3d.)
## METHOD (builds, NWGREY3 10 Dec): trees + signatures ON TOP of the attribute bars failed after two rounds. No third round of
that lever: ONE BUDGET (docs/NWGREY3_RESULT.md section 7) - NWGREY4, running.
## METHOD (the run, S614): the career / run design (docs/CAREERMODES1_DESIGN.md) is UNMEASURED. No run screen, map screen or
place scene is built before RUNPROBE1's bars pass, two critics give depth 7 and he says yes on the board.

## METHOD (the clinch, CLINCH1B 11 Dec): his one fix failed (premium 1.0 / 0.1 / 0.1, bar 5) and both critics say the
instrument cannot see a read in the clinch. No further clinch design round (grips or cards) until step 1 of
ops/research/CLINCH_SCOPE_S614.md (the instrument) is built. Everything clinch stays OFF. His call: board Q-S294-465.

## THE NAME: Puncher's Chance (never "MMA Duel" / "Ring Switches" to him). Internal ids keep mmaduel / MD*.

## STATE: .exe v0.609.29 (Builds/, 11 Dec ~01:45: the fence walk + the menu film). Online test copy published v0.609.29 (11 Dec).
RULES: LIVE 1.9; TEST 2.1 on the rules row. LIVE only on his yes. On main, OFF by default: the clinch (rules.clinch1), the
builds layers (nw keys).

## HIS BOARD ANSWERS READ IN S614 AND WHAT WAS DONE
- Q-S294-461 (career map look), a comment: "painted map but i do not see any brances for choices" -> docs/careermap3/city.png:
  the painted map with BRANCHES (three lit, numbered roads leave YOU, each a card on the right: COSTS / GIVES / THEN; later legs
  fork too; roads not taken stay faint). Made by tools/careermap3_make.py. Asked again as Q-S294-464 ("is this the look?").
- Q-S294-462 (mode first): "Roguelike run first" -> docs/CAREERMODES1_DESIGN.md, ONE design: 8 fights + 4 stops over three maps
  (city, country, world), the fork rule, eight kinds of place (gear is new: 2 slots), events as a stop on a fork, the menus, nine
  loops with caps, seven bars to measure; the first twelve events in docs/RUNEVENTS2_V1SET.md. Its probe + critics
  (ops/research/TASK_RUNPROBE1.md) is RUNNING (tab c4).
- His chat ask "can you add a rulebook for each game we researched on the google sheet": DONE - six gold "<game> rules" tabs in
  ALL_CARDS (https://docs.google.com/spreadsheets/d/1rcPqoFPFzqGs-m6Z0W95-B1HSI6_hHiha5t7H8wiVRI), docs/allcards/build_rulebooks.py.
  OUR game has one too ("Yes, add ours"): "Puncher's Chance rules", docs/allcards/rulebook_ours.py - REBUILD AND RE-UPLOAD that tab
  when LIVE changes (it reads rules_v19.json; a new LIVE set needs the file names in rulebook_ours.py changed). Not done: the 13
  run games of RUNEVENTS1 (no per-game notes exist).
- HIS BUILD MAPPING (chat, 11 Dec, "What do you think of this"): docs/NWMAP1_OWNER_MAPPING.md, word for word - level 1-20 with 3
  points a level, Power / Speed / Technique / Fight IQ / Conditioning 5-30 (old stat = attribute / 5), a perk at 10-30, disciplines as
  weapons with two trees, the camp (coach, cornerman, gym) as gear. Claude answered with five changes (folded stats break "balance
  carries over"; Fight IQ is a stat everyone buys; dead points; the meter as a capstone leaves the Gauntlet; discipline XP from
  landing cards rewards spam) and ASKED: "Do I take your mapping with those five changes into one probe, once NWGREY4 lands?" -
  act on his answer; do not change his mapping without it. The camp replaces the run design's gear shop if he keeps it.
- HIS FIFTEEN RULE IDEAS (chat, 11 Dec, "What do you think of these ?"): docs/RULEIDEAS1_OWNER_LIST.md, word for word + Claude's
  verdict on each. Asked "Do I brief a worker on the first four (9, 13, 3, 4) with my changes?": "Yes, brief those four" ->
  ops/research/TASK_RULEIDEAS1.md (kept counters, pair returns, the corner at the bell, Seen it; each alone on the ten gates, then
  together, then two critics). NOT LAUNCHED (three PC agents running): the worktree wt/ruleideas1 and
  wt/ruleideas1/launch_ruleideas1.ps1 are ready - LAUNCH IT IN THE FIRST FREE SLOT. The other eleven wait for its result.
- Still unanswered from chat (10 Dec): which game's map he pictures; is the country layer the fighter's home country.

## 11 Dec 07:40: an APP RESTART at ~03:00 killed all three workers mid-measurement (their tabs died with the session). They
were RESUMED in new tabs (c6 NWGREY4, c7 RUNPROBE1, c8 RULEIDEAS1) from `wt/<name>/resume_<id>.ps1`: each commits the old
worker's files as WIP, reads its rows under E:/FightCamp/wt_tmp/<ID> and finishes the brief. If the app restarts again, check
ListAgents for the three names and resume the missing ones the same way.

## RUNNING (console workers in the Terminal panel of the S614 session, tabs c6, c7, c8; that session must stay open) - COLLECT WHEN THEY LAND
Read each worktree's result file, branch and diff; ListAgents shows busy / idle; close a tab only at its idle prompt.
- NWGREY4 (c1; wt/nwgrey1, branch nwgrey4; ops/research/TASK_NWGREY4.md): builds on one budget. Result docs/NWGREY4_RESULT.md,
  last line NWGREY4 DONE. Merge as an off-by-default layer if its checks pass (as NWGREY3); report the top-end numbers to him.
- RULEIDEAS1 (c5; wt/ruleideas1 sparse, branch ruleideas1; ops/research/TASK_RULEIDEAS1.md): his four rule ideas, each alone on
  the ten gates, then together, then two critics. Result docs/RULEIDEAS1_RESULT.md. Survivors -> his board, then a TEST row entry.
- CLINCH1B is MERGED OFF (aa00f1215): the fix failed; cards only 7 of 9 gates, depth 5.5 / 4. wt/clinch1 (sparse) is FREE.
- RUNPROBE1 (c4; wt/runprobe1 sparse, branch runprobe1; ops/research/TASK_RUNPROBE1.md): the branched run on route bots, seven
  bars, then two critics (bar 7). Result docs/RUNPROBE1_RESULT.md. PASS -> the design + numbers to his board, then RUNMAP1.
- MENUFILM1 is MERGED (v0.609.29, in the .exe and online): FILM / PAINTED / STILL in SETTINGS. wt/cage3d1 (full) is FREE.
- Watch: a Monitor that greps each worktree's docs/<ID>_RESULT.md for "<ID> DONE" (30 min, re-arm). No new file in a worktree
  for an hour and no DONE line = the tab died: relaunch from its launch_<id>.ps1.

## NEXT (in order)
1. Collect the three workers as they land (NWGREY4, CLINCH1B, RUNPROBE1). wt/cage3d1 is free for the next 3D item: the fence's next steps (item 4) are the animation item.
2. His answer to Q-S294-464 (the branched map look). Q-S294-463 is answered: "Keep, try one fix" (route CLINCH).
3. After RUNPROBE1 passes + two critics at 7: the run design to his board; on his yes RUNMAP1 (the run map screen in the game).
4. The fence, next steps (CAGEWALK1's own list): a lean on the wire, a clinch-push take on the Cage Cut, ground moves near the
   fence re-checked. A fresh critic round on the 3D .exe (REVIEW609's old brief judges v0.609.9 - rewrite it) once the clinch is in.

## OPEN ON THE BOARD: Q-S294-464 (the branched map), Q-S294-465 (the clinch: cards only + fix the measuring / cut it all / another
grip round). Waiting on his eye at 8787/review: the
branched career map; the fence walk stills and film (docs/cagewalk1/: on_fence.png, takedown_fence.png, walk.mp4,
ground_after/); from S613: the three layer pictures, the ladder words, the hit effect, the NWGREY3 field picture.

## SEATS / PC
- Weekly limit resets 17 Dec 14:00 UTC. API credit workers only on his yes per run. Grok bots OUT. At most 3 PC agents.
- The Agent (subagent) tool is DENIED in this app. Studies and design pages: Antigravity (`%LOCALAPPDATA%\agy\bin\agy.exe -p "..."
  --sandbox --effort high` in a docs-only sparse worktree; reference_agy_headless_s611 in memory).
- Launch a console worker: write `launch_<id>.ps1` in its worktree (copy wt/clinch1/launch_clinch1b.ps1), watchdog once, then
  `run_in_terminal` with cwd E:\FightCamp\Lean and `powershell -NoProfile -ExecutionPolicy Bypass -File <that file>`; record it in
  live_runs.json (`runs` is a dict by id; the archive's `runs` is a list). The brief must be pushed to origin/main first.
- `python ops/Tools/check_workflow.py branch <branch> <TASK>` runs the branch's tests (~6 min for a fight3d branch): run it in
  the background. It prints NOT MERGEABLE for OWNS-list paths written short in a brief - read the diff and decide.
- Always `cd /e/FightCamp/Lean &&` at the start of a Bash command. Godot only through `python ops/Tools/godot_slot.py run --who
  s615 -- <godot or sh tools/export.sh>`. The export takes ~10 min (a 1.5 GB pack); publish_test_page.py 15+ min, in the background.
- A board question: at most 20 words, options at most 5 words, a text attachment at most 4 lines (attach a short note + a picture).
- E: 121 GB free; C: 14.9 GB free (the watchdog reads AMBER for it). Worktrees: wt/nwgrey1 (NWGREY4, sparse), wt/clinch1 (CLINCH1B,
  sparse), wt/runprobe1 (RUNPROBE1, sparse), wt/cage3d1 (free, full),
  wt/ZIVA_LEAN (Ziva's, protected).
