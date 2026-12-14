# The fight has no plan in it (owner, 14 Dec 2026, after TEST 3.11)
"we are seem to be stuck in this phase, the fight is not engaging (choices do not make much sense it feels like you play whatever you have in hand without any real plan , what do you suggest ?"

## METHOD: no more cards, art or balance rounds on the card fight until the fight gives the player a plan. His word beats the bench: "every card is a choice" (CARDCHOICE_S626.md) was measured on bots.

## Measured (tools/fight2/planlab.mjs on test38, 300 bouts a man, starting decks, foe = think 14)
| his own turn | wins |
|---|---|
| any playable card by chance | 14 % |
| the same, stops at 2 breath | 16 % |
| the best use of THIS turn only | 42 % |
| this turn and the other man's next | 52 % |
| two full turns each | 47 % |
Order inside a turn matters. Thinking past the next turn gains nothing. LIMIT: the search plays the future out with a simple bot, so it could miss a long plan; it cannot prove there is none.

## Why, in the rules
1. What he does not play is thrown away (`fresh`), five new cards by chance every turn: nothing can be saved for later, so he plays what he holds. `fresh` came in against dead hands (S619); two hands, the deal by place and the auto step solve those now.
2. Almost nothing carries over: the head count (9 = knockdown) starts at 0 every turn, Rhythm goes, the Lock slips, breath refills.
3. He never knows what the other man is about to do, so his own turn has nothing to aim at (docs/deckref/LESSONS.md 1 and 2, "Show the threat and its size"; his own words S586: nothing to react to).
4. LEVERS_SCOPE_S604 said of the old fight: every choice is small.

## Proposal (overtaken by his answer below): three changes, same 150 cards, one rough playable version, no balance first
A. KEEP YOUR CARDS: unplayed attack cards stay; 2 or 3 new ones a turn.
B. SEE WHAT HE IS LOADING: at the start of your turn his next big move is shown (kind and target, not the card); you can break it, get out of its way, or keep breath for it.
C. DAMAGE STAYS: head, body and legs each have a bar for the round (head: he is hurt, then he can be dropped; body: less breath; legs: no steps, weak takedowns). You choose which one to break, and he does the same to you.
Loops to cap: C feeds itself (a hurt man defends worse) - the bell gives part back; A with free draw cards - hand limit 7; B + counter.
The test is his: after one bout, can he say what his plan was?

## HIS ANSWER, 14 Dec: "these kind of games have a dcke a discard pile draw mechanics, mess with opponent deck etc , you are doing none of these despite i told you to study those genres"
Counted in our 150 cards: 0 touch his deck, 0 put a bad card in a deck, 0 keep a card for later, 2 make him lose a card, 4 take one back from used, 23 draw. LESSONS.md rows 8, 13, 15, 17 had it and were marked low.

## THE DECK GAME (built on test38 behind `R.deck`, his 3 points and mine in one system)
1. YOU KEEP YOUR HAND. First turn 5 cards, then draw 3 a turn, hold 7. Unplayed cards stay. The used pile goes back only when the draw pile is empty (not at the bell). You can open your draw pile, your used pile and HIS used pile.
2. YOUR DEFENCE HAND IS DEALT BEFORE YOUR TURN, and kept: you see on your own turn what you can stop on his. (Cards that cannot work where you are by then are swapped.)
3. DAMAGE IS BAD CARDS IN HIS HAND. Dead Leg and Winded stop being numbers: each one is a card in the hand of the man who was hurt. It takes a place in his hand and does its harm while he holds it. Playing it (1 breath) gets rid of it for good.
   New: ROCKED (2 breath): 5 or more to the head in one turn puts one in his hand; each one he holds makes him fall 2 sooner (9, 7, 5). The bell takes away one of each, not all.
4. LOAD ONE CARD. Free, once a turn: mark one attack you hold. Next turn it costs 1 less and does 2 more. The other man SEES what kind it is. One hit of 4 or more knocks it out of your hand into the used pile.
   He loads too: that is the warning ("He is loading a KICK to the HEAD"), and it is true, not a hint.
5. MESS WITH HIS CARDS: Teep, Oblique Kick, Cut the Ring, Cage Pressure: he draws 1 fewer next turn. Dirty Boxing, Shoulder Strike, Grip Fight, Grind: an attack card he holds goes to his used pile. Hand Fight, Pass: a defence card.
6. WORK YOUR OWN DECK: Corner Advice: take any card from your draw pile. One-Two, Switch the Attack, Kick Off the Jab, Patience stay and matter now.
## Feedback loops
- Junk clogs the hand -> fewer answers -> more junk: cap 3 of a kind, 1 breath burns one, the bell takes one of each.
- Load -> big hit -> knocks HIS load out -> he never gets one off: cap 1 load a man, 4+ in ONE hit, and a man can load behind a defence hand he can see.
- Keeping cards + draw cards: hold 7.
Bars: planlab (a man who looks past the next turn must gain, not lose); no style under 35 or over 65; a bout by hand where Claude can say the plan before each turn. Then him.
