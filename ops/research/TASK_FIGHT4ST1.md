# TASK FIGHT4ST1 - the bot must BUDGET STAMINA: value a stamina point by what it buys next exchange (S591)

Kind: measure + small build (node only, no Godot, no browser). Model: the seat's best. Discipline: boxing
(Puncher's Chance). Seat: Arena (cloud). Estimate: 2-3 hours. Starts only after FIGHT4POS1 has landed (its switches
are the base: read `docs/FIGHT4POS1_RESULT.md` first and keep them at the values it recommends).
S592 note: FIGHT4POS1 landed BLOCKED and is on main (commit 1334600ff): its three switches (`posSample`, `posNext`,
`posTurn`) are in `fight4_bots.mjs` and stay OFF (0). The base for this task is main as it is; do not turn them on.

## Why
`fight4` is the open exchange (rules `proto/twohands/core/fight4_rules.mjs`, bots `fight4_bots.mjs`, sim
`fight4_sim.mjs`, habits `fight4_habits.mjs`, your deep bot `fight4_deep.mjs` / `fight4_think.mjs`). Read
`ops/research/FIGHT4_S590.md` (every number of S590) and your own `docs/FIGHT4THINK2_RESULT.md` first.

A PLANNING SET of rules is waiting, OFF: stamina does not come back between exchanges, a fresh man hits better, a
breath gives more (`stBack:0,fresh:10,breathe:6,iron.cardio:5`). It makes stamina scarce, so a man has to choose
when to punch. Under it the style table looked fine (48.5 / 50.8 / 51.0) while the FIXED LINES broke: a man who only
blocks won 42.2%, one who only steps back 41.2%, the same combination every time 38.5%, clinch 35.2%, and "none"
(no answer affordable) was 11% of answers. Cause, measured: THE HOUSE BOT PUNCHES ITSELF EMPTY. `value()` prices a
stamina point at 0.5 against 1 for a point of damage, flat - whatever he has left and whatever the next exchange
needs. Your deep bot wins 66.5% against it under the same rules.

The method line of S590, measured: A RULE THAT MAKES A RESOURCE SCARCE IS JUDGED ONLY ON A BOT THAT BUDGETS IT.
This task is the instrument. No rule changes.

## Do
1. BASELINE on today's main under `tune=stBack:0,fresh:10,breathe:6,iron.cardio:5` (call it PLAN), seeds 30 and 31,
   both bots: the style table (`fight4_sim.mjs n=30 seed=<s> level=1 lines=0 tune=<PLAN>` and `level=2`), the fixed
   lines it prints, the share of "none" answers, and stamina at the START of each exchange by style (mean, and the
   share of exchanges started at 3 or less). Quote main's `BOT` line as you find it.
2. WHY. Read three logged bouts under PLAN (`fight4_habits.mjs n=1 seed=<s> ids=silk,iron log=silk,iron tune=<PLAN>`,
   and ghost,iron): where does the bot spend the points that leave him empty - a third punch at low hit %, a step he
   did not need, an answer that costs 2 when a 1 would do? Count over 40 bouts. Say in plain words what a point of
   stamina was worth in the NEXT exchange in those spots (what he could not afford).
3. FIX THE INSTRUMENT, each a `BOT` switch that is OFF (its old value) by default, in `fight4_bots.mjs`:
   - value: price a stamina point by what it buys next exchange - his best affordable lead and his best affordable
     answer from the stamina he would have left (use `odds()`), against what he has with one point more; a point is
     worth most near the cost of his best two-punch lead and of a Slip / Block, least when he is full;
   - the breath: take it when the value of the points it gives beats the value of his best lead (today's rule of
     thumb, if any, stays as the OFF value);
   - anything else step 2 shows.
   With no `tune=` the sim's output must be byte-identical before and after your edit
   (`fight4_sim.mjs n=10 seed=30 level=1 lines=0` to a file before and after, `diff` empty apart from the seconds).
