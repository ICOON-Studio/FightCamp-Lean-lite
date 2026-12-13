# DECKFIX (S625, 13 Dec 2026) - his words: "this is bad , fix it , we need 2-3 times the cards we have , check other deckbuilders how they deck build"
Replaces the basics / counter ideas in COUNTER1_S625.md as the plan; its measurements stand.

## What is wrong, measured (tools/fight2/dead.mjs, deadwhy.mjs, answers.mjs: level 4 men, think v think, 240 to 300 bouts, about the .exe's rules)
Start of a standing turn:      Boxer   Wrestler  Kickboxer  BJJ
 cards in hand                   6.0       7.0       6.0     6.0
 usable                          3.1       3.4       2.9     2.1
 wrong RANGE                     1.6       2.2       1.7     1.9
 ANSWERS (no use on your turn)   1.1       1.3       1.1     1.5
 no attack to play               27%       23%       33%     85%
When attacked, an answer that fits: 18 / 11 / 11 / 33 %. So answers sit dead in your turn and are still missing in his. A card that draws does not reshuffle the used pile.
Cards in the game: 61 (Boxer 14, Kickboxer 13, Wrestler 13, BJJ 13, shared 8). A starting deck uses 9 to 11 of a style's 13: there is almost nothing left to win or to build with.

## How the others do it (counted in the games' own files, docs/deckref/*/cards.csv)
| Game | Pool | Start deck | Hand | What keeps a hand alive |
| Slay the Spire 2 | 90 to 91 a character + 65 shared | 10 to 12, of them 8 to 10 Strike / Defend: always playable | 5, cap 10 | reshuffles the used pile at once when the draw pile is empty |
| Mixed Martial Cards | 121 fighting cards (64 standing, 57 grappling) | TWO decks, about 50 + 50: a takedown changes the deck | cap 10 | 7 basic actions always in hand, not in the deck: three standing blocks (head, body, legs), four on the ground |
| MMA Arena | 287 of six arts (44 to 53 an art) | up to 40, 3 copies | 3 | a card is DEALT ONLY IN ITS OWN POSITION; basic moves fill the hand when nothing fits; 310 of 754 cards are defence, dealt when you defend |
| Breachway | 8 to 12 a part, hundreds in all | by ship parts | 1 + crew | a used card rests its own turns, no reshuffle |
Both MMA games solved our exact problem the same way: you are only dealt cards that can be used where you are, on the side (attack or defence) you are on.

## The design
1. TWO HANDS. Your turn: 5 cards (6 with Fight IQ) from your ATTACK deck, no answers among them. His turn: 3 cards from your DEFENCE deck, dealt when his turn starts. Every attack then
   meets 3 real choices beside Cover Up and Take It. Unused defence cards go back.
2. DEALT WHERE YOU ARE. A card with nothing to do in your place (standing / on top / underneath) is passed over in the deal and stays in the deck.
3. A WRONG RANGE IS A PRICE, NOT A WALL. A card from another range steps you there for +1 breath a step, shown on the card. Step In / Step Out stay for moving without a card.
4. DRAWING RESHUFFLES the used pile when the draw pile is empty.
5. BASIC MOVES as the floor (no card, weak): Jab on your turn; block head / body / legs on his = Cover Up as it is.
6. THE POOL: 61 -> about 150 (2.5 times): each style 32 (14 attacks, 7 boosts, 8 defence of which 4 COUNTERS that hit back, 3 powers), shared 22. Three ways to build each style, every card a
   part of at least one (Boxer: combination / body / counter; Kickboxer: legs / head hunter / distance; Wrestler: chain shots / ground and pound / clinch and fence; BJJ: guard / back / traps).
   Starting deck 12 attack cards + 6 defence; a run ends at about 18 + 9. After a win 1 of 3 as today, plus a defence card every second win.

## Feedback loops
- Better hands for both -> more damage a turn -> shorter bouts (today 2.5 rounds). Cap: hand 5 instead of 6 to 7, breath unchanged.
- Counters land -> he attacks less -> longer bouts. Cap: one counter a turn; a counter costs 2 breath.
- More breath spent on his turn -> none to pull free of a hold -> more taps (every tap is a man who could not pay). Read taps; BJJ's holds may need the new price.
- Auto-step makes range cheap -> the Kickboxer's distance is worth less. Read his win rate; +1 may have to be +2 out of close range.

## Order, and the bar at each step (nothing on his page before step 3 is played by Claude)
A. GREYBOX with the 61 cards we have (rules 1 to 5, switches): no attack to play under 5 % of standing turns, usable cards 4 of 5 or more, 2 or more fitting answers on 70 % of attacks, the thinking
   bot uses four of the answers at 10 % or more each, cells outside 40-65 no worse than today. The laptop, then Claude.
B. THE 90 NEW CARDS on paper, one style at a time: name, price, words, which build it feeds, what it beats. Real techniques only. Then the engine, each with its check (check_cards.mjs).
C. Balance (the laptop, 600 a cell), then TEST 3.11 to him with ONE style complete (Boxer), then the other three.
D. The .exe (port), card pictures from CARDART2's chosen look: 150 cards need about 150 pictures of our own men, so the picture tool must do punches, kicks and ground work first.
