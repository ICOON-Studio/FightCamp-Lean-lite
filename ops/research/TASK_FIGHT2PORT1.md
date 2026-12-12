# TASK FIGHT2PORT1 - the new card fight's rules in GDScript, matching the JavaScript engine move for move (S619)

Kind: port (pure GDScript rule modules + a JS fixture dumper + tests; no screen, no bots, no run).
Model: the strongest coding model the seat offers. Discipline: deterministic rules port, JavaScript to GDScript 4.
Seat: Arena (cloud, the code-only mirror `ICOON-Studio/FightCamp-Lean-lite`). Work on your own `arena/` branch, open ONE PR,
never merge it. Everything you write is public.

YOU CANNOT RUN GODOT in your sandbox (it does not install there). You CAN run node. So: the JS half is proven by you with node;
the GDScript half is written with great care, line for line beside the JS, and is run on our PC after you open the PR. Do not
weaken, skip or delete a test to make anything green. If something cannot be finished, say so in the result page.

## Why
The owner played the new fight on a web page (proto/mmaduel/fight2) and said "it feels good". The game is a Godot .exe; it still
plays the old fight. The .exe must play exactly the bouts the JS engine measured, or every balance number is about another game.
The old engine was ported the same way (scripts/rules/mmaduel/, tests/mmaduel_rules_match_test.gd, proto/mmaduel/engine/dump/):
copy that pattern, not its rules.

## Read first (all in the repo)
- proto/mmaduel/fight2/engine/fight.mjs  - the flow of a bout: `newFight`, `options(s)`, `act(s, o)`, the numbers `R`.
- proto/mmaduel/fight2/engine/cards.mjs  - what each of the 61 cards does (objects with functions: can, price, kind, attack, use,
  stops, soft, clean, land, onStop, and flags: type, art, cost, upCost, once, sure, always).
- proto/mmaduel/fight2/engine/rng.mjs    - mulberry32; scripts/rules/mmaduel/MDRng.gd is already this file bit for bit: reuse it
  (`const MDRng = preload("res://scripts/rules/mmaduel/MDRng.gd")`), do not copy it.
- proto/mmaduel/fight2/engine/decks.mjs, builds.mjs, sim.mjs, bots.mjs (the dumper uses them; they are NOT ported here).
- proto/mmaduel/fight2/engine/check_cards.mjs - 550 one-card checks; a good map of what every card must do.
- ops/research/GDSCRIPT_TRAPS.md - read it whole before the first line of GDScript.

## Do

### 1. The fixture dumper (JS, you run it)
`tools/fight2/dump_fixtures.mjs` (it imports the engine by relative path, `../../proto/mmaduel/fight2/engine/fight.mjs`):
- Plays seeded bouts with `bout()`-like code of its own (do not edit sim.mjs): `newFight`, then until `s.over`: read
  `options(s)`, let the bot pick, `act(s, o)`.
- Population (name it in the file's header and in the test's output): the 12 ordered pairings of the four DIFFERENT styles
  (box, kick, wres, bjj; never a style against itself) x two builds (the plain starting decks, and the level 4 test fighters of
  builds.mjs) x 4 seeds = 96 bouts. Bots: seeds 1-2 `think` v `think`, seed 3 `think` v `quick`, seed 4 `quick` v `random`
  (random reaches odd corners). Add 8 more bouts with rule overrides so the `rules` argument is covered:
  `{"underHit":1}`, `{"deadStep":1}`, `{"fresh":0}`, `{"slowStart":0}` x 2 pairings each.
- For every bout it records: `A`, `B` (name, art, deck, attrs, perks exactly as given to newFight), `seed`, `rules`, the state's
  `first`, and `steps`: for every decision, in order: `{ who, opts, o, n }` where `opts` is `options(s)` as it stood (an array of
  `{k, u}` objects, `u` left out when the option has none), `o` is the option taken, and `n` is `s.log.length` AFTER the act.
  Then the whole `log` (every event object as it is) and `over`, `score`.
- Also writes ONE file `assets/data/fight2_rules.json` = the object `R` of fight.mjs, keys in source order. The GDScript reads its
  numbers from that file, so a changed number never needs a GDScript edit.
- Output: `tests/fixtures/fight2/<a>_<b>.json` (one file per ordered pairing, 12 files) + `tests/fixtures/fight2/rules.json` for
  the 8 override bouts. Every file under 1.5 MB (the mirror drops bigger files): if a pairing is bigger, lower its seeds to 3 and
  say so. Stable output: the same command twice gives byte-identical files (check it).
- `node tools/fight2/dump_fixtures.mjs check` re-plays every fixture from its `steps` with the JS engine and
  compares the log line for line: this proves the fixture format is enough to replay a bout. It must print
  `FIGHT2 FIXTURES: <bouts> bouts, <steps> steps, <lines> lines, 0 differences`.

