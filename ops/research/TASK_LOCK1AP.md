# LOCK1AP - port LOCK1A's three passing switches into the game, both homes (S600)

Kind: rules port (no new design). Model: claude-opus-5-5. Discipline: gameplay programmer, rules kept identical in two languages.
Read first, whole: `docs/LOCK1A_RESULT.md` (the probe that passed, its "Switches to turn ON" and "Port check" sections) and
`ops/research/TASK_LOCK1A.md`. The patch to start from: `docs/lock1a/scratch.patch` (made against 1c214d2c7; check it applies).

## Do
1. JS home: apply the patch to proto/twohands/core/fight4_rules.mjs and fight4_bots.mjs. Turn ON exactly: `clinch2 60`,
   `clinchUp 25` (new), `BOT.reserve 6` (new, bot only). Keep at 0 and in the code: clinchRise, gasOne, critCap, critCapBW. Drop the
   probe's LOCK lead-filter hook and planCost unless a kept switch needs them.
2. The page shows the lower hold % on the Clinch option when clinchUp applies (as every number is shown): check fight4.html's
   answer row reads the % from the rules' odds, not a copy; fix only if it shows the old number.
3. .exe home: the same rules in scripts/rules/fight4 (F4Core / F4Pure / F4Rules / F4Clinch and the bot), kept 0-diff:
   re-dump the fixtures the match tests read and run them. Every script stays under 500 lines.
4. Re-run the probe's combined row on the PORTED JS (not the scratch copy): `node proto/twohands/tools/lock1a/lock1a_probe.mjs`
   with the D2 row, 2 seeds at least: the budgeted clinch <= 45 v the house bot, the bot gassed share, the thinking premium
   must match LOCK1A's table within noise. Output to a file, wait on its done line.
5. tests/data/fightnet1_*.json are "made with other rules" once a TUNE key is added: remake them (f4_two_bots base=spawn
   seed=4242 save=tests/data) and run fight4_watch_test.
6. One version.js line, the next number after the top entry, in plain words (what a player will notice: the second hold of a
   round works less often; a hold against an Uppercut or a Left Body Hook mostly fails; the house fighter keeps breath back).

## OWNED FILES
proto/twohands/core/fight4_rules.mjs, proto/twohands/core/fight4_bots.mjs, proto/twohands/core/fight4_check.mjs,
proto/twohands/version.js (one line), scripts/rules/fight4/ (the rule and bot scripts the port touches),
tests/fixtures/fight4/ (re-dumped), tests/data/fightnet1_*.json (remade), tests/fight4_rules_match_test.gd only if a new key
needs a case, docs/LOCK1AP_RESULT.md. Worktree: the existing seeded E:/FightCamp/wt/match32 (not a new one), branch `lock1ap`
off origin/main. NOT yours: anything in scripts/ui (CARDFACE6B is editing the fight screen), proto/twohands/fight4.html beyond
step 2, any other rule or number.

## Test command
node proto/twohands/core/fight4_check.mjs; then
TESTS="fight4_rules_match_test fight4_watch_test fight4_screen_test file_limits_test" JOBS=2 sh tools/run_tests.sh

## Contract
- OWNS: the files above
- RED_TEST: tests/fight4_rules_match_test.gd (red once the JS is ported and the .exe is not; green after)
- REGRESSION: tests/fight4_watch_test.gd, tests/fight4_screen_test.gd, proto/twohands/core/fight4_check.mjs
- VISUAL: none (numbers; the Clinch option's % is read off the page in one still if step 2 changed anything)

## Prior research
`python ops/Tools/prior_research.py clinch lock fight4`: docs/LOCK1A_RESULT.md (this port's source), ops/research/cup598/r1
(three players named the same three faults), docs/FIGHT4FIX1_RESULT.md (how the last rules change was ported to both homes).

## What would a human do?
Port the numbers exactly as probed, prove the two homes agree with the match test, and re-measure once on the real files.

## Prefab check
None needed: the switches exist in the patch.

## Feedback loops
- clinch2 / clinchUp lower the hold %: a failed hold lets the lead's punches through -> more damage early. LOCK1A measured early
  endings 29.2 (bar held); re-check it in step 4. Cap: the % floors are in the patch; holdWarn 3 stays.
- BOT.reserve keeps the house fighter's stamina back -> fewer gassed exchanges -> it throws less late. Cap: reserve 6 only.
- One-rep trial first: one seed, 60 bouts of the D2 row on the ported JS, before the full step 4.

## PC rules
Godot only through `python ops/Tools/godot_slot.py run --who LOCK1AP -- ...`, headless, `--audio-driver Dummy`; the watchdog
before each heavy job; nothing opens on the monitors. node probes: 2 processes at most.

## Acceptance
Both homes ported, the match test green, the re-measured row in the result page with RESULT lines for every test, commits by
pathspec, branch lock1ap pushed, NOT merged. End with LOCK1AP DONE or LOCK1AP FAILED: bar.
