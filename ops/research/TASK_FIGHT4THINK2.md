# TASK FIGHT4THINK2 - planning ahead must pay: find the rule that makes it, and say why the deep bot loses (S589)

Kind: measure + small build (node only, no Godot, no browser). Model: the seat's best. Discipline: boxing
(Puncher's Chance). Seat: Arena (cloud). Estimate: 2-3 hours.

## Why
`fight4` is the open exchange: one man LEADS and shows his first punch and how many follow, the other ANSWERS what he
sees, every option shows its numbers. Rules `proto/twohands/core/fight4_rules.mjs`, bots `fight4_bots.mjs`, sim
`fight4_sim.mjs`, the deep bot you built in S588 `fight4_deep.mjs`, its tool `fight4_think.mjs`, the habits tool
`fight4_habits.mjs` (one hand-play trick laid over the bot). Read `docs/FIGHT4THINK_RESULT.md` (your S588 result) and
`ops/research/FIGHT4BAL_S588.md` first.

One bar is still OUT: **a bot that plans the next exchange must beat the one-step bot in 70-85% of bouts**. Your deep bot
won 45.5% (44% re-measured after the scoring change). Only its LEADS were better (57.8%). The owner's words behind the
bar: "it is too much based on luck guessing, how can we make it so player needs to think more for the right actions".

What changed since your run (all on main now):
- the judges score a clean punch by its WEIGHT (`judge 2`: light 1, medium 2, heavy 3, a crit one more);
- the bot remembers what a man answers to each kind of first punch (`BOT.see 4`). S589 added three bot switches
  that may be OFF or ON in the `BOT` line of main when you clone it (`gen`: the PATTERN across kinds - "he blocks
  where I show"; `genR`: "he makes the right read"; `trust`: the two-step bot stops trusting its model of a man who
  keeps answering otherwise). Measure on main's `BOT` line as you find it and quote that line in the result;
- under weight scoring the `saver` habit (two punches at most, a breath at 4 stamina) wins 55-59% (50% before):
  planning stamina has started to pay a little.

Measured law of this fight (S587): a number lever moved a result ONLY when it changed what a stamina point buys.
So the question of this task: **what must a stamina point (or a guard point, or the lead) buy in the exchanges AFTER
the one being planned, so that a man who plans beats a man who does not?**

## Do
1. BASELINE on today's main, 4 seeds: `node proto/twohands/core/fight4_think.mjs n=10 seed=30` (31, 32, 33). Table:
   deep v one-step, deep v two-step, two-step v one-step, mean of four.
2. WHY THE DEEP BOT LOSES. Split its result by role and say it in plain words with numbers:
   - a HYBRID A: the deep bot's `lead` with the level-1 `answer` and `react`; a HYBRID B: level-1 `lead` with the deep
     bot's `answer` and `react`. Each against the one-step bot on the four seeds. (Add an option to
     `fight4_think.mjs`, e.g. `mix=lead|answer`, or a small new file - your choice.)
   - is its second exchange NOISE? Give the deep bot more samples (2x, 4x) and a better policy for the second exchange
     (the level-1 chooser with a small N / K on both sides) and report win % against seconds a bout. If more samples
     lift it steadily, the instrument was the problem, not the rules: say so.
   - read three logged bouts where the deep bot lost (`log=1`): at which exchange did it give something up for later,
     and did the later exchange pay it back? Quote the exchange numbers.
3. RULE SWITCHES, changing no default. On the four seeds, each alone and the best two together, with the BEST deep bot
   of step 2: `regen:0` (the guard does not come back inside a round), `regen:1`, `breathe:6`, `stBack:0`,
   `tired:6` (a man at 6 stamina or less hits 15 points worse), `tired:6,tiredHit:20`, `stRoundC:1`, `bodyDrain:5`.
   THE STRONGEST LEAD FROM S588: `stBack:0` (no stamina back between exchanges) read 62% on the two seeds that did
   not crash, with the pressure fighter at 31% (he has the small tank: Cardio 4). The crash is fixed (stamina is
   floored at 0). So measure `stBack:0` on all four seeds and then WHAT GIVES THE PRESSURE FIGHTER HIS TANK BACK
   without giving the stamina back to everyone: `st0:14`, `st0:18`, `breathe:6`, `breathe:8`, `stRoundC:3`,
   `iron.cardio:5`, `iron.cardio:6`, `blockTax:0`, and pairs of them. The target row: deep v one-step 65+ with the
   three styles 42-58 and bouts ending early 25-40%.
   For each: deep v one-step %, two-step v one-step %, AND the three styles from
   `node proto/twohands/core/fight4_sim.mjs n=30 seed=<s> level=1 lines=0 tune=<switch>` (styles must stay 42-58,
   bouts ending early 25-40%), AND `node proto/twohands/core/fight4_habits.mjs n=40 seed=30 only=saver,blockFirst
   tune=<switch>` (saver should RISE - it is the planning habit; blockFirst must not pass 65% in any pairing).
