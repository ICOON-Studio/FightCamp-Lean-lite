# MMAPORT2 result - the MMA Duel bots in GDScript + MMACORE4's ruleset as game data, bot for bot with the JS (S606)

Branch `mmaport2` (worktree E:/FightCamp/wt/mmaport2, cut from origin/main 65e27c1bf: MMAPORT1 + MMACORE4 merged). Puncher's
Chance now has the opponent the balance numbers were measured with. The GDScript bots play the same 192 recorded bot-v-bot bouts
as the JS bots with no differences: every decision, every log line, every end block. The game's fight is MMACORE4's final
ruleset, loaded from `assets/data/mmaduel_rules_v13.json`.

RESULT: tests/mmaduel_bots_match_test.gd -> MMADUEL BOTS MATCH: 192 bouts, 35347 lines, 0 failures (58455 ms)
RESULT: tests/mmaduel_rules_match_test.gd -> MMADUEL MATCH: 384 bouts, 78148 lines, 0 failures (7939 plan lists checked, 31127 ms)
RESULT: LOOKAHEAD commit -> median 19.9 ms, max 182.8 ms
RESULT: tests/mmaduel_rules_test.gd -> MMADUEL RULES: 29 passed, 0 failed
RESULT: tests/fight4_rules_match_test.gd -> FIGHT4_RULES_MATCH failures=0 bouts=83 lines=15135 (1418 ms)
RESULT: tests/file_limits_test.gd -> FILE_LIMITS failures=0 (the 13 MD files are 67-362 lines)
RESULT: node proto/mmaduel/engine/check_v12.mjs -> MMACORE3 CHECK: 33/33
RESULT: node proto/mmaduel/engine/check_v13.mjs -> MMACORE4 CHECK: 17/17 (unchanged: no file under proto/mmaduel/engine outside dump/ was touched)

## Modules (scripts/rules/mmaduel/, RefCounted + static funcs, no nodes; MDBot is a RefCounted instance)

| file | lines | what |
|---|---:|---|
| MDBot.gd | 187 | NEW. The entry: `MDBot.new(kind, seed, opts)`, `answer(st, pending)`; LOOKAHEAD's commit, GREEDY, RANDOM, DEFEND, ATTACK_NODEF, REACTIVE |
| MDBotDef.gd | 298 | NEW. The defence of v12/bots.mjs: harm, prevented, misfitCost, belief, bestReaction, voi, makeDefender read / react, tellDefender react |
| MDSim.gd | 222 | NEW. v12/sim.mjs: determinize, fastCommit, simulate, evaluate (side, rangeFit), quickEV, planEV |
| MDView.gd | 67 | NEW. v12/view.mjs: publicStrip (with tellBand / tellHide), currentSlot, readCard, knownOut, handIds |
| MDContent.gd | 199 | + `load_tune(path)`, content file + deck set per ruleset |
| MDJudges.gd | 141 | + v13/judge13.mjs: roundEdge, judgeCards13, decideBout13 |
| MDOdds.gd | 276 | + specBonus, coverMinus, rx_odds (coverCap), misfit_punished |
| MDResolve.gd | 327 | + rollContest with rxOdds, specCounter, misfitPunish in strike and control |
| MDSlot.gd | 271 | + cover_left (coverPerRound) in the reaction options, the cover count on a Basic Cover |
| MDTurn.gd | 362 | + momentum at the bell and decideBout13 under mustScore / boutTiebreak; `enumerate_plans(..., with_proj)` |
| MDRules.gd | 190 | new_bout reads the tune's content file and deck set |
| MDRng.gd, MDState.gd | 74, 237 | unchanged |

Game data: `assets/data/mmaduel_rules_v13.json` and `assets/data/mmaduel_content_v13.json` are byte copies of
proto/mmaduel/engine/rules_v13.json and content_v13.json (the v13 deck set, the BJJ Power 3 stats).

## The bot API - what the game calls

```
var tune := MDContent.load_tune()                     # res://assets/data/mmaduel_rules_v13.json: rules + _content + _decks
var st := MDRules.new_bout(tune, "fighter_kickboxer", "fighter_bjj_technician", seed)
var bot := MDBot.new("LOOKAHEAD", seed_b, {})          # the game's opponent
var p := MDRules.pending(st)
if p.who == bot_seat:  ->  MDRules.<p.what>(st, p.who, bot.answer(st, p))
```

