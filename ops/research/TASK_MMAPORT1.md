# TASK MMAPORT1 - the MMA Duel v1.2 rules in GDScript, matching the JavaScript engine fight for fight (S606)

Kind: port (pure GDScript rule modules + a JS fixture dumper + tests; no screen). Model: Opus 5.5, high.
Discipline: deterministic rules port, GDScript. Seat: console worker (PC). Read `ops/research/WORKER_S566.md` and
`ops/research/GDSCRIPT_TRAPS.md` first.

Work in a NEW worktree `E:/FightCamp/wt/mmaport1` on branch `mmaport1`, cut from origin/main:
`git worktree add E:/FightCamp/wt/mmaport1 -b mmaport1 origin/main`. Seed it before any Godot run:
`powershell -NoProfile -ExecutionPolicy Bypass -File E:\FightCamp\Lean\ops\Tools\seed_godot_cache.ps1 -Worktree E:\FightCamp\wt\mmaport1`.

Every Godot run goes through the slot:
`python E:/FightCamp/Lean/ops/Tools/godot_slot.py run --who MMAPORT1 -- <godot> --headless --audio-driver Dummy --path . --script res://tests/<t>.gd`
- Headless only. Never `_console.exe`.
- Run the watchdog before every batch (`powershell -NoProfile -ExecutionPolicy Bypass -File E:\FightCamp\Lean\ops\Tools\pc_watchdog.ps1 -Once`;
  RED = wait 5 min).
- MMACORE4 (node) runs beside you. Use at most 2 node processes.

## Why
The owner chose MMA Duel as the game's fight core (Q-S294-432 "Yes, MMA Duel core", then "Yes, start both"). The game is a Godot
.exe. Its rules must play exactly the fights our JS engine measured, otherwise every balance number is about a different game.
Fight4 already does this (tests/fight4_rules_match_test.gd: the GDScript replays fixtures dumped from the JS and compares every
log line). Copy that pattern, not its rules.

## Do
1. Port proto/mmaduel/engine/v12/ to pure GDScript modules in `scripts/rules/mmaduel/`:
   - rng (mulberry32 bit-exact: 64-bit ints masked to 32, an imul helper);
   - the content loader with the patch-2 field contract;
   - state, odds, resolve, turn, and the judges / scorecard.
   Rules:
   - Prefix every file MD (MDRng.gd, MDContent.gd, MDState.gd, MDOdds.gd, MDResolve.gd, MDTurn.gd, MDJudges.gd, MDRules.gd).
   - No file over 500 lines. RefCounted / static funcs, no nodes, no autoload.
   - Take the ruleset as a TUNE Dictionary. The v12 default is every arm flag off. ALL3_SPEC is narrow + draw2 + hp67 + subfix +
     stakesSpecOnly, with the JS flag names kept as the keys (MMACORE4 will add keys in proto/mmaduel/engine/rules_v13.json; the
     loader must accept unknown keys and default them).
2. Content as game data: copy content_v12.json to `assets/data/mmaduel_content_v12.json`. That path is in the export filter
   `assets/data/*.json`; check it lands in the .pck. MDContent loads it with FileAccess.
3. Entry API (`MDRules.gd`), the functions the GAME will call:
   - `new_bout(tune, deck_a, deck_b, seed) -> Dictionary`
   - `legal_plans(st, who)`, `commit(st, who, plan)`, `read(st, who, slot)`, `react(st, who, card_or_null)`, `step(st)`
   - `log(st)` and `result(st)`
   No bots (MMAPORT2), no screen.
4. Fixtures: write `proto/mmaduel/engine/dump/dump_fixtures.mjs`.
   - It plays seeded JS bouts with the v12 bots (LOOKAHEAD / GREEDY / RANDOM mixed) through v12/turn.mjs `recording()`.
   - It writes `tests/fixtures/mmaduel/<set>.json`: TUNE, decks, seed, every recorded decision in order, the full event log and
     the end block.
   - Sets: `v12` and `all3_spec`, all 16 pairings, 8 bouts each = 256 bouts. Keep each file under 2 MB; split by pairing if needed.
5. Tests:
   - `tests/mmaduel_rules_match_test.gd` replays every fixture bout's decisions in GDScript and compares every log line field
     for field, plus the end block. It prints `MMADUEL MATCH: <bouts> bouts, <lines> lines, <failures> failures`.
   - `tests/mmaduel_rules_test.gd`: unit checks of rng (the first 10 u32 of seed 1 equal the JS), the content contract, one
     knockdown, one submission at 3, the referee stand-up, a Read + specialist sure block, a Read + Basic Cover ordinary contest.
   - Add both names to the TESTS list in tools/run_tests.sh.

## Feedback loops
None in the rules: this is a port. The one loop is the fixture itself. If MMACORE4 changes v12's default behaviour, the fixtures
go stale. Its brief forbids that. Before your last commit, re-dump once and diff the fixtures; if they differ, say so in the
result and do not hand-edit them.

## Not allowed
- No edit to scripts/rules/fight4/, scripts/ui/, any existing test, or proto/mmaduel/engine/ outside dump/ (MMACORE4 owns the
  rest).
- No screen work. Never `git add -A`. No questions in the tab. Nothing opens on the owner's monitors.

## Contract
- OWNS: scripts/rules/mmaduel/, assets/data/mmaduel_content_v12.json, tests/mmaduel_rules_match_test.gd,
  tests/mmaduel_rules_test.gd, tests/fixtures/mmaduel/, proto/mmaduel/engine/dump/, the TESTS line of tools/run_tests.sh,
  docs/MMAPORT1_RESULT.md
- RED_TEST: tests/mmaduel_rules_match_test.gd (does not exist on main)
- REGRESSION, unchanged: tests/fight4_rules_match_test.gd PASS, tests/file_limits_test.gd PASS (500-line rule),
  node proto/mmaduel/engine/check_v12.mjs 33/33
- VISUAL: none

## Result
`docs/MMAPORT1_RESULT.md`:
- the module list with line counts;
- the API;
- the match numbers per set;
- every place JS and GDScript differ that you had to handle (int / float, sort stability, dictionary order, string compare);
- the export check (the JSON is in the .pck).
RESULT lines:
- `RESULT: tests/mmaduel_rules_match_test.gd -> <exact MMADUEL MATCH line>`
- `RESULT: tests/mmaduel_rules_test.gd -> <pass line>`
- `RESULT: tests/fight4_rules_match_test.gd -> <pass line>`
Commit by explicit paths on `mmaport1`, push, last line `MMAPORT1 DONE`.

## Prior research
GODOTFIGHT1A (the fight4 JS -> GDScript port and its match test), MMACORE3_RESULT (the v12 engine, files and flags),
GDSCRIPT_TRAPS.

## What would a human do?
Port the measured engine line for line and prove it with recorded fights, before building any screen on it.

## Prefab check
None: our own engine. No GDScript card-battler rules library fits these rules.
