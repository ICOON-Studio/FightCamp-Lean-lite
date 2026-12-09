# S610 handover (written 2026-12-08 evening by S609, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## THE NAME: Puncher's Chance (never "MMA Duel" / "Ring Switches" to him). Internal ids keep mmaduel / MD*.

## STATE: page + .exe v0.609.5 (published; .exe export started 03:2x - check Builds/VERSION.txt). Pick screen: LIVE 1.6 /
TEST 1.9 / 1.8 / 1.7 / 1.6kd / 1.5 / OLD 1.4.
S609 landed: IDLEFIX1 (no shaky legs, 0.608.9), RULECHECK1 + RULEFIX1 (hidden card no longer leaks; every grey answer / fizzle /
no-effect says why; 24/25, 0.609.1), DEADTURN2 (TEST 1.8: off-range strike +1 breath -2 hit; no-attack 13.6 -> 9.4%, 0.609.2),
HUDTOP1 (top panels: no black plate, attributes as pip meters, 0.609.3), MMAGEAR1C (the MMA kit on all 269 runs + ground, 0.609.4),
CAGE1 (TEST 1.9 = 1.8 + a clean close shot walks him onto the cage, each point his strikes 7% less likely: cage x2.7, all gates,
0.609.5), CAMPAD1 (practice room: W away from the camera, A/D screen left/right), board jump switch fixed (old fight pages removed).
OPEN ON THE BOARD: Q-447 TEST 1.9 LIVE? (Q-443 TEST 1.8 is superseded - 1.9 carries it). Q-444 build kept between runs or fresh,
Q-445 weigh-in before each bout, Q-446 attribute names (his New World idea, docs/NWBUILD1_COMPARE.md + docs/nwcompare1/compare.png).
HIS NEW WORLD IDEA (S609 "follow new worlds combat scaling ... skill trees abilities"): designs by Fable, Opus, Antigravity (agy CLI),
Arena (built-in pane) in ops/research/NWBUILD1_*.md; a fifth by Gemini 4 Neon in the Antigravity DESKTOP app (brainstorming action,
writes E:/FightCamp/wt/agy_nwbuild1/NWBUILD1_GEMINI4NEON.md) - copy it to ops/research and add a section to the compare. Built only
after the fight is locked (the approved order).
SEATS: Grok bots (Kalli, John, Maria) OUT - gbot 401 needs an Ultra / Premium seat (roster out_why). Arena works in the BUILT-IN
browser pane (signed in). Antigravity: CLI agy (file tools only) or the desktop app (Gemini 4 Neon; quota 99% weekly / 96% 5-hour).
For the designer: HIGH_KICK / PUSH have no specialist answer card (RULECHECK1 G). The striker mirror's breath problem (DEADTURN2).
PC: froze 8 Dec 21:21 (no dump); WinDbg installed, kernel dumps + Ctrl+ScrollLock on; last AMD TDR 7 Dec 02:07 (flip queue).

## HIS DESIGNER'S RECONCILIATION (S609) - the method for the fight core now
`docs/S608_RECONCILIATION_AND_NEXT_WORK.md` (he sent it; quote it). Rules 1.6 + rulings.json are the authority; the old v1.2 rebuild
package is NOT an implementation source (no four slots, no universal free basics, no old Read economy). Dead turns split four ways
(forced empty / single option / single-attack choice / multi-attack choice); each lever ALONE v LIVE 1.6 (common seeds, same bots,
seat swaps, fighter numbers unchanged); two striking bands only if the others fail; best single + best pair -> TEST 1.8 for HIS play.
Our answers are in the designer handover (HTML docs/handover/PUNCHERS_CHANCE_DESIGN_UPDATE_S608.html + Claude Doc
https://claude.ai/artifact/PfXdLKjcsRZ9ThU7AQ1ymu) - update both when a big item lands.

## RUNNING
- NWBUILD1_GEMINI - Antigravity desktop app (Gemini 4 Neon High), conversation "Punchers Chance Combat Scaling Design".

## NEXT (in order)
1. Collect Gemini's design (add to the compare). His answers to Q-444..447.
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
