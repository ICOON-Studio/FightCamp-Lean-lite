# COUNTER1 (S625, 13 Dec, his words while playing v0.625.2): "why we do not have counter options on on opponent turns, the only thing i choose is take it or defend for 1 or 2"

## Measured (tmp/s625/answers.mjs: level 4 men, think v think, 300 bouts, about the .exe's rules; every time a man is attacked)
            times  holds any answer  one that FITS  two that fit | what he does: card  cover  hard  take
Boxer        1602              71%            18%            4% |               13%    36%   11%   40%
Wrestler     1971              89%            11%            0% |                7%    48%    6%   37%
Kickboxer    1514              77%            11%            0% |               10%    39%    6%   43%
BJJ          2094              82%            33%            3% |               21%    44%    8%   24%
So he is right: the Wrestler has a real answer to 1 attack in 9. A deck holds 2 or 3 answers in 15 or 16 cards, each fits one or two kinds of attack, and a choice between two
answers happens in 0 to 4 % of attacks. Only one card in the game is a counter that hits back (Counter Right).
His older words: S586 "the issue is there nothing to react to other step back"; the fight must have several real answers with odds on each.

## The idea to probe (nothing built)
Beside cover up and take it, ALWAYS one counter of your own style, no card needed, paid in breath, with its chance and its price for failing on the button:
- Boxer: slip and fire (head punches, kicks to the head): stops it and hits for 2; fails = the hit lands 1 harder.
- Wrestler: duck under (punches and kicks on the feet): stops it and ties him up; fails = the hit lands in full.
- Kickboxer: check and kick back (kicks, body punches, a shot = knee): stops it and gives a Dead Leg or 2; fails = the hit lands in full.
- BJJ: catch and pull (punches, kicks, a shot): stops it and goes to his guard, Lock 1; fails = he lands on top.
Chance about 35 to 45 %, price 2 breath, so an answer CARD (75 %, 1 breath, ends his turn) stays clearly better. On the ground each style needs its own version.

## Feedback loops
Counter lands -> he loses breath and health -> he attacks less -> shorter turns. Cap: one counter a turn. Breath spent on counters -> none left to pull free of a hold -> more taps
(every tap today is a man who could not pay): measure taps. A counter that is always right = cover up is dead: no option over 60 % or under 10 %.

## The bars
A real choice (the thinking bot uses three or more of the options at 10 % or more each) at every level and style, cells outside 40-65 not worse than now, rounds not shorter.
Then two fresh critics on depth (7), then the page (TEST 3.11), then his play.

# BASICS1 (the same evening): "EVERY FIGHTER I PICK I FIND TURNS WITH 7 CARDS AND NOTHING TO PLAY" - the same hole on his OWN turn
## Measured (tools/fight2/dead.mjs: level 4 men, think v think, 240 bouts, about the .exe's rules; the hand at the start of a man's own turn)
                  cards  usable  | NO attack to play  nothing at all  one usable card or none
Boxer standing      6.0     3.1  |               27%              3%              16%
Wrestler standing   7.0     3.4  |               23%              3%               8%
Kickboxer standing  6.0     2.9  |               33%              5%              27%
BJJ standing        6.0     2.1  |               85%              6%              31%
On top or underneath 0 to 17 % (BJJ 3 to 12).
Why a hand is dead: 1 to 2 answers (no use on your own turn), cards of the other place (ground cards on the feet), cards of another range, and draw cards when the pile is empty
(his picture: 6 cards, 5 breath, 0 cards in the pile, 9 used: a card that draws does NOT reshuffle the used pile, only the start of a turn does. Every deckbuilder reshuffles).
His other note the same evening: cards drawn in the middle of a turn keep the hand full (1.1 to 1.6 a turn, 4 or more in 6 to 16 % of turns): many cards, few of them usable.
## The idea: BASIC MOVES, always there, no card (fighting games: the normals beside the specials)
On your turn: a basic strike (Jab: 1 breath, 1 damage, reaches long and mid; close: Short Hook) for every style, and one of your style: Boxer none more, Kickboxer Low Kick (1 damage), Wrestler
Shot (3 breath, easier to stop than his cards), BJJ Clinch / Pull (2 breath). Once or twice a turn at most. On his turn: the style's counter (COUNTER1 above).
Cards stay clearly better: cheaper, stronger, with effects. And a draw reshuffles the used pile.
