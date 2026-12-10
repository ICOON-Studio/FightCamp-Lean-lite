# S614 handover (written 2026-12-10 ~23:10 by S613, Fable 5.2). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page. Digests: ops/research/S613_DIGEST.md, S612_DIGEST.md.

## METHOD (owner Q-S294-456 "Yes, go 3D", 10 Dec): the .exe's fight is shown by our 3D scene playing what the rules decided; NO new
2D fight art (renders, re-renders, 2D stage art); the web page stays a rules bench with its pictures. Never build a view on a
source with known faults - fix the source. Plan: ops/research/FIGHT3D_SCOPE_S611.md. (FIGHTPLAYER2's METHOD still holds: no new
correction layer in scripts/fight3d.)
## METHOD (builds, NWGREY3 10 Dec): trees + signatures ON TOP of the attribute bars failed after two rounds (a run-end Boxer
86% v the field). No third round of that lever: the next round is ONE BUDGET (docs/NWGREY3_RESULT.md section 7) - NWGREY4.

## THE NAME: Puncher's Chance (never "MMA Duel" / "Ring Switches" to him). Internal ids keep mmaduel / MD*.

## STATE: .exe v0.609.27 (Builds/, 10 Dec ~20:15). Online test copy published v0.609.27 (10 Dec ~23:00). RULES: LIVE 1.9; TEST 2.1
on the rules row. LIVE only on his yes. On main but NOT in an .exe: the ground ladder look pass (de701b71d). Build the .exe when
CAGEWALK1 is merged (`sh tools/export.sh`, version line + PCText as S612 did for .25 / .26, WHAT_TO_TRY).

## HIS ASKS OF S613 (the career / run around the fight) - all DESIGN, nothing measured or built
1. Career map look. C602 "can you improve it more ?" -> look A (night road, docs/careermap2/map.png); "Change it first" + his
   picture of a painted top-down city map, "how about something like this" -> look B (docs/careermap2/city.png, all code-drawn).
   Board Q-S294-461 asks which look. Act on his answer.
2. "we need events with variety , compare the run to other similar games" -> docs/RUNEVENTS1_COMPARE.md + RUNEVENTS1_EVENTS.md
   (Antigravity; 13 games; 28 road events; caps). Claude's note: about a dozen events use "+1 Read next bout" as the free
   choice - vary it before the bot check. The other games' numbers were NOT re-checked by Claude.
3. "i expect ,gyms,tournaments,teachers and whatever else can fit , we can do a mode for career mode and andother for roguelike
   run . brainstorm for ideas" -> docs/CAREERMODES1_IDEAS.md. Board Q-S294-462 asks which mode first (my view: the run).
4. "lets add more layers and make it feel like open world , try to make it travel anywhere in the world , example first tier is
   done in a big city , then in the country and then the whole world" -> docs/WORLDMAP1_DESIGN.md + docs/worldmap1/*.png
   (Antigravity; READ THE DESIGN PAGE IN FULL before building on it - S613 read only its summary and the three pictures).
   Stand-ins on the pictures: the country is the USA while the fighter is British; "Wear" v "Health"; boxing gloves.
   Asked in chat, unanswered: which game's map he pictures; is the country layer the fighter's home country.
