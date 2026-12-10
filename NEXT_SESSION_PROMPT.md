# S612 handover (written 2026-12-10 ~16:05 by S611, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page. Digest: ops/research/S611_DIGEST.md.

## METHOD (owner Q-S294-456 "Yes, go 3D", 10 Dec): the .exe's fight is shown by our 3D scene playing what the rules decided; NO new
2D fight art (renders, re-renders, 2D stage art); the web page stays a rules bench with its pictures. Never build a view on a
source with known faults - fix the source. Plan: ops/research/FIGHT3D_SCOPE_S611.md. (FIGHTPLAYER2's METHOD still holds: no new
correction layer in scripts/fight3d.)

## THE NAME: Puncher's Chance (never "MMA Duel" / "Ring Switches" to him). Internal ids keep mmaduel / MD*.

## STATE: .exe v0.609.22 (Builds/, 10 Dec: 3D fight in a cage incl. the ground, camera B, banners under the men); online test v0.609.17 (the page; 3D is .exe only).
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

## DONE S611 end: CAGE3D1 merged (c8bf871a3, $8.17 API credit): the MMA cage in 3D, 3 lower ropes, banners under the men -
.exe v0.609.21. His eye on the cage stills (8787/review) closes it. Leftovers: MDBeatList still captions "no cage yet" on a cage
beat (walk the pair to the fence now), feet up to 1.3 cm into the canvas / 6 cm up once, a near post can fill a frame edge.
## DONE S611 end: GROUND3D1 merged ($7.54 API credit): the ground fight in 3D (GrappleMap on our men in the cage), 0 head /
trunk-inside frames on 49 ground beats, the ladder strip, ground camera A by default - .exe v0.609.22. Claude's eye: some poses
read wrong (open guard: the top man dives head-first, legs up; mount drawn lying flat, not sitting) - GrappleMap sequence picks.
## FIRST NEXT: his ground camera answer (Q-S294-459) -> wire it; his eye on the ground stills (8787/review). Then GROUNDLADDER1
step 2 (the STRIKE / PASS / SUBMIT word, measured first); NWGREY3 (trees + signatures, top-20 cap); MENUFILM1; the cage beat should
walk the pair to the fence. Workers: API credit only on his yes per run (S611: two yeses, $15.71 spent), or a terminal tab.

## OPEN ON THE BOARD: Q-S294-459 ground camera (A top-down / B low side-on / C 3/4 high).

## SEATS / PC
Weekly limit reset 10 Dec 16:00. API credit spent S611: CAGE3D1 $8.17, GROUND3D1 $7.54. Grok bots OUT. Antigravity: `agy -p "..." --mode auto --sandbox` in a docs-only sparse worktree
(memory reference_agy_headless_s611). Dola: `cici.py read --visible-only` (the default read returned an older chat). E: 127 GB
free (something outside S611 freed ~100 GB). The terminal-tab tool vanished mid-S611 - check it is back before planning tab workers.
Worktrees: wt/cage3d1 (free, full, imported), wt/nwgrey1 (free, sparse node), wt/ZIVA_LEAN (Ziva's, protected). wt/kd20 was
retired by the 30-min job at 13:42 (salvage E:/FightCamp/wt_salvage/kd20) - record a worker's worktree in live_runs.json.
