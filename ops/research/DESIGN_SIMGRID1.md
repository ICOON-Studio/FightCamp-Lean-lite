# SIMGRID1 - both plan at once on the grid (S581)

Owner, S581 (after his MMA card-loop notes): "you can try that too, what do you think ?" on "simultaneous planning with a
drawn hand on the grid, keeping the clinch as a state". Claude: yes, as its OWN MODE beside the balanced turn mode
(v0.581.4), never replacing it until he has played both.

## Why
The grid's measured flaw (S579): the opponent commits to his turn first; a player who reads it wins 88-100%, and hiding
parts of it only moved that to 58-64%. If both commit at once, nobody gets a free read - the read comes from habits, his
condition and the ring.

## Rules (phase 1 - one change at a time)
- An EXCHANGE replaces "my turn, his turn": both plan their whole turn blind (steps, punches, counters, clinch... within
  their action points - the ramp 2, 3, 4, 5 stays), then both plans play out together.
- Points you keep back are your guard from the START of the exchange (you decide your guard before you see his plan).
- Order inside the exchange, action by action: both men's steps first, then the punches/cards of that slot by speed -
  Jab, Body Jab, Feint = 1; Cross, Lead Hook, Liver Hook = 2; Uppercut = 3; ties go to the higher hand & foot speed. A
  counter is set the moment its slot comes (set it early to catch his punch).
- A plan that can no longer happen (he moved out of reach) stops there; the points left become guard.
- PHASE 2 (only if phase 1 holds): a drawn hand (5 cards, Fatigue junk cards from heavy punches) and the Corner action
  between rounds. Not built now: measure simultaneity alone first.

## Feedback loops
- Guard reserved blind feeds nothing back across exchanges (it resets each exchange) - no loop.
- Momentum: steps in raise it, it adds +1 damage - capped at 3 already, reset when hit by a counter.
- Speed order: the faster man acts first every slot; no gain carries over (no loop). Cap: the tie rule only.
- The referee (3 punchless exchanges -> no step away) - one-shot, resets its count.
- One-rep trial: one bout each pairing at n=1 before the sweep.

## Measure
`node proto/twohands/tools/grid_simul_sweep.mjs n=10 seed=<s>` (the same fair look-ahead bot, planning blind, info=none):
every fighter 40-60 on two seeds is the bar for the greybox; then the owner plays `grid.html?sim=1`.
