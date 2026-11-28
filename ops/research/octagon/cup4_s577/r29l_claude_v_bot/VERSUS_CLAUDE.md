# Claude (Ghost, Counter-Puncher) v the limb bot (Truck, Pressure) - r29L, S577

Claude wins by KO in round 2 (exchange 2). Head left: Claude 15/15, the Truck 0/17. Played on the fixed S577 rules (the
reach fix landed mid-bout, after my roll 2).

## Why I won
- R1 roll 1, exchange 1: Check Left Hook v his step-in Straight Cross - 7 to the head (3 + the counter-puncher's +3 on a man
  stepping in + 1 reflex). One counter took 41% of his head.
- R1 roll 3, exchange 2: Pull Counter Cross v his step-in Liver Hook - 8 to the head and ROCKED. Two counters = 15 of 17.

## Balance
- Too strong: the counter-puncher's +3 on a man stepping in (limbCtrIn 3). A Pressure fighter must step in to fight, so this
  bonus lands on exactly the style that is already weakest with the seats (r27L, r28L: Pressure 2-5). Fix: +2 (bots 47-53%,
  s577 grid) - decided after r30L, where Dola plays this counter-puncher.
- Too weak: the bot's Pressure - it stepped in on my counters four times; no way to test whether a man can get inside safely
  other than with a Guard on the step.
- BALANCE 5/10. OUT-FIGHTER not in this bout. PRESSURE 3. COUNTER-PUNCHER 9.

## Bugs (each with the fix)
1. TELL in script-your-fighter: "next exchange he seals first and you are shown its colour" - both actions of a roll are
   sealed together, so the tell can never be used inside the roll. Fix: the tell shows the colour of his FIRST action of
   the next roll before you plan it (he plans first that roll), or the text goes.
2. Read Tendencies: "sees 1 of his cards, draws 1" - this mode has no hand. Fix: it shows his momentum and stamina, or his
   first action's colour (as the tell).
3. My Slip & Counter Jab at Long did not meet a man stepping in - FIXED this session (a later counter rule overwrote the
   reach).
4. A fizzled move turned into "Hold Ground" and I paid the stalling tax for it - FIXED (limbFizzNone).

## Build
6/10 as a game I would play again: the two-action seal and the step-then-punch rule read well; one counter doing 7-8 decides
too much. Raise it most: counters that punish without ending the fight, and a tell that works.

## Ideas
1. A Pressure fighter's Guard + step in that is countered should still close the range (he walked through it) - the problem:
   stepping in is his only plan, and a counter both hurts and stops it.
2. Show the counter-puncher's bonus on the card ("+3 if he steps in") - the problem: the Pressure player cannot see what a
   step-in costs him.
3. A roll's second action may be "react": a card that waits for what exchange 1 showed - the problem: two blind actions
   leave no room for the reading the feints and tells promise.

VERDICT END
