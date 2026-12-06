# What to ask the MMA Duel v1.0 designer for v1.1 (S606, Claude, for the owner to send)

We are building this as a SINGLE-PLAYER deckbuilder for Steam (runs, bosses, progression). Online, ranked, season pass and
social are out of v1. We are building your rules headless now and measuring them; send numbers, not adjectives.

1. PROVE IT WITH A SIMULATION. For the 4 starter decks: win % per pairing, the round each fight ends, KO/TKO/sub/decision
   split. And the test that caught every broken version of our own fight: the dumbest FIXED plan (ignores the opponent -
   e.g. "always jab-cross the head, never react") - what does it win against a smart bot? It must be <= 60%.
2. OFFENCE v DEFENCE MATH. 3 AP of attacks against ONE reaction a turn. Show expected damage per activation at full aggression,
   activations to a head KO, and why Head is 18. Your own target says most fights go late - show the numbers that make that
   true, with stamina as the brake.
3. WHERE IS THE READ? Everything resolves deterministically and the defender sees each attack before reacting, so picking a
   reaction can become a table lookup. Design the hidden layer: e.g. the attacker lays his activation FACE-DOWN in slots
   (we use a ? strip: the defender uncovers "attack or not", then "which attack" by earning reads) and feints that are worth
   the token. What does a good player predict that a bad one cannot?
4. SHOWN ODDS. The owner wants a number on every option (hit %, crit). Either a visible variance model (shown spread or bands)
   or proof that full determinism still keeps the guessing game alive.
5. DECKBUILDER SYNERGIES. 26 effects and 50 cards give few engines. Name 6-8 archetypes, each with its build-around rare, its
   combo line ("how this deck goes off") and its counter. The owner asked for: card back to hand, extra draw, a sure crit.
6. THE RUN. 8 fights at 15-20 minutes each is a 2-3 hour run with only ~8-10 deck picks - too long to replay, too few picks to
   build a deck. Give a target run length (an hour?), fights per run, picks per fight, and how two runs with the same fighter
   end with different decks.
7. FOUR FIXED BOSSES YOU LEARN (owner's pick, Q-427): design 4 named bosses, each with a learnable pattern and one rule twist,
   and what a player learns from losing to each.
8. MONEY AND PROGRESSION (owner, Q-428: "a proper progression and compensation system ... pay training camps, coaches ...
   match games on Steam you would rate at least 8/10"): purses per fight, what coaches and camps cost and give, the Fight Camp
   hub upgrades, what carries between runs - with the numbers and the loop drawn, and the cap on every loop.
9. STRIKING v GRAPPLING PARITY + STALLING. Can a wrestler hold top control for judge points with no risk? Add an anti-stall
   rule (referee stand-up) and show grappling-first and striking-first decks both near 50%.
10. FIGHTERS BY ART AND ORIGIN (owner, S601): 14 arts (boxing, muay thai, judo, sambo, wrestling, BJJ, karate...) each as a
    small starter kit - one starting card, one edge, one gap - and MMA as their sum.
11. FIT OUR SCREEN: our fight board is two 4-slot strips (yours and his) plus clicking his head/body/legs to aim. Fit one
    activation into 4 slots (AP = slots?) and say what the hand, the reaction and the strip show at each moment.
12. SMALL CHECKS: first-activator win % with the per-round swap; a knockdown always sends the fight to the ground (OPEN_GUARD) -
    intended for a striker v striker fight?; deck at 20 with hand 5 and draw 1 - how often does a fighter hit GASSED?
