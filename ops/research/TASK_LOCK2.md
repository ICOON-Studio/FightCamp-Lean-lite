# LOCK2 - lock the boxing fight, fix round 2: what the cup's round 2 named (S603)

Kind: probe (JS scratch copy first; the port to both homes only for the switches that pass, as LOCK1AP did).
Model: claude-opus-5-5. Discipline: boxing (the card fight as it is live: proto/twohands/core/fight4_rules.mjs + fight4_bots.mjs).
Why: step 1 of the owner's approved plan - LOCK THE BOXING FIGHT: the cup names the weakest point, we fix it, the cup replays;
stop at 7.5-8 or after three rounds. Round 2 (6 Dec, CUR = everything merged): fun 6.0, mechanics 5.3, depth 5.7, clarity 6.0.

## What the cup said (ops/research/cup598/r2/table.md + ratings/*.json - read both first)
1. THE LEAD IS STICKY (all three): "a 2-damage body jab landing should not keep it when the answerer stopped the real punch" (Fable);
   "the leader keeps it after clinches and partial blocks, so one man can lead a whole round" (Opus).
2. THE ANSWERER IS BLIND (Fable's own axis 4/10): a second answer after the first punch, or a split guard at lower odds; a
   repeated opener easier to read each time (that last one is the owner's ? strip: READSTRIP2 measures it - not this task).
3. STACKED CRIT BONUSES (Fable, Opus, as in round 1): body work +30, no stamina +10; "Body Jab into a hidden hook beat every answer".
4. THE TIRED MAN DEFENDS AS WELL (John): Tempo at 0-1 stamina for six exchanges still blocked 86% and slipped 53%.
5. THE JUDGES (Opus, John): "rounds go 10-9 on points 0 v 24 when the loser landed big shots"; John: crits for 15/15/8 to the head
   and the round went 9 v 14 against him - show what each point was for.
6. A BUG (John): a rolled punch is logged "SLIPPED (his roll 58%)".

## The switches (read core/fight4_rules.mjs lines ~410-445 first: the lead rules) - each alone, then the best set
A. LEAD - existing: leadMore 2 (the lead goes to whoever's punches landed v were stopped), clinchLead 1 (after a clinch break the
   faster man leads); NEW leadCap N (a man who has led N exchanges in a row hands it over unless he scored a knockdown or a crit;
   N = 3 / 4 / 5); NEW heavyStop (the lead passes when his HEAVIEST punch of the combination was stopped, whatever a light one did).
B. CRIT STACK - existing critCap / critCapBW (LOCK1A: no gain then - measure again on today's rules), NEW pBodyCrit 30 -> 20 / 15.
C. TIRED DEFENCE - tiredDef 5 (live) -> 10 / 15; and the tired penalty shown on his answers' numbers (page: the % already
   drops - say so on the card).
D. JUDGES - read how a round is scored today (TUNE.judge, the round card); a NEW arm weighting clean damage and knockdown threat
   over aggression; report how often the man who dealt more damage loses the round, before / after.
E. THE ROLL LOG (both homes, no balance change): a rolled punch reads ROLLED, not SLIPPED; the log text, the narrator's parse
   (narrate4.js DEFN, F4Narrate.gd), the GD port (F4Exchange / F4Clinch area) and every fixture the change touches regenerated
   with their own dump tools; fight4_check.mjs, the JS/GD parity tests and fight4_replay3d_test green.

## BARS (both bot levels, never identical fighters: Silk, Iron, Ghost, all six ordered pairings)
Lead changes per round up from today's by a third or more (report today's first); every style 45-55; no fixed plan over 60;
the thinking premium (core3_skill.mjs) does not fall; early endings within 5 of today; clinch share inside LOCK1AP's bar; the
man who dealt more damage wins the round 70%+ (arm D). The fixed-plan grid search before any bar counts (memory feedback_bars_must_search_s600).

## OWNED FILES
proto/twohands/tools/lock2/ (the probe; a scratch copy of core as LOCK1A did), docs/LOCK2_RESULT.md, docs/lock2/. For item E and
the port of passing switches: proto/twohands/core/fight4_rules.mjs, narrate4.js, scripts/rules/fight4/*.gd, their fixtures.

## Test command
`node proto/twohands/tools/lock2/lock2_probe.mjs n=20 seed=1 only=identity` (one-rep trial: switches off = main's hash), then the
full runs with output to files (2 node processes at most). Item E: `node proto/twohands/core/fight4_check.mjs` and
`TESTS="fight4_rules_match_test fight4_rules_edge_test fight4_replay3d_test" JOBS=2 sh tools/run_tests.sh`.

## Contract
- OWNS: proto/twohands/tools/lock2/**, docs/LOCK2_RESULT.md, docs/lock2/**, proto/twohands/core/fight4_rules.mjs, proto/twohands/narrate4.js, scripts/rules/fight4/*.gd (the last three for item E and the port of passing switches)
- RED_TEST: tests/fight4_replay3d_test.gd and a new check line in core/fight4_check.mjs: a rolled hook's log line reads ROLLED (red on main)
- REGRESSION: `TESTS="fight4_replay3d_test palette_guard_test" JOBS=2 sh tools/run_tests.sh`
- VISUAL: none (the page text changes one word: open the fight page once and see ROLLED in the log)

## Prior research
`python ops/Tools/prior_research.py lead sticky crit stack judges tired`: LOCK1A / LOCK1AP results (the method, the clinch fix),
DEFENCE5 / DEFENCE6, PROGRESS6 (BOT.reserve), cup598 r1 + r2 tables. Say which you follow.
## What would a human do?
Play a round where one man never gives up the lead, count why he kept it each time, and change the rule that let him.
## Prefab check
The probe pattern exists: proto/twohands/tools/lock1a/. Nothing to fetch.

## Feedback loops
- The lead passes more -> more exchanges where each man leads -> more lead-side crits for both -> more early endings. Cap: early
  endings within 5 of today in every row.
- Tired defence worse -> the tired man loses more exchanges -> more damage -> he tires more. Cap: tiredDef never above 15; read
  early endings and the bot's 0-stamina exchanges per round.
- Judges weight damage -> the puncher wins rounds -> bots that read the card punch more -> more damage. Cap: the styles bar.
One-rep trial: identity on ONE pairing at n=20 before any sweep.

## Acceptance
Each switch alone, the best set, both bot levels, the fixed-plan search, the port of what passes to both homes (web + .exe, as
LOCK1AP), item E green; two fresh critics on BALANCE and DEPTH only (bar 7); committed by pathspec and pushed on branch lock2,
NOT merged. End with LOCK2 DONE or LOCK2 FAILED: <reason>.
