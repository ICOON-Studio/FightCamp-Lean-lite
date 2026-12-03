# FIGHT4FIX1 - what the agent playtester found in the real fight's rules: tired defence, who takes the lead (S596)

Kind: rule (both homes) + a list for the screen. Model: claude-opus-5-5. Discipline: boxing (fight4 - the .exe's card fight).
START AFTER CARDS2 LANDS (IRON1 then CARDS2 own fight4_rules.mjs before you). Read first: ops/research/WORKER_S566.md, this brief,
docs/PLAYTEST1_RESULT.md WHOLE (and its logs ops/research/playtest1/f4_*.md), docs/IRON1_RESULT.md, docs/CARDS2_RESULT.md,
docs/FIGHT4BAL1_RESULT.md (the plain control), docs/GUARD2_RESULT.md.

## Prior research
`python ops/Tools/prior_research.py tired defence lead block` first; say which study each lever follows (S588 FIGHT4BAL: "a man who always
blocks where the first punch goes beat the pressure fighter 80-95%" - breakLead / leadMore / walkThrough switches exist, OFF).

## What would a human do?
A tired boxer's hands drop: his defence fades before his punches do. A judge and a crowd give the exchange to the man who landed the harder
shot, not to the man who covered up.

## Why (PLAYTEST1, an agent who played 5 bouts on screen, 3 Dec)
1. A TIRED MAN DEFENDS AS WELL AS A FRESH ONE: blockP / slipP read only the defence attribute (core/fight4_rules.mjs ~101-102). Iron at 1/22
   stamina blocked 3 of 3 at 88%; Ghost at 1/28, hurt, at 94%. The screen says "TIRED: his hit % is down 15" - only his hit drops. Sev 4.
2. A COMPLETE BLOCK HANDS THE BLOCKER THE LEAD ("every punch was stopped"): with 1, a gassed man who only defends wins the exchanges. Sev 3.
3. A TRADE THAT LANDS HARDER DOES NOT TAKE THE LEAD (Check Hook 6 v his Body Jab 3 -> "IRON LEADS NEXT"). Breaks the Trade card's
   promise. Sev 3.
The agent lost all three fight4 bouts to the one-step bot, two while doing more damage per landed punch.

## Do
1. One lever at a time, existing switches first (leadMore, breakLead, walkThrough, counterLead), then new ones:
   - tiredDef N: a tired man's block and slip are N points worse (the same threshold as his hit -15); try N = 10 / 15.
   - blockLead 0: a complete block no longer hands over the lead (the leader keeps it), or leadMore 1 (to whoever landed more).
   - tradeLead 1: in a trade, the man whose punches did more damage takes the lead.
   One-rep trial each, then 4 seeds x 30 a pairing, both corners, both house bots, the habits beside plain (add ALWAYS-BLOCK and
   GAS-AND-TURTLE: throw one jab, block everything).
2. Bars: styles 45-55 on both bots, no pairing over 60, worst fixed line under 10 points over plain (GAS-AND-TURTLE must fall under it),
   ending early 25-35, thinking premium not lower.
3. What passes goes ON in both homes (TUNE + scripts/rules/fight4/F4Data.gd / F4Rules.gd), fixtures re-dumped, fight4_check lines,
   the Godot match tests green. The TIRED readout must say what it does ("his hit and his guard are down 15").
4. SCREEN LIST (do not fix - the screen belongs to EXCHFLOW2 / the next screen task): check whether each of PLAYTEST1's display bugs is
   in the .exe too (tests/fight4_screen_test log or a hidden-desktop still) and list them: the top strip's shifted feint / thrown labels,
   the stale side panel (guard, stamina), Slip % beside "cannot be slipped", the Guard % fading per punch without a word, Step back
   covering only the first punch while reading as if it ends the combination, the page's version label.

## Feedback loops
Tired defence down -> pressing pays -> the out-fighter loses more: cap = the style bars on both bots. A harder trade takes the lead -> the
power puncher leads more -> trades more: cap = the bars + the plain control. One-rep trial first.

## Not allowed
No scripts/ui/ edits (screen = EXCHFLOW2), no turnap files (TURNAP3). No questions. Godot only via
`python ops/Tools/godot_slot.py run --who FIGHT4FIX1 -- <cmd>`.

## Contract
- OWNS: proto/twohands/core/fight4_rules.mjs (+ fight4_bots.mjs only for the habits), fight4_check.mjs (lines), scripts/rules/fight4/*.gd,
  tests/fixtures/fight4/*.json (re-dump), ops/research/fight4fix1/, docs/FIGHT4FIX1_RESULT.md
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` bad=0; `TESTS="fight4_rules_match_test fight4_bot_match_test
  fight4_rules_edge_test fight4_screen_test" JOBS=2 sh tools/run_tests.sh` all PASS

## End
docs/FIGHT4FIX1_RESULT.md (each lever's table, the verdict, the screen list, a plain paragraph for the owner). Last line `FIGHT4FIX1 DONE`.
`git pull --rebase` (never --autostash), commit by pathspec, push, stop.

## Added (S596, 3 Dec evening): one more re-dump after any TUNE change
A new or changed TUNE key makes the .exe watch test's bout data read as "made with other rules" (fight4_watch_test fails; S597 saw it
after CARDS2's keys). After the fixtures re-dump, also remake them from a clean archive of HEAD:
`node proto/twohands/tools/f4_two_bots.mjs base=spawn seed=4242 save=tests/data` (tests/data/fightnet1_bout.json, fightnet1_live.json),
then `TESTS="fight4_watch_test" JOBS=1` via godot_slot, and commit them with your rules change. The public site's server
(proto/twohands/site/f4_server.mjs) reads the same rules: the S597 session redeploys it - say in your result that it needs a redeploy.

## Added (S596, 21:40): run the Godot tests in a CLEAN copy, never in E:/FightCamp/Lean
Main's working tree holds 5,355 uncommitted half-swapped fight pictures (S597 SHARPMEN1, assets/fight4/men, proto/twohands/img), so a
screen / bot-match test there sees mixed picture sets and can hang. Make a clean copy: `git worktree add --detach E:/FightCamp/wt/<ID>_t
HEAD`, `powershell -NoProfile -ExecutionPolicy Bypass -File ops/Tools/seed_godot_cache.ps1 -Worktree E:\FightCamp\wt\<ID>_t`, apply
your diff there, run the regression via godot_slot with `timeout 900`, then `git worktree remove --force` it. Never commit or touch
assets/fight4/men or proto/twohands/img.
