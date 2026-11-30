# The basics test (S582) - can an untrained fighter's fight stand on its own?

Owner S582: "what if we start building the game from another perspective, you take an athlete who has no knowledge of moves
only physical attributes and you train them by assigning points ... starting with the basic moves available only (movement
cards and basic attack and defence). will that help ?" -> "Yes, test basics first".

Rules: core v2 stacked pairs (proto/twohands/core/core2_rules.mjs), every fighter the SAME basic deck, Step In / Step Back
always there; the three fighters differ only by body (power, speed, chin, body, cardio). Bot: level-2 thinking bot.
Run: `node proto/twohands/core/core2_sim.mjs n=24 seed=113 basic=1` (results ops/research/s582_core/basic/).

## Questions and answers
1. Do the choices matter? YES - the thinking bot beats a player who picks any legal line 96-100% of the time.
2. Do one-note plans lose? YES - always guard, always rush, always bare punches, always guard-then-punch: 0% each.
3. Does the body alone decide it? NO - every body 45-56% on three seeds (the bodies still matter: different edges).

## What failed first
Basics without a body punch (4 jabs, 3 crosses, 3 high guards, 2 low guards): a guard-fest - 69-71% of punches blocked,
16-23% draws, no stoppages, the low guard a dead card, "guard alone" the most played choice.

## The basic deck that passes (now BASIC in core2_rules.mjs)
3 Jab, 2 Cross, 3 Body Jab, 2 High Guard, 2 Low Guard (+ Step In / Step Back always): blocked 34-35%, draws 4-6%,
the six pair shapes 13-23% each (bare punch, entry, counter-order, punch + cover, hit and move, guard alone), stamina runs
down to 13-14% at the last bell, stoppages 4-6% (light punches: right for beginners). The log reads like an amateur
bout: the body jab drops his elbow and the cross follows to the head ("the head follows the body" fires on its own).

## What it means for the athlete idea
The untrained fight is already a real decision, so training can ADD to it: each learned move (Slip, Roll, Left Hook, Walk
In, Uppercut...) is one new choice, measured as it is added. Next: the training layer (attributes, training points per week,
learn / level a move / drill a pair) on a greybox, then the first measure: does learning one move make a fighter better
without making him unbeatable (a trained v untrained bout 55-70%, not 90%).
