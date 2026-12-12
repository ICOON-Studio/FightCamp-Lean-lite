# FIGHT2PORT3A — what the fight screen SAYS, in GDScript

Branch: `arena/c48837ad-fightcamp-lean-lite`, branched from `main` at `d38919a9`.

## Result

The four small pure files the page's fight screen is built on are ported, and proven on recorded states:

| Page file | GDScript | What it does |
| --- | --- | --- |
| `engine/peek.mjs` | `scripts/rules/fight2/F2Peek.gd` | `dry`, `play_out`, `peek`, `trap`, `helps`: what a card would really do if played now, what would leave him nothing, and what it would do for the other cards of the hand |
| `engine/why.mjs` | `scripts/rules/fight2/F2Why.gd` | `cost_why`, `dmg_why`: every step of `cost()` and of `offer()` with the reason in plain words |
| `engine/words.mjs` | `scripts/rules/fight2/F2Words.gd` | `words`, and `tally` from `web/screens.mjs`: one plain line for everything that happens, and the best turn of a man |
| `engine/cards_text.mjs`, `words.mjs` tables | `scripts/rules/fight2/F2Text.gd` | `TEXT`, `PERKS`, `ATTRS`, `LABEL`, `LABEL_HIS`, `RANGE`, `HINT`, `N`, and `says` from `web/hud.mjs` line 45 |

Nothing under `proto/mmaduel/` was edited, and no existing test, fixture or gate file was touched. The one file this task changed
that already existed is `tools/fight2/dump_fixtures.mjs` (it now also writes the card words and the view fixtures). No existing
`scripts/rules/fight2/*.gd` file needed a change: `F2Fight.clone`, `act`, `options`, `cost`, `blocked`, `kind_of`, `attr`, `has`,
`top`, `under`, `place`, `other` and `where` were all there.

## Files and line counts

