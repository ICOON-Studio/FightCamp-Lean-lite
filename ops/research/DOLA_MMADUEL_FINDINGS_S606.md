# For the MMA Duel designer: what our engine measured on v1.0 (S606) - paste as is

We built v1.0 exactly as written (50 cards, 4 starter decks from the kit, 176,000 bot bouts; bots see only public information).
It fails 7 of 9 gates. Your reference sim fails too, but the two disagree on who is strong (yours: BJJ 66-70%; ours: BJJ the
weakest at 31%, Kickboxer 65%) - so the balance hangs on details. The failures are CONTENT, not numbers: none of the six levers
you name (3 activations, Head 22, recovery, 2 tokens, judge weights, momentum) moved any gate.

1. Dead ends. The Boxer and Kickboxer decks have no ground card: a knockdown or takedown puts them on the mat with nothing to
   play until the final bell. Only the Kickboxer has Step In: once at LONG, three decks have no attack and no way back in.
2. Idle turns. 59-82% of turns play no card at all, and in only 2% of those was any attack legal. Stamina never binds (9-10 of
   10 at every round end), so recovery and fatigue do nothing.
3. Finishes: 0-2% (submissions 0 in 176,000 bouts). The starter decks cannot walk the position graph: the Wrestler reaches half
   guard and stops (no Half-Guard Pass), the BJJ deck has no Close Guard, Armbar needs mount, the choke needs the back.
4. The one-reaction rule decides almost nothing: the defender has no legal answer for 54-57% of attacks and the token is
   already spent only 1% of the time; 2 tokens changes nothing. Body kicks have no answer anywhere in the pool. Blocks are never
   contested, so High Guard simply erases a jab or cross.
5. Skill pays little: the thinking bot beats the greedy one only 56-57%; the best dumb plan is 1-3 points below thinking. The
   good news: no dumb plan beats thinking (our old card fight's flaw is absent).
6. "Take him down and lie there" is the strongest simple plan in our runs - v1.1's referee stand-up targets exactly this.
7. Inert systems: no card spends momentum, nothing pushes to the cage, LIMPING's flag is on no card.

We are now measuring v1.1 the same way (four slots, hidden commitment, Reads, hit/crit rolls, knockdown state, referee
stand-up), as written and with the dead ends repaired. 18 rule holes with the reading we chose: docs/MMACORE1_RESULT.md.
