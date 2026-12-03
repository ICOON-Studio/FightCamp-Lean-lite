# CARDS2 - his chat's round-scoring rule: measure it on our harness, then into both homes (S596/S597)

Kind: rule (both homes). Model: claude-opus-5-5. Discipline: boxing (fight4). START AFTER IRON1 LANDS (it owns fight4_rules.mjs now).
Read first: ops/research/WORKER_S566.md, this brief, ops/research/cards2/CHAT_CARDS2_SUMMARY.md, the chat's files in
ops/research/cards2/from_chat/ (fight4_rules.mjs = its whole module; CARDS2.patch = the developer's diff of it against 1b125b98c, the
file the chat was given), ops/research/turnap3/CHAT_REVIEW2_S596.md (why), docs/IRON1_RESULT.md (what changed since).

## Why
The owner: "whoever control middle and pushes more should be rewarded". His Claude chat built CARDS2 on our rules: a round level on
clean punches (or within genClose 1) goes to ring generalship, then effective aggression (landing while leading; holds subtract
aggrHold 2), then who held less. Never above clean punching or a knockdown. It measured 540 bouts on ITS harness: styles 51.9 / 46.1 /
51.9, early 34.3%, worst pairing silk v silk 60.0, ghost v silk 48.3 -> 58.3. 10-8 by margin (wide + wideRatio) measured, not shipped.

## Do
1. Apply the diff onto main's fight4_rules.mjs (after IRON1's change), all switches OFF first; prove OFF = today (fight4_check bad=0,
   the fixtures unchanged).
2. Measure ON (genTie 1, genClose 1, its supporting values) on OUR harness: fight4_sim lines=1 with the plain control, both house bots,
   4 seeds x 30 a pairing, both corners. Bars: styles 45-55, no pairing over 60, worst fixed line under 10 points over plain, ending
   early 25-35, thinking premium not lower. Add the habit "always clinch at Close" and "always step back" beside plain (the two lines
   CARDS2 is about). One-rep trial first.
3. Also run the chat's named next probe: wide 16 + wideRatio 40 (10-8 for a one-sided round); keep it only if every bar holds.
4. If it passes: ON in both homes (TUNE + scripts/rules/fight4/F4Data.gd / F4Rules.gd port), re-dump fixtures
   (`node proto/twohands/tools/fight4_dump.mjs set=all`), a fight4_check line for the new defaults, the round line naming the
   criterion in the log. The .exe's round-card display of "on ring generalship" is a later screen task: list the readout it needs.
5. If a bar fails: say which, try one lever (genClose 0, aggrHold 1), else keep OFF and say so.

## Feedback loops
Generalship rewards the man who pins the other to the ropes -> the pressure fighter wins more close rounds -> more pressing. Cap: only
inside genClose (a level / one-point round), never over clean punching; the style bars on both bots. One-rep trial first.

## Not allowed
No scripts/ui/ (THINKLIFE5 / EXCHFLOW2 own the screen), no turnap files (TURNAP3). No questions. Godot only via
`python ops/Tools/godot_slot.py run --who CARDS2 -- <cmd>`.

## Contract
- OWNS: proto/twohands/core/fight4_rules.mjs (the CARDS2 block + finish() round decision), fight4_check.mjs (lines),
  scripts/rules/fight4/F4Data.gd / F4Rules.gd, tests/fixtures/fight4/*.json (re-dump), ops/research/cards2/, docs/CARDS2_RESULT.md
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` bad=0; `TESTS="fight4_rules_match_test fight4_bot_match_test
  fight4_rules_edge_test fight4_screen_test" JOBS=2 sh tools/run_tests.sh` all PASS

## End
docs/CARDS2_RESULT.md (our numbers beside the chat's, the verdict, a plain paragraph for the owner). Last line `CARDS2 DONE`.
`git pull --rebase` (never --autostash), commit by pathspec, push, stop.

## Added (S596, 3 Dec evening): one more re-dump after any TUNE change
A new or changed TUNE key makes the .exe watch test's bout data read as "made with other rules" (fight4_watch_test fails; S597 saw it
after CARDS2's keys). After the fixtures re-dump, also remake them from a clean archive of HEAD:
`node proto/twohands/tools/f4_two_bots.mjs base=spawn seed=4242 save=tests/data` (tests/data/fightnet1_bout.json, fightnet1_live.json),
then `TESTS="fight4_watch_test" JOBS=1` via godot_slot, and commit them with your rules change. The public site's server
(proto/twohands/site/f4_server.mjs) reads the same rules: the S597 session redeploys it - say in your result that it needs a redeploy.

## Added (S596 main session, 21:30): your ON run's two Godot tests hung
Your gd_on run (run_tests tmp.U4lQ1sqrIn, 20:19): fight4_bot_match_test and fight4_screen_test wrote nothing for 70 minutes and their
runner was gone, so the main session ended them (owner: "free ram"). They are NOT a plain FAIL: with CARDS2 ON they hung. Find why
(a loop in F4Finish's level-round path? a test waiting on a state that never comes?) and rerun them one at a time via godot_slot with a
`timeout 900` before any ON verdict.

## Added (S596, 21:40): run the Godot tests in a CLEAN copy, never in E:/FightCamp/Lean
Main's working tree holds 5,355 uncommitted half-swapped fight pictures (S597 SHARPMEN1, assets/fight4/men, proto/twohands/img), so a
screen / bot-match test there sees mixed picture sets and can hang. Make a clean copy: `git worktree add --detach E:/FightCamp/wt/<ID>_t
HEAD`, `powershell -NoProfile -ExecutionPolicy Bypass -File ops/Tools/seed_godot_cache.ps1 -Worktree E:\FightCamp\wt\<ID>_t`, apply
your diff there, run the regression via godot_slot with `timeout 900`, then `git worktree remove --force` it. Never commit or touch
assets/fight4/men or proto/twohands/img.
