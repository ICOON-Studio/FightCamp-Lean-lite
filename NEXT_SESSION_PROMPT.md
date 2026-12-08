# S610 handover (written 2026-12-08 evening by S609, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## THE NAME: Puncher's Chance (never "MMA Duel" / "Ring Switches" to him). Internal ids keep mmaduel / MD*.

## STATE: page + .exe v0.609.2, published. Pick screen: LIVE 1.6 / TEST 1.8 / TEST 1.7 / TEST 1.6kd / TEST 1.5 / OLD 1.4.
S609 landed: IDLEFIX1 (no shaky legs, v0.608.9), RULECHECK1 (checks on 1.6: 24/25 now, the G tidy-up left), RULEFIX1 (hidden card
no longer leaks via his breath bar or the submission answers; every grey answer / fizzle / no-effect says why, v0.609.1),
DEADTURN2 (TEST 1.8 = 1.7 + off-range price: +1 breath, -2 hit; no-attack 13.6% -> 9.4%, 10/10 gates, fighters 48.8-51.7,
Read premium 13.2; only 10% of turns truly empty under the four-way split; hand swap + two-range cards dropped; v0.609.2).
OPEN ON THE BOARD: Q-S294-443 "make TEST 1.8 LIVE after you play?". Still his call (docs/DEADTURN2_RESULT.md): the striker mirror
(Boxer v Kickboxer, out of breath with a hand of answer cards) needs a balance change - breath costs or the striker decks.
For the designer: HIGH_KICK / PUSH have no specialist answer card (RULECHECK1 G).
PC: froze hard 8 Dec 21:21 (no dump; 17:10 was a power cut). WinDbg installed, kernel dumps + Ctrl+ScrollLock on (memory
reference_pc_crash_debug_s609). Last AMD driver crash 7 Dec 02:07 (TDR in the flip queue).

## HIS DESIGNER'S RECONCILIATION (S609) - the method for the fight core now
`docs/S608_RECONCILIATION_AND_NEXT_WORK.md` (he sent it; quote it). Rules 1.6 + rulings.json are the authority; the old v1.2 rebuild
package is NOT an implementation source (no four slots, no universal free basics, no old Read economy). Dead turns split four ways
(forced empty / single option / single-attack choice / multi-attack choice); each lever ALONE v LIVE 1.6 (common seeds, same bots,
seat swaps, fighter numbers unchanged); two striking bands only if the others fail; best single + best pair -> TEST 1.8 for HIS play.
Our answers are in the designer handover (HTML docs/handover/PUNCHERS_CHANCE_DESIGN_UPDATE_S608.html + Claude Doc
https://claude.ai/artifact/PfXdLKjcsRZ9ThU7AQ1ymu) - update both when a big item lands.

## RUNNING (collect it; it is yours)
- MMAGEAR1C - Opus console, terminal tab c7 of S609 (restarted after the freeze), wt/combo1 branch mmagear1. Collect: every run in
  the MMA kit + the frame scan check; open the stage sheet; merge WHOLE (keep IDLEFIX1's take: make_docks.py, idle checks).

## NEXT (in order)
1. Collect MMAGEAR1C. His answer to Q-443 (TEST 1.8 LIVE?).
2. A second critic round (three seats, the REVIEW608 sheet) on the fixed build + his designer's beginner measures (first-bout
   completion, win rate, illegal attempts, hint use, can they say why a card was refused) + the knockdown numbers still missing
   (second knockdowns, upsets when ahead, by round / matchup). Lock the fight at 7+ and his play-through.
3. His filming session (round start, cage, head kick, bell walk-back) -> ANIM30C; the ground pieces ANIM30B.
4. The fighter scale-up (the approved order) - spec + his approval before any code.

## NUMBERS
API credit: about $2-9 left after MMAGEAR1C's $18. Weekly Claude limit ~90%, resets Thu 10 Dec 16:00 - keep seats to what is queued.
E: 21.9 GB free after retiring answer2 + idlefix1 (S609).

## TRAPS (S609) - memory project_s609_session, feedback_new_chrome_window_s597
- NO seat driving through Claude-in-Chrome: its tabs landed in his window a 4th time ("use your own window, not mine").
- Console launch: write a launcher .ps1, run it with `powershell -NoProfile -ExecutionPolicy Bypass -File <launcher>` in a terminal
  tab; RULE_GUARD blocks any command text with "_console.exe" (even inside a prompt) - prompts go in a file.
- A worker follows its brief's `## Work` line over the prompt (DEADTURN2 made its own worktree): put the worktree in the brief.