4. UP TO THREE NEW SWITCHES of your own, each OFF by default, added to `TUNE` in `fight4_rules.mjs` with one comment
   line each - only if step 3 leaves the bar out. They must be readable on a card or a bar (the owner reads every
   number on the screen) and each must make something carry over to later exchanges. Ideas, not orders: body damage
   lowers his stamina ceiling for the rest of the bout; a man above two thirds of his stamina punches sharper; holding
   the lead for a second exchange in a row adds crit chance; unspent stamina of an exchange is worth more than 1 back.
   With no `tune=` the sim's output must be byte-identical to before your edit:
   `node proto/twohands/core/fight4_sim.mjs n=10 seed=30 level=1 lines=0` saved before and after, `diff` empty.
   Measure each as in step 3.
5. RESULT `docs/FIGHT4THINK2_RESULT.md`: the tables, the verdict of step 2 in three sentences (instrument or rules?),
   the one or two switches you would turn ON and what each buys in plain words, what you would NOT do, anything in the
   rules that looked wrong while reading logs. Last line `FIGHT4THINK2 DONE` or `FIGHT4THINK2 BLOCKED: <why>`.
   PR body lines: `RESULT: node proto/twohands/core/fight4_check.mjs -> FIGHT4_CHECK ok=<n> bad=0` (the number main
   prints today) and `RESULT: node proto/twohands/core/fight4_think.mjs n=10 seed=30 -> THINK deep v one-step: wins <x>% of 60`.

## Feedback loops
- A switch that pays stamina for holding stamina (fresh men punch sharper, unspent stamina worth more) feeds itself:
  the man ahead on stamina wins exchanges and stays ahead. Cap: stamina is capped at the tank, a breath hands the lead
  over, a round restores `stRoundC` x Cardio. For each such switch report the share of bouts where the man ahead on
  stamina after round 1 won - if it passes 75%, the loop is too strong: say so and leave it out.
- Body damage lowering the stamina ceiling feeds the pressure fighter's body crits (`bodyDrain`): report Iron's win %
  beside it. Cap: the ceiling never drops under half the tank.
- One-rep trial before every four-seed table: `n=4 seed=30 log=1`, read the bout by hand first.

## Not allowed
- No change to any DEFAULT in `fight4_rules.mjs` / `fight4_bots.mjs`; no edit to `fight4_sim.mjs`, `fight4_check.mjs`,
  `fight4.html`. `fight4_rules.mjs` may gain only the new OFF switches of step 4; `fight4_deep.mjs` and
  `fight4_think.mjs` are yours to change.
- No new dependency, no install: plain node (18+), ES modules.
- Do not delete, skip or loosen `fight4_check.mjs`.
- Output files under `ops/research/s589_fight4/think2/` (text, one per run), at most 2 node jobs at a time.

## Contract
- OWNS: proto/twohands/core/fight4_deep.mjs, proto/twohands/core/fight4_think.mjs, docs/FIGHT4THINK2_RESULT.md
  (plus the output files under ops/research/s589_fight4/think2/ and the OFF switches of step 4 in
  proto/twohands/core/fight4_rules.mjs)
- RED_TEST: - (node only: the bar it reads, deep v one-step, stands at 44-45.5%)
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` -> `FIGHT4_CHECK ok=<n> bad=0`, the same n as main
- VISUAL: none

## VISUAL GATE
None: bots, rules switches and text files. No picture, page or animation changes in this task.

## Prior research
`docs/FIGHT4THINK_RESULT.md` (the deep bot, the first switch table - its "regen" line is the GUARD, not stamina),
`ops/research/FIGHT4BAL_S588.md` (every round of S588, the nine findings and what each came to),
`ops/research/S587_DIGEST.md` (only what a stamina point buys moved balance), `ops/research/LUCK_SKILL_S585.md` (on the
earlier fight a strong thinker beat a weak one 85%), `ops/research/FIGHT_SCOPE_S586.md` (the plan the owner approved;
the bars). This task follows those verdicts. Tried and left OFF - do not repeat alone: `counterMinW:2`, `slipSpd:3`,
`bot.pos:1`, Iron Power 7, Ghost Chin 5, `blockPay`, `landBack`, `blockTax:0`, `walkThrough:2`, `leadMore`, `outBody`,
`hurtWin`, `slipFirst:15`, `clinchNoBack:2`.

## What would a human do?
A boxer gives up a little now for a better next exchange: he saves his legs for the last round, works the body early
so the hands drop late, takes a breath when the other man cannot punish it. The rules should make each of those a
visible trade on the screen - and the bot that sees one exchange further should win most of its bouts.

## Prefab check
Our own rules and bots; nothing to buy or download. Expectimax with a rollout policy is textbook; the stamina / guard
carry-over ideas are standard in boxing games (a shrinking stamina ceiling from body work is the common one).
