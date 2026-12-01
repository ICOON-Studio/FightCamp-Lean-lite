# S588 digest (2026-12-01, Fable 5.2) - the new fight's balance: a new instrument, one adopted rule, two seats collected

## What the session was
FIGHT4BAL from the handover: the nine findings of Claude's own bout (`FIGHT4_PLAY_S587.md`) as switches, measured.
The owner spoke once: "colour the damage number on the cards" (done, v0.588.2). Two console workers and one Arena run
were launched and collected in the session.

## Built
- `proto/twohands/core/fight4_rules.mjs`: a switch for every finding (all OFF) + four guard switches + weight scoring;
  `judge 2` is now the default (a clean punch scores its weight: light 1, medium 2, heavy 3, a crit one more);
  stamina floored at 0 (Arena's find). `fight4_check.mjs` 55 -> 73 facts (every switch, both arms).
- `proto/twohands/core/fight4_bots.mjs`: the bot remembers what a man answers to EACH KIND of first punch (head / body,
  straight / hook / up; `BOT.see 4`). `BOT.pb / pr` (it expects sensible answers before it has seen a habit) exist, OFF.
- NEW `proto/twohands/core/fight4_habits.mjs`: a hand-play trick laid over the level-1 bot, against the plain bot
  (`opp=level2` or another habit), `log=<a>,<b>` prints a bout with stamina and guard on every line.
- NEW from Arena (FIGHT4THINK): `fight4_deep.mjs` (plays the next exchange too), `fight4_think.mjs`, 98 result files.
- `fight4.html` v0.588.1-.4: a TRADE is one picture (FIGHT4PIC + FIGHT4PIC2, console workers, no render:
  `fight4_layers.js`, 84 new one-man layer pictures); damage numbers orange; each card says what it scores; the ring
  shows the points of the round.
- `ops/research/s588_fight4/`: `round.sh`, `queue.sh` (rounds one after another, watchdog before each), `trial.sh`,
  `habit_try.sh`, `table.py`, every round and habit file. `oldbot/` = the one-rep trials on the S587 bot (void).
- Pages: `ops/research/FIGHT4BAL_S588.md` (every round, the nine verdicts), `docs/FIGHT4THINK_RESULT.md`,
  `docs/FIGHT4PIC_RESULT.md`, `ops/research/GENRE1_DOLA.md` (collected, no source links: caution note on top).

## What the measuring decided
1. A HAND-PLAYED BOUT IS A LIST OF GUESSES. Of my nine findings two were simply wrong (the clinch at Close is a trap:
   40-48%; the lead does move), four would have hurt the weak style, and the real hole was one I had described from the
   wrong side. The habits tool sorted them in minutes; the style table could not (the bot weighs one exchange).
2. THE HOLE: a man who blocks where the first punch goes beat the pressure fighter 78-95% and almost never got hurt.
   Causes, measured apart: the bot could not learn a habit that depends on what is shown (fixed: `BOT.see`); a jab
   scored what an overhand scored (fixed: weight scoring); the guard and stamina switches did nothing to it.
   After both fixes: 65-88% v the one-step Iron, 65-70 v the two-step Iron. SMALLER, NOT CLOSED.
3. WEIGHT SCORING is the flattest table measured: styles 49.0 / 49.0 / 52.0 and 50.8 / 51.5 / 48.0, pairings 44-54,
   ending early 32% and 39.5% (the top of the bar on the stronger bot). Damage scoring: Silk 40%. The points tie-break
   moves 5 points from Iron to Silk: OFF.
4. THE THINKING BAR IS STILL OUT, and looking one exchange further is not the answer: Arena's deep bot wins 45.5%
   against the one-step bot (44% on today's rules); only its LEAD is better (57.8%). No single switch reaches 70.
   Two signs of where it is: a guard that does not come back in a round (+4.7 points), and my `saver` habit (two punches
   at most, a breath at 4 stamina) going from 50% to 55-59% under weight scoring.
5. Step back moved for the first time: `shortLead 1` (a combination that only hit air hands the lead over) 3% -> 7-8%
   of answers. Clinch did not move (6%).
6. The sharper bot prior (`pb 6, pr 3, see 12`) closes the hole for Silk (50%) but tips the two-step table (Silk v
   Iron 64%): OFF.

## Tried and left OFF (do not repeat without a new reason)
`blockTax 0`, `landBack 1 / 2`, `blockPay 1` (alone and with `regen 1`), `regen 1 / 0` against the hole, `breakLead`,
`breakStay`, `blockW 10` (Iron 58% with the first two), `judge 0`, `tie 2`, `hurtWin`, `slipFirst 15` alone,
`clinchLead 0`, `clinchNoBack 1 / 2`, `clinch2 60`, `walkThrough 2`, `leadMore 1 / 2`, `outBody`, `counterLead 0`,
`bot.pb 6 + pr 3 + see 12`. Arena, on the S587 rules: `breathe 6`, `bodyDrain 5`, `stRoundC 1`, `stBack 0` (broken).

## Seats
- Arena FIGHT4THINK: launched from the built-in browser pane (his sign-in is there), ~55 min, 101 new files, nothing
  changed or deleted; collected by copying the new files from the lite branch (`refs/arena/ba9b4d17`). Its page showed
  "Something went wrong" mid-run and then finished: read the Diff panel before giving a run up. The GitHub event watch
  saw nothing (the work lands on the lite mirror).
- Console workers (Opus, `claude_cm.ps1`): FIGHT4PIC 23 min, FIGHT4PIC2 6 min. Both sets of sheets opened by Claude.
- Dola answered GENRE1 (unsourced). John (OUTBOX1, GENRE1) and Kalli (COREIDEAS1): 0 characters after 20 hours.

## Not done
- His play of fight4.html (the gate). Critics wait for it.
- The hole of point 2, the thinking bar, Clinch at 6%, one roll moving the win chance 17.5 points (bar 15).
- Blue's landed body hook has no one-man pictures (its render failed the picture gate): that trade plays the old way.
- No export: nothing in the .exe changed (the fight is a browser page).