### 2. The rules in GDScript
`scripts/rules/fight2/`, every file prefixed F2, `extends RefCounted`, static funcs only, no nodes, no autoload, NO FILE OVER
500 LINES (a test in the repo enforces it), tabs for indentation, typed where the type is known:
- `F2Fight.gd`   - the flow: `new_fight(a: Dictionary, b: Dictionary, seed: int, rules: Dictionary = {}) -> Dictionary`,
  `options(s) -> Array`, `act(s, o) -> Dictionary`, and every exported helper of fight.mjs under the same name in snake_case
  (cost, blocked, where, kind_of, step_cost, getup_cost, letup_cost, actor, stop_pct, answer_why, hold_pct, cover_cost,
  cover_says, crit_pct, hand_max, WRESTLE, PLACES). If it passes 500 lines split it (F2Fight.gd = turns and piles,
  F2Act.gd = act / play / offer / answer / stopped / land / pick), keeping one entry file.
- `F2Cards.gd` + `F2CardsBox.gd`, `F2CardsKick.gd`, `F2CardsWres.gd`, `F2CardsBjj.gd`, `F2CardsAny.gd` - what each card does.
  The JS keeps functions inside each card object. In GDScript use a data Dictionary per card for the plain fields (art, cost,
  up_cost, type, kind when it is a string, once, sure, always) and ONE dispatch function per hook that matches on the card id:
  `can(id, s, w, c)`, `price(id, s, w, n, c)`, `kind(id, s, w, c)`, `attack(id, s, w, c)`, `use(id, s, w, c)`,
  `stops(id, s, w, p, c)`, `soft(id, s, w, p, c)`, `clean(id, s, w, p, c)`, `land(id, s, w, p)`, `on_stop(id, s, w, p)`, plus
  `has_hook(id, hook) -> bool` for the places where the JS asks `if (d.price)`, `if (d.soft && ...)`, `d.clean && ...`.
  Keep the JS helper names (punch, below, room, lowCost, boost, power, ans, near, onTop, feetOnly, tied) as static funcs.
- The state `s` stays PLAIN DATA: Dictionaries, Arrays, ints, bools, Strings, null. No objects, no Callables inside it (the bot
  port will deep-copy it with `duplicate(true)` thousands of times, and the game saves it). Same keys as the JS state.
- The log is the same list of event Dictionaries with the same keys and values as the JS log.

### 3. JS to GDScript: the places that bite (handle every one, list in the result which you met)
- Numbers: every number in the state and the log is an INT. `JSON.parse_string` gives floats: convert what you load
  (`int()`), and in the test compare numbers by value (`is_equal_approx` is wrong for ints: cast both to int when both are whole).
- `Math.floor` on a negative: `step2 = v => Math.floor((v - 4) / 2)` gives -1 for v = 3. GDScript `int / int` truncates toward
  zero. Use `floori(float(x) / 2.0)` everywhere the JS has Math.floor on a division, `ceili` for Math.ceil (`Math.ceil(n * 1.5)`).
- Truthiness: JS `if (x)` is false for 0, '', null, undefined, false, NaN. Write each test out (`x != null and x != 0`).
  `a || b` returns a VALUE in JS (`f.t.shotOff || 0`, `d.name || w`): use an explicit helper `num(d, key)` -> 0 when missing.
- undefined v null: the JS distinguishes `c.off !== undefined`, `p.dmg !== undefined`, `d.upCost !== undefined`,
  `p.paid ?? paid`. In GDScript: `dict.has(key)`. `delete c.off` -> `c.erase("off")`. An option without `u`: the JS compares
  `x.u === o.u` with both undefined: use `x.get("u") == o.get("u")`.
- `s.fence.turns-- <= 0` compares the OLD value, then decrements.
- `f.t = { ... }` replaces the whole per-turn Dictionary; `f.next = {}` likewise. Missing keys read as undefined -> falsy.
- Arrays: `splice(indexOf(c), 1)`, `filter`, `find`, `some`, `pop()` from the END of the pile, `push(...list)`. Cards in hand,
  pile, disc and gone are Dictionaries `{u, id, up}` that MOVE between arrays: the same Dictionary, never a copy.
- `shuffle(s, [...f.pile, ...f.hand, ...f.disc])` builds a NEW array in that order, then shuffles: keep the order.
- Every call of `randInt(s, n)` must happen in the same order and the same number of times as in the JS (`land` rolls the crit
  even when the damage is 0; `answer` rolls the stop only when the card is not `sure`; `&&` / `||` short-circuit: a roll on the
  right side of `p.kind === 'hold' || randInt(...) < ...` does not happen for a hold).
