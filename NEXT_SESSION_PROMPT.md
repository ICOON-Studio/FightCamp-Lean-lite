# S611 handover (written 2026-12-09 ~18:30 by S610, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## THE NAME: Puncher's Chance (never "MMA Duel" / "Ring Switches" to him). Internal ids keep mmaduel / MD*.

## STATE: page + .exe v0.609.11 (publish + export started 18:12 - check Builds/VERSION.txt and public_site.json say 0.609.11).
RULES 1.9 LIVE; TEST 2.0 (= 1.9 + knockdowns worth more) on the pick list and the board's TRY TEST 2.0.
S610 landed: KD20 (TEST 2.0); BANDFIX (hidden Cage Cut says PUSH - his question); GAUNTLETBIO (Q-448 "Yes, show them": Gauntlet
opponents' nickname / country / ring intro, style-neutral, drafted by Strata); MMAGEAR1D (the waiting fighters in the MMA kit, 78
runs, boxing frames 0; merge 295bbd7a9); LLMPLAY (Gemma / Strata play as new players: proto/mmaduel/engine/llmplay).

## REVIEW609 = THE TOURNAMENT (Q-449 "Yes, run it"); scores so far
- FABLE (played 9 bouts, the page): OVERALL 6 - look 6, clarity 6, depth 6, balance 5, speed 7, play 6. docs/review609/fable/
  (REVIEW609_FABLE.md, its 10/10 drawing on his review board). Top 5: answers in their own row + choose every discard; no empty turns
  (paid trade + a basic action per position); a won position pays; a first bout that teaches; one look (cage, kit, four bodies).
- DOLA (from stills, NOT played - weigh low): 8/7/8/8/9; 4 of its "missing" exist (fact check in docs/review609/REVIEW609_DOLA.md).
- PLAYERS: docs/review609/LLMPLAY_RESULT.md - points budget then range legality are the top confusions. Gemma has 4 of 8 bouts:
  run the rest ALONE (its 12 GB model put the PC on RED: `node llmplay/run_llm.mjs --seat gemma --n 4` with nothing else loaded,
  then `ollama stop gemma4:12b`).
- ZIVA: NOT STARTED - waits for REVIEWFIX2's windowed stills to end (never two windowed Godots), then judges the FIXED .exe.
  Start: `ops/Tools/godot_hidden.ps1 -e --path E:/FightCamp/wt/ZIVA_LEAN` (put ZIVA_LEAN on a fresh branch from origin/main first),
  chat http://127.0.0.1:7012/ in the built-in pane, New chat, paste E:/FightCamp/tmp/ziva_review609_prompt.txt (say v0.609.12+).
- Then docs/review609/SUMMARY.md; under 7 -> the fixes and ANSWERROW1 before the lock (told him: lock earliest Fri 11 Dec,
  synergies start after the lock; Dola's 3 + Fable's 3 synergy proposals are in their reviews).

## RUNNING (yours - collect)
- REVIEWFIX2 - Opus console, terminal tab c3 of S610 (his "Worker now", Q-450), worktree E:/FightCamp/Lean/.claude/worktrees/
  judges1-830186 branch reviewfix2 (ops/research/TASK_REVIEWFIX2.md): Fable's 10 defects (reach line lists OFF RANGE cards,
  Recover Breath "no effect" at 2 breath, knockout logged as knockdown, ground header, add-not-swap, rules switch reloads to the
  title, Settings cut at 1080, Gauntlet takes the last-tried rules, Cage Cut reward text cut, same bout No.). Merge by diff after
  check_workflow; open its before/after stills; publish + export.

## NEXT (briefed)
- ANSWERROW1 (ops/research/TASK_ANSWERROW1.md): Fable's top 1-2 as arms on the instrument -> TEST 2.1. Launch after the weekly
  reset (Thu 10 Dec 16:00) - Claude was at 93% at 18:00 on 9 Dec.
- MMAGEAR1D left: the .exe film waits at Close only (Long / Mid shown on the page film).
- His filming (ANIM30C): his first clip IMG_4443.MOV was judged (reshoot: fitted clothes, side-on 45-90 deg, phone at waist,
  closer, landscape; the list: bell walk, round start, back on the cage, head kick, 3 takes each).

## STRATA / LOCAL MODELS
Strata (Inkling-2-Mini, E:\Strata\models) API http://127.0.0.1:47831/v1, ops/Tools/strata_seat.py, tasks ops/AgentComms/strata/.
Both local models need reasoning_effort none. Dola: never give it a link (it opened our page IN its chat window); cici.py
launch / open --new / attach / send --file / read. Memory: reference_strata_install_s610.

## OPEN FOR HIM / HIS DESIGNER
Striker mirror no-attack 23%. PUSH and HIGH_KICK have no specialist answer card. Designer page + Claude Doc PfXdLKjcsRZ9ThU7AQ1ymu
updated to v0.609.10 (an "Update 9 Dec" section on top) - add REVIEW609 when the summary is in.

## SEATS / PC
Grok bots OUT. E: ~20 GB (AMBER line); kd20 worktree is free now (MMAGEAR1D merged) - retire or reuse it. ArcheAge fine beside
our jobs; NBA 2K26 only with the GPU freed (he was told).