| File | Lines | |
| --- | ---: | --- |
| `scripts/rules/fight2/F2Text.gd` | 92 | new |
| `scripts/rules/fight2/F2Peek.gd` | 183 | new |
| `scripts/rules/fight2/F2Why.gd` | 124 | new |
| `scripts/rules/fight2/F2Words.gd` | 379 | new |
| `tests/fight2_view_match_test.gd` | 375 | new (RED_TEST) |
| `tools/fight2/dump_fixtures.mjs` | 389 | extended (+129 lines: the view bouts, the card words, `check`'s third line) |
| `assets/data/fight2_text.json` | 70 | new, generated |
| `tests/fixtures/fight2/view_1.json` | 18 | new, generated (16 bouts, one bout a line, 1,223,878 bytes) |

Every file is under 499 lines and `file_limits_test` (500) is unaffected. The four modules and the test are `extends RefCounted` /
`extends SceneTree` static-code only: no `class_name`, tabs, no scene, no screen, no binary.

## The API

`F2Text.gd` (all static; the tables are read once, lazily, from `assets/data/fight2_text.json`):

```gdscript
data() -> Dictionary                  # the whole file
card(id: String) -> Dictionary        # one card's words ({} if the id is not a card)
perks() -> Array                      # PERKS: [[name, styles, what it does, what it is for], ...]
attrs() -> Array                      # ATTRS: [[name, what it does, every 2 points, at 10], ...]
label(k: String)                      # LABEL[k] or null
label_his(k: String)                  # LABEL_HIS[k] or null
hint(k: String)                       # HINT[k] or null
range_says(where_text: String) -> String   # words.mjs RANGE
says(t: Dictionary, at: String) -> String  # hud.mjs line 45: feet / under / ground words
name(id, at := "")                    # words.mjs N: null for an empty id, plain name at ""
```

`F2Peek.gd`:

```gdscript
dry(s) -> Dictionary                          # a copy: crit -9999, kd 9999, both men hp += 500
play_out(s, w, u) -> Dictionary               # { c, p, log }
peek(s, w, card) -> Dictionary                # { cost, base, why, dmg, breath, draw, sure, crit, lock, lockAt }
trap(s, w, card)                              # String or null
helps(s, w, card) -> Dictionary               # { u (int): ["1 breath cheaper", "+2 damage", ...] }
needs_breath(reason: String) -> bool          # /^Needs \d+ breath/, written out
```

`F2Why.gd`:

```gdscript
cost_why(s, w, c) -> Dictionary               # { base, now, why: [[+/- breath, reason], ...], sum }
dmg_why(s, w, c) -> Array                     # [[points, reason], ...]
```

`F2Words.gd`:

```gdscript
words(e: Dictionary, me: String, names: Dictionary)   # String or null
tally(s, x) -> Dictionary                             # { dmg, lock, best: [cards, damage] }
```

## The fixtures

`node tools/fight2/dump_fixtures.mjs` now also writes:

- `assets/data/fight2_text.json`: `{ "TEXT", "PERKS", "ATTRS", "LABEL", "LABEL_HIS", "HINT" }` straight from `cards_text.mjs` and
  `words.mjs`, one card a line inside `TEXT` so a diff reads card by card. 61 cards, 14 perks, 5 attributes, 6 labels, 4 labels
  for his cards, 11 hints, 23,877 bytes.
- `tests/fixtures/fight2/view_1.json`: 16 bouts — box v wres, box v kick, kick v bjj, kick v wres, wres v bjj, wres v box, bjj v
  box, bjj v kick, plain decks, `contender` v `champion` on seeds 301-308 and `amateur` v `novice` on seeds 309-316 — each with the
  same record as the other fixture files (the steps with each pick `o`) plus

  - `names`: `{"A": "You", "B": "Blake"}`;
  - `lines`: the two lines (`words(e, "A", names)`, `words(e, "B", names)`) for every log event, in order, null staying null;
  - `views`: at every 4th main decision of A (counted from 0), before the pick is applied, `{step, cards}` with every card of A's
    hand in hand order: `{u, id, peek, trap, helps, costWhy, dmgWhy, name}`;
  - `viewsB`: the same from B's seat at every 4th main decision of B;
  - `tally`: `{A: tally(s, "A"), B: tally(s, "B")}` (the `tally` of `screens.mjs` is copied into the dumper, with a comment saying
    where it comes from: that file cannot be imported in node, it loads the page's pictures).

Numbers in that file: 16 bouts, 1,934 steps, 342 recorded states, 1,620 card views, 4,596 log lines. Inside the card views: 28 card
traps (both texts appear), 165 cards with `helps` (all nine help lines appear: `FREE`, `1`/`2`/`n breath cheaper`, `can be played`,
`+1`/`+2`/`+3 damage`, `+1 breath`, `no answer if he stays still`), 158 `costWhy` reason rows, 83 `dmgWhy` rows, 54 peeks where the
card's breath was filled up first (`short`) and 815 peeks that are blocked for another reason, 64 distinct card names.

`node tools/fight2/dump_fixtures.mjs check` replays the new file with the JS too and prints a third line; two runs of the dumper
give byte-identical files, and `git diff --stat` shows that every pre-existing fixture plus `assets/data/fight2_rules.json`,
`fight2_cards.json` and `fight2_run.json` are unchanged.

## What the test does (and how it was held to the page here)

`tests/fight2_view_match_test.gd` loads every `view_*.json`, rebuilds each bout with `F2Fight.new_fight`, and before each recorded
pick, at the recorded step, compares card for card and field for field: `peek`, `trap`, `helps` (its int `u` keys compared with the
fixture's string keys by value), `costWhy`, `dmgWhy` and `name`. A bout stops at its first difference and prints the bout, the
step, the card id, the field and both values. When the bout is over it writes every log line from both seats with
`F2Words.words` and compares it, and compares `tally`. The last block is a unit check of `F2Text` (`says` for three cards at
`feet`/`top`/`under` — one with an `under` text, one without, one whose ground text is `-`; `range_says` for `clinch`, `feet`,
`mid, close`; `name` at every `at`; `label`, `label_his`, `hint`, the table sizes) and a check that `Peek.dry` changes the copy only
(a change to the copy's `R` and `hp` never reaches the state it was taken from).

Because Godot cannot run here, the GDScript that can be checked without the engine was checked with node, in two ways:

- **`F2Words` was transliterated back to Python, branch for branch from the GDScript** (not from the JS) and held to the page's own
  output: all 4,596 log lines of the fixture from both seats (4,596 × 2 texts) agree **word for word**, and `tally` agrees for both
  men in all 16 bouts. 114 synthetic events were then run through the JS `words()` and the same transliteration to cover every case
  and every branch the 16 bouts never reach (`fetch` from pile and from discard, `liver`, `cut`, `fence`, `wait`, `matreturn`,
  `cradle`, `uncradle`, `stumble`, `step` knocked/lean/`w: null`, `stand` tear/letup, the four feint variants, every `lock`
  `why`, every `ground` `why`, `hurt` cut/counter/slam, the `cover` fallback, `sure` set, all five `over` `how` values, the `bell`
  score reversal, a `hit` on the shin and on the guard, a clean and a late stop, a `pass` stop and an answerless `escape`/`sweep`
  stop, a zero-cost and a priced `play`, a negative `breath`, both `mark` kinds, `snap` with and without a card): **0 differences**.
  That mirror found one real bug before the PR — the JS builds `${by}${by ? 't' : 'T'}he Lock` with no space, and my first version
  had one (`"The hold slips: t he Lock …"`).
- Every authored GDScript file parses with `gdtoolkit 4.5.0 gdparse` and is `gdformat --check`-clean; `gdlint` reports only long
  lines, the JS's own upper-case `S` local, and `play_out`'s unused `w` (the JS does not use it either).

## Every JS / GDScript difference handled

1. **A missing key is not `undefined`.** `f.t` is `{}` before a man's first turn and after the bell; `s.pend`, `s.fence`, `s.ground`,
   `c.off`, `d.up_cost`, `e.where`, `e.at`, `e.crit`, `e.less`, `e.why`, `TEXT[id].top/.un/.ft/.under` can all be missing. Every one
   of them is read with `.get(key)`, `.get(key, default)`, `has()`, `c.has("off")` or `F2Fight.num(dict, key)` (which is the JS
   `x || 0`). `F2Fight.num` is used for `f.t.cards`, `shotOff`, `landed`, `free`, `dear`, `cradle`, `powers.hips`, `powers.rubber`,
   log `n`, `dmg`, `at`, `less`.
2. **A returned Dictionary carries every key the JS object has.** `peek` always returns all eleven keys (`why` stays `null`, it is not
   dropped); `cost_why` its four, `tally` its three. `trap` is a `String` or `null` (`-> Variant`), `words` likewise, `Text.label`,
   `label_his`, `hint` and `name` are Variants so a null reaches the screen as a null.
3. **`a || b` keeps the order.** In `trap`, "he cannot pay" is tested before "catching your breath"; in `_look` a table miss prints
   `undefined`, a value that is `null` prints `null` (both as the JS template strings do), and an event field that is missing reads
   as `""` so it matches no `match` branch, as `undefined` matches none in the JS.
4. **Tables are not typed by hand.** `TEXT`, `PERKS`, `ATTRS`, `LABEL`, `LABEL_HIS` and `HINT` come from the generated
   `assets/data/fight2_text.json` (the `F2Cards.meta()` / `F2Run.data()` pattern; the loader is lazy and turns whole floats back to
   int, so `start`/`cost` are ints). The one table that is written in GDScript is `why.mjs`'s five-entry `PRICE` (see 8).
5. **The `to(m, t)` closure over `n`.** A GDScript lambda captures by value, so `cost_why` passes the running price into
   `_to(why, n, m, text)` and takes the returned one back; `first()` (defined once in the JS, called twice) is `_first(why, n, f)`.
   The order of the steps is the JS order, including `f.t.free` before `Every Third Punch`, `dear` before `Two Worlds`, and `first()`
   last; `sum` is the last `n` clamped at 0, exactly as `costWhy` returns it — the fixture compares `sum` as well as `now`, so a
   missing or extra step shows up.
6. **The card's own price hook** is the one `F2Fight.cost` already calls: `F2Cards.has_hook(id, "price")` and
   `F2Cards.price(id, s, w, n, c)`, called with the price the steps have reached so far, at the same point in the order that `cost()`
   calls it.
7. **The three regular expressions** of `peek.mjs` are plain string tests, which answer the same on every reason text `blocked()`
   can return:
   - `/^Needs \d+ breath/` — `needs_breath()`: starts with `Needs `, then one or more ASCII digits, then ` breath`.
   - `/catching your breath/` — `String.contains`.
   - `/breath/` — `String.contains` (in `helps`, for "can be played").
   The full list of reason texts `blocked()` can return: `An answer. Keep it for his turn.`, `He holds you in the cradle. Break it
   first.`, `You are catching your breath: play another card first.`, `Needs <n> breath, you have <m>.` (the only one the first
   regex matches), and from the cards' `can` hooks: `Too far away: step in first.`, `You need to be close: step in first.`,
   `On the ground this only works from on top.`, `On the ground it needs side control.`, `From on top you need side control or
   better.`, `From on top there is nobody to push off.`, `Only on the feet.`, `Only on the ground.`, `Only in the clinch.`,
   `Not in the clinch.`, `Only from underneath.`, `A sweep only works from underneath.`, `Only when he shot at you on his last turn,
   or when you hold him in the clinch.`, `Too close: it is a leap from range.`, `No Jab or Cross in your discard pile yet.`,
   `No kick left in your piles.`, `Your discard pile is empty.`, `You already have his back.`, `Once a turn.` — twenty-three texts
   in all, of which twelve (the `Needs …` family, `An answer…`, `You need to be close…`, `Too far away…`, `Only on the feet.`,
   `You are catching your breath…`, `On the ground it needs side control.`, `On the ground this only works from on top.`,
   `From on top you need side control or better.`, `From on top there is nobody to push off.`, `A sweep only works from
   underneath.`, `Only when he shot at you…`) appear in the fixture and are compared state by state; the other eleven are matched by
   the plain string tests above and never by the real `blocked()`, so a wrong answer there cannot be caught by a fixture.
8. **`PRICE` lives in `F2Why.gd`.** The task fixes the shape of `fight2_text.json` (six keys), and `PRICE` is five short closures,
   one of them (head-kick) counting the other man's Dead Legs and pluralizing — `"%d Dead Leg%s on him"` with `s` when `n > 1`, the
   JS `` `${n} Dead Leg${n > 1 ? 's' : ''} on him` ``. They are the only strings in the four modules not read from the JSON; if the
   page changes them, `check_flow.mjs` fails and the fixture's `costWhy.why` shows the old text.
9. **Numbers are floats after JSON.** `F2Text.data()` turns whole floats back to int for the `TEXT` rows, and every count that goes
   into a text is an `int` with `%d` (`ROUND 2`, `3 breath`, `of 6`, `(%d breath)`), so no `3.0 breath` can appear.
10. **`F2Fight.clone` is a deep copy**, so `dry()`'s `crit`/`kd`/`hp` changes never reach `s`; `helps` puts `c.R = s.R` back before it
    peeks the copy (the peeks clone again, so nothing can write into the caller's rules). The test asserts the deep copy.
11. **`e.w` can be `null`** (`step`, `bell`, `over` events): `e.get("w") == null` covers both a null and a missing `w`, and `mine`
    is `ew != null and str(ew) == me`.
12. **`play_out`'s `w`** is unused in the JS too; it is kept in the signature so the port reads beside the original.
13. **`range_says`** uses `String.replace`, which replaces every `", "` where the JS replaces the first: no page `where` value
    (`mid, close`, `long, mid`, `close`, `mid`, `long`, `any`, `-`) has two, so the answers are identical.
14. **`says`** reads `t.feet`, then `t.under` when the card has one (and it is not empty), else `t.ground` — the `hud.mjs` line 45
    order, with the same result on all 61 cards.
15. **`helps` keys are the int card numbers `u`** (in the JS an object key is a string); the test converts them with `str()` before
    comparing, which is also what proves the key is the number.
16. **`over` and `bell`** build their text with a loop instead of `join`/`reverse`, and `bell` reverses a copy of the score for seat B
    (`me === "A"` order, as the page does).
17. **`dmg_why`'s Power step** uses `floori(float(attr - 4) / float(R.pow))` (the JS `Math.floor`), so a negative attribute would
    still round the JS way.

## Where the fixtures do not reach (the PC run should start here)

The 16 bouts are plain decks with no perks and no level-4 attributes, so these branches have **no recorded state** and are the only
steps of the port that are unproven by the test:

- `cost_why`: `Thai Clinch`, `a clean Slip makes this punch free`, `Every Third Punch`, `you have his back`, `Two Worlds`,
  `he is on the fence`, and the price texts `after a kick that landed` (superman-punch) and `its own rule` (a price hook that is not
  one of the five `PRICE` cards: `lead-hook`, `uppercut`, `overhand`, `elbow`, `ground-and-pound`, and `armbar`/`triangle` when not
  underneath — in practice a price hook that changes the price is always either the short elbow from underneath or one of the five).
- `dmg_why`: `Level Change`, `your Power <n>`, `his back`, `your place on top`, `Heavy Hips`, `his Rubber Guard`. Only `mount` and
  `side control` occur in the fixture.
- `helps`: `sure crit` (no `sure`/`crit` change happens on the recorded hands; `peek.sure` is true once and `peek.crit` never).
- `peek.crit` is never true in the fixture (1,620 card views, `sure` once, `crit` never): it needs an offer that is already sure to
  crit (`Overhand` after a feint or a Slip), which the plain-deck population does not produce. `peek.lockAt` is recorded 50 times and
  `trap` returns one of exactly two texts, both of which appear.

Everything else — including the `short` breathe-up path (54 times), the blocked card that returns the bare record (815 times), the
`off` price of a card that came back to the hand, the dead-leg head kick, and both trap texts — is compared against the page, state by
state.

## Tests to run on the PC

```
godot --headless --audio-driver Dummy --fixed-fps 60 --path . --script res://tests/fight2_view_match_test.gd
godot --headless --audio-driver Dummy --fixed-fps 60 --path . --script res://tests/fight2_view_match_test.gd -- --only=view_1
```

It ends with

```
FIGHT2 VIEW: 16 bouts, 342 states, 1620 card views, 4596 log lines, 0 failures
```

and exits non-zero on any failure. `tools/run_tests.sh` is a gate file and was **not** edited: `fight2_view_match_test` has to be added
to `TESTS` when the batch is collected. The regression list of this task is `fight2_rules_match_test`, `fight2_bots_match_test`,
`fight2_run_match_test` and `file_limits_test`; none of them was touched.

`play_out` runs the whole engine on a copy, so if the GDScript engine's `clone`/`act` differ from the JS anywhere, the first
difference will show as a `peek`, `trap` or `helps` mismatch on the first view state of the first bout rather than as a puzzling
number.

## RESULT lines

RESULT: dump_fixtures.mjs check ->
FIGHT2 FIXTURES: 112 bouts, 10285 steps, 24225 lines, 0 differences
FIGHT2 RUN FIXTURES: 12 runs, 456 calls, 0 differences
FIGHT2 VIEW FIXTURES: 16 bouts, 342 states, 1620 card views, 4596 log lines, 0 differences

RESULT: tests/fight2_view_match_test.gd -> NOT RUN (no Godot in the sandbox)

Node and static validation done here:

- `node proto/mmaduel/fight2/engine/check_cards.mjs` — `PASS: 555 checks, 61 cards`
- `node proto/mmaduel/fight2/engine/check_flow.mjs` — `PASS: 1200 bouts, 102445 moves, 43 kinds of line, 60059 price reasons add up`
- `node tools/fight2/dump_fixtures.mjs` twice — byte-identical `view_1.json` and `fight2_text.json` (hash checked)
- `gdtoolkit 4.5.0 gdparse` on the four modules and the test — parses; `gdformat --check` — clean on those five files;
  `gdlint` — only long lines, the JS's upper-case `S`, and `play_out`'s unused `w`
- the `F2Words` mirror described above — 4,596 log lines from both seats and 114 synthetic events, 0 differences

FIGHT2PORT3A DONE

## Collected on the PC (S621, 13 Dec 2026)
- Parse check of the five GDScript files: clean. `tests/fight2_view_match_test.gd` as it came:
  `FIGHT2 VIEW: 16 bouts, 342 states, 1620 card views, 4596 log lines, 0 failures`.
- The test can go red: with one reason text changed in F2Why.gd ("straight after a Jab" -> "after a Jab") it reads 4 failures
  (the Cross's costWhy in four bouts) and exits 1; the file was put back and matches the branch.
- One change here: `dump_fixtures.mjs check` compares fight2_text.json without CR (a Windows checkout writes CRLF and the
  check read "1 differences" on the same words). `fight2_view_match_test` added to tools/run_tests.sh.
- RESULT: tests/fight2_view_match_test.gd -> FIGHT2 VIEW: 16 bouts, 342 states, 1620 card views, 4596 log lines, 0 failures
- RESULT: dump_fixtures.mjs check (PC) -> the same three lines, 0 differences
