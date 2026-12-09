# TASK KD20 - TEST 2.0 = LIVE 1.9 + knockdowns worth more, measured, on the page and in the game (S609)

Kind: rules probe + build (node engine, then page + game). Model: Opus 5.5, high. Discipline: card-game balance, rules port.
Seat: console worker on the PC, own worktree.

## Why (the owner, S609)
"Yes, make TEST 2.0" - to the offer: put "knockdowns worth more" (his Q-440 pick, built by COMEBACK2 as TEST 1.6kd on the old 1.6
rules) on top of LIVE 1.9 as a new TEST 2.0. 1.6kd = 1.6 + engine/kd_test.json (B+R+M: the downed man gets up with 2 less breath,
2 strip places next turn, +1 on every head hit until the bell, loses a Read; the scorer +2 Momentum and a Read).

## Read first
docs/COMEBACK2_RESULT.md (the arms, the gates, how kd sets are built: loader.mjs KD_KEYS / applyTestSet / isKdSet / rulesFile, the
game's MDContent KD_TEST_FILE), docs/CAGE1_RESULT.md (1.9 = 1.8 + cageBite), docs/DEADTURN2_RESULT.md (the harness and the 10 gates).

## Do
1. Measure on the instrument (DEADTURN2 / CAGE1 harness, 4,800 bouts LOOKAHEAD v LOOKAHEAD, seat swaps, the 10 gates with the
   fixed-plan grid, Read premium, fighters, finishes split, the four-way turn split, cage numbers): LIVE 1.9 (control) v 1.9 + the
   kd_test keys. Report what COMEBACK2 reported (KD / bout, first-KD wins, trailer-KD wins, robbed) and the knockdown numbers his
   designer asked for (second knockdowns, upsets when ahead, by round and matchup, what the downed man can still do after he rises).
   One-rep trial first. If a gate fails, try the lighter COMEBACK2 variant (B+R) and say which passed.
2. The set that passes becomes TEST 2.0 on the page and in the game: a RULESETS row FIRST among the TEST rows of
   proto/mmaduel/web/loader.mjs (so the board's TRY button follows), id 'v19kd' (isKdSet / rulesFile / MDContent RULESETS widened
   to it) with a `label: '2.0'` field, and the board reads that label: ops/Tools/opsboard/server.py web_versions "test" uses the
   row's label when present ("TEST 2.0"), else the id. The pick screen / settings show "TEST 2.0". Retire TEST 1.6kd from the list
   (its OLD base) once 2.0 is in. The game: MDContent RULESETS "v19kd", the screen shows TEST 2.0, data copies + data_sync.
3. Version bump + one plain changelog line; PCText regenerated (node proto/mmaduel/engine/dump/gen_pc_text.mjs). LIVE stays 1.9.

## Feedback loops
A knockdown -> the downed man weaker -> another knockdown -> TKO: capped by kdTkoRound / kdTkoBout and the bell; measure the
second-knockdown rate and max knockdowns a bout (COMEBACK2 K8: nobody down more than 6). The scorer +Momentum -> power cards ->
more knockdowns: capped by Momentum 3. One-rep trial (50 bouts Boxer v Kickboxer) before the full run.

## VISUAL GATE
Page and game 1920x1080, opened with the file tool (nothing on his monitors; game on the hidden desktop): the pick screen with
TEST 2.0, a knockdown banner on 2.0. No glow, nothing near the fighters, nothing cut.

## Not allowed
LIVE unchanged; rules_v14..v19 / content files unchanged; no stat / damage / health / judge change. Never git add -A, reset --hard,
checkout ., clean or a bare stash. Godot headless (--audio-driver Dummy, plain win64 exe), jobs through godot_slot.py, the watchdog first.

## Work
`git fetch --no-write-fetch-head origin`, `git worktree add E:/FightCamp/wt/kd20 -b kd20 origin/main`, seed it
(`powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\seed_godot_cache.ps1 -Worktree E:\FightCamp\wt\kd20`), and run a
headless --import before any screen test or still (memory: a fresh worktree skips textures until imported). Commit on kd20 after each
step and push; do not merge to main.

## Contract
- OWNS: proto/mmaduel/engine/kd20/, proto/mmaduel/engine/check_kd20.mjs, proto/mmaduel/web/loader.mjs, proto/mmaduel/web/version.mjs,
  proto/mmaduel/web/menu.mjs (the label only), scripts/rules/mmaduel/MDContent.gd, scripts/ui/mmaduel/PCText.gd, ops/Tools/opsboard/server.py
  (web_versions "test" label), tests/mmaduel_data_sync_test.gd, tests/mmaduel_screen_test.gd (+ a helper check), docs/KD20_RESULT.md, docs/kd20/
- RED_TEST: proto/mmaduel/engine/check_kd20.mjs (v19kd = v19 + the kd keys only; gates in range; red on main: no v19kd)
- REGRESSION: check_web (+ WEB_RULES=v16), check_cage1, check_deadturn2, check_comeback2, mmaduel_rules_match_test, mmaduel_screen_test,
  mmaduel_data_sync_test, golden_path_test
- VISUAL: docs/kd20/*_web.png, docs/kd20/*_godot.png (opened)

Every result line `RESULT: <check> -> <exact pass line>`. A plain one-paragraph answer for the owner at the top. Last line `KD20 DONE`.

## Prior research
docs/COMEBACK2_RESULT.md, COMEBACK1 (the puncher's chance, safe but rare), docs/S608_RECONCILIATION_AND_NEXT_WORK.md section 7.

## What would a human do?
Re-measure a rule on the current rules before shipping it - the cage and the off-range price change how often men get dropped.

## Prefab check
None.
