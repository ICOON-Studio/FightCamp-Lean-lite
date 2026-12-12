# TASK FIGHT2PORT3A - what the new fight's screen SAYS, in GDScript, matching the page word for word (S621)

Kind: port (pure GDScript modules + a JS fixture dumper + one test; no screen).
Model: the strongest coding model the seat offers. Discipline: deterministic port, JavaScript to GDScript 4.
Seat: Arena (cloud, the code-only mirror `ICOON-Studio/FightCamp-Lean-lite`). Work on your own `arena/` branch, commit and push
after every step, open ONE PR at the end, never merge it. Everything you write is public.

YOU CANNOT RUN GODOT in your sandbox. You CAN run node. The JS half is proven by you with node; the GDScript half is written
line for line beside the JS and is run on our PC after you push. Do not weaken, skip or delete a test to make anything green.
If something cannot be finished, say so in the result page.

## Why
FIGHT2PORT1 and FIGHT2PORT2 (your last two tasks) are on main and green: the rules, the four minds and the run replay the
page's bouts move for move (`FIGHT2 MATCH: 104 bouts ... 0 failures`, `FIGHT2 BOTS: 112 bouts, 7139 picks, 0 failures`,
`FIGHT2 RUN: 12 runs, 456 calls, 0 failures`). The next step is the fight screen of the .exe (FIGHT2PORT3B, a PC worker).
The page's screen is the spec, and most of what it shows is worked out by four small pure files that are not ported yet:
what a card would do if played now, why its price or damage is not the printed one, the one plain line for everything that
happens, and the cards' words. This task ports those, proven on recorded states, so the screen worker only draws.

## What the PC runs of your ports had to fix (do not repeat these)
1. A Dictionary key read with `.key` before it exists is a SCRIPT ERROR in GDScript, where the JS reads `undefined`.
   `f.t` is `{}` before a man's first turn and after the bell; `s.pend`, `s.fence`, `s.ground`, `c.off`, `d.upCost`, `e.where`,
   `e.at`, `e.crit`, `e.less`, `e.why`, `TEXT[id].top / .un / .ft / .under`: read every key that may be missing with
   `.get(key)` / `.get(key, default)` or `F2Fight.num(dict, key)`.
2. A returned Dictionary must carry every key the JS object has (a spread writes them all); a key the JS leaves `undefined`
   is DROPPED by JSON and must be absent in yours, a key the JS sets to `null` is present with `null`.
3. `a || b` of two reason texts returns `a` when it is not null / empty, else `b`: keep the order. `x ?? d` keeps 0 and ''.
4. Tables and words are NOT typed by hand in GDScript: the dumper writes a json, the module reads it (the pattern of
   `F2Cards.meta()` and `F2Run.data()`).
5. JSON numbers arrive in GDScript as floats: compare numbers by value in the test, and turn counts to `int` before they
   go into a text (`"%d"` / `str(int(n))`), or "3 breath" becomes "3.0 breath".

## Read first (all in the repo)
- proto/mmaduel/fight2/engine/peek.mjs (44 lines): `playOut`, `peek`, `trap`, `helps` (and the private `dry`).
- proto/mmaduel/fight2/engine/why.mjs (48 lines): `costWhy`, `dmgWhy`, the `PRICE` table.
- proto/mmaduel/fight2/engine/words.mjs (77 lines): `N`, `LABEL`, `LABEL_HIS`, `RANGE`, `HINT`, `words(e, me, names)`.
- proto/mmaduel/fight2/engine/cards_text.mjs: `TEXT`, `PERKS`, `ATTRS` (generated; data only).
- proto/mmaduel/fight2/web/hud.mjs line 45 (`says`) and proto/mmaduel/fight2/web/screens.mjs lines 91-102 (`tally`): two small
  pure functions that live in browser files. Port them too (see below); do not import those files in node (they load pictures).
- scripts/rules/fight2/F2Fight.gd, F2Turns.gd, F2Act.gd, F2Cards*.gd, F2Bots.gd, F2Run.gd, F2Builds.gd: the port as it is on main.
  `F2Fight.clone(s)`, `act`, `options`, `cost`, `blocked`, `kind_of`, `attr`, `has`, `top`, `under`, `place`, `other`, `where` exist.
- tools/fight2/dump_fixtures.mjs, tests/fight2_rules_match_test.gd, tests/fight2_bots_match_test.gd (the shape to copy:
  how a fixture bout is replayed, the `only=<text>` argument, the population line, the exact last line).
- ops/research/GDSCRIPT_TRAPS.md - read it whole before the first line of GDScript.

## Do

