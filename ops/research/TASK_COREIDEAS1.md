# TASK COREIDEAS1 - judge eight rule ideas for the core exchange (S583)

Owner, S583: "check these if they can give you ideas for the fight rules" (two card-game rulebooks: Boxing: the Game and
MMA Combat Card Game). Claude read both and drew eight ideas. You are a fresh designer: judge them against OUR exchange.
Model: whatever the seat runs. Discipline: boxing. You have no shell: this is a design judgement, no code.

## The game (Puncher's Chance, a boxing card game; only the main fight exists)
Two boxers on a line of 7 tiles: 1 tile apart is Close, 2 Mid, 3 Long. 3 rounds of 6 exchanges; a round goes 10-9 to the
man who did more damage; head or body health at 0 is a knockout.
AN EXCHANGE: both players plan at the same time, in two steps.
- Step 1: each chooses the SHAPE of up to 4 beats in secret: Attack, Attack + guard, Attack + step, Defence, Step. Then
  each sees ONE of the other's beats (a feint shows as an Attack).
- Step 2: each fills his beats with cards that fit the shapes, in secret. Then the beats play out one by one.
A BEAT holds one or two cards, and the ORDER of the two decides it (first card left, second right):
- Step, then punch: move first, punch from the new distance; a punch of his that lands as you come in hits +2.
- Punch, then step: punch from where you stand, then move.
- Guard, then punch: covered the whole beat, your punch one speed slower.
- Punch, then guard: full-speed punch, the guard goes up after it (being measured now: a punch of his that lands first is
  not blocked).
- Slip or Roll, then punch: a counter; if his punch misses, yours lands +4, one speed slower.
Punch speeds: jab fast; cross and hooks medium; uppercut and overhand slow (a faster punch that lands first cancels a slow
one). A guard blocks by zone and hand (High, Low, Left Hand Up, Right Hand Up); a guard combined with a punch is always the
hand that is not punching. Every blocked punch takes guard meter (6); at 0 the guard breaks and the next clean punch is a
critical hit. A punch thrown alone leaves you open (+1 to his punches that beat).
CARDS AND STAMINA: a hand of 7 from a 12-card deck built by style (out-fighter Silk with long reach, pressure fighter Iron,
counter-puncher Ghost); steps and the four guards are always available. Every card costs stamina from ONE pool for the
whole bout (22-28); some comes back after each exchange, more if you threw nothing. Heavy punches rest 1-2 exchanges after use.
BALANCE NOW (bots, every pairing, both corners): every style 43-56% on the default and on a stronger bot. Switched OFF
because they broke balance or did nothing: rocked, legs taken by body work, tired, the 1-2 bonus, the liver shot.

## The eight ideas (your subject)
1. KNOCKDOWN: a heavy punch (uppercut, overhand) that LANDS in a beat where he is also punching is a knockdown - the round
   ends at once, 10-8; three knockdowns win the fight.
2. THE CORNER: between rounds pick ONE - stamina back, guard meter to full, or your resting punches back in the deck.
3. A BLOCKED BEAT IS NOT A DEAD BEAT: block his punch cleanly and your next beat's punch is one speed faster; when both
   only defend, the man who spent less stamina leads the next beat.
4. PAY TO BE FASTER, IN SECRET: +1 stamina on a beat makes its punch one speed faster; he sees the shape, not the push.
5. BODY SHOTS TAKE CARDS: a body punch that lands makes him draw one card fewer next exchange (back at the bell).
6. LATE BEATS SCORE MORE: damage in beats 3 and 4 counts 1.5x for the judges (not for health).
7. THE REFEREE: N damage taken in one exchange with nothing landed back is a count; three counts stop the fight.
8. THE ROUND CARD: the punches that landed this round stay in view beside each fighter (clarity only).

## Your task
For EACH idea: (a) what a real boxer does that it models, (b) the decision it adds or removes for the player, (c) what it
breaks or which style it favours, (d) keep / change (say how, with numbers) / drop. Then:
- Rank the ideas you would keep, best first, and name the ONE you would build first and why.
- Name up to two ideas of your own that our exchange is missing (same four points each).
- Score the exchange as it stands for DEPTH and for FUN, 1-10, and end with the concrete list of changes that would take
  it to 10/10, most important first, specific enough to build.

## Prior research
`python ops/Tools/prior_research.py "boxing the game" mmaccg rulebook` (S583): no earlier note on these two games.
Our own: ops/research/RULEBOOKS_S583.md (the two rulebooks in our words), CORE_SCOPE_S582.md (attack and defence first),
CORE_V2_EXCHANGE_S582.md (stacked pairs), S581 agents' finding: half the turns nobody punched on the old grid.

## What would a human do?
A designer would test each idea against the three styles in his head before building any: who gets stronger, which
existing choice becomes pointless, and whether a new player can see why he lost the beat.

## Prefab check
No code or asset is taken: rule ideas only, from two published rulebooks, restated in our words.

## Feedback loops
- Knockdown feeds the round score (10-8) and the fight end (three): cap = three knockdowns; a knockdown ends the round, so
  it cannot repeat inside a round.
- A faster next beat after a block feeds the next punch landing, which feeds more blocks by him: cap = one speed step, one
  beat, never stacked.
- Paying stamina for speed feeds fatigue, which feeds fewer cards played: cap = +1 speed a beat, the one stamina pool.
- Body shots taking cards feed fewer options, which feed more body shots landing: cap = one card an exchange, reset at the bell.
- One-rep trial before any probe: each idea as a switch, one seed of 60 bouts on the default bot, read by hand.

## Contract
OWNS: (none in the repo - the answer is the seat's reply, saved by the seat queue under ops/research)
RED_TEST: (none - a design judgement)
REGRESSION: (none - no code changes)
VISUAL: no
