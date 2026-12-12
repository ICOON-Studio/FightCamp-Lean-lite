# TASK FIGHT2PORT2 - the new fight's bots and the run of four bouts in GDScript, matching the JavaScript pick for pick (S620)

Kind: port (pure GDScript rule modules + a JS fixture dumper + tests; no screen).
Model: the strongest coding model the seat offers. Discipline: deterministic rules port, JavaScript to GDScript 4.
Seat: Arena (cloud, the code-only mirror `ICOON-Studio/FightCamp-Lean-lite`). Work on your own `arena/` branch, open ONE PR,
never merge it. Everything you write is public.

YOU CANNOT RUN GODOT in your sandbox. You CAN run node. The JS half is proven by you with node; the GDScript half is written
line for line beside the JS and is run on our PC after you open the PR. Do not weaken, skip or delete a test to make anything
green. If something cannot be finished, say so in the result page.

## Why
FIGHT2PORT1 (your last task) is on main and matches the page: `tests/fight2_rules_match_test.gd` reads
`FIGHT2 MATCH: 104 bouts, 9297 steps, 21939 lines, 0 failures`. The .exe still cannot play the new fight: it has no opponent
(the bots) and no run (four bouts, a card and two points after each win). This task ports those two, the same way.

## What the PC run of FIGHT2PORT1 had to fix (do not repeat these)
1. A Dictionary key read with `.key` before it exists is a SCRIPT ERROR in GDScript, where the JS reads `undefined`.
   `f.t` is `{}` before a man's first turn and after the bell; `f.next`, `s.pend`, an option without `u`, a card without `off`:
   read every key that may be missing with `.get(key)` / `.get(key, default)` or `F2Fight.num(dict, key)`. Write through `dict.key = x` is fine.
2. A returned Dictionary that drops a key the JS spreads in (`{ kind: 'kick', ...o.attack() }`): five kicks came back with no
   `kind`. When the JS builds an object with a spread, write out every key the result has.
3. `s.clinch ? 4 : 2` is "any clinch", not `s.clinch == w`. `a(s, w) || b` returns `a`'s message when it is not null, else `b`:
   translate each `||` of two reasons in that order.
4. A log line must not carry a key the JS leaves undefined (JSON drops it): build the event, then add the key only when it has a value.
5. Card facts (cost, type, the fixed kind) are NOT typed by hand any more: `tools/fight2/dump_fixtures.mjs` writes
   `assets/data/fight2_cards.json` and `F2Cards.meta()` reads it. Do the same for any table this task needs (see below).

## Read first (all in the repo)
- proto/mmaduel/fight2/engine/bots.mjs  (74 lines) - `score`, `quick`, `hide`, `think`, `random`, and the four minds of a run:
  `novice = quick`, `amateur = some(35)`, `contender = some(70)`, `champion = think`.
- proto/mmaduel/fight2/engine/run.mjs   (77 lines) - the run: `newRun`, `foe`, `man`, `rung`, `offer`, `result`, `take`, `cutWhy`,
  `spend`, `perk`, `ready`, `next`, and its tables (BOUTS, PTS, PERK_AT, MAXPT, MINDECK, RANK, MIND, RANKSAYS, RANKWHY, GOOD, ARTS, NAMES).
- proto/mmaduel/fight2/engine/builds.mjs, decks.mjs, sim.mjs (`bout`), rng.mjs (`makeRng`: u32, int, float; `shuffle`).
- scripts/rules/fight2/F2Fight.gd, F2Act.gd, F2Cards*.gd - the port you wrote, as corrected. `F2Fight.clone(s)`, `options`, `act`,
  `actor`, `top`, `under`, `is_strike`, `kind_of`, `where`, `cover_cost` are there.
- scripts/rules/mmaduel/MDRng.gd - `make_rng(seed) -> Dictionary`, `int_of(r, n)`, `float_of(r)`, `next_u32`, `shuffle`: the bot's
  own generator, already bit for bit the JS one. Reuse it; if a `u32_of(r)` is missing, call `MDRng.next_u32(r)`.
- scripts/rules/mmaduel/MDBot.gd, MDRun.gd and tests/mmaduel_bots_match_test.gd, tests/mmaduel_run_match_test.gd - the OLD
  engine's bot and run ports and their tests: copy the SHAPE, not the rules.
- tools/fight2/dump_fixtures.mjs, tests/fight2_rules_match_test.gd, docs/FIGHT2PORT1_RESULT.md (its last section).
- ops/research/GDSCRIPT_TRAPS.md - read it whole before the first line of GDScript.

## Do

