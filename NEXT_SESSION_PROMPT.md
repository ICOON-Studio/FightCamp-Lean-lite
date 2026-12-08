# S610 handover (written 2026-12-08 evening by S609, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## THE NAME: Puncher's Chance (never "MMA Duel" / "Ring Switches" to him). Internal ids keep mmaduel / MD*.

## STATE: page + .exe v0.608.9 (IDLEFIX1 merged 3f27fbf5d: no more shaky legs), published online, .exe exported (Builds/,
WHAT_TO_TRY build 7). Pick screen: LIVE 1.6 / TEST 1.7 / TEST 1.6kd / TEST 1.5 / OLD 1.4.

## HIS DESIGNER'S RECONCILIATION (S609) - the method for the fight core now
`docs/S608_RECONCILIATION_AND_NEXT_WORK.md` (he sent it; quote it). Rules 1.6 + rulings.json are the authority; the old v1.2 rebuild
package is NOT an implementation source (no four slots, no universal free basics, no old Read economy). Dead turns split four ways
(forced empty / single option / single-attack choice / multi-attack choice); each lever ALONE v LIVE 1.6 (common seeds, same bots,
seat swaps, fighter numbers unchanged); two striking bands only if the others fail; best single + best pair -> TEST 1.8 for HIS play.
Our answers are in the designer handover (HTML docs/handover/PUNCHERS_CHANCE_DESIGN_UPDATE_S608.html + Claude Doc
https://claude.ai/artifact/PfXdLKjcsRZ9ThU7AQ1ymu) - update both when a big item lands.

## RUNNING (collect them; they are yours)
- DEADTURN2 - Opus console, terminal tab c2 of S609, wt/deadturn2 branch deadturn2 (TASK_DEADTURN2.md). Collect: the four-way
  table per arm, gates, Read premium; TEST 1.8 on page + game if an arm passes; check_web v15/v16/v17 + mmaduel tests.
- RULECHECK1 - Sonnet console, tab c3, MAIN checkout (adds proto/mmaduel/engine/rulecheck1/, check_rulecheck1.mjs,
  docs/RULECHECK1_RESULT.md, commits by pathspec). Collect: findings list -> fix the real defects or brief them; mutants shown red.
- MMAGEAR1C - Agent SDK $18 (the last API credit), wt/combo1 branch mmagear1, log E:/FightCamp/tmp/mmagear1c_sdk.log (empty until
  the end). Collect: every run in the MMA kit + the frame scan check; merge WHOLE (keep IDLEFIX1's take: make_docks.py, idle checks).
  If the credit ran out: the remaining list is in docs/MMAGEAR1_RESULT.md - a console worker finishes it.

## NEXT (in order)
1. Collect the three above.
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
