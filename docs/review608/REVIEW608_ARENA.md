# REVIEW608 - seat ARENA (Arena agent, cloud; chat 01a2533f-35bc-72cf-8831-89fec1d471c7, 8 Dec 2026, 1 h 08 min)

Saved by Claude from the chat (the seat answers in chat only). Condensed where marked; scores, defects and lists as given.

## How it played (its caveat)
The online URL asks for an invite code and the host refused its sandbox's TLS, so it played the SAME build v0.607.5 served from the
code-only mirror (proto/mmaduel/web via serve.py) in headless Chromium 1920x1080, HINT off, through the page's own buttons. The mirror
has no art, fonts or sounds: it judged the stage with stand-in figures, so LOOK is from layout, spacing and colour only.

| # | You / him | Rules | Result | When it understood (or did not) |
|---|---|---|---|---|
| 1 | Range Kickboxer / Chain Wrestler | LIVE 1.4 | lost, KO | target then card by turn 2; not why "his head / body / legs = nothing now" dominated |
| 2 | Pressure Boxer / BJJ Technician | LIVE 1.4 | lost, KO | not the answer economy: four answers shown, one usable a turn |
| 3 | Chain Wrestler / Range Kickboxer | LIVE 1.4 2x | lost, decision 28-29 29-28 28-29 | judges fine; not how to make a wrestler's range on purpose |
| 4 | BJJ Technician / Pressure Boxer | TEST 1.5 2x | lost, KO | Guard row clear; not what makes the Submission threat climb |
| 5 | BJJ Technician / Pressure Boxer | LIVE 1.4 | lost, KO | it clicked once: after a Read, SPRAWL 100% sure stop +3 to his head |
| 6 | Range Kickboxer / Chain Wrestler | LIVE 1.4 | lost, KO | at Long inside his single leg the only answers were CHECK KICK (wrong) and BASIC COVER 10% |
| G | Gauntlet, Chain Wrestler v Roe / Vidal / Kerr / Brandt | LIVE 1.4 | lost all four (KO, KO, sub, KO) | the reward scene made sense; the losses did not |

0 of 6 won (an average pilot by design): "the game never told me why I was losing".

## Scores
| | | why |
|---|---|---|
| LOOK | 7 | broadcast-grade bones (versus card, centre panel, red / blue); the stage is thin and the densest moments fight for the same corner |
| CLARITY + FIRST FIVE MINUTES | 6 | intro, menu, HOW TO PLAY, tips good; then three questions at once and four answer rows whose numbers only mean something if you know his deck |
| DEPTH | 7 | measured: same LOOKAHEAD bot, Reads on 55% v Reads off 41% (150 mirror bouts) = +14; but blind answers are gated by the deck ("0% fits ~0% stops" on every row, twice) |
| BALANCE | 5 | LOOKAHEAD 81% v GREEDY, 95% v RANDOM, 55/45 v itself; the reach-advantaged fighter won 5 of 6 of its bouts |
| SPEED | 6 | median 0.5 s between clicks at 2x; worst stalls 3.8-6.8 s; opening show ~6.6 s not skippable by click (Space only); 3.6 s judges' card; a bout ~45-55 s at 2x |
| PLAY | 6 | (6 bouts + 4 gauntlet) wanted one more turn every time; the Read -> sure stop is a real high; losing 6-0 with no reason is a design signal |
| OVERALL | 6.5 | novel and handsome; asks you to learn his deck before it lets you play it, and hides "range" in a different corner |

## Missing / useless (condensed)
Missing: the RANGE REASON in the offer panel ("nothing from MID: Long / Close" - the words exist in whyNot); a wait / counter option
(the floor only steps); Reads without Study Him (one free Read a round); a first-bout coach line; belief hints on blind answers
("possible: Jab, Cross"); the answer as a token box that greys when spent; a takeaway after a loss ("he beat you with takedowns - your
deck has 1 sprawl"). Useless: CAREER [SOON] row; the HIS CARDS panel on his turn; two conventions for Basic Cover's odds; "bout No." seed
picker on the pick screen (put behind a SEED toggle); five status chips always shown greyed (show only lit, on the bar they affect);
DAMAGE DONE as the biggest fact on the result screen (judges' cards first).

## Defects it reports
- Opening show not skippable by a click (Space only); speed not remembered between gauntlet bouts.
- After a Read revealed a non-attack, every answer row read "0% fits" and the panel emptied.
- A hover tip shifted / cropped the screen once.

## To reach 10/10 (condensed, its order)
CLARITY: the range sentence at the top of the left panel every turn; a ghost "PICK A CARD" arrow on turns 1-3; the answer as a token
box; a 3-step coach on bout 1; one odds convention. DEPTH: a Read on your turn also shows his likely answer; belief hints over his ?;
TAKE IT banks +1 momentum; range as a cost (circle out / wall him) not a wall. BALANCE: never fewer than 3 working cards at your start
range; a basic that forces range for the short fighter and one that holds it for the long one; show "cards that fit at his start
range" on the pick screen. SPEED: skip the opening by click; 1.4 s round card; preload the first clip; speed remembered. PLAY: next
opponent's face + one line on the end screen; the gauntlet's failure line; a run summary. LOOK: the range track on the stage between
their feet; dim the inactive man; status chips lit only and on their bar; log capped at 6 lines like a scorecard.

## Top 5 (its build order)
1. The range sentence in the offer panel, always the same words.
2. Ghost target -> card -> GO arrows on turns 1-3.
3. One token box for the answer, greying when spent.
4. "Possible: ..." belief hints over his hidden ?; exact card stays behind the Read.
5. Opening skip on click + speed remembered + a 1.4 s round card.

Its one line: "the engine already knows that reading beats guessing (55% vs 41%, +14 points) - the page hasn't yet told the player
that, because at Long range against a grappler the honest answer on screen is '0% fits' seven times in a row. Fix the range sentence
first."

Drawing: REVIEW608_ARENA_10of10.html (its code block, saved as given) -> .png.

REVIEW608 ARENA DONE