### 1. Fixtures (JS, you run it) - extend tools/fight2/dump_fixtures.mjs, keep what it writes today byte for byte
The 104 rule bouts already record every bot pick: each step's `o` is what `think` / `quick` / `random` chose with
`makeRng(seed * 31 + 7)`. Those files are the bot fixtures for think, quick and random: do not change them. Add:
- `tests/fixtures/fight2/minds.json`: 8 bouts for the two mixed minds - `amateur` v `contender` and `contender` v `amateur`,
  pairings box v wres, kick v bjj, wres v kick, bjj v box, plain decks, seeds 201-208 (one a bout). Same record as the others
  plus `"minds": ["amateur", "contender"]`. One bout a line, as the other files are.
- `tests/fixtures/fight2/runs.json`: 12 scripted runs (the four styles x seeds 1, 2, 3). For each: `newRun(me, seed)`, then until
  `run.done`: record `foe(run)` and `man(run)`; call `result(run, true)` (and once per run, before the first win, a
  `result(run, false)`); when `run.owe`: take a card by a fixed rule that covers every kind of move across the 12 runs
  (`{k:'card'}` first offered, `{k:'up', i:0}`, `{k:'cut', i:0}`, `{k:'skip'}`, in turn by `(seed + run.level) % 4`), spend the
  points one at a time on `STATS[(seed + n) % 5]`, pick the perk when owed, and try one move that must be refused (a card that is
  not offered; a second cut) and record the reason text. After EVERY call record `{ op, args, ret, run }` with `run` a deep
  copy of the whole run object. A `"tables"` object beside the runs holds BOUTS, PTS, PERK_AT, MAXPT, MINDECK, RANK, MIND, RANKSAYS.
- `assets/data/fight2_run.json`: the tables the GDScript needs and must never type by hand: run.mjs's constants and tables
  (BOUTS, PTS, PERK_AT, MAXPT, MINDECK, RANK, MIND, RANKSAYS, RANKWHY, GOOD, ARTS, NAMES), builds.mjs's POINTS, EXTRAS, STATS,
  BUILDS, decks.mjs's START, and the list of card ids that have a text (`TEXT`, used by `offer`).
- `node tools/fight2/dump_fixtures.mjs check` also replays minds.json and runs.json with the JS and still ends with one line
  `FIGHT2 FIXTURES: <bouts> bouts, <steps> steps, <lines> lines, 0 differences` (count the 8 new bouts in), plus a second line
  `FIGHT2 RUN FIXTURES: 12 runs, <ops> calls, 0 differences`.
- Stable output: the same command twice gives byte-identical files. Every file under 1.5 MB.

### 2. The GDScript (scripts/rules/fight2/, `extends RefCounted`, static funcs, NO FILE OVER 500 LINES, tabs)
- `F2Bots.gd`: `score(s, w) -> float`, `quick(s, rng) -> Dictionary`, `hide(s, w, rng)`, `think(s, rng, n := 14, horizon := 2)
  -> Dictionary`, `random(s, rng)`, `mind(name: String, s, rng) -> Dictionary` for novice / amateur / contender / champion /
  quick / think / random. `rng` is the Dictionary of `MDRng.make_rng`. The picked option is one of the Dictionaries `options(s)` returned.
  - Every `rng.int`, `rng.float`, `rng.u32` call happens in the same order and number as in the JS: `quick` calls `rng.float()`
    once for EVERY option in the main phase, also for options that score 0; `some(pct)` calls `rng.int(100)` first.
  - Floats: `score` and `quick` add floats. Keep the JS order of every addition and multiplication (a different order can flip a
    tie); GDScript floats are 64-bit like JS numbers. `v.lock ** 2` is `lock * lock`. `n > bs` and `b.sum > a.sum` keep the
    FIRST of equal bests (`reduce` starts from the first try).
  - `think`: `seen` keys are strings built exactly as in the JS (`x.k + c.id + (c.up ? '+' : '') + (c.off ?? '')`: `off` may be
    missing, 0, or negative; `??` keeps 0). `clone(base)` then `hide`, then for each try a clone of base and
    `makeRng(seed ^ (i * 7919))` - an unsigned 32-bit xor: `(seed ^ (i * 7919)) & 0xFFFFFFFF`. The `guard++ < 90` test
    compares the OLD value.
  - `hide` sets `s.rng = rng.u32()` and shuffles `f.pile` IN PLACE with the match stream, then deals the other man's hand again
    from `[...o.hand, ...o.pile]` (hand first) unless `f.reading`.
  - `F2Fight.clone(s)` must give a state whose cards are NEW Dictionaries (a deep copy): check it does (`duplicate(true)`), and
    that `log` is emptied in the copy only.
