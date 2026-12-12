# FIGHT2PORT1 result

## Scope and status

Ported the Fight2 bout flow and all 61 card definitions into plain-data GDScript modules. No screen, bot, run-mode, or edits to `proto/mmaduel/fight2/` were made. The JavaScript fixture generator and its replay check were run locally; Godot is not installed in this sandbox, so the GDScript parity and unit tests remain unexecuted and must be run on the project PC/CI.

The fixture population is 104 bouts: the 12 ordered pairings of distinct styles from box/kick/wres/bjj, each with plain and level-4 build fighters and seeds 1–4 (96 bouts), plus 8 rules-override bouts (two pairings each for `underHit:1`, `deadStep:1`, `fresh:0`, and `slowStart:0`). Seeds 1–2 use think/think, seed 3 think/quick, and seed 4 quick/random. The rules-override bouts use their listed override rules and deterministic seeds 101–108.

## Fixture run

`tools/fight2/dump_fixtures.mjs` writes the 12 ordered-pairing fixtures, `tests/fixtures/fight2/rules.json`, and `assets/data/fight2_rules.json`. I generated the fixtures twice and verified that SHA-256 checksums were byte-identical. Every fixture is below the 1.5 MB ceiling; the 13 fixture files total 7,913,104 bytes, from 457,535 to 736,830 bytes. The rules data file is 573 bytes.

| Fixture | Bytes |
| --- | ---: |
| `bjj_box.json` | 565,972 |
| `bjj_kick.json` | 491,201 |
| `bjj_wres.json` | 457,535 |
| `box_bjj.json` | 736,830 |
| `box_kick.json` | 655,854 |
| `box_wres.json` | 709,222 |
| `kick_bjj.json` | 571,547 |
| `kick_box.json` | 627,151 |
| `kick_wres.json` | 617,954 |
| `rules.json` | 580,723 |
| `wres_bjj.json` | 562,442 |
| `wres_box.json` | 714,222 |
| `wres_kick.json` | 622,451 |

## GDScript modules and API

All rule files are `extends RefCounted`, use static functions, keep match state as Dictionaries/Arrays/scalars, and are below 500 lines.

| Module | Lines | Responsibility |
| --- | ---: | --- |
| `scripts/rules/fight2/F2Fight.gd` | 497 | State, RNG reuse, piles, turns/rounds, scoring, common helpers and entry points |
| `scripts/rules/fight2/F2Act.gd` | 376 | Options and action/play/offer/answer/stop/land/pick resolution |
| `scripts/rules/fight2/F2Cards.gd` | 81 | Plain card metadata, hook presence, and per-art dispatch |
| `scripts/rules/fight2/F2CardsBox.gd` | 108 | Boxing card hooks |
| `scripts/rules/fight2/F2CardsKick.gd` | 120 | Kickboxing card hooks |
| `scripts/rules/fight2/F2CardsWres.gd` | 158 | Wrestling card hooks |
| `scripts/rules/fight2/F2CardsBjj.gd` | 156 | BJJ card hooks |
| `scripts/rules/fight2/F2CardsAny.gd` | 74 | Shared/any-style card hooks and card helpers |

Main API: `F2Fight.new_fight(a, b, seed, rules = {})`, `options(s)`, `act(s, o)`, plus `clone`, `draw`, `gain`, `mark`, `add_lock`, `down`, `stand`, `tie`, `up`, `finish`, `end_turn`, `hurt`, `cost`, `blocked`, `where`, `kind_of`, `step_cost`, `getup_cost`, `letup_cost`, `actor`, `stop_pct`, `answer_why`, `is_strike`, `wrestled`, `hold_pct`, `cover_cost`, `cover_says`, `crit_pct`, `hand_max`, `WRESTLE`, and `PLACES`. Rules numbers are read from `assets/data/fight2_rules.json`; the random stream reuses `scripts/rules/mmaduel/MDRng.gd`.

Card entry points are `card_data`, `has_hook`, and the `can`, `price`, `kind`, `attack`, `use`, `stops`, `soft`, `clean`, `land`, and `on_stop` dispatch functions. Card instances in state remain `{u, id, up, off?}` Dictionaries; no Callable or object is put in state.

## JS/GDScript differences handled

