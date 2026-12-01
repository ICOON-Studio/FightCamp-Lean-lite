# TASK FIGHT4POS1 - the bot must value WHERE HE STANDS: a man who uses the steps must beat a man who does not (S590)

Kind: measure + small build (node only, no Godot, no browser). Model: the seat's best. Discipline: boxing
(Puncher's Chance). Seat: Arena (cloud). Estimate: 2-3 hours.

## Why
`fight4` is the open exchange: one man LEADS and shows his first punch and how many follow, the other ANSWERS what he
sees, every option shows its numbers. Rules `proto/twohands/core/fight4_rules.mjs`, bots `fight4_bots.mjs`, sim
`fight4_sim.mjs`, the habits tool `fight4_habits.mjs` (one hand-play trick laid over the bot), your deep bot
`fight4_deep.mjs` and its tool `fight4_think.mjs`. Read `ops/research/FIGHT4HOLE_S589.md` (sections 4 to 6) and your own
`docs/FIGHT4THINK2_RESULT.md` first.

New on main since your last run (all ON):
- MOVEMENT IS A CARD (`moves 2, seqMax 4`): a lead is up to 4 cards in an order he chooses, 3 punches and 2 steps at
  most; a step may come before, between or after the punches (step in between two punches, step back out after the
  last).
- THE RANGE CHANGES THE NUMBERS (`sweet 10, smother 10`): a straight punch at full reach gets crit +10, at Close it
  hits 10 worse. The player sees it on every card.
- THE LEADER'S GUARD (`leadGuard 1`): one of his cards, 1 stamina; a Trade or a fire-back has to get through it.
- Your three switches `stCap`, `fresh`, `leadCrit` are in `TUNE`, OFF.

THE HOLE: the bot does not take the edge the player sees. The habit `plainOnly` (a man who NEVER uses the new steps:
one step at most, before the punches, as in S587) wins **46% and 56%** against the house bot on the two bots, and
still **52% and 51%** under the range rule. A man who ignores a whole part of the game should lose clearly. The bot's
value of position is one small term (`BOT.pos` 0.3 x `pos()`: his three best punches from the range the exchange ENDS
at, less the other man's) and `bot.pos:1` alone was measured and left OFF in S587 (before movement cards existed).
The owner's words behind it: "why the % donot change dependingon theposition" - he now sees the numbers change with
his steps and expects an opponent who uses them too.

The method line of S589, measured: BEFORE A RULE, ASK WHETHER THE BOT CAN ALREADY DO IT. This task is the
instrument. No rule changes.

## Do
1. BASELINE on today's main, seeds 30 and 31, both bots:
   `node proto/twohands/core/fight4_habits.mjs n=80 seed=30 only=plainOnly` and `... opp=level2` (then seed 31).
   Table per pairing. Quote main's `BOT` line as you find it.
2. WHY. Read three logged bouts (`n=1 seed=<s> only=plainOnly ids=silk,iron log=silk,iron`, and ghost,iron): how
   often does the house bot's lead contain a step between or after the punches, what did the step buy in THAT
   exchange (the numbers on the punches after it) and in the NEXT one (the range it starts at, who has the lead)?
   Count over 40 bouts: leads with a late step, by style, and the share where the next exchange started at a range
   that is better for him than the one he would have had. Say in plain words where the value is lost: the plans are
   not sampled, or they are sampled and valued wrong.
3. FIX THE INSTRUMENT, each as a `BOT` switch that is OFF (its old value) by default, in `fight4_bots.mjs`:
   - sampling: make sure the plans that end at a better range are in the K candidates (today's sampler may drop them);
   - value: price the range the exchange ends at by THE NUMBERS IT GIVES HIS PUNCHES NEXT (use `odds()` with `ctx.d`,
     hit x damage plus crit x crit damage, for his best affordable combination from there, less the other man's), and
     who leads from there (the leader at his own range is worth more than the leader at the other man's);
   - anything else you find in step 2.
   With no `tune=` the sim's output must be byte-identical to before your edit
   (`node proto/twohands/core/fight4_sim.mjs n=10 seed=30 level=1 lines=0` to a file before and after, `diff` empty
   apart from the seconds).
4. MEASURE each switch alone and the best together, seeds 30 and 31 (then 32 and 33 for the best one):
   - `plainOnly` against it (both bots): THE BAR - plainOnly wins 42% or less in every pairing, i.e. the bot that
     uses the steps wins 58+;
   - the new bot against the OLD bot directly (add a small tool or an option, e.g. `fight4_think.mjs` with a
     `pos=1` side): the bar is 58+ as well;
   - the style table: `node proto/twohands/core/fight4_sim.mjs n=30 seed=<s> level=1 lines=0 tune=<switches>` and
     `level=2` - styles must stay 42-58, pairings 40-60, bouts ending early 25-40%. If a style leaves the band
     BECAUSE the bot now uses the range (the out-fighter is the likely one), report it with the numbers and do not
     tune it away: that is a finding for the rules, not for you;
   - the habits `blockFirst`, `readLine`, `saver`, `trader` (n=80 seed=30): none may get worse by more than 5 points;
   - seconds a bout: the page runs this bot live, a lead must stay under 400 ms on one core (report ms a decision).
5. RESULT `docs/FIGHT4POS1_RESULT.md`: the tables, step 2's verdict in three sentences, the switches you would turn
   ON and what each does in plain words, what you would NOT do, anything in the rules that looked wrong while reading
   logs. Last line `FIGHT4POS1 DONE` or `FIGHT4POS1 BLOCKED: <why>`.
   PR body lines: `RESULT: node proto/twohands/core/fight4_check.mjs -> FIGHT4_CHECK ok=<n> bad=0` (the number main
   prints today) and `RESULT: node proto/twohands/core/fight4_habits.mjs n=80 seed=30 only=plainOnly tune=<your switches> -> <its summary line>`.

## Feedback loops
- A bot that values his own range walks to it; the other man does the same; both spend stamina on steps. That feeds
  nothing back (a step costs 1 stamina, 2 steps a lead at most, the ring has 9 tiles and the ropes), but it can
  DRAIN the bout of punches: report punches thrown a bout and steps a lead beside every table. If punches thrown fall
  by more than 15%, say so.
- A higher value on position makes the bot step back more, which makes combinations fall short, which hands him the
  lead (`shortLead` is OFF, a missed HEAVY punch still hands it over): report lead changes a bout. Cap: the ropes
  (`BOT.ropes`) and the 2 steps a lead.
- One-rep trial before every table: `n=4 seed=30 log=1` on one pairing, read the bout by hand first.

## Not allowed
- No change to any DEFAULT in `fight4_rules.mjs` / `fight4_bots.mjs`; no edit to `fight4_rules.mjs` at all, nor to
  `fight4_sim.mjs`, `fight4_check.mjs`, `fight4.html`. `fight4_bots.mjs` gains only OFF switches; `fight4_habits.mjs`,
  `fight4_think.mjs`, `fight4_deep.mjs` are yours to extend.
- No new dependency, no install: plain node (18+), ES modules.
- Do not delete, skip or loosen `fight4_check.mjs`.
- Output files under `ops/research/s590_fight4/pos1/` (text, one per run), at most 2 node jobs at a time.

## Contract
- OWNS: proto/twohands/core/fight4_bots.mjs, proto/twohands/core/fight4_habits.mjs,
  proto/twohands/core/fight4_think.mjs, docs/FIGHT4POS1_RESULT.md (plus the output files under
  ops/research/s590_fight4/pos1/)
- RED_TEST: - (node only: the bar it reads, plainOnly against the house bot, stands at 46-56%)
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` -> `FIGHT4_CHECK ok=<n> bad=0`, the same n as main
- VISUAL: none

## VISUAL GATE
None: bots and text files. No picture, page or animation changes in this task.

## Prior research
`ops/research/FIGHT4HOLE_S589.md` (movement cards, the range rule, the plainOnly rows, the bot's habit reading),
`docs/FIGHT4THINK2_RESULT.md` (your own: `value()` under-prices stamina at 0.5 a point; the deep bot),
`ops/research/FIGHT4BAL_S588.md`, `ops/research/S587_DIGEST.md` (`bot.pos:1` alone did nothing before movement
cards), `ops/research/topics/footwork.md` (real footwork: range is the out-fighter's defence and the pressure
fighter's job is to take it away). This task follows the S589 verdict: the instrument first, no rule.
Tried and left OFF - do not repeat alone: `bot.pos:1`, `counterMinW:2`, `slipSpd:3`, `shortLead:1` (it is a rule).

## What would a human do?
A boxer picks his range before he picks his punch: the out-fighter ends every exchange a step outside the other
man's reach, the pressure fighter ends it chest to chest, the counter-puncher half a step back so the lead falls
short. He pays a step for it because the NEXT exchange starts there. The bot should make the same trade and the
numbers on the cards already say what it is worth.

## Prefab check
Our own rules and bots; nothing to buy or download. Valuing a position by the best action available from it next
turn is the textbook one-ply evaluation term.
