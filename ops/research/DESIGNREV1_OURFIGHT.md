# Puncher's Chance - the fight as it plays today (web prototype v0.606.5, rules v13)

Puncher's Chance is a fight-gym game: you run a gym, sign fighters, train them, book bouts. Every booked bout is played by the
player as a card duel (this document). The full game is a 2D management game first; a 3D view of the fight comes later.

**The duel.** Two fighters, each with his own deck of 22-24 cards (17-21 different, from a pool of 69). Four styles today:
Pressure Boxer, Range Kickboxer, Chain Wrestler, BJJ Technician (14 martial arts are planned later, each a deck; fighters are
unique by their origin). 3 rounds; each round both fighters get 4 turns, one after the other.

**A turn.** The active fighter lays a plan on a strip of 4 slots, worth 3 points (most cards 1 point, big ones 2 points and 2
slots). He builds it by clicking the opponent's head, body or legs (the card that fits goes in), the floor (steps) or himself
(set-ups, recovering breath). Every option shows its hit %, crit %, damage and breath cost. Then the cards play out left to right.

**The opponent's side - the ? strip.** On his turn you see his strip as 4 "?" cards. Each ? shows only ATTACK or NO ATTACK.
A Read (you hold 2, +2 each round, 3 at most) uncovers one ? to show the exact card. You have ONE answer per turn: a defence card
(block, slip, parry, sprawl, frame...) against one of his attacks, or Basic Cover (weak, fits everything). A specialist answer
that fits the attack blocks it and hits back 1; after a Read it is a sure stop and hits back 4. A wrong answer does nothing.

**Resources.** Head 12, body 13, legs 11 (0 = stopped). Breath 10 (every card costs breath; +1 a turn). Fatigue 0-6 (from
spending breath to 0; slows breath). Momentum 0-3 (pays for power cards; from feints he bites). Reads 0-3.
Statuses at fixed lines: RATTLED (head 6: -1 to hit), WINDED (body 10: -1 breath back), LIMPING (legs half), GASSED (fatigue 3),
on the cage (cage pressure 1-3). Short ones: focus, opening (an unanswered feint), combo, off balance, chopped, ribs hurt.
Stats per fighter: power, speed, accuracy, defense, cardio, wrestling, grappling, composure.

**Positions.** Standing at long / mid / close range, the clinch, and the ground (guard, half guard, side control, mount, back)
seen as top or bottom. Cards can only be played from the positions they allow (a takedown needs close range, a submission the
ground). Takedowns, sweeps, escapes and stand-ups move the fight between positions.

**Ends.** Knockout (head 0), stoppage (body or legs 0), submission (3 steps of a choke or lock), or three judges score each round.

**Measured (500+ bouts per pairing, bots):** the hidden layer matters - a player who sees every hidden card beats one who never
reads 71 to 29; spending Reads well is worth 12 points of win rate; no fixed plan beats thinking; the four styles win 45-55%.
Weak spots the owner found by playing: Reads are handed out for free (being redesigned to be earned through play), some cards
are near-copies (Step In v Close Distance), no deck growth between fights yet, no signature mechanic per style, few cards that
feed each other.

**Progression today:** none inside the duel beyond momentum and fatigue. Around it, the gym game: amateur bouts (a light fight
week), turning pro at 7 wins + a top-3 ranking, purses, a regional ladder, a gym with members, coaches, money.