### 1. Fixtures (JS, you run it) - extend tools/fight2/dump_fixtures.mjs; every file it writes today stays byte for byte
- `assets/data/fight2_text.json`: `{ "TEXT": ..., "PERKS": ..., "ATTRS": ..., "LABEL": ..., "LABEL_HIS": ..., "HINT": ... }`
  straight from cards_text.mjs and words.mjs. One card a line inside TEXT (keep the file readable in a diff).
- `tests/fixtures/fight2/view_<n>.json` (as many files as it takes, each under 1.5 MB): 16 bouts - the four styles each against
  two others (box v wres, box v kick, kick v bjj, kick v wres, wres v bjj, wres v box, bjj v box, bjj v kick), plain decks, minds
  `contender` for A and `champion` for B on seeds 301-308, then `amateur` v `novice` on seeds 309-316. The same bout record as
  the other fixture files (the steps with each pick `o`), plus:
  - `"names": {"A": "You", "B": "Blake"}`;
  - `"lines"`: for EVERY log line of the bout, in order: `[words(e, 'A', names), words(e, 'B', names)]` (null stays null);
  - `"views"`: at every 4th decision where `actor(s) === 'A'`, `s.phase === 'main'` and `s.turn === 'A'` (count A's main
    decisions from 0; take 0, 4, 8, ...), BEFORE the pick is applied: `{ "step": <index of the step>, "cards": [ for each
    card of A's hand, in hand order: { "u", "id", "peek": peek(s,'A',c), "trap": trap(s,'A',c), "helps": helps(s,'A',c),
    "costWhy": costWhy(s,'A',c), "dmgWhy": dmgWhy(s,'A',c), "name": N(c.id, where(s,'A')) } ] }`;
    and the same record with B's cards from B's seat (`peek(s,'B',c)` ...) at every 4th main decision of B, under `"viewsB"`;
  - `"tally"`: at the end of the bout `{ "A": tally(s,'A'), "B": tally(s,'B') }`, with `tally` copied into the dumper from
    screens.mjs (a comment says where it comes from).
  - `"says"`: nothing to record - `says` is covered by a unit check in the test (below).
- `node tools/fight2/dump_fixtures.mjs check` replays the new files with the JS too and prints, after its two existing lines, a
  third: `FIGHT2 VIEW FIXTURES: 16 bouts, <states> states, <cards> card views, <lines> log lines, 0 differences`.
- Stable output: the same command twice gives byte-identical files.

### 2. The GDScript (scripts/rules/fight2/, `extends RefCounted`, static funcs, NO FILE OVER 499 LINES, tabs, no class_name)
- `F2Text.gd`: `data() -> Dictionary` (lazily loaded `assets/data/fight2_text.json`), `card(id) -> Dictionary`, `perks()`,
  `attrs()`, `label(k)`, `label_his(k)`, `hint(k)`, `range_says(where: String) -> String` (the JS `RANGE`), `says(t: Dictionary,
  at: String) -> String` (hud.mjs line 45), `name(id, at := "") -> Variant` (the JS `N`: null for an empty id; `at` "" = the plain name).
- `F2Peek.gd`: `play_out(s, w, u) -> Dictionary` (`{c, p, log}`), `peek(s, w, card) -> Dictionary`, `trap(s, w, card) -> Variant`
  (a String or null), `helps(s, w, card) -> Dictionary` (keys are the card numbers `u` as int; the test compares them with the
  fixture's string keys by value).
  - `dry` changes `c.R` on the COPY only (`crit: -9999, kd: 9999`, both men `hp += 500`); `helps` then sets `c.R = s.R` back
    before it peeks the copy. `F2Fight.clone` gives a deep copy: check that a change to the copy's `R` never reaches `s.R`.
  - `peek` on a card he cannot pay for: the copy's breath is set to `f.max` first (`short`); a blocked card for any other
    reason returns the bare record. The loop over the log adds `hit` damage of `w`, `hurt` of the other man with why `slam`,
    `breath` and `draw` of `w`, `sure`, and a `lock` on the other man with `n > 0` (`lock += n`, `lockAt = at`).
  - The three regular expressions: `/^Needs \d+ breath/` (begins with "Needs ", then digits, then " breath"),
    `/catching your breath/`, `/breath/` (contains). Use `RegEx` or plain string tests, the same result on every reason text
    `blocked` can return (list them in the result page).
- `F2Why.gd`: `cost_why(s, w, c) -> Dictionary` (`{base, now, why: [[n, text], ...], sum}`), `dmg_why(s, w, c) -> Array`.
  Every `to(m, text)` step in the JS order; the card's own price hook is the one `F2Fight.cost` already calls (find how
  `cost` reaches `d.price` in the port and call the same thing); the `PRICE` texts by card id.