NEXT for these: on his answers write CAREERMODES1 as ONE design (places + three layers + two modes + events), a probe on the
bot instrument (RUNEVENTS1 section 4, WORLDMAP1's trials), then two fresh critics (depth 7) BEFORE it is his board item to
approve. Gear (items) is a new system: caps and a probe first. His earlier picks still hold: career carry-over, no weigh-in,
Power / Speed / Grappling / Ring IQ / Cardio (docs/NWBUILD1_COMPARE.md).

## RUNNING (console workers in the Terminal panel of the S612 session, which must stay open) - COLLECT WHEN THEY LAND
S613 cannot read those tabs: read each worktree's result file, branch and diff; ListAgents shows busy / idle.
- CLINCH1 (ops/research/TASK_CLINCH1.md + CLINCH_SCOPE_S612.md), his Q-S294-460 "add knees and elbows now i expect deep
  implentation and more features": wt/clinch1 (sparse), branch clinch1. docs/CLINCH1_MAP.md was written 21:23; result
  docs/CLINCH1_RESULT.md, last line CLINCH1 DONE. When it passes: the map and numbers to his board, then brief CLINCH2
  (page + 3D game: takes, clinch stance, cuts).
- CAGEWALK1 LANDED 10 Dec ~23:20 (its DONE line is written; S613 handed over before collecting it - COLLECT IT FIRST).
  (ops/research/TASK_CAGEWALK1.md): wt/cage3d1 (full), branch cagewalk1; also owns the near-fence fade for ground
  cameras B / C (PC3DGround.place_cam). Result docs/CAGEWALK1_RESULT.md. It edits PC3D.gd / PC3DGround.gd / fight3d: merge by
  diff, run md_ground3d_test + mmaduel_screen_test, open its stills, then build the .exe.
- Watch: a Monitor that greps each worktree's docs/<ID>_RESULT.md for "<ID> DONE" (30 min, re-arm). If a worktree has no new
  file for an hour and no DONE line, the tab died - relaunch from its launch_<id>.ps1. NWGREY3's tab is finished (close it
  only at its idle prompt, from the S612 session); wt/nwgrey1 can be retired (branch pushed and merged).

## NEXT (in order)
1. Collect CLINCH1 and CAGEWALK1; build the .exe; publish (alone, in the background: 15+ minutes).
2. His board answers (Q-461, Q-462) -> CAREERMODES1 design as above.
3. NWGREY4 brief (one budget) from docs/NWGREY3_RESULT.md section 7 - a console worker when a slot is free.
4. MENUFILM1 (ops/research/TASK_MENUFILM1.md) when a full worktree is free; REVIEW609 (Ziva plays the .exe); queue rows on the board.

## OPEN ON THE BOARD: Q-S294-461 (map look), Q-S294-462 (which mode first). Waiting on his eye at 8787/review: the career road
A and B, the three layer pictures, the ladder words before / after, the hit effect before / after (S612), the NWGREY3 field picture.

## SEATS / PC
- Weekly limit resets 17 Dec 14:00 UTC. API credit workers only on his yes per run. Grok bots OUT. At most 3 PC agents.
- The Agent (subagent) tool is DENIED in this app. Studies and design pages: Antigravity, `%LOCALAPPDATA%\agy\bin\agy.exe -p
  "<one line: read ops/research/TASK_X.md, write only these files, no terminal command>" --sandbox --effort high`, cwd = a
  docs-only sparse worktree (`git worktree add --no-checkout -b <id> E:/FightCamp/wt/<id> main`, `MSYS_NO_PATHCONV=1 git
  sparse-checkout set --no-cone <files>`), in the background from Bash; then `git add --sparse`, commit there, `git
  cherry-pick` on main, render its pages on main, `git worktree remove` + `git branch -D`. ~10 minutes a run, twice clean in S613.
- Launch a console worker: `launch_<id>.ps1` in its worktree, `run_in_terminal` with cwd E:\FightCamp\Lean and
  `powershell -NoProfile -ExecutionPolicy Bypass -File <that file>`; record worktree + branch in live_runs.json.
- Always `cd /e/FightCamp/Lean &&` at the start of a Bash command (a cd into a worktree sticks). Godot only through
  `python ops/Tools/godot_slot.py run --who s614 -- <godot> ...` (a bare call blocks the whole command). End a turn that
  waits on him with `python ops/Tools/idle_guard.py ok "<reason>"`.
- tools/render_mockup.py now always gives the full 1080 picture (fixed frame). Hidden-desktop stills:
  `tools/ground3d1_stills.gd -- <out> cams=B only=open_guard,mount` takes 20 s.
- E: 124 GB free. Worktrees: wt/nwgrey1 (done, retire), wt/cage3d1 (CAGEWALK1, busy, full), wt/clinch1 (CLINCH1, busy, sparse),
  wt/ZIVA_LEAN (Ziva's, protected).