- `answer(st, pending)` returns what MDRules takes: commit -> `[{iid, zone}]`, read -> a strip slot 0-3 or null, react -> one iid
  of pending.opts or null, discard -> an iid (the engine's default_discard: the JS bots have no discard of their own).
- Kinds: LOOKAHEAD (opts k1 3, k2 8, top 6, reads, react, oracle), LOOKAHEAD_NOREAD, LOOKAHEAD_NOREACT, LOOKAHEAD_ORACLE (control
  arm only: it peeks at hidden cards), GREEDY, REACTIVE, RANDOM, DEFEND, ATTACK_NODEF. The brief's DEFENDER is an alias of
  DEFEND: the full always-defend bot of the JS (makeDefend). makeDefender is the defence object that LOOKAHEAD and REACTIVE use;
  it is not a bot on its own.
- Information parity: a bot reads the strip, the revealed cards, the public piles and the history only through MDView, plus
  its own hand and the public decklists. LOOKAHEAD samples re-deal the opponent's unseen cards (determinize).
- Each bot has its own generator (MDRng.make_rng(seed)); it never touches the bout's rng. The tests seed it
  hashSeed(boutSeed, 'a' | 'b'), as v12/run.mjs does.
- `bot.last_ms`: how long the last commit took.

## Match numbers per set

Bot fixtures (`tests/fixtures/mmaduel/bots_<set>.json` + 16 parts each, made by `proto/mmaduel/engine/dump/dump_bots.mjs`):
16 pairings x 4 bouts per set. Seat pairs by bout: LOOKAHEAD-LOOKAHEAD, LOOKAHEAD-GREEDY, DEFEND-LOOKAHEAD, RANDOM-LOOKAHEAD,
GREEDY-DEFEND, LOOKAHEAD-REACTIVE, RANDOM-GREEDY, DEFEND-RANDOM (8 bouts each). Seeds hashSeed('mmaport2', set, fa, fb, i).

| set | ruleset | bouts | log lines | bot decisions | endings | failures |
|---|---|---:|---:|---:|---|---:|
| v12 | v1.2 as written | 64 | 12,243 | 4,005 | 49 decisions, 15 draws | 0 |
| v13 | rules_v13.json (MMACORE4 final) | 64 | 11,801 | 4,654 | 34 dec, 20 KO, 7 TKO body, 2 sub, 1 draw | 0 |
| v13_levers | v13 + the six levers it leaves off, on | 64 | 11,303 | 4,489 | 32 dec, 23 KO, 7 TKO body, 1 sub, 1 draw | 0 |

v13_levers (coverCap, coverPerRound 2, coverMinus 1, specBonus 1, misfitPunish 1, tellBand) was not asked for. I added it
because the final ruleset leaves those levers off, so no other fixture would test their branches. It has 75 MISFIT_PUNISH lines,
and the bots' band-filtered beliefs run on every attack tell.

Rule fixtures (MMAPORT1's dump_fixtures.mjs plus a `v13` set, rules only):

| set | bouts | log lines | decisions | commits (plan lists checked) | failures |
|---|---:|---:|---:|---:|---:|
| v12 | 128 | 26,682 | 9,288 | 3,070 | 0 |
| all3_spec | 128 | 26,693 | 9,944 | 2,528 | 0 |
| v13 | 128 | 24,773 | 9,515 | 2,341 | 0 (58 KO, 60 decisions, 7 TKO body, 3 submissions) |

The v12 and all3_spec rule fixtures are byte-identical after the re-dump (same git blob hashes). The v13 sets play from
`MDContent.load_tune("res://assets/data/mmaduel_rules_v13.json")`, so the game-data file itself is what is tested. The TUNE parity
check holds that file key for key against the JS rules.

Sizes: bot fixtures 4.2 MB in 51 files, v13 rule fixtures 3.0 MB in 17 files; the biggest file is 238 KB, under the 2 MB limit.

The test can go red. Each of four mutants failed it within the first 36 bouts (`-- --max 12` = 12 bouts a set):
- evaluate: the Read weight 0.9 -> 0.91: 2 failures;
- the tell defender tries EVADE before BLOCK: 15 failures;
- the belief drops the tellBand zone filter: 7 failures, all v13_levers;
- LOOKAHEAD keeps the LAST of tied plans instead of the first: 27 failures.
Each failure names the first bot decision where the bout went apart, the JS answer and the GDScript answer, then the first log line
that differs.

## The v13 keys MMACORE4 added that MDRules did not implement - all ported line for line from the flag-gated v12/*.mjs branches

| key | final value | where |
|---|---|---|
| specCounter | 1 | MDResolve.spec_counters: a FULL by a fitting specialist hits back N to the head (strike + control); MDBotDef.prevented counts it |
| mustScore | true | MDJudges.round_edge / judge_cards13 / decide_bout13; momentum at the bell (MDTurn.advance); MDSim.evaluate's round edge |
| boutTiebreak | true | MDJudges.decide_bout13: a level bout goes to raw damage, then control |
| tellHide | true | MDView.public_strip: the strip never shows the timing class |
| coverCap | false | MDOdds.rx_odds, MDResolve.roll_contest(rc), MDBotDef.prevented |
| coverPerRound | 0 | MDSlot.cover_left in react_options and the bots' option list; the count in apply_react |
| coverMinus | 0 | MDOdds.reaction_score |
| specBonus | 0 | MDOdds.reaction_score |
| misfitPunish | 0 | MDOdds.misfit_punished; MDResolve strike (+N damage) and control (+N control); MDBotDef.misfit_cost |
| tellBand | false | MDView.public_strip (band), MDBotDef.belief / band_of |
| stakesSpecOnly | true | already in MMAPORT1 |

Every flag reads `st.rules.get(key, off)`, so v12 and all3_spec play exactly as before. RULES_V12 is unchanged, as in the JS.

## LOOKAHEAD timing (this PC, headless, over the 1,414 LOOKAHEAD commit decisions in the bot fixtures)

Median 19.9 ms, max 182.8 ms (other runs: 19.2 / 180.5, 20.1 / 180.1). That is far under the 1.5 s bound, so no cut to k1 / k2 / top
is proposed. The JS takes a median of 1.3 ms and a max of 19.6 ms, so GDScript is about 10-15x slower: a full 180-plan
enumeration with 588 samples still takes under 0.2 s.

## Where JS and GDScript differ, and how each is handled (on top of MMAPORT1's list)

- determinize's canonical deck sort: the JS sorts with `(x, y) => inst[x] < inst[y] ? -1 : inst[x] > inst[y] ? 1 : x - y`. Card ids
  are ASCII, so JS UTF-16 code-unit `<` and GDScript String `<` (code points) give the same order. The comparator is total (an
  iid is unique), so the sort being stable or not cannot matter. `sort_custom(func(x, y): inst[x] < inst[y] or (inst[x] == inst[y]
  and x < y))`. The numeric `.sort((x, y) => x - y)` of the iids is `Array.sort()` on ints.
- LOOKAHEAD's `scored.sort((x, y) => y.v - x.v)` depends on V8's stable sort: equal values keep the enumeration order.
  sort_custom is not stable, so each entry carries its index and ties go to the lower index (mutant 4 shows this matters).
- Float bit-equality: evaluate, harm, prevented, belief and quickEV are written in the JS operation order and grouping, e.g.
  `2 * crit / 100` as (2 * crit) / 100.0, and `v += a + b - c ...` as one expression added once. Every JS `x / 100` on ints is
  `/ 100.0`, because GDScript int / int truncates. `Math.pow(1 - h / max, 3)` is `pow(1.0 - float(h) / float(mx), 3.0)`: it gave the
  same doubles on every sample, so no plan ranking diverged.
- `{...}[c.kind] || 1` (harm's weight table): a weight of 0 becomes 1, as in the JS. `(R.partial || 1)` likewise.
- JS `id + ':' + null` keys ("jab:null") never match a history key; the GDScript zone-null case adds 0, which is the same.
- rangeFit's cache is keyed by decklist + range, as in the JS, and cleared when the card table changes (v12 and v13 cards differ;
  the JS cache would mix them in one process if two rulesets shared a decklist - none do).
- enumeratePlans' `proj` (the projection each GREEDY card is valued on) is `enumerate_plans(st, pi, cap, true)`: one extra clone
  per step, only for GREEDY.
- simulate's controllers: the attacker never reads or reacts, and the tell defender never Reads. So a sample is MDSlot's
  slot_begin -> react_window -> apply_react(tell_react) -> slot_finish, then the end of the activation with default discards.
  This is the JS resolveSlot(s, ctl, k) + endActivation(s, null).
- makeDefender's own option list (hand reactions without a legality check, plus Basic Cover while it is left) differs from the
  engine's reactOptions, as in the JS. Both are kept.
- The rules file is the TUNE: `load_tune` returns its "rules" plus `_content` / `_decks`. MDContent.rules() drops "_" keys, so they
  never reach st.rules. Like loadRulesV13, it refuses a file that is missing a RULES_V12 key.

## Pack check

Done in a throwaway project, E:/FightCamp/wt_tmp/MMAPORT2/packcheck (MMAPORT1's pattern: the repo's export_presets.cfg verbatim,
the 13 MD scripts, the four mmaduel JSONs, decoy docs/ and tests/ JSONs). `--export-pack "Windows Desktop"` took 6 s with no
re-import of this worktree. `--main-pack packcheck.pck --script res://pack_probe.gd` prints
`PACK_PROBE tune_error= rules_version_file=true content_v13_in_pack=true docs_in_pack=false questions=98 over={... "method":"DECISION",
"tbRounds":3 ...}`: inside the pack, load_tune reads the ruleset and a whole LOOKAHEAD v LOOKAHEAD v13 bout runs to its decision.
The four new scripts' .gd.uid files come from that export, so they are committed as MMAPORT1's were.

## Stale check (the brief's fixture loop)

Before the last commit: origin/main has no new commit under proto/mmaduel/engine. A re-dump of all sets from this tree gives
the same 102 fixture files, blob for blob.

## Notes from the run (decided without asking)

- I worked in the worktree and branch my launch line named (WORKER_S566's main-checkout rule is for the Arena briefs).
- The watchdog read GREEN before the Godot batches (46 C, E: 20 GB free). Every Godot run went through godot_slot. I ran at most
  one node process and two Godot jobs at a time, and no whole-project export.
- During the mutant runs, one restore (an edit back to an empty string) failed. I put the three lines back by hand and checked
  them with grep, then ran the full suite again on the restored code. That run is the RESULT above.
- tools/run_tests.sh: only the TESTS line changed (+ mmaduel_bots_match_test).

MMAPORT2 DONE