- `F2Words.gd`: `words(e: Dictionary, me: String, names: Dictionary) -> Variant` (a String or null) - every `case` of the JS
  switch, the same text to the letter (upper case, full stops, "tr" + "y"/"ies", "catch"/"catches"); `tally(s, x) -> Dictionary`
  (`{dmg, lock, best: [cards, damage]}`).

### 3. The test (GDScript; it prints what failed; ends with the exact line given)
`tests/fight2_view_match_test.gd`: for each fixture bout, build the fight as the other match tests do, replay the recorded
steps with `F2Fight.act`, and
- at every recorded view step compare, card by card, `peek`, `trap`, `helps`, `cost_why`, `dmg_why` and the name with the
  record (numbers by value, texts exactly, null with null); stop a bout's views at its first difference and print the bout,
  the step, the card id, the field, both values;
- when the bout is over compare `F2Words.words(e, "A", names)` and `("B")` for every log line with `"lines"`, and `tally`;
- a unit block: `F2Text.says` for three cards at "feet", "top", "under" (one with an `under` text, one without, one whose
  ground text is "-"), `range_says` for "clinch", "feet" and "mid, close", `name` with each `at`.
Population line first (which bouts, which minds, how many states), then
`FIGHT2 VIEW: <bouts> bouts, <states> states, <cards> card views, <lines> log lines, <failures> failures`; exit code 0 only
at 0 failures. An argument `only=<text>` after `--` limits it to fixture files whose name contains the text.
Do NOT edit tools/run_tests.sh (a gate file): we add the test name when we collect.

## Not allowed
- No edit under proto/mmaduel/ (two AI players are playing that page from the same files while you work), scripts/ui/,
  scripts/rules/mmaduel/, scripts/rules/fight4/, or any existing test or fixture.
- Inside scripts/rules/fight2/ you ADD the four files; change an existing file only if a helper is truly missing, and say
  which lines in the result (F2Fight.gd is at 378 lines, F2Act.gd at 380: keep every file under 499).
- No screen, no scene, no binary file. Never delete or gut a test. Never `git add -A`. Nothing that opens a window.

## Contract
- OWNS: scripts/rules/fight2/F2Text.gd, scripts/rules/fight2/F2Peek.gd, scripts/rules/fight2/F2Why.gd,
  scripts/rules/fight2/F2Words.gd, tests/fight2_view_match_test.gd, tests/fixtures/fight2/view_1.json,
  assets/data/fight2_text.json, tools/fight2/dump_fixtures.mjs, docs/FIGHT2PORT3A_RESULT.md
- RED_TEST: tests/fight2_view_match_test.gd (does not exist on main)
- REGRESSION: tests/fight2_rules_match_test.gd, tests/fight2_bots_match_test.gd, tests/fight2_run_match_test.gd, tests/file_limits_test.gd
- VISUAL: none
Also unchanged, run by you with node before the PR: `node proto/mmaduel/fight2/engine/check_cards.mjs`,
`node proto/mmaduel/fight2/engine/check_flow.mjs` (both PASS), and `git diff --stat` shows every existing fixture file and
assets/data/fight2_rules.json, fight2_cards.json, fight2_run.json unchanged.

## Result
`docs/FIGHT2PORT3A_RESULT.md`: the modules with line counts; the API; the fixture numbers; every JS / GDScript difference
you handled; where you are least sure (name the functions), so the PC run starts there. RESULT lines:
- `RESULT: dump_fixtures.mjs check -> <the three exact lines>`
- `RESULT: tests/fight2_view_match_test.gd -> NOT RUN (no Godot in the sandbox)`
Last line of the page `FIGHT2PORT3A DONE`.

## Prior research
FIGHT2PORT1 / FIGHT2PORT2 (docs/FIGHT2PORT1_RESULT.md "Collected on the PC", docs/FIGHT2PORT2_RESULT.md), GDSCRIPT_TRAPS,
FIGHT_REDESIGN_SCOPE_S617 (why this fight), docs/fight2/TEST34_S620.md (the page as he plays it: the Lock bar, the line that
says why no card can be played, the warning on a card that would kill the turn - all read off these four files).

## What would a human do?
Make both homes say the same thing from the same rules: port the words and the "what would this card do" check once, prove
them on recorded states, and let the screen only draw - so the .exe can never promise what the page does not.

## Prefab check
None: our own engine. The match-test shape and the dumper are reused from the repo.
