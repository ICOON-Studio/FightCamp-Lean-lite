# Kungfu Card - breakdown for Puncher's Chance (DECKREF1, worker C)

Read from the installed files: the game's .NET code (`Assembly-CSharp.dll`, the card table decoded from its IL by our own reader, no
tool downloaded), the English and Chinese text tables (`StreamingAssets/Localization`) and the run table (`StreamingAssets/PVE/PveConfig.json`).
Nothing was played. Names and numbers are facts; every effect is in our own words (the run-mode, boss and relic texts exist only in Chinese
in the files; they were read and written in English by us). Files: `cards.csv` (1,366 = every card id in the code: 52 shared-deck cards,
10 school cards, 149 school principles/techniques, 115 boss cards, 136 relics, 887 run versions, 16 tutorial/test cards, 1 empty id),
`mechanics.csv` (28), `synergies.csv` (11), `progression.csv` (22), `enemies.csv` (19 bosses).

## The core loop in 5 lines
1. Pick a school (9), 2 of its 8 principles (face up all duel) and 5 of its 8 techniques (your private technique deck). HP 30.
2. Both draw to 5 from ONE shared 52-card deck: moves 1-9 in four suits, 4 defences, 12 stances.
3. A round is up to three clashes: attacker lays a card, defender answers; then the clashes resolve left to right (lower card takes the difference).
4. Any move that completes a triplet or a straight from both players' cards is a disrupt: the round stops, you draw a technique, flip the deck for damage, his stance falls.
5. Who took more damage (or disrupted) attacks next. The attacker may stop early; the defender then takes one card back. Runs: 10 regions, events, relics, 19 bosses.

## What makes a turn a decision
- **Every card you lay is also a gift.** Your 6 next to his 5 and 7 completes HIS straight if he holds a 4 or 8. Choosing a card is
  damage now versus the disrupt you leave on the table - the whole game sits on that tension.
- **Techniques are earned, not drawn.** Your strongest cards only arrive through disrupts, so the plan is "build the pattern, cash it".
- **Stopping early is a real lever.** End the round on a won clash, but give the defender a card back and lose the option next round.

## How it shows and hides information
Shown: every card laid, both principles, both stances, the deck's make-up (shared and countable), boss rules and their generated
fixed cards (the boss's clash 1 "is always a 7" - a readable telegraph). Hidden: hands, technique decks, face-down cards (Wing Chun's
Covering Hand, Shifting Hands' bluff). Bought information: Heart of Mercy and Cannon Chop show his hand; Deflect and Strike previews the
disrupt flips. **The shared, countable deck is the information engine**: a skilled player knows which 4s are gone.

## How the deck grows and thins
In a duel the deck does not grow; it cycles (Iron Kick mills it on purpose and is paid per reshuffle). The personal deck is the 5
techniques. In a run: 284 events (card 48, upgrade 35, heal 30, relic 13, shop 15...), run techniques with +versions (7 -> 10), run
principles that fuse with a second school (Baji fully authored, the rest still placeholders), 150 relics (R/SR/UR, price 1-6) by suit,
clash slot and family, a style reforge (6 coins). Thinning is in the shared deck (mill, discard) rather than in your own cards.

## 10 ideas to learn
| # | Idea | In Puncher's Chance this would be... | Risk |
|---|---|---|---|
| 1 | Pattern from BOTH players' cards (disrupt) | a "read" bonus when your answer matches the family of his last two attacks on the strip (he builds the pattern, you cash it) | must stay readable; show the pattern forming |
| 2 | Big cards only through earned events (technique on a disrupt) | finishers (spinning kick, rear naked choke) enter the hand only after a Read was answered right or a KD | dead early game; give 1 finisher at start |
| 3 | Lower card takes the difference (no dice) | a clash of two strikes in the same slot: the stronger lands the difference, both cost stamina | removes our hit % flavour; use only for trades |
| 4 | Stop early + defender takes a card back | ending the activation before slot 4: you keep momentum, he recovers 1 card | a stalling exploit; once per round |
| 5 | Shared, countable deck | not our model; but a public "used" pile per fighter lets the player count his remaining big shots | bookkeeping; show counts on the HUD |
| 6 | Principles face up all duel (2 per fighter) | each fighter shows 2 style traits on the board (e.g. "body puncher: body shots drain 1 stamina") | fine; it is our fighter-origin edge in card form |
| 7 | Boss rules as telegraphs ("clash 1 is always a 7") | elite opponents with 2 face-up habits ("always opens with a jab") the ? strip then confirms | makes the ? strip too easy if every foe has one |
| 8 | Comeback ladder (Drunken Fist: stronger below half HP) | a "Puncher's chance" card that only works when you are behind on cards | rubber-band can feel cheap; cap it to one use |
| 9 | Bluff with a challenge (Shifting Hands) | lay a strip card face down and claim it; the foe may spend a Read to call it; caught = it fizzles | slows the turn; one bluff a round |
| 10 | Relics keyed to a clash slot (first / middle / last) | gear that boosts slot 1 or slot 4 of the strip ("fast starter gloves", "finisher wraps") | strip order already matters; adds one more axis |

## Side by side with Puncher's Chance (content_v13.json, rules_v13.json, MMACORE4_RESULT.md)
| | Kungfu Card | Puncher's Chance v1.3 | What we lack / they lack |
|---|---|---|---|
| Cards per fighter | 2 principles + 5 techniques of 16 school cards; shared 52-card deck | 22-24 cards each from 69 | they have no personal deck building in a duel; we have no shared pool |
| Keywords | suit, value, technique, stance, extra hit, skip disrupt, counts as technique, Suit Assign, Yin/Yang, forms | families, CAGE_PRESSURE, LIMPING, timing, tell | we lack "counts as" conversions and a pattern keyword |
| Resources | HP 30, hand 5, one stance slot, run coins | head 18 / body 20 / legs 16 (x0.67), stamina 10, momentum 3, fatigue 6, AP 3, Reads 2-3 | they have one bar; we are richer on resources |
| Hidden information | hands and technique decks hidden; deck counted; boss rules shown | the ? strip (attack or not), Reads uncover | their "foe builds the pattern you cash" is the reading game we want |
| Turn shape | 3 alternating clashes, attacker first, stop early | 4 activations a round, 4 slots, 3 AP a plan | they have the stop-early lever |
| Progression | 9 schools, run of 10 regions, 284 events, 150 relics, 19 bosses with tiers, ranked, arcade | none yet | every long-game layer |
