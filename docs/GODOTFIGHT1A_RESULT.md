# GODOTFIGHT1A - the fight4 rules and the house bot in GDScript (S596)

The fight4 rules (proto/twohands/core/fight4_rules.mjs) and the house bot (oddsBot levels 1 and 2 of fight4_bots.mjs) now run in
Godot as pure static modules under `scripts/rules/fight4/`. Same seed, same TUNE, same decisions: the same log as the JS, line
for line, and the same bot decisions, every one. Checked against 33 recorded house-bot bouts (6,156 log lines, 2,157 bot
decisions) plus 54 edge bouts and 2 hand-made states (5,550 lines).

## Pass lines (PC, 2 Dec 2026, through ops/Tools/godot_slot.py)
- `tests/fight4_rules_match_test.gd -> FIGHT4_RULES_MATCH failures=0 bouts=33 lines=6156` (about 0.5 s)
- `tests/fight4_bot_match_test.gd -> FIGHT4_BOT_MATCH failures=0 bouts=37 decisions=2385 ms_per_decision=82.8 (level 1 63.6 over 2152, worst 326; level 2 260.5 over 233, worst 901; all bouts; 199 s)`
- `tests/fight4_rules_edge_test.gd -> FIGHT4_RULES_EDGE failures=0 bouts=54 hands=2 lines=5550`
- REGRESSION `node proto/twohands/core/fight4_check.mjs -> FIGHT4_CHECK ok=122 bad=0` (no JS rules or bot file was edited)
- The rules test goes red: TUNE.cJab 10 -> 11 in F4Data gives `FAIL TUNE.cJab: JS 10, GDScript 11`; dropping the block's stamina tax
  in punch() gives 60 failures, the first at the stamina column of the first block.

