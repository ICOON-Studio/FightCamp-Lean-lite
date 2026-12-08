# ANSWER2 result: two answers on his turn, a measured trial against today's rules (S607)

Worker: ANSWER2 console worker, branch `answer2` (worktree E:/FightCamp/wt/answer2, cut from origin/main 88f0722c0), 8 Dec 2026.
Engine: v14 (rules_v14.json) and v15 (rules_v15.json), both with the owner's ruling slots 3 (rulings.json), READCARD1's bots and
seed keys. Every arm and the control ran with slots 3. Node only; at most two node processes at once, at Idle priority.

RESULT: check_answer2.mjs -> ANSWER2 CHECK: 8/8
RESULT: control (1 answer, slots 3) -> gates 9/10 (v14), 9/10 (v15)
RESULT: A2 (two answers, free) v14 -> gates 9/10, finishes 51.0%, Read premium 12.3, thinking premium 76.2
RESULT: A2B1 (the second costs 1 breath) v14 -> gates 9/10, finishes 55.3%, Read premium 12.4, thinking premium 76.9
RESULT: A2BC (the second only Basic Cover) v14 -> gates 10/10, finishes 50.8%, Read premium 12.6, thinking premium 76.0
RESULT: A2R (the second only after a Read) v14 -> gates 9/10, finishes 54.0%, Read premium 16.8, thinking premium 80.4
RESULT: A2BC v15 -> gates 7/10, finishes 51.1%, Read premium 8.6, thinking premium 77.0
RESULT: A2R v15 -> gates 7/10, finishes 54.0%, Read premium 14.4, thinking premium 80.8

