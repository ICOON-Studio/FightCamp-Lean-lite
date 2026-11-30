# CORE v2 - the exchange as LEAD and ANSWER (S582, for the owner's go)

Owner S582 on the 3-action core: "you cant play boxing with 3 cards, it needs different breakdown and probably something
like mmc does", "also mma arena can help maybe". Sources (our notes, our words): REF_MMC_DEMO_S536.md, MMC_PLAYTEST_S569.md,
CARDREF1_REFERENCE_GAMES.md s1 (Mixed Martial Cards) and s2 (MMA Arena). P1 v1 (core.html, simultaneous 3 stamina) is kept
as the measured base: docs/CORE_P1_RESULT_S582.md.

## What the two teach
- Mixed Martial Cards: one man has the LEAD and shows his punch; only HOW he throws it is hidden (normal / full power /
  feint). The other answers what he sees (block, a dodge that fits the punch's shape, a counter; some counters only as a
  guess made before the card is shown). He may keep punching in the same exchange, each punch dearer. A defended punch
  passes the lead, a landed counter takes it. Stamina is a bout-long pool; a free head / body block is always in hand.
- MMA Arena: roles swap every turn; defending gives back more stamina than attacking (7 v 5). Weak: nothing shown ahead,
  so a turn is "pick the biggest number" - we keep the shown punch.

## Our breakdown (boxing)
1. THE LEAD: the man with the lead throws ONE punch card face up - its shape (straight / hook / uppercut), target (head /
   body) and reach are seen. Hidden: NORMAL, FULL POWER (x2 damage, +50% stamina; if countered he takes x2 and is rocked)
   or FEINT (no damage; if the other spends a defence on it he is off balance for the next punch).
2. THE ANSWER: the other picks one: a free BASIC BLOCK (head or body, half damage, always there), a GUARD card (full block,
   chips the guard meter - a break leaves him open), a DODGE that fits the shape (Slip a straight, Roll a hook, Lean back
   out of reach - the wrong one or a feint: open), a COUNTER (lands first if his read is right; a few must be called
   BEFORE the punch is shown), or take it.
3. THE COMBINATION: the leader may throw again in the same exchange - each punch after the first costs +1 more stamina
   (+0, +1, +2, +3). He keeps the lead while his punches land or are only blocked; a dodge passes it; a landed counter takes
   it at once. He can stop any time: the exchange ends, both draw up to 5, the lead passes, prices reset.
4. STAMINA: one pool for the bout (about 20 + 2 x cardio). Leading costs; answering gives some back at the exchange end
   (defending rests you, as in MMA Arena). Body shots take stamina off. Between rounds the corner is a CHOICE (one plan of
   2, one action of 3), not just a heal.
5. FEET: Step In / Step Back are basic actions always there (no dead hand). Range decides what reaches: the jab and cross
   at Mid, hooks and uppercuts at Close; the ropes stop a step back (Circle Out gets off them).
6. Kept from P1: style decks (out-fighter, pressure, counter-puncher), open ribs under a high guard, the guard meter and
   break, judges on damage, the ring line with ropes.

## Why it fits boxing
A real exchange is a lead and an answer: the jab draws a reaction, the second punch goes where the reaction left a hole,
the counter-puncher waits for it, and whoever lands the clean answer takes over. Combinations happen (2-4 punches) but
get dearer, so a man who throws six in a row gasses. The feint and full power are the mind game (MMC's "plain attacks
rarely land, feint first, then full power").

## Feedback loops
- Lead -> landing -> keep the lead -> more punches: capped by the rising price (+0, +1, +2, +3) and the stamina pool.
- Counter -> takes the lead -> his combination: capped the same way; a counter guessed wrong leaves him open.
- Body shots -> his stamina down -> fewer answers -> more body shots: capped by a body-damage cap a round; check in the probe.

## How it is measured (P1 v2 bars, as P1)
Every style 42-58% on 2 fresh seeds against a thinking bot; fixed lines lose (always full power, always feint, always
block, always counter); every answer used, none over 45%; a typical exchange 2-4 punches; stoppages and draws named.