The bot test runs every bout by default (199 s, under the brief's 4-minute line). `-- quick=1` runs 8 bouts (~40 s).

## The API (GDScript, static; preload the files - no class_name, no autoload)
G is a Dictionary with the JS fields (G.f, G.x, G.cur, G.win, G.log, G.phase, G.lead, G.score ...), G.T = this game's TUNE.
Why a Dictionary and not a RefCounted: the bot's look-ahead is the JS `{...G}` - a shallow copy that shares the habits and the log
and copies what a look-ahead changes; Dictionary.duplicate(false) is exactly that, and the fields stay 1:1 with the JS for the
reader going line by line. Names are the JS names in snake_case (newGame -> new_game, planLegal -> plan_legal).

F4Rules.gd (the phases)
- `new_game(a, b, seed = 1, tune_over = {}) -> G` - a and b are POOL ids or a fighter Dictionary ({n, style, a, cards?, id?}).
- `set_lead(G, plan) -> G` - plan {step, combo, mv?, guard?, feint?}; phase 'lead' -> 'answer' (or finishes the exchange).
- `set_answer(G, ans) -> G` - ans {t, zone?, id?} from answers(G); runs the exchange until a window or its end.
- `react(G, ch) -> G` - ch one of G.win.opts (counter / stay, cover / clinch / fire / keep, press / bank).
- `set_corner(G, k, pick) -> G` - when the driver asked for the corner (G.askCorner[k] = 1): phase 'corner' until both are in.
- `punch(G, k, id, ctx) -> res`, `advance(G) -> G` - the inside of an exchange (public as in the JS).

F4Core.gd (readers, legality, the log)
- `dist(G)`, `on_ropes(G, k)`, `hurt_head(T, f)`, `hurt_body(T, f)`, `block_p / slip_p / back_p(T, f)` - the shown numbers.
- `reaches(f, c, d)`, `full_reach(f, c)`, `dmg_of(f, c)`, `clinch_p(T, f)`, `feint_price(T, id)`, `slip_cost(T, f)`.
- `odds(G, k, id, ctx) -> {hit, crit, dmg, critDmg, stop, how, wrong, reach, parts}` - every number on a card, with its parts.
- `steps_of(G, k)`, `punches_at(G, k, d)`, `mv_of(plan)`, `dist_at(G, j)`, `plan_legal(G, plan) -> bool`.
- `answers(G) -> Array`, `ans_key(a)`, `seen_key(id)`, `same(a, b)`, `payable(G, k, extra)` (a stable sort, as in JS).
- `cd_for(T, f, id, how)`, `cd_left(f, id)` - cooldowns; `say / stat / roll / move / mid_move` - the log, stats, dice, feet.
F4Corner.gd: `corner_gives(T, f, pick)`, `breath_now(G, f)`, `corner_auto(G, k) -> 'legs'|'body'|'cut'`, `do_corner(G, k, pick)`.
F4Finish.gd: `finish(G)` (who has the lead and why, habits, exit step, walk-through, cooldowns, stamina back, the round card,
the judges, the corner), `set_corner`.
F4Data.gd: RING, START_X, RANGE_N, CRIT_MUL, CHIP, CARDS, BASICS, STYLES, TUNE (defaults), POOL, CORNER, BOT (defaults);
`rng_of(seed)`, `num(x)` (JS String(n)), `jround(x)` (Math.round), `clampv`, `stable_sort(arr, cmp)`, `norm(json)`.
F4Rng.gd: `new(seed)`, `next() -> float` - rngOf bit for bit (uint32 masks, the signed s >> 17 sign-extended by hand,
imul from 16-bit halves).

F4Bot.gd (the house bot)
- `F4Bot.new(level = 1, bot_over = {})`; `bot.lead(G, r) -> plan`, `bot.answer(G, r) -> ans`, `bot.react(G, r) -> choice`,
  r = an F4Rng (the game gives each corner its own, as the sim does: rngOf(s*7+3) / rngOf(s*11+5)).
- `choose_lead / choose_answer / choose_react(G, r, level, B)`, `plans_of(G)`, `plans_moves(G)`, `plain(p)`, `some(list, n, r)`,
  `lead_value(...)`, `trust_of(G, k)` (the JS WeakMap is G._trust on the real G), `persona_lead / persona_ans`.
F4BotSim.gd: `clone_g(G, seed)`, `value(G, X, k, B)`, `worth(f)`, `threat / pos`, `quick / settle`, `pattern(see, sk0)`,
`habit_answer(X, u, B)`, `guess_combo`, `likely_combos`, `scenarios`, `feint_rate`, `seed_of(r)`.

## Files
| file | lines |
|---|---|
| scripts/rules/fight4/F4Rng.gd | 41 |
| scripts/rules/fight4/F4Data.gd | 132 |
| scripts/rules/fight4/F4Core.gd | 447 |
| scripts/rules/fight4/F4Corner.gd | 69 |
| scripts/rules/fight4/F4Finish.gd | 229 |
| scripts/rules/fight4/F4Rules.gd | 489 |
| scripts/rules/fight4/F4BotSim.gd | 259 |
| scripts/rules/fight4/F4Bot.gd | 320 |
| tests/fight4_rules_match_test.gd | 164 |
| tests/fight4_bot_match_test.gd | 130 |
| tests/fight4_rules_edge_test.gd | 42 |
| proto/twohands/tools/fight4_dump.mjs | 98 |
| tests/fixtures/fight4/ default 748 KB, startmid 249 KB, switches 228 KB, corner 138 KB, edge 1.2 MB + README.md | |

## Ms per decision (the game calls the bot live)
Level 1: 64 ms on average, worst 326 ms. Level 2: 261 ms on average (under the 400 ms line), worst 0.9-1.2 s. In the JS it is
~5 ms. Where level 2's time goes: on a lead it runs, for every distinct (step, first punch, count, moves, guard) of its ~90 sampled
plans, a whole level-1 answer search (K = 6 guessed combinations x ~10-14 answers, each a full look-ahead), on top of the 90 x 6 plan
look-aheads level 1 already does; as defender it adds likelyCombos (every combination that fits x 4 look-aheads). The worst cases are
leads with full stamina at Mid, where the most plan keys are distinct. For the screen (GODOTFIGHT1B): run the bot's turn on a thread or
over frames, or cache the memo per decision; the numbers do not need to change.

## Branch table (step 6: every JS branch, grepped in the fixtures' log text and decisions)
Census script: E:\FightCamp\wt_tmp\GODOTFIGHT1A\census.mjs (not in the repo).

| branch | covered by |
|---|---|
| steps in / back before the punches, circle off the ropes, breath, guard up | fixtures (323 / 130 / 3 / 24 / 40) |
| movement cards between and after the punches (moves) | fixtures (lead plans with mid moves: 164) |
| answers: block high / low, slip, roll, clinch, trade, take it, step back made / caught | fixtures (all) |
| block, guard break, slip, crit, hit, miss, falls short, "it comes through" | fixtures |
| he moved into it, HURT, body drain, Stiff Jab push, chin holds, knockdown with the chin roll | fixtures |
| KO, body shot KO | fixtures (13 / 1) |
| win by knockdowns | ADDED edge (kdWin 2, kdWin 1) |
| clinch holds / fails, the referee's warning | fixtures |
| the referee's POINT for holding (holdWarn) | ADDED edge hand 'holding point' |
| trade stops the combination, jabLead | fixtures |
| feint bit (feintOpen 2) / held / punished (feintPunish window) | fixtures; feintOpen 1 ADDED edge |
| windows: counter (+ stay), hurt (cover / clinch / fire / keep), press (+ bank), backCounter short counter | fixtures; stay and bank ADDED edge (the house bot never picks them) |
| slipEnd "made him miss", too tired to go on, walk-through (1; 2 ADDED edge) | fixtures |
| the lead: keeps, knockdown, crit, countered, made him miss, broke the guard, hit air, jab, heavy miss, leadMore 1, clean punch, threw nothing, every punch stopped, the trade landed | fixtures |
| the lead: clinchLead (faster man), leadMore 2 (both texts) | ADDED edge |
| rounds 10-10 / 10-9 / 10-8 / 10-7; judges; tie 1 (damage) | fixtures |
| a draw; tie 2 (points over the bout); judge 0 (damage) and judge 1 (clean punches) | ADDED edge |
| corner: legs / body / head (CORNER3 smart pick), askCorner phase | fixtures |
| corner: old rule of thumb (cornerSmart 0), cornerBreath 0, cornerBreathN 0 | ADDED edge |
| crit parts printed: counter, fresh, the lead holds, he is punching, guard broken, the press, he is hurt, no stamina, ropes, jab, body, full reach, moved into it | fixtures |
| stCap (fractional stamina printed and carried: 715 lines) | ADDED edge (stCap 4 and 6; the switches fixture never hit the floor) |
| cooldowns cd / cdStyle 1 / cdAns; cdStyle 2 | fixtures; cdStyle 2 ADDED edge |
| slipFirst, slipSpd, clinchNoBack 0 and 1, holdAfterWarn 0, guardP 0, guardCost 2, redDmg 0, feintHalf, feintSee 0, feintRefund 0, feintCap 0 | ADDED edge |
| moves 0 (plansOf, the S587 one-step legality) | ADDED edge (random bot for the rules; house bot for the bot test) |
| forced roll: flipAt / flipTo, with and without flipSeed | ADDED edge (2 combos x 2 pairs) |
| BOT persona coast / shell | ADDED edge (bot test) |
| G.cornerOf (a driver's own corner function) | UNCOVERED by a fixture (it is a JS function; ported as a Callable array) |
| BOT posSample / posNext / posTurn / stVal / breathVal (all OFF) | NOT PORTED - F4Bot push_errors if one is set. ~150 JS lines of instruments (nextThreat, buyOf, positionCandidates) the house bot does not use |

## What does not match, and decisions made
- Nothing in the recorded bouts differs: 0 failures in all three tests.
- Math.random: none in fight4_rules.mjs or fight4_bots.mjs (grep).
- JS throws on an illegal plan / answer / reaction / corner; the port push_errors and leaves G unchanged (a game screen should not crash).
- CARDS and POOL stay constants (the sim's `tune=card.field:v` overrides are not ported; TUNE and BOT are per game / per bot).
- JSON numbers: Godot reads them as floats; `F4Data.norm` turns integer-valued ones back to ints so TUNE and the text match.
- Fixture switches.json: no switch made a bout throw, so none was dropped.
- The randomBot and the fixed LINES are not ported (not used by oddsBot); edge.json records their decisions, so the rules test needs no bot.

GODOTFIGHT1A DONE