(thinking premium = LOOKAHEAD's score v GREEDY; control: 76.8 on v14, 74.9 on v15)

## The verdict for the owner

**What a turn of his feels like.** Today you get one answer per opponent turn. With two, you can answer his first attack and still
have one left for the next. It happens less often than it sounds. Most turns still get none or one answer, because you only spend
one when it is worth it. Two answers are given in about 1 of every 8 of his turns on v14 and 1 in 12 on v15. Answers per turn go
from 0.58 to 0.70. His third card is answered much more often (36% -> 60%) but it still lands about as often (68% -> 66-69%). The
second answer is almost always Basic Cover, and Basic Cover only blunts a hit: the hit still lands, for less.

**Each arm in one line:**
- **A2, two free answers:** fights get longer (finishes 58% -> 51%), Reads are worth more (premium 9.9 -> 12.3), the four fighters
  even out. 9 of 10 gates, the same as today.
- **A2B1, the second costs 1 breath:** almost nobody pays (a second answer in 3% of turns), so it is today's game with a rarely used
  extra. 9 of 10.
- **A2BC, the second may only be Basic Cover:** on v14 the only arm that keeps all 10 gates. It plays like A2, because the second
  answer was Basic Cover 87% of the time anyway. But "first activator decisive" passes at 52.5 against a bar of 53, and today's game
  fails it at 54.5. That difference is close to the noise of this sample.
- **A2R, the second only after a Read this turn:** the most thinking. A Read now opens a second answer as well as showing his card,
  so Reads are worth much more (Read premium 9.9 -> 16.8, oracle 68.6 -> 73.0) and the thinking player beats the greedy one 80% of the
  time (today 77%). The cost: on v14 the BJJ fighter edges all three others (51-52% each), which fails one gate.

**On the current rules (v15: the Guard + the four meters) no arm keeps the gates.** Both arms I carried over (A2BC and A2R) drop to
7 of 10, for one reason: **the Boxer.** His game is volume: three punches a turn and his Combo meter. A second answer blunts the end
of his chain. He falls from 47.5% to 43-44%, the Wrestler beats him 61-62% (the bar is 60), and strikers fall to 42-44% against
grapplers (bar 47-53). The grapplers throw one big attack a turn, so a second answer costs them almost nothing.

**What it costs the game:** about 4-7 points fewer finishes (still inside 45-60), more fights to the cards, a weaker Boxer on v15. It
does NOT make Reads worth less: in every arm they are worth the same or more. The defender spends a few more Reads (3.9 -> 4.2-5.2 a
bout), because a known card is now worth answering even after he has answered once.

**My recommendation:** keep one answer per turn for now. If you want two, A2R ("Read him to earn a second answer") is the one worth
building. It rewards thinking the most, and it is the one with a reason inside the game. But on v15 it first needs a Boxer fix,
which is a separate probe. Two ideas: the second answer cannot touch a Combo chain card, or the Boxer gets a volume edge back. No
page or rules file has changed. The page and rulings.json are a separate step, after your yes.

## The rule keys (flag-gated, all off by default)

| key | arms | what it does |
|---|---|---|
| `answersPerTurn` | A2, A2B1, A2BC, A2R = 2 | the defender holds this many answer tokens on each attacker turn (absent or 1 = today: `o.token = 1`) |
| `answer2Cost` | A2B1 = 1 | every answer after the first costs this much breath; offered only while he has it |
| `answer2Basic` | A2BC = 1 | every answer after the first may only be Basic Cover (`basic_cover`; on v15 not the Guard) |
| `answer2Read` | A2R = 1 | an answer after the first is offered only once he has spent a Read on this attacker turn |

The first answer of a turn is always today's (every card, the Guard, the Read payoff). The arms are `answer2/arms_a2.mjs`: the base
rules file + `{slots: 3}` + the arm's keys. No rules, content or rulings file carries a key (check A2).

**How the bots use a second answer.** It is the same reactOptions loop as today; only the token count replaces the one-answer flag.
- LOOKAHEAD / REACTIVE (`makeDefender.react`) look at this attack and the ones still to come. With one token left they keep it for a
  later attack if that is worth more (today's rule). With a spare token they answer now when it is worth it (0.25). They hold back
  only by how much the limited second answer (Basic only / needs a Read / costs breath) would lose on the later attack.
- A second answer that costs breath is priced at 0.5 a point (GUARDPOOL1's convention).
- Under A2R, a Read counts as worth at least the answer it would unlock.
- GREEDY and the in-simulation defender (`tellDefender`) answer the first N attacks they see, where N is the token count. Today N = 1,
  the same "first attack only" rule.
- DEFEND already answers whatever it is offered.

## The arms v the control

Instrument per arm (READCARD1's modes and seed keys at a smaller n): pairs 16 x 300 (LOOKAHEAD v LOOKAHEAD), the three Read / skill rows
16 x 50, the six policies 16 x 25, the whole fixed grid n=25 a deck (87 plans on v14, 103 on v15), and the picked plans re-run on fresh
seeds n=100 a deck. Each arm used about 27,000-30,000 bouts. The control re-measured here matches READCARD1's FINAL14_S3: premium 9.9 / 9.9,
oracle 68.6 / 68.6, thinking 76.8 / 76.8, 9/10 with the same failing gate.

### v14 + slots 3 (all four arms)

| arm | release gates | Read premium | oracle v NOREAD | thinking (L v GREEDY) | best fixed plan | finishes | round 3 | decisions | answers a defended turn | turns with 2 answers | second answers a bout (Basic Cover share) | Reads spent a bout | 3rd attack card: a bout / answered / lands | 1st lands | 2nd lands |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|---:|
| CTL | 9/10 | 9.9 | 68.6 | 76.8 | 40.0 | 57.6 | 67.6 | 42.2 | 0.58 | 0.0% | 0.00 | 3.88 | 1.98 / 35.9% / 68.3% | 60.1% | 64.3% |
| A2 | 9/10 | 12.3 | 68.2 | 76.2 | 30.0 | 51.0 | 71.7 | 48.8 | 0.71 | 12.2% | 2.37 (87%) | 4.17 | 1.93 / 60.3% / 67.7% | 59.5% | 64.4% |
| A2B1 | 9/10 | 12.4 | 69.7 | 76.9 | 43.0 | 55.3 | 70.0 | 44.5 | 0.61 | 2.9% | 0.54 (65%) | 4.03 | 1.96 / 39.4% / 68.2% | 59.3% | 64.7% |
| A2BC | **10/10** | 12.6 | 66.7 | 76.0 | 34.0 | 50.8 | 73.0 | 49.1 | 0.70 | 11.4% | 2.23 (100%) | 4.38 | 1.91 / 60.2% / 68.8% | 59.4% | 64.5% |
| A2R | 9/10 | **16.8** | **73.0** | **80.4** | 33.0 | 54.0 | 69.4 | 45.8 | 0.70 | 11.1% | 2.10 (78%) | 5.24 | 1.97 / 57.5% / 65.6% | 59.9% | 63.3% |

### v15 + slots 3 (the best two: A2BC kept every gate on v14; A2R had the largest Read and thinking premium)

| arm | release gates | Read premium | oracle v NOREAD | thinking (L v GREEDY) | best fixed plan | finishes | round 3 | decisions | answers a defended turn | turns with 2 answers | second answers a bout (Basic Cover share) | Reads spent a bout | 3rd attack card: a bout / answered / lands | 1st lands | 2nd lands |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|---:|
| CTL | 9/10 | 8.6 | 65.6 | 74.9 | 38.5 | 55.8 | 67.4 | 44.2 | 0.62 | 0.0% | 0.00 | 4.05 | 1.44 / 35.2% / 69.1% | 59.6% | 64.8% |
| A2BC | 7/10 | 8.6 | 65.2 | 77.0 | 37.0 | 51.1 | 70.0 | 48.9 | 0.70 | 7.4% | 1.40 (100%) | 4.39 | 1.36 / 62.0% / 69.1% | 59.3% | 64.3% |
| A2R | 7/10 | 14.4 | 66.6 | 80.8 | 37.5 | 54.0 | 68.2 | 45.9 | 0.70 | 8.5% | 1.60 (51%) | 4.94 | 1.40 / 63.1% / 65.7% | 59.6% | 62.7% |

### The gates that move (every other release gate passes in every column)

| gate | v14 CTL | A2 | A2B1 | A2BC | A2R | v15 CTL | A2BC | A2R |
|---|---|---|---|---|---|---|---|---|
| First-activator decisive share <= 53% | FAIL 54.5 | FAIL 53.3 | FAIL 54.5 | PASS 52.5 | FAIL 53.4 | FAIL 54.2 | FAIL 53.1 | FAIL 53.8 |
| Striker-first v grappler-first 47-53% | 51.4 | 50.2 | 52.2 | 50.2 | 48.1 | 47.3 | **FAIL 42.0** | **FAIL 43.5** |
| No pairing side > 60% | 54.9 | 54.2 | 55.3 | 55.8 | 57.7 | 56.0 | **FAIL 62.2** (Wrestler v Boxer) | **FAIL 61.5** (Wrestler v Boxer) |
| Each fighter 45-55% (Boxer / Kickboxer / Wrestler / BJJ) | 50.3 / 51.1 / 51.9 / 46.7 | 49.9 / 50.3 / 49.5 / 50.2 | 51.6 / 50.6 / 49.5 / 48.3 | 49.4 / 50.7 / 50.0 / 49.8 | 50.9 / 47.2 / 50.7 / 51.2 | 47.5 / 49.7 / 53.1 / 49.6 | **FAIL** 43.0 / 49.0 / 55.8 / 52.2 | **FAIL** 44.1 / 49.4 / 53.6 / 52.8 |
| No fighter beats all three (bonus) | none | none | none | none | FAIL BJJ | FAIL Wrestler | FAIL Wrestler | FAIL BJJ |
| release gates | 9/10 | 9/10 | 9/10 | 10/10 | 9/10 | 9/10 | 7/10 | 7/10 |
| READCARD1 bar | 7/7 | 7/7 | 7/7 | 7/7 | 7/7 | 7/7 | 5/7 | 5/7 |

The best fixed plan never comes near the 60 bar: at most 43.0 on v14 (A2B1, the Boxer's BODY/BLOCK/rec4/READ) and 37.5 on v15. Two free
answers make the fixed plans weaker (A2: 30.0, control 40.0): a plan that hits on the same zone every turn meets a second cover.
Draws are 0.1-0.2% everywhere.

### Policies (score v LOOKAHEAD, seats swapped, 16 pairings x 25)

| policy | v14 CTL | A2 | A2B1 | A2BC | A2R | v15 CTL | A2BC | A2R |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| HEAD/NEVER/rec4 (never answers) | 11.3 | 8.3 | 12.0 | 7.5 | 8.0 | 12.3 | 7.8 | 10.0 |
| GREEDY | 18.4 | 19.3 | 21.8 | 22.8 | 15.5 | 27.3 | 25.3 | 25.5 |
| REACTIVE (answers, never Reads) | 24.6 | 24.6 | 26.5 | 25.8 | 21.9 | 31.9 | 28.9 | 25.8 |
| FARM/FIRST/READ | 2.5 | 3.3 | 3.4 | 3.0 | 2.5 | 4.8 | 4.9 | 4.8 |
| PASSIVE/FIRST/rec4/READ (answer-only) | 1.0 | 0.8 | 0.8 | 1.0 | 1.0 | 1.3 | 1.3 | 1.3 |

Turtling still loses. The answer-only plan stays at about 1%, so two answers do not make pure defence a strategy. A player who never
answers loses more than today (11.3 -> 7.5-8.3 on the free arms). Under A2R the non-Reading REACTIVE bot loses ground (24.6 -> 21.9 v14,
31.9 -> 25.8 v15): the second answer goes to the player who Reads.

### Fighters (row v column)

- v14 CTL: Boxer [v Kickboxer 51.5, v Wrestler 45.8, v BJJ 53.8]; Kickboxer [v Boxer 48.5, v Wrestler 51.7, v BJJ 54.3]; Wrestler [v Boxer 54.2, v Kickboxer 48.3, v BJJ 54.9]; BJJ [v Boxer 46.2, v Kickboxer 45.7, v Wrestler 45.1]
- v14 A2BC: Boxer [v Kickboxer 51.8, v Wrestler 44.3, v BJJ 51.7]; Kickboxer [v Boxer 48.2, v Wrestler 53.3, v BJJ 51.5]; Wrestler [v Boxer 55.8, v Kickboxer 46.7, v BJJ 47.8]; BJJ [v Boxer 48.3, v Kickboxer 48.5, v Wrestler 52.3]
- v14 A2R: Boxer [v Kickboxer 57.7, v Wrestler 47.0, v BJJ 48.8]; Kickboxer [v Boxer 42.3, v Wrestler 48.5, v BJJ 48.0]; Wrestler [v Boxer 53.0, v Kickboxer 51.5, v BJJ 48.2]; BJJ [v Boxer 51.2, v Kickboxer 52.0, v Wrestler 51.8]
- v15 CTL: Boxer [v Kickboxer 47.2, v Wrestler 44.0, v BJJ 49.0]; Kickboxer [v Boxer 52.8, v Wrestler 46.0, v BJJ 50.0]; Wrestler [v Boxer 56.0, v Kickboxer 54.0, v BJJ 52.4]; BJJ [v Boxer 51.0, v Kickboxer 50.0, v Wrestler 47.6]
- v15 A2BC: Boxer [v Kickboxer 43.7, v Wrestler 37.8, v BJJ 40.7]; Kickboxer [v Boxer 56.3, v Wrestler 43.7, v BJJ 46.0]; Wrestler [v Boxer 62.2, v Kickboxer 56.3, v BJJ 54.7]; BJJ [v Boxer 59.3, v Kickboxer 54.0, v Wrestler 45.3]
- v15 A2R: Boxer [v Kickboxer 43.3, v Wrestler 38.5, v BJJ 44.7]; Kickboxer [v Boxer 56.7, v Wrestler 45.8, v BJJ 45.2]; Wrestler [v Boxer 61.5, v Kickboxer 54.2, v BJJ 48.8]; BJJ [v Boxer 55.3, v Kickboxer 54.8, v Wrestler 51.2]

Every number, the fixed-plan tables and the READCARD1 bar rows: `docs/answer2/tables_v14.md`, `docs/answer2/tables_v15.md`.

## Feedback loops (the brief's two)

- **More answers -> fewer hits land -> fewer finishes -> longer bouts -> more turns -> more answers.** Seen and bounded. Finishes fall 2-7
  points (v14 57.6 -> 50.8-55.3; v15 55.8 -> 51.1-54.0), round 3 is reached 2-5 points more often, and decisions rise to 44-49%. All
  stay inside their gates. The caps hold: a bout is at most 24 activations (3 rounds x 4 x 2) in every arm. No turn ever had more answers
  than the arm's tokens (one-rep trial, check A7, and the `maxN` field of every row: 1 on CTL, 2 on the arms).
- **More answers -> Reads matter less -> fewer Reads spent -> more held.** Not seen. It goes the other way: Reads are spent more (3.88 ->
  4.03-5.24 a bout on v14) and are worth more (premium 9.9 -> 12.3-16.8). A Read that shows his card can now be answered even after you
  have answered once. Under A2R the Read also opens the second answer. readsMax 3 was not touched.
- **One-rep trial first** (`docs/answer2/onerep.txt`): 50 bouts of each arm, Boxer v Wrestler, on v14 and v15, run before any counted
  row. No turn had more answers than the cap, every bout ended within 24 activations, and every arm gave second answers (A2B1 rarely:
  0.48 a bout on v14). One full bout log per arm: `docs/answer2/trial_v14_<arm>.txt`. The REACT line carries `n` (the answer's
  number in the turn) and `sta` when the flag is on.

## Check and regression

- `node proto/mmaduel/engine/check_answer2.mjs` -> **ANSWER2 CHECK: 8/8** (`docs/answer2/check_answer2.txt`):
  - A1: default logs are unchanged. 12 golden bouts each of v14 and v15 with slots 3 (8 LOOKAHEAD v LOOKAHEAD + 4 v GREEDY) hash to
    `docs/answer2/golden_logs.json`. The golden file was cut from an untouched `git archive` of the base engine (88f0722c0).
    `answersPerTurn: 1` with the other three keys set gives the same 24 logs.
  - A2: no rules, content or rulings file carries a key.
  - A3 (v14, v15): an answer is offered only while a token is left. With eager answering, CTL never gives more than 1 a turn and A2 never
    more than 2. Every offer had a token, and later attacks get none once the tokens are gone.
  - A4: each arm's limit holds. A2BC offers only Basic Cover second. A2R offers a second only after his Read this turn. A2B1 offers it only
    with 1 breath, and every second answer cost exactly 1.
  - A5: a Read still makes a fitting specialist a sure stop. 128 Read + fitting specialist answers on A2 (v14 + v15), 18 of them the
    second answer: all FULL.
  - A6: LOOKAHEAD and GREEDY both give second answers on A2, and none on CTL.
  - A7: the loops end.
- Unchanged: check_v12 33/33, check_v13 17/17, check_v14 13/13, check_guard 14/14, check_signature 12/12, check_run 11/11, check_web v14
  4612/4612, check_web v15 5015/5015 (`docs/answer2/regress_check.txt`).
- **check_v15: 7/8.** V1, the 36-bout log-equality check, passes. **V0 fails by design of the check:** it is a byte-identity tripwire on
  `v12/` against V15MIX1's base 7f97d9fb4, so any hook in v12 trips it. The brief puts my hooks there. Behaviour is equal (V1, A1,
  check_web's 16/16 runMatch logs). I could not move V0's base: check_v15.mjs is not in my OWNS. When this branch merges, the merger
  should either set V0's `BASE` to the merge commit or add `answer2/` hooks to its allowed list. Nothing else differs.

## Files

- `proto/mmaduel/engine/answer2/a2.mjs`: the rule (turnStart, filter, readSpent, answered, the bot's price and later options).
- Hooks, off unless `answersPerTurn > 1`:
  - `v12/turn.mjs`: startActivation sets the tokens.
  - `v12/resolve.mjs`: the second answer's limits, the Read mark, the count and breath, and REACT `n` / `sta`.
  - `v12/bots.mjs`: the defender's spare-token rule, A2R's Read value, and the blind defender's N attacks.
- `answer2/arms_a2.mjs` (the arms), `answer2/stats_a2.mjs` (answers per turn, second answers, attack cards by strip place: answered /
  landed), `answer2/run_a2.mjs` (runner: onerep | trial | pairs | premium | policies | grid | top, `--base v14|v15 --arm X`),
  `answer2/tables_a2.mjs` (tables on READCARD1's measure()), `answer2/measure_a2.sh` (the instrument, the watchdog before every batch).
- `proto/mmaduel/engine/check_answer2.mjs`.
- `docs/answer2/`: `golden_logs.json`, `tables_v14.md`, `tables_v15.md`, `onerep.txt`, `trial_v14_<arm>.txt`, `check_answer2.txt`,
  `regress_check.txt`.
- Run: `sh answer2/measure_a2.sh v14 CTL A2 ...` (from proto/mmaduel/engine), then
  `MMA_ROWS=E:/FightCamp/wt_tmp/ANSWER2 node answer2/tables_a2.mjs v14_CTL,v14_A2,...`.

## Notes from the run

- Decided without asking:
  - The arms' numbers (2 tokens, 1 breath, Basic Cover only, a Read this turn).
  - The smaller n: pairs 300, not READCARD1's 500; grid 25, not 100. Five arms on v14 and three on v15 fit in one evening that way.
    The re-measured control matches READCARD1's v14 slots-3 numbers to the decimal.
  - The v15 pair, chosen by the v14 table: A2BC kept every gate there, A2R had the largest premiums.
  - A first-answer rule that is today's, untouched (Guard and specialists included).
- **Noise:** at 4,800 pair bouts one gate share moves by about 0.7 points. A2BC's 10/10 on v14 hangs on one gate it passes by 0.5.
  Read it as "the same as today, not worse", not as a clear win. The v15 failures are 3-5 points past their bars, well beyond noise.
- PC: the watchdog ran before every batch.
  - From about 00:20 to 01:05 he was playing a game, and the PC read RED several times (RAM 94-99%, once a 892 ms disk write).
  - Each lane waited out RED before its next batch. I kept every running node process at Idle priority from then on.
  - At most two of my node processes ran at once. The regression checks and tables ran one at a time, beside one lane only.
- The rows take about 460 MB on E: (`E:/FightCamp/wt_tmp/ANSWER2`, outside the repo; safe to delete once read).
  - E: free space fell from 16.7 to 11.8 GB during the run, mostly from other work.
  - The base engine copy used for the golden file is in `E:/FightCamp/wt_tmp/ANSWER2/base`.

ANSWER2 DONE