4. MEASURE each switch alone and the best together, under PLAN and under today's rules (no tune), seeds 30 and 31
   (then 32 and 33 for the best one), both bots:
   - THE BAR under PLAN: every fixed line under 10%, "none" under 3% of answers, styles 42-58, pairings 40-60, bouts
     ending early 25-40%;
   - the new bot against the OLD bot directly under PLAN: 58+; against your deep bot: the deep bot's 66.5% must fall
     (report the number);
   - under today's rules (no tune): styles and pairings may not move by more than 3 points, the habits `blockFirst`,
     `readLine`, `saver`, `trader`, `plainOnly` (n=80 seed=30) not worse by more than 5;
   - seconds: a lead under 400 ms on one core (report ms a decision).
5. RESULT `docs/FIGHT4ST1_RESULT.md`: the tables, step 2's verdict in three sentences, the switches you would turn
   ON and what each does in plain words, whether PLAN is now a candidate for ON (yes / no and the row that decides
   it), what you would NOT do. Last line `FIGHT4ST1 DONE` or `FIGHT4ST1 BLOCKED: <why>`.
   PR body lines: `RESULT: node proto/twohands/core/fight4_check.mjs -> FIGHT4_CHECK ok=<n> bad=0` (the number main
   prints today) and `RESULT: node proto/twohands/core/fight4_sim.mjs n=30 seed=30 level=1 lines=0 tune=<PLAN + your switches> -> <its summary line>`.

## Feedback loops
- A bot that saves stamina punches less; fewer punches means fewer points and fewer early endings; a bout of two
  savers can stall. Cap: the judges score landed punches, so the man who throws wins the round - report punches
  thrown a bout and breaths a bout beside every table; if punches fall by more than 20% against the baseline, say so.
- A bot that breathes hands over the lead (a breath = he leads); the other man, with the lead, spends; then he
  breathes. That is the intended rhythm, but it can lock into a strict alternation: report the longest run of
  breath / lead / breath in the logs.
- One-rep trial before every table: `n=4 seed=30 log=1` on one pairing under PLAN, read the bout by hand first.

## Not allowed
- No change to any DEFAULT in `fight4_rules.mjs` / `fight4_bots.mjs`; no edit to `fight4_rules.mjs` at all, nor to
  `fight4_sim.mjs`, `fight4_check.mjs`, `fight4.html`. `fight4_bots.mjs` gains only OFF switches; `fight4_habits.mjs`,
  `fight4_think.mjs`, `fight4_deep.mjs` are yours to extend.
- No new dependency, no install: plain node (18+), ES modules. Do not delete, skip or loosen `fight4_check.mjs`.
- Output files under `ops/research/s591_fight4/st1/` (text, one per run), at most 2 node jobs at a time.

## Contract
- OWNS: proto/twohands/core/fight4_bots.mjs, proto/twohands/core/fight4_habits.mjs,
  proto/twohands/core/fight4_think.mjs, docs/FIGHT4ST1_RESULT.md (plus the output files under
  ops/research/s591_fight4/st1/)
- RED_TEST: - (node only: the bar it reads, the fixed lines under PLAN, stands at 35-42%)
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` -> `FIGHT4_CHECK ok=<n> bad=0`, the same n as main
- VISUAL: none

## VISUAL GATE
None: bots and text files. No picture, page or animation changes in this task.

## Prior research
`ops/research/FIGHT4_S590.md` (the planning set and its fixed lines, the deep bot at 66.5%),
`docs/FIGHT4THINK2_RESULT.md` (your own: `value()` under-prices stamina at 0.5 a point),
`docs/FIGHT4POS1_RESULT.md` (your own, the base), `ops/research/S587_DIGEST.md` (a number lever moved a style only
when it changed what a stamina point buys). This task follows the S590 verdict: the instrument first, no rule.

## What would a human do?
A boxer does not empty the tank in the first minute: he throws the third punch when the first two have opened the
man, takes a breath behind his jab when his arms are heavy, and keeps enough to slip the counter. He counts what the
next exchange will cost him before he spends on this one.

## Prefab check
Our own rules and bots; nothing to buy or download. Valuing a resource by the best action it affords next turn is
the textbook one-ply evaluation term (the same shape as POS1's range term).
