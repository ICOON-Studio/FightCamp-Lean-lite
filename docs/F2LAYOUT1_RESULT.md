# F2LAYOUT1: the new fight's web page in the owner's new layout (S622, 13 Dec 2026)

The fight is the screen. Every panel hangs on an edge, our holo is back beside each man's bar, nothing lies over anything else and
nothing lies over the two men in any place. No rule, card or number changed; engine/ and site/ are untouched.

RESULT: tools/fight2/layout_check.mjs on main's page, as first written -> F2LAYOUT: 31 states, 50 overlaps, 0 off the frame
RESULT: tools/fight2/layout_check.mjs on main's page, as it stands now -> F2LAYOUT: 33 states, 55 overlaps, 0 off the frame
RESULT: tools/fight2/layout_check.mjs (1920 x 1080, exit 0) -> F2LAYOUT: 33 states, 0 overlaps, 0 off the frame
RESULT: tools/fight2/layout_check.mjs --size=812x375 (exit 0) -> F2LAYOUT: 33 states, 0 overlaps, 0 off the frame
RESULT: proto/mmaduel/fight2/engine/check_cards.mjs -> PASS: 555 checks, 61 cards
RESULT: proto/mmaduel/fight2/engine/check_flow.mjs -> PASS: 1200 bouts, 102445 moves, 43 kinds of line, 60059 price reasons add up
RESULT: proto/mmaduel/fight2/engine/check_build.mjs -> PASS: 43 checks, 14 perks, 5 numbers
RESULT: tools/fight2/dump_art.mjs --check -> fight2_art.json is the page's (no refresh needed)
RESULT: ?run=box&auto=1&fast=1 -> seed 3 played the whole run to "You won the run" (9 bouts, 0 page errors). Seeds 1, 2 and 7 were
stopped after 12 to 14 bouts with the run not won: the bot kept losing later bouts. Every bout reached its end screen, 0 page errors.

## What moved where, and why
| What | Was | Is |
|---|---|---|
| The two men | 400 px tall in a 500 px strip | about 620 px tall standing (1.5 times), 1.8 to 2.4 times on the ground, always whole |
| The camera | fixed | one shot per place; going down and standing up it follows both men picture by picture |
| Each man's plate | a box 560 wide | slim, in his corner: name, style, health, breath, marks, perks, his cards in hand |
| Our holo | gone | 150 px at the edge of each corner. Head amber, red at 7+; body when Winded; legs with a Dead Leg. Three lines say it in words, with nine blocks for the knockdown count |
| The round | a box of four lines | three lines, top centre: round and place; the six turns and what the bell does; damage, time on top and who leads |
| The Lock | a block that covered the men | one row under the round, only when it can matter |
| The log | a panel, always open | the last three lines, low left; "Whole log" opens it on the left edge |
| His hand (Read Him) | beside the log | the right edge |
| This turn's cards | a wide bar | small tiles, low right (the last eight) |
| Step / get up / end turn | a bar over the hand | low right, beside the hand. A grey step button says why |
| The hand | 300 px | a 158 px row; on your turn the card you point at stands up to 266 px with its whole text |
| A tooltip | over the men | on the left or right edge, never over the men |
| His attack | a box on the right | low over the hand, two or three large choices |
| Patience, Switch the Attack | a window over both men | the cards to choose from take the hand's place |
| STOPPED, KNOCKDOWN, THE BELL | over the heads | in the gap under the men's feet |
| The end of the bout | a window over both men | a strip along the bottom; the man on the canvas stays in view |

While he attacks and while you pick, a card you point at does not stand up: it would cover the question. Its words open on the left.

Taken from the second league's blind screens:
- stripes on his health, your breath, the Lock and the head count for what the card you point at would do;
- nine knockdown blocks, and six turn marks;
- every answer ends in what it leaves you;
- an answer card that does not stop this attack says so on the card.

## The phone
- 812 x 375: the whole frame, larger words. A card shows its picture, price and name; the first touch stands it up and opens its
  words, the second plays it (tested with touch). The line on how the round stands, the pile counts and "Goes with" are left out.
- 375 x 812: only "Turn your phone sideways to play".

## The two bouts
Played through the page with real clicks, a still after every choice. I picked the Boxer's first two turns move by move; after that
a simple rule of mine (best hit it can pay for, an answer card when one works) made most choices while I read the stills.

Boxer run, bout 1 (beat Dario 29-28), then BJJ v Wrestler (won by submission in round 3). What the screen did not say, or got wrong:
1. A man's foot walked down into the question. FIXED. My check had watched two seconds of a ten-second walk; it now reads all of it.
2. Going to the ground, the close shot came too early and cut off their heads. FIXED (the camera follows them).
3. "12 cards in hand" at the start of a round (an old counting fault). FIXED.
4. A head answer against a low kick promised "softens it", then was "the wrong answer". FIXED: "Only if the kick goes high".
5. A grey Step button gave no reason. FIXED: "play a card first", "already close", "not enough breath".
6. "Step in or out" when only one was possible. FIXED.
7. A number for a hit on the ground was written on the wrong man's side. FIXED in code; not seen again in a still since.
8. "ROUND 2" still showing over the question. FIXED. "0 more and he taps" at 6 of 6. FIXED: "HE TAPS".
9. He ends a turn with 4 to 10 breath and no reason is given. NOT the layout's: the rules would have to say it.
10. While his turn plays out, your hand and the grey buttons already show the state after it. Old behaviour, left as it was.

## Words that changed (hud.mjs, app.mjs; dump_art.mjs --check finds nothing to refresh)
- New: "head 5 of 9 this turn", "head: no knockdown on the ground", "body: Winded 1, 1 less breath a turn", "legs: Dead Leg 2"; "then
  the bell: breath back to 7, holds clear, he starts" / "the judges decide"; "this round: damage 6-4 · on top 2-1 · you lead it 10-9".
- Answers: "Leaves you 1 breath. If it fails: under him, in guard.", "You keep 4 breath.", "The hit lands in full", "The Lock goes 3
  to 5 of 6", "The Lock stays at 3 of 6.", "He paid 3 breath for it and has 2 left."
- On cards: "75% stops it and ends his turn. Leaves you 3 breath.", "Softens it, his turn goes on.", "Only if the kick goes high: no
  use against a low one." A card that goes by another name here shows its own in brackets: "Arm Drag (Armbar)".
- Tooltip: "If it lands: 5 damage, he drops to 27. Head 4 to 9 of 9: HE GOES DOWN. Leaves you 3 breath."
- Buttons: "to close range", "Whole log" / "Close the log".

## Could not fit, or left out on purpose
- HOW HARD his hit will be. The page hides his card until it lands, and the number would give the card away. It is printed only
  when the page already names the card (Film Study, Fight IQ 10): "You drop to 31."
- The place you land in after a takedown IS printed, because the brief asks for it. It can hint at which takedown it is.
- "If you stop his Trip he may still pull guard" is not said: it would show a card in his hand.
- For a fraction of a second a kick or a man knocked back can reach past the clear part. The check reads the men waiting, not
  every frame of every strike.
- No test deck can take the back: that still is the mount with the place changed by the check.
- What I would cut: "on the feet" in the top line (the range already says it), and "hand of 6" in the pile line.

## Stills
docs/f2layout1/: 20 moments, each as `_new` and `_main` (the same bout, the same choices), and five of the phone.
New files: web/layout.css (the fight's styles, taken out of fight2.css), tools/fight2/layout_check.mjs. No script is over 500 lines.
For F2LAYOUT2: the clear part and the men's extents are the two tables at the top of scene.mjs (CLEAR, MEN).

F2LAYOUT1 DONE