- Normalized integral JSON floats to `int` for loaded rules and fixtures; recursive comparisons accept whole numeric values by value.
- Implemented `step2` with `floori(float(value - 4) / 2.0)` so negative odd values floor like JavaScript, and used `ceili` for the lock/crit ceiling divisions.
- Added the explicit `num(data, key)` fallback helper; wrote nullable-state, zero-valued rule, Boolean, and empty-String checks explicitly rather than relying on JavaScript-style truthiness.
- Used `Dictionary.has()` for undefined-vs-null cases (`off`, damage, paid/up-cost behavior), `erase()` for deleted keys, and `get()` equality so options lacking `u` compare as missing on both sides.
- Kept the fence decrement's compare-before-decrement behavior; round and turn dictionaries are replaced at the same boundaries as the JS engine.
- Preserved card Dictionary identity as cards move between piles, used `pop_back()` for the pile end, and built the round shuffle input in pile/hand/discard order before shuffling.
- Reused the match-state mulberry32 stream and retained conditional/short-circuit random calls in answer and landing resolution. The fixture replayer itself proves the JS `steps` format replays the JS log; GDScript RNG call parity still requires the unrun match test.
- Kept integer min/max operations, exact player-facing block-reason strings, JSON-round-trip-style clone behavior without the log, and early exits after `over`.
- Used a dynamic `load()` boundary from `F2Fight` to the action/card dispatch scripts to avoid a compile-time preload cycle; `F2Act` and the card modules only operate on the plain Dictionary state.

## Validation and remaining uncertainty

The `gdtoolkit` grammar parser accepted all eight rule scripts and both new test scripts. This is a syntax/grammar check only—not a Godot semantic compile or runtime test. I could not run Godot, so no claim of JS/GDScript parity is made yet.

Least certain areas for the first PC run are `F2Fight.new_fight`/`_bell` (initial deals, round shuffle order and score transition), `F2Fight.cost`/`answer_why` (dynamic hook prices and visible reason text), `F2Act.offer`/`answer`/`land` (the precise order of flags, RNG rolls and log events), `F2Act.pick` (card identity while moving between piles), and `F2CardsWres.land`/`F2CardsBjj.on_stop` (the ground transition and Pull Guard follow-up). Run the focused rules test first, then the full match replay and inspect its first mismatch; do not alter the fixtures or weaken either test to get a pass.

The repo-specified Node checks passed: `PASS: 550 checks, 61 cards`; `PASS: 1200 bouts, 100403 moves, 43 kinds of line, 55489 price reasons add up`; and `PASS: 672 checks of the run`. `tools/run_tests.sh` and existing tests were not changed.

RESULT: dump_fixtures.mjs check -> FIGHT2 FIXTURES: 104 bouts, 9813 steps, 22815 lines, 0 differences
RESULT: check_cards.mjs -> PASS: 550 checks, 61 cards
RESULT: tests/fight2_rules_match_test.gd -> NOT RUN (no Godot in the sandbox)

FIGHT2PORT1 DONE
## Collected on the PC (S619 - S620)

Arena could not run Godot; the port was run and corrected on the PC.

- S619: it compiles in Godot 4.7.2 (`log()` clashed with the built-in -> `logev`; `class_name` removed, explicit preloads).
- S620: `tests/fight2_rules_test.gd` -> `FIGHT2 RULES: 31 checks, 0 wrong`, no script error (per-turn fields were read before a turn
  had started; in the page's engine those are undefined).
- S620: `tests/fight2_rules_match_test.gd` -> `FIGHT2 MATCH: 104 bouts, 9297 steps, 21939 lines, 0 failures`. It was 104 of 104 failing.
  What was wrong: the feet versions of five kicks had no kind; Short Knee did 4 only in the player's own clinch (any clinch in the
  page); Body Lock on the ground was allowed from underneath; Triangle on the feet was allowed out of range; the play line carried an
  empty kind for cards that are not attacks.
- The fixtures are re-dumped from the page's engine AFTER S619's changes (Read Him draws 2 / 3, at least 4 new cards a turn, Level
  Change draws, a dead leg resists takedowns at +25), one bout a line: 2.6 MB (was 7.9 MB indented).
- Card facts are no longer typed by hand: `tools/fight2/dump_fixtures.mjs` writes `assets/data/fight2_cards.json` (art, cost,
  up_cost, type, the kind when it never changes) next to `assets/data/fight2_rules.json`; `F2Cards.meta()` reads it.

After any change to proto/mmaduel/fight2/engine: `node tools/fight2/dump_fixtures.mjs`, then both tests. A changed card HOOK
(what a card does) is still ported by hand in `scripts/rules/fight2/F2Cards*.gd`; the match test goes red until it is.
`node tools/fight2/dump_fixtures.mjs check` says whether the fixtures still match the page's engine.