- `Math.min / Math.max` on ints stay ints (`mini`, `maxi`). `%` on non-negative ints is the same.
- String formatting in `blocked` (`Needs ${n} breath, you have ${f.breath}.`) and the other reason texts: the same text, they
  are shown to the player and compared by the test.
- `clone(s)` (JSON round trip without the log): `duplicate(true)` of the state with `log` swapped out. Port it; the bot needs it.
- `finish` sets `s.over` once; many functions return early on `s.over`: keep every such early return.
- GDScript: no ternary chains without parentheses, `match` has no fallthrough, a lambda cannot capture a reassigned local,
  `Dictionary.get(k, default)`, Strings compared with `==`, `in` for Array / Dictionary membership, integer division warning.

### 4. Tests (GDScript, run by our CI and on our PC; write them so they print what failed)
- `tests/fight2_rules_match_test.gd` (`extends SceneTree`, `_init()` runs and calls `quit(code)`; copy the shape of
  tests/mmaduel_rules_match_test.gd): for every fixture bout, `new_fight`, check `first`, then for each step: compare
  `options(s)` with `opts` (same options in the same order), `act(s, o)`, check `s.log.size() == n`; at the end compare the
  whole log event by event (same keys, same values; print the bout, the step, the first differing event from both sides and
  stop that bout), then `over` and `score`. Last line exactly:
  `FIGHT2 MATCH: <bouts> bouts, <steps> steps, <lines> lines, <failures> failures` and exit code 0 only when failures is 0.
  At most 20 mismatches printed, each with the pairing, build, seed and step, so one run tells us where to look.
- `tests/fight2_rules_test.gd`: small unit checks that do not need fixtures: the first 10 `MDRng.next_u32` of seed 1 are the JS
  values (dump them into the test as literals), `step2`-style floors for 3, 4, 5, 10, a new fight's opening state (hand sizes,
  breath 7, round 1), a Jab that lands draws a card, a stopped attack ends the turn, a card with `once` goes to `gone`, a Lock
  of 6 ends the bout by tap, the bell after 6 turns scores the round, `rules` overrides reach `s.R`. Last line
  `FIGHT2 RULES: <n> checks, <bad> wrong`.
- Do NOT edit tools/run_tests.sh (a gate file): we add the two test names to its TESTS list when we collect.

## Not allowed
- No edit to any file under proto/mmaduel/fight2/ (the rules are being tuned beside you; we will re-dump).
- No edit to scripts/rules/mmaduel/, scripts/rules/fight4/, scripts/ui/, any existing test, the old engine proto/mmaduel/engine/.
- No bots, no run rules (engine/run.mjs), no screen: those are FIGHT2PORT2 and after.
- Never delete or gut a test. Never `git add -A`. No binary files. Nothing that opens a window.

## Contract
- OWNS: scripts/rules/fight2/, tests/fight2_rules_match_test.gd, tests/fight2_rules_test.gd, tests/fixtures/fight2/,
  assets/data/fight2_rules.json, tools/fight2/, docs/FIGHT2PORT1_RESULT.md
- RED_TEST: tests/fight2_rules_match_test.gd (does not exist on main)
- REGRESSION: tests/mmaduel_rules_match_test.gd, tests/file_limits_test.gd
- VISUAL: none
Also unchanged, run by you with node before the PR: `node proto/mmaduel/fight2/engine/check_cards.mjs` (PASS: 550 checks),
`node proto/mmaduel/fight2/engine/check_flow.mjs` (PASS), `node proto/mmaduel/fight2/engine/runlab.mjs check` (PASS: 672).

## Result
`docs/FIGHT2PORT1_RESULT.md`: the module list with line counts; the API; the fixture numbers (bouts, steps, lines, file sizes);
every JS / GDScript difference you had to handle; what you could not prove without Godot and where you are least sure (name the
functions), so the PC run starts there. RESULT lines:
- `RESULT: dump_fixtures.mjs check -> <exact FIGHT2 FIXTURES line>`
- `RESULT: check_cards.mjs -> <pass line>`
- `RESULT: tests/fight2_rules_match_test.gd -> NOT RUN (no Godot in the sandbox)` (or the CI line if you can see it)
Last line of the page `FIGHT2PORT1 DONE`.

## Prior research
MMAPORT1 (docs/MMAPORT1_RESULT.md: the old engine's port, 0 differences; its "differences handled" list is the checklist for
this one), GODOTFIGHT1A (the first JS to GDScript rules match), GDSCRIPT_TRAPS, FIGHT_REDESIGN_SCOPE_S617 (why this fight).

## What would a human do?
Port the measured engine line for line, keep its numbers in one data file both sides read, and prove it with recorded bouts
replayed decision by decision, before any screen is built on it.

## Prefab check
None: our own engine. The rng port (MDRng.gd) and the match-test shape (mmaduel_rules_match_test.gd) are reused from the repo.
