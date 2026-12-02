# TASK FIGHT4THINK - a bot that plays the NEXT exchange too, and what it wins against the one-step bot (S588)

Kind: build (a bot + a measuring tool; node only, no Godot, no browser). Model: the seat's best. Discipline: boxing
(Puncher's Chance). Seat: Arena (cloud) - or a console worker with the same brief. Estimate: 2-3 hours.

## Why
`fight4` is the open exchange: one man LEADS and shows his first punch and how many follow, the other ANSWERS what he
sees (block high / low, slip, roll, step back, trade, clinch), one reaction window may open (counter / cover up / press),
every option shows its numbers. Rules: `proto/twohands/core/fight4_rules.mjs` (pure, seeded). Bots:
`proto/twohands/core/fight4_bots.mjs`. Sim: `proto/twohands/core/fight4_sim.mjs`. Design:
`docs/superpowers/specs/2026-12-01-fight4-open-exchange-design.md` (read it first; its last section is the measured table).

One bar is OUT. A deeper plan must win more often: the bar is **the deeper bot beats the one-step bot in 70-85% of
bouts**. Measured over 4 seeds: **55%** (47 / 52 / 62 / 60). The reason is in the bots: level 1 weighs the shown odds
for THIS exchange; level 2 only models the other man one level deeper inside the same exchange. Nothing looks at what
this exchange leaves behind for the next one: the stamina both men have left, the range they end at, the guard that was
worn, the head or body that is now hurt, who holds the lead.

A human bout (`ops/research/FIGHT4_PLAY_S587.md`) found exactly the plays a one-exchange bot cannot see:
- leading with three punches every exchange emptied the tank (31 -> 9 stamina) while the answering man stayed full;
- at Close the out-fighter clinched every time and the pressure fighter threw one punch there in the whole bout
  (bots clinch on 5% of answers, step back on 3%);
- stepping back to Long, then being walked down again for nothing, five times;
- a breath at the right moment (+4 stamina, hands the lead over) was never worth it to a bot.

If a bot that sees the next exchange wins 70-85%, the rules already reward planning and the page only has to show it.
If it does not, a RULE must make planning pay - and this task says which, with numbers.

## Do
1. NEW FILE `proto/twohands/core/fight4_deep.mjs`: `export const deepBot = (opts) => ({ lead, answer, react })`, the same
   shape as `oddsBot` in `fight4_bots.mjs`. For each candidate (a lead plan, an answer, a reaction) it plays THIS
   exchange as the level-1 bot does (the hidden punches guessed from habits, never read: use `guessCombo`-style guessing
   of your own, see the note in `fight4_bots.mjs` line 7) and then ONE MORE whole exchange with a cheap policy on both
   sides, and values the state after that with `value()` from `fight4_bots.mjs`.
   - The cheap policy is yours to design: legal, fast, not random. Try at least two (for example: the level-1 chooser
     with a small `N` / `K`; a rule of thumb - best affordable punches by damage x hit %, answer by the first punch's
     line and zone, clinch at Close when the other man hits harder, a breath under 4 stamina) and keep the one that
     makes the deep bot win more against level 1. Say which and why.
   - It must not read the hidden punches of the real bout (`G.cur.combo` beyond what the defender sees: the first punch
     and the count). A look-ahead replaces them with its own guess first, exactly as `chooseAnswer` does.
   - Import from `fight4_rules.mjs` and `fight4_bots.mjs` only. `cloneG`, `value`, `plansOf`, `chooseLead`,
     `chooseAnswer`, `chooseReact`, `BOT`, `oddsBot`, `randomBot`, `LINES` are exported. If you need something that is
     not exported, copy it into your file and say so in the result - do NOT edit `fight4_bots.mjs`.
   - Budget: a bout with a deep bot in one corner under about 3 seconds on one core (a level-1 bout takes 0.1 s).
2. NEW FILE `proto/twohands/core/fight4_think.mjs`, the measuring tool:
   `node proto/twohands/core/fight4_think.mjs [n=10] [seed=30] [tune=k:v,...] [log=1]` - the `tune=` syntax of
   `fight4_sim.mjs` line 10 (copy that line). Every pairing of the three fighters, both corners, the deep bot's corner
   alternating; the SAME bout seeds for the three match-ups: deep v level 1, deep v level 2, level 2 v level 1. Prints
   one line each: `THINK deep v one-step: wins 63% of 60`, and for the deep bot's side against level 1: its answers
   (share of block / slip / roll / trade / clinch / step back / none), its leads (breaths, punches a lead, steps), its
   stamina at the end, seconds a bout. `log=1` prints the first bout exchange by exchange (the `G.log` lines).
   First line of the file after the imports: `os.setPriority(os.constants.priority.PRIORITY_LOW)` as in `fight4_sim.mjs`.
3. MEASURE. One-rep trial first: `n=4 seed=30 log=1`, read the logged bout by hand - where does the deep bot decide
   differently from level 1, and is it right? Then seeds 30, 31, 32, 33 at `n=10` (60 bouts a match-up a seed; one seed
   reads +-9 points, so the verdict is the mean of four). At most 2 node jobs at a time; output to files under
   `ops/research/s588_fight4/think/`.
4. IF THE MEAN IS UNDER 70 with an honest deep bot: measure which rule makes planning pay, each as a `tune=` switch on
   the same four seeds, changing NO file: `regen:1` (the guard comes back slower), `regen:0`, `breathe:6`, `stBack:0`
   (no stamina back between exchanges), `bodyDrain:5`, `stRoundC:1`, and the S588 switches (all OFF by default, listed
   in the comment inside `TUNE`): `blockPay:1`, `landBack:2`, `clinchNoBack:1`, `walkThrough:2`, `leadMore:1`. For each:
   the deep-v-one-step %, and the three styles' win % from `node proto/twohands/core/fight4_sim.mjs n=30 seed=<s>
   level=1 lines=0 tune=<the switch>` (styles must stay 42-58). Name the one or two that lift the thinking premium most
   without breaking the styles.
5. RESULT `docs/FIGHT4THINK_RESULT.md`: the table (match-up x seed, mean), what the deep bot does differently in plain
   words (three examples from logged bouts with the exchange number), the cheap policies tried, the rule table of step
   4 if it was needed, seconds a bout, and anything in the rules that looked wrong while reading logs. Last line:
   `FIGHT4THINK DONE` or `FIGHT4THINK BLOCKED: <why>`.
   PR body lines: `RESULT: node proto/twohands/core/fight4_check.mjs -> FIGHT4_CHECK ok=55 bad=0` and
   `RESULT: node proto/twohands/core/fight4_think.mjs n=10 seed=30 -> THINK deep v one-step: wins <x>% of 60`.

## Feedback loops
None: a bot and a measuring tool. No rule and no number of the fight changes in this task (step 4 passes switches on
the command line only). One-rep trial before the four seeds, as step 3 says.

## Not allowed
- No edit to `fight4_rules.mjs`, `fight4_bots.mjs`, `fight4_sim.mjs`, `fight4_check.mjs`, `fight4.html` or any other
  existing file: the session that launched you is running balance rounds on them, and an edit in the middle of a round
  voids it. New files only (the three under OWNS). The rules file may gain new switches (OFF) while you work; no
  default changes until you report.
- No new dependency, no install: plain node (18+), ES modules, as the files beside it.
- Do not delete, skip or loosen `fight4_check.mjs`; it must still print `FIGHT4_CHECK ok=55 bad=0`.
- On the owner's PC (console worker only): `powershell -NoProfile -ExecutionPolicy Bypass -File
  ops\Tools\pc_watchdog.ps1 -Once` before each batch, RED = wait; 2 node jobs at most, his game is open; nothing opens
  on his monitors; commit only your paths (`git commit -m ... -- <paths>`), never `git add -A`, do not push.

## Contract
- OWNS: proto/twohands/core/fight4_deep.mjs, proto/twohands/core/fight4_think.mjs, docs/FIGHT4THINK_RESULT.md
  (plus the output files under ops/research/s588_fight4/think/)
- RED_TEST: - (node only: `node proto/twohands/core/fight4_think.mjs n=10 seed=30` does not exist today; the bar it
  reads, level 2 v level 1, stands at 55%)
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` -> `FIGHT4_CHECK ok=55 bad=0`
- VISUAL: none

## Prior research
`ops/research/FIGHT_SCOPE_S586.md` (the plan the owner approved; the bars), `ops/research/S587_DIGEST.md` (what moved
balance: only what a stamina point buys), `ops/research/LUCK_SKILL_S585.md` (the thinking premium on the earlier fight:
a strong thinker beat a weak one 85% there), S579 (`a bot that only looks one turn ahead is either reckless or frozen:
balance on the 2-turn bot`). This task follows those verdicts: the deeper bot is the instrument, and a number lever
matters only when it changes what a stamina point buys. Tried in S587 and left OFF - do not repeat: `counterMinW:2`,
`slipSpd:3`, `bot.pos:1`, Iron Power 7, Ghost Chin 5.

## What would a human do?
A boxer does not pick the best punch of this second; he asks where the exchange leaves him - tired or fresh, in range
or out, with the lead or without - and gives up a little now for a better next exchange. The bot should do that.

## Prefab check
Our own rules and bots; nothing to buy or download. Expectimax over two exchanges with a rollout policy is textbook.

## VISUAL GATE
None: bots, rules switches and text files. No picture, page or animation changes in this task.
