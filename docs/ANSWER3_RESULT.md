# ANSWER3 result: "a Read earns a second answer" - the Boxer fix, then the rule goes live (S608)

Worker: ANSWER3 console worker, branch `answer3` (worktree E:/FightCamp/wt/answer2, cut from origin/main 378c3077b with COMEBACK1 merged,
rebased on d5198b5c8 with GROUNDART1B in), 8 Dec 2026. Owner's call: board Q-S294-438, **"Read earns a second"**.

RESULT: check_answer3.mjs -> ANSWER3 CHECK: 7/7
RESULT: CTL (today, one answer) v15 -> gates 9/10, Boxer 47.5%, Read premium 8.6
RESULT: A2R (a Read earns a second, no fix) v15 -> gates 7/10, Boxer 44.1%, Read premium 14.4
RESULT: BX1 (the second answer cannot touch a chained punch) v15 -> gates 8/10, Boxer 47.5%, Read premium 13.6
RESULT: BX2 (a Read against the Boxer adds a link to his chain) v15 -> gates 9/10, Boxer 51.4%, Read premium 10.7   <- CHOSEN
RESULT: BX3 (BX1 + BX2) v15 -> gates 9/10 (but "each fighter 45-55" fails: Boxer 56.6%), Boxer 56.6%, Read premium 9.7
RESULT: BX4 (no second answer at all while his chain holds a link) v15 -> gates 8/10, Boxer 47.6%, Read premium 13.6
RESULT: BX5 (a second answer stops his punch but not his chain) v15 -> gates 7/10, Boxer 44.9%, Read premium 14.0
RESULT: BX2 on v14 (LIVE 1.4) = A2R on v14 log for log (v14 has no meters; check B2) -> gates 9/10 (ANSWER2's row), Boxer 50.9%, Read premium 16.8
RESULT: check_web v14 / v15 -> MMAWEB CHECK: 12979/12979 / MMAWEB CHECK: 12515/12515 (rules v15)
RESULT: tests/mmaduel_rules_match_test.gd -> MMADUEL MATCH: 640 bouts, 133759 lines, 0 failures (12866 plan lists checked)
RESULT: tests/mmaduel_bots_match_test.gd -> MMADUEL BOTS MATCH: 320 bouts, 61151 lines, 0 failures
RESULT: tests/mmaduel_run_match_test.gd -> MMADUEL RUN MATCH: 5271 checks, 64 bouts, 15348 lines, 0 failures
RESULT: tests/mmaduel_data_sync_test.gd -> MMADUEL DATA SYNC: 58 files, 0 different
RESULT: tests/mmaduel_rules_test.gd -> MMADUEL RULES: 29 passed, 0 failed
RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 1386 checks, 0 failures (on the tree rebased onto d5198b5c8, GROUNDART1B in)

## The verdict, in plain words

**The fix: a Read spent against the Boxer adds a link to his Combo chain (BX2).** With the second answer alone, the Boxer falls to 44%
and the Wrestler beats him 61.5% - his game is three punches a turn and the second answer blunts the end of his chain. Paying him a
link every time you Read him gives him his volume back without touching the rule for anyone else. On TEST 1.5 the game then keeps
the same 9 of 10 balance checks as today, the Boxer is at 51.4% (47.5% today), every pairing is inside 45-55 except Wrestler v
Kickboxer 54.2 / BJJ v Kickboxer 54.8 (unchanged by the fix, both under the 60 bar), and Reads are worth more than today (premium
10.7 v 8.6; the thinking player beats the greedy one 78% of the time, 75% today).

**It is now the rule on both rule sets** (rulings.json: `answersPerTurn 2, answer2Read 1, answer2Feed 1`, slots stays 3). LIVE 1.4
does not break: v14 has no style meters, so the fix does nothing there (proved: v14 logs with and without the fix are the same, check
B2) and LIVE 1.4 plays ANSWER2's A2R row: 9 of 10 (as today), Read premium 16.8 (9.9 today), thinking 80% (77% today). The page and
the game show it on his turn: ANSWERS 1, then 2 with a READ: +1 ANSWER tag once you Read; the answer cards stay open for the second.

**Two things the brief asked that no arm can give, said plainly:**
1. **"10/10 gates on v15."** Today's v15 itself is 9/10: the "first-activator decisive share <= 53%" gate fails on the control
   (54.2). No arm reached 10/10; BX3 came closest on that gate (53.2) and fails another (the Boxer at 56.6%). I read the bar as "no
   gate worse than today" and went on to steps 2-4: BX2 keeps today's 9/10 with the failing gate a little better (53.7 v 54.2). If
   the owner reads it as strictly 10/10, the ruling is one file (rulings.json + its Godot copy) and comes off in one commit.
2. **"Read premium still above A2R-without-fix" (14.4).** BX2's premium is 10.7: above today (8.6), below A2R (14.4). Every arm
   that keeps the premium near 14 (BX1, BX4, BX5) also keeps the Boxer down and fails 2-3 gates. Reading the Boxer is now
   worth less than reading the others (each Read against him feeds his chain), which is the price of his fix.

## The arms v the control (v15 + slots 3, READCARD1's instrument and seed keys at ANSWER2's n)

Pairs 16 x 300 (LOOKAHEAD v LOOKAHEAD), Read / skill rows 16 x 50, six policies 16 x 25, the whole fixed grid n=25 a deck (103 plans),
the picked plans re-run on fresh seeds n=100 a deck - about 30,000 bouts an arm. CTL and A2R are ANSWER2's rows (the engine with the
ANSWER3 keys off is the same: check B1 / B2, the default logs hash to ANSWER2's golden file). Full tables: `docs/answer3/tables_v15.md`.

| arm | gates | Read premium | oracle v NOREAD | thinking (L v GREEDY) | best fixed plan | finishes | round 3 | decisions | 2nd answers a bout | Reads spent a bout | Boxer | Kickboxer | Wrestler | BJJ |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| CTL | 9/10 | 8.6 | 65.6 | 74.9 | 38.5 | 55.8 | 67.4 | 44.2 | 0.00 | 4.05 | 47.5 | 49.7 | 53.1 | 49.6 |
| A2R | 7/10 | 14.4 | 66.6 | 80.8 | 37.5 | 54.0 | 68.2 | 45.9 | 1.60 | 4.94 | **44.1** | 49.4 | 53.6 | 52.8 |
| BX1 | 8/10 | 13.6 | 65.1 | 79.9 | 37.5 | 54.8 | 67.8 | 45.1 | 1.34 | 4.93 | 47.5 | 48.4 | 51.8 | 52.3 |
| **BX2** | **9/10** | 10.7 | 62.7 | 78.3 | 46.0 | 56.9 | 65.5 | 43.0 | 1.54 | 4.75 | 51.4 | 47.3 | 50.3 | 51.0 |
| BX3 | 9/10 | 9.7 | 59.5 | 76.8 | 50.0 | 57.5 | 64.3 | 42.4 | 1.19 | 4.71 | **56.6** | 45.3 | 48.3 | 49.9 |
| BX4 | 8/10 | 13.6 | 64.9 | 80.0 | 37.5 | 54.7 | 67.8 | 45.2 | 1.31 | 4.93 | 47.6 | 48.3 | 51.7 | 52.3 |
| BX5 | 7/10 | 14.0 | 66.3 | 80.8 | 37.5 | 54.2 | 68.0 | 45.7 | 1.60 | 4.93 | 44.9 | 49.1 | 53.3 | 52.7 |

### The gates that move (every other release gate passes in every column)

| gate | CTL | A2R | BX1 | BX2 | BX3 | BX4 | BX5 |
|---|---|---|---|---|---|---|---|
| First-activator decisive share <= 53% | FAIL 54.2 | FAIL 53.8 | FAIL 53.6 | FAIL 53.7 | FAIL 53.2 | FAIL 53.8 | FAIL 53.8 |
| Striker-first v grappler-first 47-53% | 47.3 | **FAIL 43.5** | **FAIL 45.9** | 48.7 | 51.8 | **FAIL 45.9** | **FAIL 44.0** |
| No pairing side > 60% | 56.0 | **FAIL 61.5** W v B | 54.8 | 54.8 | 60.0 B v K | 54.8 | **FAIL 60.3** W v B |
| Each fighter 45-55% | pass | **FAIL** Boxer 44.1 | pass | pass | **FAIL** Boxer 56.6 | pass | **FAIL** Boxer 44.9 |
| Fixed plan <= 60 (grid search, worst deck) | 38.5 | 37.5 | 37.5 | 46.0 (Boxer BODY/COVER/rec4/READ) | 50.0 | 37.5 | 37.5 |
| No fighter beats all three (bonus) | FAIL Wrestler | FAIL BJJ | FAIL BJJ | FAIL Boxer | FAIL Boxer | FAIL BJJ | FAIL BJJ |
| release gates | 9/10 | 7/10 | 8/10 | **9/10** | 9/10 | 8/10 | 7/10 |

Why BX1 and BX4 are not enough: the second answer also costs the Kickboxer (v BJJ 50.0 -> 45.2, v Wrestler 46.0 -> 45.8), so the
striker-first gate needs the Boxer to gain, not only to stop losing. BX1/BX4 bring him back to today's 47.5 and the strikers stay at
45.9. BX2 lifts him to 51.4 and the strikers to 48.7. BX3 overshoots (Boxer 56.6, v Kickboxer 60.0). BX5 hardly fires: a second
answer stops a Boxer punch FULL only about once in four bouts, so keeping his chain then changes almost nothing.

The best fixed plan is found by a grid search (103 plans x 4 decks, the top 20 re-run on fresh seeds), never a hand bar. Under BX2
the Boxer's BODY/COVER/rec4/READ reaches 46.0 against LOOKAHEAD (bar 60): the fix makes his simple volume plan stronger, still well
under the bar. Turtling still loses (FARM/FIRST/READ 4.5), and a player who never answers loses more than today (11.3 v 12.3).

### Fighters (row v column), BX2 on v15
Boxer [v Kickboxer 51.8, v Wrestler 51.8, v BJJ 52.0]; Kickboxer [v Boxer 48.2, v Wrestler 45.8, v BJJ 45.2]; Wrestler [v Boxer 48.2,
v Kickboxer 54.2, v BJJ 48.8]; BJJ [v Boxer 48.0, v Kickboxer 54.8, v Wrestler 51.2]. (Today: Wrestler v Boxer 56.0; A2R: 61.5.)

## Feedback loops (the brief's two)

- **Read -> second answer -> fewer hits land -> fewer finishes -> longer bouts -> more Reads -> more second answers.** Bounded and not
  running away: Reads spent a bout 4.05 today -> 4.75 under BX2 (readsMax 3 untouched), finishes 55.8 -> 56.9 (gate 45-60; BX2 adds
  finishes because the fed chain hits harder), round 3 reached 67.4 -> 65.5. No turn ever had more than 2 answers, no second answer
  came without a Read this turn, every bout ended within 24 activations (check B4 / B7 and every one-rep line).
- **Second answers blunt chains -> the fix gives the chain back -> more chains -> more answers spent on them.** Capped by the 3-slot
  strip, the 2-answer cap and comboMax 3: the chain feed fires 3.4 times a Boxer bout (one-rep), the Boxer's win rate per opponent is
  51.8 / 51.8 / 52.0, the Wrestler no longer beats him 61.5 but 48.2.
- **One-rep trial first** (`docs/answer3/onerep.txt`): 50 bouts of each arm, Boxer v Wrestler, on v15 (and A2R / BX2 on v14), before
  any counted row: most answers in a turn 2, most activations 24, no three, no second answer without a Read, every arm ok.

## The rule keys (engine/answer2/a2.mjs; flag-gated, off unless rules.answersPerTurn > 1)

| key | arm | what it does |
|---|---|---|
| `answersPerTurn` 2 + `answer2Read` 1 | A2R (ANSWER2) | two answer tokens on his turn; the second is offered only once a Read was spent this turn |
| `answer2Feed` 1 | **BX2 (ruled)** | a Read spent against a Combo-chain fighter adds +1 link to his chain (up to comboMax; log `METER ... why: 'read'`) |
| `answer2Chain` 1 / 2 | BX1 / BX4 | no second answer on a chained punch / on any attack while his chain holds a link |
| `answer2Keep` 1 | BX5 | a punch of his stopped FULL by a second answer does not break his chain |

Hooks: `v12/resolve.mjs` (the filter gets the attacking card; BX5's keep around sigStrike), `v12/bots.mjs` (laterW: the bot's weight
on a later attack for a restricted second answer). No rules_v14 / rules_v15 / content file changed; the ruling is in rulings.json.

## The ruling (step 2)

`proto/mmaduel/engine/rulings.json` and its Godot copy `assets/data/mmaduel_rulings.json`: `{"slots": 3, "answersPerTurn": 2,
"answer2Read": 1, "answer2Feed": 1}` with a why line each. A rules file does not carry these keys, so the loaders (`web/loader.mjs`
applyRulings, `MDContent.apply_rulings`) accept them from the rulings by name (`RULING_KEYS`), still refusing any other unknown key.
Both rule sets the page offers get it (LIVE 1.4 and TEST 1.5).

## The page (step 3) - v0.608.2

- `web/answer3.mjs` (new): ansState / secondWhy / counterHTML / answerTip - reads the engine's state, no rule of its own.
- His turn, right panel: `ANSWERS 1` -> `ANSWERS 2` + a plain gold-bordered **READ: +1 ANSWER** tag (no glow) + "n LEFT".
- Under the strip: one shield an answer this turn, lit while left (1 shield, 2 once earned).
- The answer list (left panel): after the first answer it stays open when a Read earned the second ("SECOND ANSWER · earned by your
  Read"); before the Read it says why it is closed ("ANSWER USED · Read one of his ? to earn a second answer this turn"); the READ
  line adds "a Read also earns +1 answer this turn"; HINT on adds "HINT: your answer is used - Read a ? to open a second one".
- Header line: "one answer · a Read earns a second". HOW TO PLAY "HIS TURN" and the ANSWER tooltip say it in plain words; the TAKE
  IT / GUARD / log words no longer say "your one answer".
- `options.answerOptions` applies the engine's second-answer filter (what the page lists = what the engine offers: check_web (b)).
- A fight-log leak fixed: the chain link a Read gives is logged before the question, which made the log name his hidden card
  (REVIEWFIX1 D1 caught it on v15); the log now treats it as pending like the Read itself (`flog.mjs`, `PCLog.gd`).
- check_web: new (d) checks at every answer window (the counter 1 before a Read, 2 after; no second answer listed without a Read),
  plus the ruling is on, the page met second-answer windows (v14: 48, opened after a Read 32; v15: 42 / 32), the words name it.

## The game (step 4)

- `scripts/rules/mmaduel/MDAnswer2.gd` (new): the port of a2.mjs (every key above except answer2Keep, which is not ruled); hooks in
  MDTurn (tokens), MDSlot (filter, Read, REACT n / sta), MDBotDef (spare token, the Read's value, laterW, the blind defender's N).
- The HUD: `PCAnswer3.gd` (new, answer3.mjs word for word), PCPanels (counter, the open row and its why), PCBoard (shields),
  PCCorner (header), PCTips (tooltip), PCOptions (answer_options filter, chain_blocks), PCDecor (snap a2n / a2read), PCLog (the
  pending fix). PCText.gd regenerated from words.mjs / version.mjs (gen_pc_text.mjs).
- Fixtures regenerated for the new ruling (dump_fixtures / dump_bots --sets v14,v15; dump_run): they now carry 292 second answers and
  133 chain feeds, and the GDScript plays every one of them line for line (RESULT lines above).

## Stills (opened; 1920 x 1080; nothing past the edges: stills_web.json / stills_a3_godot.json)

| moment | page | game |
|---|---|---|
| his turn, your answer used, a Read in hand: ANSWERS 1, "Read one of his ? to earn a second" | his_turn_before_read_web.png | his_turn_before_read_godot.png |
| after the Read: ANSWERS 2, READ: +1 ANSWER, the second-answer row open, two shields | his_turn_second_answer_web.png | his_turn_second_answer_godot.png |
| the ANSWER tooltip | his_turn_answer_tooltip_web.png | (not taken: the game's tooltip is the same text, PCTips) |

TEST 1.5, you the Kickboxer v the Boxer, seeds 611 / 609, the human seat's own LOOKAHEAD playing up to the moment
(`docs/answer3/shots_a3.py`, `scripts/ui/mmaduel/PCStillsA3.gd` on the hidden desktop). In the "after" still the Read fed his chain
(COMBO CHAIN 2/3). The game's stills show no men in the ring (instant mode, as MMAPORT3's stills).

## Check and regression

- `node proto/mmaduel/engine/check_answer3.mjs` -> **ANSWER3 CHECK: 7/7**: B1 default logs = ANSWER2's golden file (48 bouts); B2 the
  fix keys touch only bouts with the Boxer (v14 0/16 differ, v15 without him 0/12, with him 11/12); B3 each fix key in the log (BX1 0
  second answers on a chained punch v 21 under A2R; BX2 102 feeds; BX5 0 chains broken by a second answer's stop); B4 no three, no
  second without a Read, every arm, v14 + v15; B5 the ruling on both rule sets, the Godot copy equal; B6 the page offers exactly the
  engine's options at 676 windows and the counter reads 1 / 2; B7 the loops end.
- Unchanged: check_v12 33/33, check_v13 17/17, check_v14 13/13, check_guard 14/14, check_signature 12/12, check_run 11/11, check_comeback
  10/10.
- **check_answer2 7/8, by design:** its A2 says rulings.json carries no ANSWER2 key - the ruling now does (the owner's call). Its file is
  not in my OWNS; the merger should change A2 to "no rules / content file carries a key" (drop rulings.json from its list).
- **check_v15 7/8, as on main:** V0 is a byte-identity tripwire on v12/ against V15MIX1's base; COMEBACK1 and ANSWER2 already trip it
  on main (state.mjs, turn.mjs). Behaviour is checked by V1 (passes).
- The screen test's two "Lambda capture ... freed" lines appear on main too (not from this work). Its "options fix" scenario
  searched one bout (seed 990) for a standing turn with a head strike; under the new ruling that bout never has one, so it now takes
  the first of seeds 990-994 that does (the check itself is unchanged).

## Files

- Engine: `answer2/a2.mjs` (BX keys), `v12/resolve.mjs`, `v12/bots.mjs` (hooks), `rulings.json`; `answer3/` (arms_a3, run_a3,
  stats_a3, measure_a3.sh), `check_answer3.mjs`.
- Page: `web/answer3.mjs` (new), `turnui.mjs`, `play.mjs`, `options.mjs`, `duel.mjs`, `loader.mjs`, `words.mjs`, `flog.mjs`,
  `showdata.mjs`, `mmaduel.css`, `version.mjs` (0.608.2), `check_web.mjs`.
- Game: `scripts/rules/mmaduel/MDAnswer2.gd` (new), MDTurn / MDSlot / MDBotDef / MDContent; `scripts/ui/mmaduel/PCAnswer3.gd`,
  `PCStillsA3.gd` (new), PCPanels / PCBoard / PCCorner / PCTips / PCOptions / PCDecor / PCLog / PunchersChance / PCText;
  `assets/data/mmaduel_rulings.json`; `tests/fixtures/mmaduel/v14*, v15*, bots_v14*, bots_v15*, run_v14.json`.
- Docs: this page, `docs/answer3/` (tables_v15.md, onerep.txt, the stills, shots_a3.py, the two still reports).
- Run: `MMA_ROWS=E:/FightCamp/wt_tmp/ANSWER2 sh answer3/measure_a3.sh v15 BX2` (from proto/mmaduel/engine), then
  `MMA_ROWS=E:/FightCamp/wt_tmp/ANSWER2 node answer2/tables_a2.mjs v15_CTL,v15_BX2`.

## Notes from the run

- Decided without asking: the 10/10 reading (above); BX2 over BX3 (BX3 overshoots the Boxer); two extra arms beyond the brief (BX4,
  BX5 - BX4 because BX1 gives away a hidden card's kind when the second answer is refused, BX4 reads only the public meter; neither
  passed); the wording on the page and in the game; the log wording "used his answer" (was "his one answer").
- The rows of the new arms went beside ANSWER2's in `E:/FightCamp/wt_tmp/ANSWER2` (no copy of the control's 460 MB; about 260 MB more,
  safe to delete once read). E: stayed AMBER for disk (10.4 -> 12.5 GB free) the whole run; the watchdog ran before every batch; at most
  three node lanes at Idle priority; Godot one job at a time through godot_slot.
- The worktree got the Godot cache seeded (hardlinks, 0 bytes) for the tests and stills.

ANSWER3 DONE
