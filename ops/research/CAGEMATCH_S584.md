# Cage Match! The MMA Fight Game (Geektopia Games, 2019) - read for fight-rule ideas (S584)

Owner, S584: "https://www.geektopiagames.com/original-games/cage-match/ can you find these rules and check them".
Read on 2026-11-30 in the built-in browser: the game page, the publisher's Rules Clarifications page, five of the designer's
design diaries (John Lash), the Casual Game Revolution review. Notes in our own words; nothing copied into the game.
NOT FOUND: the rulebook itself and the full move-against-move grid are not published on the site (the files sit behind a
BoardGameGeek login; two review sites were closed to us). What is below is what the publisher's own pages state.

## How it works
- Two players, 5-15 minutes. Each fighter has a HEAD track and a BODY track (weight class = how long they are). You win
  by taking either to zero, or by a submission on the ground.
- EVERY TURN IS ONE MOVE EACH, chosen in secret behind a screen and shown together. The two moves are looked up on a small
  grid (the Fight Card): there are only SIX kinds of result and only two of them roll dice.
- Seven basic moves that EVERY fighter has, standing: Jab, Hook, Low Kick, Round Kick, Block and Counter, Shoot, Throw (the
  Cross and the Head Kick were cut from the basics late and live on only in specials and combos). No hand, no deck: you may
  throw the same move every turn.
- The triangle, stated by the designer: Block and Counter beats every punch and kick (and deals 6 body damage back);
  Shoot and Throw beat Block and Counter; the Jab beats Shoot and Throw outright; a power strike against a takedown is a
  dice roll; strike against strike is a trade of blows.
- FOCUS: a Jab or a Low Kick earns 1 focus EVERY time, even blocked. Focus is spent when you choose a move: more damage
  (a Hook is 3, with 2 focus up to 7) or a better dice roll; specials and combos cost focus.
- A fighter is his 2 special moves, his 2 three-stage combos and one trait (+1 damage on punches, +1 on submissions). The
  designer's formula: a special that costs 2 focus must beat what the basic move does with 2 focus, or it is not special.
- A combo: stage 1 is resolved on the grid like any move; for stages 2 and 3 the defender gets a free block roll, and a
  block ends it. Cheap (1 focus), rare to finish, decisive when it does.
- Being hurt costs you: marked sections of the head and body tracks give -1 to all your dice (both = -2).
- A second grid for the ground: one man on top, the other tries to escape; a submission needs two won rolls.

## What the designer says he learned (his diaries) - every line applies to us
1. "The fun heart of the game is the reveal of actions and knowing which way the turn went for you." Anything that makes
   you wait to learn the outcome dilutes it. He cut the content in half TWICE to protect that.
2. More than about seven options overloads a new player (the game had over a dozen; 7 basics + 4 advanced now).
3. One safe move that beats six others felt cheap to testers; he cut options instead of adding an exception.
4. The lookup must sit in front of each player: with the grid on the far side of a screen, players "fumbled" and nobody
   could say why the game felt slow. He calls it UI, and says it took the game "from good to great".
5. He built the detailed version first, for the two hardcore fans he met early, and spent a year on it. His rule now:
   "what is the simplest version of this game?" asked at the START.

## Our rating: 7.5 / 10 as fight rules
Strong: one decision a turn that you can read at a glance; a triangle a child can memorise; focus makes the light punch
worth throwing; fighters differ by a few loud things. Weak: thin after a few fights (its own reviewers wanted "a few more
caveats"), dice decide the big moments, no distance or footwork, no reading of a plan.

## Against ours (core2, v0.584.2)
| | Cage Match | Boxing: the Game | Ours today |
|---|---|---|---|
| Decisions a turn | 1 move (+ focus) | 3 cards + a bid | up to 4 beats of 1-2 cards, in two steps |
| Options in front of you | 7 basics + 4 own | a hand of 4 | 7 cards + 6 always-there, in pairs, either order |
| Who beats what | a grid of 6 results | a triangle + speed | 8 damage bonuses that are ON and written on no card |
| Why throw the light punch | it earns focus | it is fast | it is cheap |
| A blocked turn | the blocker hits back (6 body) | pays a token on a wide speed gap | nothing (guard meter goes down) |
| Fights that end early | most | knockdowns, 10-8 rounds | about 5% on the default bot |
| Rating | 7.5 | 8 | 5.5 |

## What we can take (the plan is ops/research/CORE_SCOPE_S584.md)
1. The reveal must read from the two cards: a small "what beats what" table in view, no bonus that is not printed.
2. Seven basics for every fighter; a style is two or three loud cards and one trait - not a different deck of basics.
3. Momentum (their focus, Boxing: the Game's tokens): light punches and clean blocks earn it, heavy punches and specials
   spend it. It can replace our stamina exceptions, the cooldown pile and half the hidden bonuses.
4. A block that hits back, so a guarded beat is never a dead beat.
5. Being hurt shows and costs (a marked part of the head / body bar).
Kept from ours, because neither game has them: the owner's card pairs and their order, left and right hands, distance on
the ring line, seeing one of his beats.

## The MMA Combat Card Game rulebook as a PDF (owner S584: "alsocheck this : https://www.mmaccg.com/mmaccgrules.pdf")
Read all four pages on 2026-11-30. It is the SAME rulebook S583 read as four pictures on mmaccg.com/rules (RULEBOOKS_S583.md);
nothing in our notes was wrong. Details the first read left out:
- A hand of 6 (you may set aside up to 3 and redraw once), draw 1 a turn; the deck is exactly 50 cards, at most 3 of a card.
- A card prints three numbers and nothing else decides it: victory points, toughness damage, stamina damage. Its position
  (Standing / Clinched / Grounded) is printed in the corner. A counter names the KIND it stops ("Counter - Strike").
- A counter played from the hand stays on the table; a counter turned over from the deck only stops the card and ends the
  turn. A turn with no card played lets you throw one card and draw two.
- The referee card: after a strike, if he has taken 15 or more damage this turn, you win. The first player alternates by round.
Rating unchanged: 6.5. What it adds to the plan: EVERYTHING that happens is printed on the card that did it (three numbers
and one line), and a counter is aimed at a kind of move, not at one card - both are point A of CORE_SCOPE_S584.md.