- `F2Run.gd`: the run, every exported function of run.mjs under the same name in snake_case, the run a plain Dictionary with
  the same keys; reason texts identical. It reads its tables from `assets/data/fight2_run.json` (a lazily loaded static var,
  the pattern of `F2Cards.meta()`); no table typed by hand. `mix(r, list)` is the JS shuffle with the bot generator: port it
  exactly (read it in run.mjs).
- `F2Builds.gd` (small): `deck_of(art)`, `fighter(art)` and the build tables, from the same json.

### 3. Tests (GDScript; they print what failed; each ends with the exact line given)
- `tests/fight2_bots_match_test.gd`: replays fixture bouts but lets the GDScript bot choose: for every step, call the bot of
  that side with one generator `MDRng.make_rng(seed * 31 + 7)` shared by both sides (as sim.mjs does), compare its pick with the
  recorded `o` (`k` and `u`), then `act`. Stop a bout at its first difference and print the bout, the step, both picks and the
  options. `think` in GDScript is slow: play every `quick` / `random` step, and for `think` bouts stop after the first 60
  decisions of each bout (say so in the population line). Population line first, then
  `FIGHT2 BOTS: <bouts> bouts, <picks> picks, <failures> failures`; exit code 0 only at 0 failures. An argument
  `only=<text>` after `--` limits it to fixture files whose name contains the text (see fight2_rules_match_test.gd).
- `tests/fight2_run_match_test.gd`: replays runs.json call by call, compares each return value and the whole run Dictionary
  after each call (numbers by value). `FIGHT2 RUN: 12 runs, <calls> calls, <failures> failures`.
- Do NOT edit tools/run_tests.sh (a gate file): we add the test names when we collect.

## Not allowed
- No edit under proto/mmaduel/fight2/, scripts/rules/mmaduel/, scripts/rules/fight4/, scripts/ui/, the old engine, or any existing test.
- Inside scripts/rules/fight2/ you may ADD files; change F2Fight.gd / F2Act.gd / F2Cards*.gd only if a bot needs a helper that is
  missing, and say which lines in the result (F2Fight.gd is at 500 lines: add nothing to it; put new helpers in the new files).
- No screen. Never delete or gut a test. Never `git add -A`. No binary files. Nothing that opens a window.

## Contract
- OWNS: scripts/rules/fight2/F2Bots.gd, scripts/rules/fight2/F2Run.gd, scripts/rules/fight2/F2Builds.gd,
  tests/fight2_bots_match_test.gd, tests/fight2_run_match_test.gd, tests/fixtures/fight2/minds.json,
  tests/fixtures/fight2/runs.json, assets/data/fight2_run.json, tools/fight2/dump_fixtures.mjs, docs/FIGHT2PORT2_RESULT.md
- RED_TEST: tests/fight2_bots_match_test.gd (does not exist on main)
- REGRESSION: tests/fight2_rules_match_test.gd, tests/fight2_rules_test.gd, tests/file_limits_test.gd
- VISUAL: none
Also unchanged, run by you with node before the PR: `node proto/mmaduel/fight2/engine/check_cards.mjs`,
`node proto/mmaduel/fight2/engine/check_flow.mjs`, `node proto/mmaduel/fight2/engine/runlab.mjs check` (all PASS), and
`git diff --stat` shows the 13 existing fixture files and assets/data/fight2_rules.json, fight2_cards.json unchanged.

## Result
`docs/FIGHT2PORT2_RESULT.md`: the modules with line counts; the API; the fixture numbers; every JS / GDScript difference you
handled; where you are least sure (name the functions), so the PC run starts there. RESULT lines:
- `RESULT: dump_fixtures.mjs check -> <both exact lines>`
- `RESULT: tests/fight2_bots_match_test.gd -> NOT RUN (no Godot in the sandbox)`
- `RESULT: tests/fight2_run_match_test.gd -> NOT RUN (no Godot in the sandbox)`
Last line of the page `FIGHT2PORT2 DONE`.

## Prior research
FIGHT2PORT1 (docs/FIGHT2PORT1_RESULT.md, "Collected on the PC": what the PC run fixed), MMAPORT1 / MMAPORT3 (the old engine's
bots and run ports: docs/MMAPORT1_RESULT.md), GDSCRIPT_TRAPS, FIGHT_REDESIGN_SCOPE_S617 (why this fight), docs/fight2/RUN_S618.md (the run).

## What would a human do?
Port the opponent that was measured, not a new one: the same picks from the same seeds, proven on recorded bouts, before a
screen lets a player meet him.

## Prefab check
None: our own engine. MDRng.gd and the shape of the old bot / run match tests are reused from the repo.
