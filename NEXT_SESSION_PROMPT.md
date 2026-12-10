# S612 handover (written 2026-12-10 ~14:10 by S611, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page. Digest: ops/research/S611_DIGEST.md.

## METHOD (owner Q-S294-456 "Yes, go 3D", 10 Dec): the .exe's fight is shown by our 3D scene playing what the rules decided; NO new
2D fight art (renders, re-renders, 2D stage art); the web page stays a rules bench with its pictures. Never build a view on a
source with known faults - fix the source. Plan: ops/research/FIGHT3D_SCOPE_S611.md. (FIGHTPLAYER2's METHOD still holds: no new
correction layer in scripts/fight3d.)

## THE NAME: Puncher's Chance (never "MMA Duel" / "Ring Switches" to him). Internal ids keep mmaduel / MD*.

## STATE: .exe v0.609.20 (Builds/, 10 Dec 13:53); online test v0.609.17 (the page; 3D is .exe only).
- 3D fight in the fight screen (FIGHT3D1 + FIGHT3D2 + his camera B "low side-on, close", PC3DCam.gd): three real distances,
  kicks thrown from their own range (md_clip_test 0 frames inside), no replay / zoom over a knockdown. SETTINGS > Fight view 3D /
  PICTURES. Open: ARMSTRAIGHT 88% v 90% (player2_test), a faded rope can cross a face, the KNOCKDOWN banner over the band top.
- RULES: LIVE 1.9; TEST 2.1 = TEST 2.0 + his 5-turn stand-up + breath floor on the feet + BREATHE +2 (9/10: finishes 60.2 v 60,
  noise; docs/STANDUP_RESULT.md). LIVE only on his yes.
- New World builds: NWGREY2 merged (six bars, today's four rebuilt exactly, 70-81 fair builds in 20-28 shapes; the top still
  68-75%: strikers stack Speed/Power, grapplers saturate, the 4/7/10 rules are weak). Next NWGREY3 = trees + signatures with a
  top-20 cap (docs/NWGREY2_RESULT.md section 7).
- Career + paths to fights: docs/CAREERMAP1_DESIGN.md (Antigravity, depth 8) + Dola critic 8/9 (ops/research/CAREERCRIT1_DOLA.md:
  map not readable in 10 s); world look ops/research/WORLDLOOK1_DOLA.md (no sources - flagged).

## FIRST: COLLECT CAGE3D1 (ops/research/TASK_CAGE3D1.md) - his "Yes, go on" (Q-457) and "Run it now" (API credit, S611 14:30).
Running as an SDK worker (budget $15) in E:/FightCamp/wt/cage3d1, branch cage3d1; log E:/FightCamp/tmp/cage3d1_sdk.log
(SDK_RUN_DONE line at the end; ops/AgentComms/credit_runs/CAGE3D1.json in the worktree). Read docs/CAGE3D1_RESULT.md, open its
stills (docs/cage3d1/), check_workflow, merge, test, export, stills to his board.
Then: the ground in 3D (scope phase 4) + TASK_GROUNDLADDER1 (his Q-454 "Yes, ladder + words"); NWGREY3; TASK_MENUFILM1 (3D men
behind the menus, his Q-452).

## OPEN ON THE BOARD: none unanswered. His still comments S611 all read.

## SEATS / PC
Weekly limit resets 10 Dec 16:00. Grok bots OUT. Antigravity: `agy -p "..." --mode auto --sandbox` in a docs-only sparse worktree
(memory reference_agy_headless_s611). Dola: `cici.py read --visible-only` (the default read returned an older chat). E: 127 GB
free (something outside S611 freed ~100 GB). The terminal-tab tool vanished mid-S611 - check it is back before planning tab workers.
Worktrees: wt/cage3d1 (CAGE3D1, busy), wt/nwgrey1 (free, sparse node), wt/ZIVA_LEAN (Ziva's, protected). wt/kd20 was
retired by the 30-min job at 13:42 (salvage E:/FightCamp/wt_salvage/kd20) - record a worker's worktree in live_runs.json.
