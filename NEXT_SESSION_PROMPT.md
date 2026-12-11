# S615 handover (written 2026-12-11 ~08:00 by S614, Fable 5.2). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page. Digests: ops/research/S614_DIGEST.md, S613_DIGEST.md.

## METHOD (owner Q-S294-456 "Yes, go 3D", 10 Dec): the .exe's fight is shown by our 3D scene playing what the rules decided; NO new
2D fight art; the web page stays a rules bench with its pictures. Never build a view on a source with known faults - fix the
source. Plan: ops/research/FIGHT3D_SCOPE_S611.md. (FIGHTPLAYER2's METHOD still holds: no new correction layer in scripts/fight3d.)
## METHOD (builds, NWGREY3): trees + signatures ON TOP of the attribute bars failed. No third round of that lever: ONE BUDGET -
NWGREY4, running.
## METHOD (the run, S614): docs/CAREERMODES1_DESIGN.md is UNMEASURED. No run / map screen before RUNPROBE1's bars pass, two critics
give depth 7 and he says yes on the board. (The LOOK is approved: Q-S294-464 "Yes, this look".)
## METHOD (the clinch, CLINCH1B): the old instrument cannot see a read in the clinch (three design rounds were scored on it). No
clinch design round before CLINCHTOOL1's tool is built and proved on mutants. The clinch is CARDS ONLY (his Q-S294-465 "Cards
only, fix tool"); the grips are dropped unless he reopens them. Everything clinch is OFF on main.

## METHOD (standing to the ground, S615): the way down is one card and one roll, with no grip before it and no price after
a miss (his "how is it possible to pull guard from standing ? you havent broken down the clinch,takedown,wrestling aspect ?").
No new standing-grappling card or number outside ops/research/WRESTLE_SCOPE_S615.md (P0 the guard pull, P1 CLINCHTOOL1, P2 the chain).

## METHOD (the practice room, S615): its controls and camera were invented by us and he cannot play it ("your controls are
totally wrong, chekc how proper 3rd person action fighting games are set up with the camera and everything"; "the uppercut is
impossible to connect"). No new key, lens or reach patch in scripts/freeplay before phase 0 of
ops/research/PRACTICE2_SCOPE_S615.md (read Undisputed + the Acts of Blood demo, both installed, and the genre's control pages).

## THE NAME: Puncher's Chance (never "MMA Duel" / "Ring Switches" to him). Internal ids keep mmaduel / MD*.

## STATE: .exe v0.609.29 (Builds/, 11 Dec 01:33: the fence walk + the menu film). Online test copy v0.609.29. RULES: LIVE 1.9; TEST
2.1 on the rules row. LIVE only on his yes. On main, OFF by default: the clinch (rules.clinch1, clinchBand, content_cardsonly),
the builds layers (nw keys).

## RUNNING - console workers in the Terminal panel of the S614 session (tabs c6, c7, c8; that session must stay open)
An APP RESTART at ~03:00 on 11 Dec killed all three mid-run; they were RESUMED at 07:40 from `wt/<name>/resume_<id>.ps1` (each
WIP-committed the old worker's files and reads its rows under E:/FightCamp/wt_tmp/<ID>). AFTER ANY RESTART: ListAgents for the
three names; resume the missing ones the same way. Read each worktree's result file, branch and diff; close a tab only at its
idle prompt.
- NWGREY4 (c6; wt/nwgrey1, branch nwgrey4; ops/research/TASK_NWGREY4.md): builds on one budget. Result docs/NWGREY4_RESULT.md.
  Merge as an off-by-default layer if its checks pass; report the top-end numbers to him.
- RUNPROBE1 (c7; wt/runprobe1, branch runprobe1; ops/research/TASK_RUNPROBE1.md): the branched run on route bots, seven bars,
  then two critics (bar 7). PASS -> the design + numbers to his board, then RUNMAP1 (the run map screen in the game).
- RULEIDEAS1 (c8; wt/ruleideas1, branch ruleideas1; ops/research/TASK_RULEIDEAS1.md): his four rule ideas (kept counters, pair
  returns, the corner at the bell, Seen it), each alone on the ten gates, then together, then two critics. Survivors -> his
  board, then a TEST row entry on his yes.
- QUEUED FOR THE FIRST FREE SLOT: CLINCHTOOL1 (ops/research/TASK_CLINCHTOOL1.md; worktree wt/clinchtool1, branch clinchtool1,
  launch with wt/clinchtool1/launch_clinchtool1.ps1).
- Watch: a Monitor that greps each worktree's docs/<ID>_RESULT.md for "<ID> DONE" (30 min, re-arm). A "no file for 90 minutes"
  line right after a (re)launch is a false alarm.

## HIS ANSWERS AND ASKS OF S614 (all acted on unless marked OPEN)
- Q-461 "painted map but i do not see any brances for choices" -> docs/careermap3/city.png (tools/careermap3_make.py); Q-464 on
  it: **"Yes, this look"** - the look of the run map is approved (three lit roads from every stop, each a card).
- Q-462 "Roguelike run first" -> docs/CAREERMODES1_DESIGN.md (one design) + docs/RUNEVENTS2_V1SET.md (the first twelve events).
- Q-463 "Keep, try one fix" -> CLINCH1B: the fix failed (premium 1.0 of 5). "explain the issue with the clinch" -> explained
  (the answer was given away, two knees share one answer, a wrong answer is free, grips are rare). Q-465 **"Cards only, fix
  tool"** -> CLINCHTOOL1.
- "can you add a rulebook for each game we researched on the google sheet" + "Yes, add ours" -> seven gold rules tabs in ALL_CARDS
  (https://docs.google.com/spreadsheets/d/1rcPqoFPFzqGs-m6Z0W95-B1HSI6_hHiha5t7H8wiVRI): docs/allcards/build_rulebooks.py +
  rulebook_ours.py. REBUILD AND RE-UPLOAD ours when LIVE changes (Drive create_file with a file reference, copy_sheet, rename).
- His fifteen rule ideas -> docs/RULEIDEAS1_OWNER_LIST.md (verbatim + a verdict each). "Yes, brief those four" -> RULEIDEAS1.
  The other eleven wait for its result (next in my order: 1 body breath with a cap, 2 crit when hurt, then 12, 10).
- OPEN: his BUILD MAPPING (docs/NWMAP1_OWNER_MAPPING.md, verbatim: level 1-20, Power / Speed / Technique / Fight IQ /
  Conditioning 5-30, perks at 10-30, disciplines as weapons with two trees, the camp as gear). Claude answered with five changes
  and asked "Do I take your mapping with those five changes into one probe, once NWGREY4 lands?" - no answer yet. Do not change
  his mapping without it. If he keeps the camp, it replaces the run design's gear shop.
- OPEN: his eye on the menu film - FILM v PAINTED, or try free footage next (his Q-S294-452).
- His comment C606 on the NWGREY3 builds picture: "ok , does it desperately need fixing now or we can wait to add more synergies ?"
  -> answered in the S614 handover message: no, it can wait - the builds layer is off and not in the game; the four live
  fighters are balanced; synergies (his rule ideas) go first; NWGREY4 runs anyway. If he says "wait", NWGREY4's result is filed
  and no further builds round is launched until the synergies are in.
- Unanswered from chat (10 Dec): which game's map he pictures; is the country layer the fighter's home country.

## NEXT (in order)
1. Collect the three workers as they land; CLINCHTOOL1 into the first free slot.
2. RUNPROBE1 passes + critics at 7 -> the run design to his board -> RUNMAP1 in the .exe (the approved look).
3. RULEIDEAS1's survivors -> his board -> TEST row; then the next of his eleven ideas.
4. The animation item: FENCE2 (a lean on the wire, a clinch-push take on the Cage Cut, ground moves near the fence kept inside) -
   needs a FULL worktree (wt/cage3d1 was retired by the 30-min job: `git worktree add E:/FightCamp/wt/fence2 -b fence2 main`,
   then ops\Tools\seed_godot_cache.ps1 and one Godot import before any render). Launch it when a PC slot is free.
5. A fresh critic round on the 3D .exe (REVIEW609's old brief judges v0.609.9 - rewrite it) once the above are in.

## Waiting on his eye at 8787/review: the fence walk stills and film (docs/cagewalk1/), the menu film (docs/menufilm1/); from
S613: the three layer pictures, the ladder words, the hit effect.

## SEATS / PC
- Weekly limit resets 17 Dec 14:00 UTC. API credit workers only on his yes per run. Grok bots OUT. At most 3 PC agents.
- The Agent (subagent) tool is DENIED in this app. Studies: Antigravity (memory reference_agy_headless_s611).
- Launch a console worker: `launch_<id>.ps1` in its worktree (copy wt/clinchtool1/launch_clinchtool1.ps1), watchdog once, then
  `run_in_terminal` with cwd E:\FightCamp\Lean and `powershell -NoProfile -ExecutionPolicy Bypass -File <that file>`; record it
  in live_runs.json (`runs` is a dict by id; the archive's `runs` is a list). The brief must be on origin/main first. A sparse
  node worktree: `git worktree add --no-checkout -b <id> E:/FightCamp/wt/<id> main`, `git -C <wt> sparse-checkout init --cone`,
  `sparse-checkout set docs ops proto scripts tests tools`, `checkout -q <id>`. Finished worktrees are retired by the 30-min job.
- `check_workflow.py branch <branch> <TASK>` runs the branch's tests (~6 min for a Godot branch): in the background. NOT
  MERGEABLE for OWNS paths written short or files the launch prompt added - read the diff and decide.
- Always `cd /e/FightCamp/Lean &&` first in a Bash command. Never pipe into grep inside a chained command (the RTK hook makes it
  hang). Godot only through `python ops/Tools/godot_slot.py run --who s615 -- <godot or sh tools/export.sh>`; the export takes
  ~12 min, publish_test_page.py 15+ min (background).
- A board question: at most 20 words, options at most 5 words, a text attachment at most 4 lines of 120 characters.
- E: 125 GB free, C: 18 GB. Worktrees: wt/nwgrey1, wt/runprobe1, wt/ruleideas1 (busy), wt/clinchtool1 (ready), wt/ZIVA_LEAN (Ziva's).
