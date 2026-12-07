# TASK MMAPORT2 - the MMA Duel bots in GDScript + the tuned ruleset loaded as data, bot for bot with the JS (S606)

Kind: port (pure GDScript modules + JS fixture dumper + tests; no screen). Model: Opus 5.5, high.
Discipline: deterministic port, GDScript, game AI. Seat: console worker (PC). Read `ops/research/WORKER_S566.md`,
`ops/research/GDSCRIPT_TRAPS.md` and `docs/MMAPORT1_RESULT.md` (whole: the JS / GDScript differences it already solved) first.

Work in a NEW worktree `E:/FightCamp/wt/mmaport2` on branch `mmaport2`, cut from origin/main (MMAPORT1 and MMACORE4 merged).
Seed it before any Godot run (`seed_godot_cache.ps1 -Worktree E:\FightCamp\wt\mmaport2`). Every Godot run through
`python E:/FightCamp/Lean/ops/Tools/godot_slot.py run --who MMAPORT2 -- <godot> --headless --audio-driver Dummy --path . --script res://tests/<t>.gd`.
Headless only, never `_console.exe`; the watchdog before every batch (RED = wait 5 min); at most 2 node processes. Never run a
whole-project `--export-pack` in the worktree (MMAPORT1: a 25-minute re-import, 3.9 GB, E: went AMBER) - use MMAPORT1's throwaway
pack-check project in E:/FightCamp/wt_tmp/MMAPORT1/packcheck pattern.

## Why
The owner chose MMA Duel as the fight core (Q-S294-432). MMAPORT1 put its rules in GDScript (scripts/rules/mmaduel/, 256 bouts,
0 failures). The game needs an opponent that plays like the bots MMACORE3/4 measured, and the ruleset MMACORE4 tuned, or the
player meets a different fight than the one the balance numbers describe.

## Do
1. Port to `scripts/rules/mmaduel/` (MD prefix, < 500 lines each, RefCounted / static, no nodes):
   - proto/mmaduel/engine/v12/sim.mjs (determinize, fastCommit, simulate, evaluate, quickEV, planEV; enumeratePlans is already
     MDTurn's - reuse it), view.mjs (publicStrip, readCard, knownOut: what a seat may see), bots.mjs (makeDefender, makeLookahead,
     makeGreedy, makeRandom, tellDefender; the bot sees only what view.mjs gives it - information parity).
   - Entry: `MDBot.new(kind, seed, opts)` with `kind` in LOOKAHEAD / GREEDY / RANDOM / DEFENDER and
     `answer(st, pending) -> the argument MDRules expects` for each question kind (commit / read / react / discard).
     The game's opponent is `MDBot.new("LOOKAHEAD", seed, {})`.
   - determinize's canonical deck sort: JS sort on strings / numbers -> say how you matched it (stable, code-unit compare).
2. The tuned ruleset as game data: copy MMACORE4's proto/mmaduel/engine/rules_v13.json to `assets/data/mmaduel_rules_v13.json`
   (and content_v13.json to `assets/data/mmaduel_content_v13.json` if MMACORE4 made one). `MDContent.load_tune(path)` reads it;
   `new_bout` takes it as TUNE. Every key MMACORE4 added that MDRules does not implement yet: implement it (port the flag-gated
   branches from v12/*.mjs line for line) - list them.
3. Fixtures: `proto/mmaduel/engine/dump/dump_bots.mjs` plays seeded JS bot-v-bot bouts with no outside decisions and writes
   `tests/fixtures/mmaduel/bots_<set>.json` (TUNE, decks, seeds, bot kinds, the full log, the end block). Sets: `v12`,
   `v13` (the final MMACORE4 ruleset), 16 pairings x 4 bouts, LOOKAHEAD / GREEDY / RANDOM / DEFENDER mixed. Also re-dump MMAPORT1's
   rule fixtures with a `v13` set (rules only, as MMAPORT1 did) - the v12 / all3_spec files must stay byte-identical.
4. Tests:
   - `tests/mmaduel_bots_match_test.gd`: plays every fixture bout bot v bot in GDScript from the seed alone and compares every log
     line and the end block. Prints `MMADUEL BOTS MATCH: <bouts> bouts, <lines> lines, <failures> failures`.
   - `tests/mmaduel_rules_match_test.gd` gains the v13 set (its print line keeps its form).
   - A time bound: one LOOKAHEAD commit decision on this PC, median and max over the fixture bouts, printed. If the max is over
     1.5 s, report it and propose the cheapest cut (k1 / k2 / top) with its win rate v the JS default from 200 JS bouts.
   - Add the new test to the TESTS list in tools/run_tests.sh.

## Feedback loops
None in the rules. The fixture loop: if a later MMACORE round changes v13, the v13 fixtures go stale - re-dump and diff before the
last commit; never hand-edit a fixture.

## Not allowed
No edit to scripts/rules/fight4/, scripts/ui/, any existing test except mmaduel_rules_match_test.gd, proto/mmaduel/engine/
outside dump/. No screen work. Never `git add -A`. No questions in the tab. Nothing opens on the owner's monitors.

## Contract
- OWNS: scripts/rules/mmaduel/ (new MDBot* / MDSim* / MDView files + the v13 branches in existing MD files),
  assets/data/mmaduel_rules_v13.json, assets/data/mmaduel_content_v13.json, tests/mmaduel_bots_match_test.gd,
  tests/mmaduel_rules_match_test.gd, tests/fixtures/mmaduel/, proto/mmaduel/engine/dump/, tools/run_tests.sh (the TESTS line only),
  docs/MMAPORT2_RESULT.md
- RED_TEST: tests/mmaduel_bots_match_test.gd (does not exist on main)
- REGRESSION: mmaduel_rules_match_test (v12 + all3_spec 0 failures), mmaduel_rules_test, fight4_rules_match_test,
  file_limits_test PASS; node proto/mmaduel/engine/check_v12.mjs 33/33 and check_v13.mjs unchanged
- VISUAL: none

## Result
`docs/MMAPORT2_RESULT.md`: module list with line counts, the bot API, the match numbers per set, the v13 keys implemented,
the LOOKAHEAD timing, every JS / GDScript difference handled, the pack check. RESULT lines:
- `RESULT: tests/mmaduel_bots_match_test.gd -> <exact MMADUEL BOTS MATCH line>`
- `RESULT: tests/mmaduel_rules_match_test.gd -> <exact MMADUEL MATCH line>`
- `RESULT: LOOKAHEAD commit -> median <ms> ms, max <ms> ms`
Commit by explicit paths on `mmaport2`, push, last line `MMAPORT2 DONE`.

## Prior research
MMAPORT1_RESULT (the port pattern and its traps), MMACORE3_RESULT and MMACORE4_RESULT (bots, flags, the final ruleset),
GODOTFIGHT1A (fight4's bot port), GDSCRIPT_TRAPS.

## What would a human do?
Port the measured opponent line for line and prove it with recorded bot fights, before the screen puts a player in front of it.

## Prefab check
None: our own bots.
