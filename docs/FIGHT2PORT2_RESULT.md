# FIGHT2PORT2 result — bots and four-bout run

Branch: `arena/4971b36f-fightcamp-lean-lite` (branched from `main` at `1ffdc9cc`).

## Result

`F2Bots.gd` ports `score`, `quick`, `hide`, `think`, `random`, and the run minds `novice`, `amateur`, `contender`, `champion`; `mind` also accepts the `quick`, `think`, and `random` names. `F2Run.gd` ports the run state and its exported functions under snake_case names. `F2Builds.gd` ports `deck_of` and `fighter`. All three modules are `RefCounted`, use static functions, and stay under the 500-line limit.

`F2Run` and `F2Builds` lazily load `assets/data/fight2_run.json`, including the run/build/deck tables and card ids with text. The recursive loader converts integral JSON floats to integers, as required for GDScript's typed integer operations. `run.mjs` keeps `ARTS` and `NAMES` private; the fixture dumper records their values in the data file in source order. `F2Run.mix` uses `MDRng.int_of` for the same descending Fisher–Yates shuffle as JavaScript.

The bot port uses `MDRng` for its independent generator, preserving the JavaScript call order: quick main-phase options each consume one float, answer/pick branches consume integers only when their JS short-circuit conditions do, mixed minds draw their probability first, and each think try uses the masked 32-bit XOR seed. Score arithmetic keeps the JS term order and tied choices keep the first best. Hidden-card shuffling keeps the other hand before the pile and uses `F2Fight.shuffle` on the match-state stream. Missing optional keys are read with `.get`; nullable fields retain their JavaScript `null` behavior. No existing `F2Fight.gd`, `F2Act.gd`, or `F2Cards*.gd` helpers needed changes.

The bot match test replays all 112 fixture bouts, compares each GDScript pick (`k` and `u`) to the recorded JavaScript pick, and caps a bout with a thinking bot at its first 60 decisions. The run test replays every scripted call and compares both the return and the complete run state; it also checks `deck_of` and default `fighter` against the JSON tables.

## Files and line counts

| File | Lines | Purpose |
| --- | ---: | --- |
| `scripts/rules/fight2/F2Bots.gd` | 278 | Bot scoring, quick choice, hidden-card simulation, think search, random and run minds |
| `scripts/rules/fight2/F2Run.gd` | 259 | Run tables, opponent/player snapshots, rewards and run progression |
| `scripts/rules/fight2/F2Builds.gd` | 66 | Starting decks and fighter builds |
| `tests/fight2_bots_match_test.gd` | 242 | Fixture bot-pick replay, optional `only=<text>` filter |
| `tests/fight2_run_match_test.gd` | 184 | Call-by-call run replay and build/deck checks |
| `tools/fight2/dump_fixtures.mjs` | 264 | Existing bout fixture generator plus minds/runs and run table generation/check |
| `assets/data/fight2_run.json` | 295 | JSON run/build/deck tables and text-bearing card ids |
| `tests/fixtures/fight2/minds.json` | 10 | Eight mixed-mind bouts, compact one-bout-per-line JSON |
| `tests/fixtures/fight2/runs.json` | 14 | Twelve scripted runs, compact one-run-per-line JSON |

## Fixture and validation results

The minds fixture has 8 bouts, amateur-v-contender and contender-v-amateur across the specified four plain-deck pairings and seeds 201–208. The run fixture has 12 runs (four styles × seeds 1, 2, 3) and 456 recorded calls, including losses, all four deck move kinds, refused moves, point spends and perks. Both generated files are under 1.5 MB. Re-running the dumper produced byte-identical hashes for all generated fixtures and data files. The 13 pre-existing bout/rules fixtures and `assets/data/fight2_rules.json` / `assets/data/fight2_cards.json` are unchanged.

RESULT: dump_fixtures.mjs check ->
FIGHT2 FIXTURES: 112 bouts, 10190 steps, 24000 lines, 0 differences
FIGHT2 RUN FIXTURES: 12 runs, 456 calls, 0 differences

RESULT: tests/fight2_bots_match_test.gd -> NOT RUN (no Godot in the sandbox)
RESULT: tests/fight2_run_match_test.gd -> NOT RUN (no Godot in the sandbox)

Node validation:

- `node proto/mmaduel/fight2/engine/check_cards.mjs` — `PASS: 553 checks, 61 cards`
- `node proto/mmaduel/fight2/engine/check_flow.mjs` — `PASS: 1200 bouts, 102132 moves, 43 kinds of line, 59960 price reasons add up`
- `node proto/mmaduel/fight2/engine/runlab.mjs check` — `PASS: 672 checks of the run`
- `gdparse` on all five authored GDScript files — passed; `gdformat --check` — 5 files unchanged.

## Differences handled and PC follow-up

- JavaScript's independent `makeRng` methods map to `MDRng.make_rng`, `int_of`, `float_of`, and `next_u32`; the match stream used by `hide` remains the fight state's `rng` via `F2Fight.shuffle`.
- The JSON tables are runtime-loaded instead of copied into GDScript. `RANKWHY`, `GOOD`, `ARTS`, and `NAMES` are present in the shared data file even where the current rule functions only need some of them.
- JavaScript object/array spread and `map` operations are represented by explicit Dictionaries, `duplicate`, and array appends so generated fighters and run snapshots include every expected key.
- The GDScript tests were syntax-parsed and formatted, not executed. The PC run should start with `F2Bots.quick` / `F2Bots.think` (RNG ordering, especially answer branches and hidden-card shuffles), then `F2Run.new_run`, `offer`, and the call-by-call replay. Godot runtime type checking and pick-for-pick parity remain unverified in this sandbox.

FIGHT2PORT2 DONE

## Collected on the PC (S620, 13 Dec)
Run in Godot 4.7.2 as it came, no correction needed:
- `RESULT: tests/fight2_run_match_test.gd -> FIGHT2 RUN: 12 runs, 456 calls, 0 failures`
- `RESULT: tests/fight2_bots_match_test.gd -> FIGHT2 BOTS: 112 bouts, 7139 picks, 0 failures` (about 9 minutes; `-- only=<text>` for one file)
The same day the Heavy Hips rule (TEST 3.4) was added to the page's engine and ported; the fixtures were dumped again and all four
fight2 tests pass on them. Both tests are in tools/run_tests.sh.
