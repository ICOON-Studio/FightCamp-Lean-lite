# S607 handover (written 2026-12-07 ~01:30 by S606, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## HIS RULINGS THIS SESSION (quote them)
- "who gives a shit about the gym we are doing a deckbuilder now" - judge every design as a deckbuilder; never mark an idea down
  for not fitting the gym sim (memory feedback_deckbuilder_not_gym_s606).
- Q-431, on the MMA Duel v1.0 spec (Dola): "Yes, test it first" -> MMACORE1 running.
- Earlier answers acted on: Q-427 bosses "4 fixed, learned"; Q-428 money "make a proper progression and compensation for player
  system ... the game needs to match games on steam that you would rate at least 8/10 for depth and fun"; Q-429 double day
  "you figure it out ask other agents too"; Q-430 HUD "A: side by side".
- The folder rename stays DROPPED (do not bring it up).

## METHOD (quote in the first message)
- NEW (S606): before any new fight-rules round, MMACORE1's numbers decide whether the MMA Duel v1.0 core replaces Fight4's.
  No LOCK / strip / synergy patch round on Fight4 meanwhile. LOCK3B and HUDQ1 are HELD.
- Fight4's flaw stands (LEVERS_SCOPE_S604, QFORMAT1, LOCK3): the free block wins; LOCK3's best lever "a block saves the damage,
  not the exchange" = 59% L1 / 65% L2 (bar 60) - docs/LOCK3_RESULT.md on branch lock3.
- Overhand / motion: lift from real HD video, never key by hand. The real-time fight stays PARKED.

## THE MMA DUEL READ (ops/research/DOLA_MMADUEL_S606.md, asks: DOLA_MMADUEL_ASKS_S606.md)
v1.0 = 7.5/10 on paper: one Reaction Token per enemy activation (3 AP of attacks, one answer; defence is a card that costs
stamina), head/body/legs health, range + clinch + 6 ground positions, 3 judges with taste, 8-fight run + Fight Camp hub,
data-first (50 cards, 4 fighters, 26 effects). Risks: offence-heavy, no read when all is shown, every number a guess, too
big (online/ranked out). Kit as delivered: proto/mmaduel/kit (validator: `python -I proto/mmaduel/kit/qa/validate_content.py`).
He sends the 12 asks to the designer HIMSELF (S606: "I'll send it") - do not queue them to Dola; read the answer when he brings it.

## RUNS (update S606 01:50: MMACORE1 LANDED + merged 443709275 - v1.0 fails 7-8 of 9 bars, content dead ends; the designer sent v1.1 (proto/mmaduel/kit_v1_1); MMACORE2 = v1.1 on our engine, PC tab c2, branch mmacore2; PRACTICE1B running, tab c3; findings note for the designer: ops/research/DOLA_MMADUEL_FINDINGS_S606.md - he sends it)
| Run | Where | Collect |
|---|---|---|
| MMACORE1 | PC tab c1 of S606, wt/mmacore1, branch mmacore1 | docs/MMACORE1_RESULT.md: bars (fighter 45-55, best fixed plan <= 60, finish 25-60 late, first mover 47-53, skill >= 65). Then ask him "MMA Duel core or ours" WITH the numbers (board, 4-line attach) |
| GROUNDFIX7 | Ziva, wt/ZIVA_LEAN | head/face lever, last 94 positions |
| DEFENCE7 | Arena (cloud chat) | silk habits, readable COVER (Fight4 - may be moot if the core changes) |
| PRACTICE1 | branch practice1, DONE but NOT mergeable: walk_stop_test (head dead still) + walk_chain_foot_test (wait feet 6.47 mm) red, green on main | launch PRACTICE1B (ops/research/TASK_PRACTICE1B.md, wt/practice1) when he is NOT playing - ArcheAge was running at 01:20, watchdog AMBER memory 87% |
| RUNECON1 | Kalli in (gym-member money loop - stale after his deckbuilder ruling), Dola SQ385 pending | ECON_SCOPE waits for the core decision; redo around the run: purse -> run cash, coaches / camps = coach perks + shop, Fight Camp hub between runs |

## NEXT (in order)
000. (S606 04:30) HE CHOSE MMA DUEL AS THE FIGHT CORE (Q-S294-432 'Yes, MMA Duel core', then 'Yes, start both'). RUNNING: MMACORE4 (tab c5, wt/mmacore1 branch mmacore4: tune, the ? strip first; final ruleset as proto/mmaduel/engine/rules_v13.json) and MMAPORT1 (tab c6, wt/mmaport1: GDScript rules in scripts/rules/mmaduel matching the JS on 256 recorded fights). Collect both, then brief MMAPORT2 (bots + rules_v13 + Fight4 screen driven by MDRules). LOCK3B and HUDQ1 are dropped.
00. (S606 later) MMACORE3 MERGED: v1.2 content passes its 11 machine gates (v10 and v11 pass 1). As written it passes 2 of 10 release gates. v12 + ALL3_SPEC (narrow answers, the Read payoff on specialist cards only, two draws a turn, health at two thirds, SUBFIX) passes 7 of 10: draws 10.5, strikers 59, Boxer v BJJ 68 and oracle 57 still fail. His Q-S294-432 asks 'MMA Duel core or ours': on yes, brief MMACORE4 (those three + oracle); on no, LOCK3B + HUDQ1; on 'one more round', run MMACORE4. Never give the Read payoff to Basic Cover: always-Read-first then wins 69%.
0. (S606 02:05) PRACTICE1 MERGED 90fb18848 (the walk reds were the test rate: FIXED_FPS 30 marks added; 8 touched tests PASS). The designer sent v1.2 (content repair patch, proto/mmaduel/kit_v1_1/): when MMACORE2 lands, merge it, then launch MMACORE3 (ops/research/TASK_MMACORE3.md). He should send the designer docs/MMACORE1_RESULT.md (the patch asks for it).
1. Collect MMACORE1 when it lands (read the transcript and the diff, not the rc); report the numbers; ask the core question.
2. PRACTICE1B when the PC is free of his game; then merge practice1 by diff (TitleScreen.gd one line is accepted).
3. If the MMA core wins: scope the port (JS engine -> the game's GDScript rules module, the ? strip as the enemy intent,
   click-the-body aiming head/body/legs, the 4-slot boards = AP), new HUD mock-ups. If ours: launch LOCK3B, then HUDQ1.
4. The animation item: his mark 2 on the overhand (the hit man covers with ONE glove) - still not moved; PRACTICE1B is the
   animation work in flight.

## Traps (S606)
- run_in_terminal refuses a cwd under E:/FightCamp/wt: use cwd E:\FightCamp\Lean and `Set-Location <wt>; powershell ... claude_cm.ps1 ...`.
- JSON files under ops/AgentComms keep their own format: questions.json indent 2, roadmap.json and live_runs.json indent 1, LF;
  re-dumping with another indent rewrites 10k lines.
- Board ask: question <= 20 words, options <= 5 words, a text attach <= 4 lines and a FULL path.
- Godot from a session goes through `python ops/Tools/godot_slot.py run --who S<n> -- <cmd>` (rule_guard blocks it otherwise).
- A recursive grep through rtk over ops/AgentComms hung 2 minutes: grep single files.
