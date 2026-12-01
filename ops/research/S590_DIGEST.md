# S590 digest (2026-12-01, Fable 5.2) - the S589 queue, measured

Every number: `ops/research/FIGHT4_S590.md`. Page: `proto/twohands/fight4.html` v0.590.3. Checks 102.

## What now works
- THE GUARD GOES WITH TWO PUNCHES (`guardP 2`). The S589 Guard never stopped a punch (0.0-0.1 trades a bout): it
  deterred the Trade, which is the pressure fighter's answer. Silk v Iron 62.5 -> 55.0 / 55.5 on the two bots.
- SEEING RED (`redDmg 15, redHit 10`): the first personality trigger, from Dola's PERSONA1 - a hurt pressure fighter
  hits harder and wilder. Balance-neutral.
- YOUR CORNER (`corner 1`): one pick between rounds (legs +4 stamina, body +5, head +5), the round card, a painted
  corner (Ludo). The first build's guard pick was dead at any size and was replaced by the body pick.
- A glove that passes behind the other man's head is drawn whole (FIGHT4PIC4, console worker, 220 pictures).
- Today's rules on 4 seeds and both bots: styles 54.8 / 47.2 / 48.0 and 50.5 / 47.2 / 52.2, pairings 46-58, fixed
  lines under 5%, ending early 27.8% and 30.5%.

## Measured and NOT on
- Arena FIGHT4THINK2 (collected, PR 478): `stBack:0,fresh:10,breathe:6,iron.cardio:5` - the deep bot wins 66.5% on
  today's rules (50.5 without), but as a full round the fixed lines win 35-42%: the house bot gasses itself.
- The Step back counter (`backCounter`): Step back 3% -> 9-13% of answers, the pressure fighter -4 points or worse.
- `guardCost 2` (61.2 on the two-step bot), `guardHit 10`, `guardP 1`.

## Lessons
- A screen on one pairing and one bot (240 bouts) reads about +-6: it chose candidates, a full round decided.
- A card can work by deterrence alone: read how often it is PLAYED beside how often it DOES its job.
- A rule that makes a resource scarce needs a bot that budgets it; the fixed lines showed what the style table hid.
- A new pick or card that is never right (the guard pick: 43% at any size) is a sign the resource behind it does
  not bind - change the resource, not the size.

## Seats
Arena: FIGHT4THINK2 collected; FIGHT4POS1 running (the bot values where he stands). Console worker: FIGHT4PIC4 done.
Dola: PERSONA1 read and one trigger taken. Ludo: the corner painting. John: OUTBOX1 and GENRE1 still unanswered.

## Next
`NEXT_SESSION_PROMPT.md`, section S591.
