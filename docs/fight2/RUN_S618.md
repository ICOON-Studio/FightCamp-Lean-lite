# The run: four bouts, your fighter grows (TEST 3.2, S618, 12 Dec 2026)

Owner after playing TEST 3.1: "i played it it feels good , however i got wrecked by the wrestler. what should we do next ?"

## Why he was wrecked
The page's opponent always played at full strength (the thinking bot, 48 tries a move). Measured, level 4 men, 60 bouts a row: a
careless player wins 0-32 % against it (as the Boxer against the Wrestler: 5 %, 85 % of the bouts lost by knockout).

## What TEST 3.2 adds
- **Four opponent levels** (engine/bots.mjs): Novice plays the first card he sees, Amateur thinks 35 % of his moves through,
  Contender 70 %, Champion every move. The page and the bench use the same four, so what is measured is what is played.
- **The run** (engine/run.mjs, web/run.mjs): pick a style, start with its starting deck, fight four men, each a level higher and
  better built (starting deck -> 1 won card + 2 points -> 2 cards + 4 points + perk -> the level 4 test fighter). The three other
  styles in any order, then a champion of one of the first two. A lost or drawn bout is fought again.
- **After each win**: ONE move on your deck (take one of three cards / make a card stronger / throw one out / nothing), 2 points for
  your numbers, a perk at level 3. After three wins your man is what the level 4 test fighters are.
- **One bout**: the fighter screen now lets you pick the opponent's level (Amateur by default).
- The run is kept in the browser: close the page and "Go on with your run" is there.

## Measured (engine/runlab.mjs)
Population: each of the four fighters against the three other styles, sides swapped, shared seeds; both men built the standard way
for that bout. 24 bouts a cell and a style. Your man wins, %:

| bout | a careless player | a half-careful one | one who thinks |
|---|---|---|---|
| 1 Novice | 16-65 | 56-85 | 80-92 |
| 2 Amateur | 8-49 | 37-60 | 63-82 |
| 3 Contender | 10-28 | 29-52 | 49-68 |
| 4 Champion | 8-22 | 26-30 | 42-59 |

(ranges = the four fighters; the careless Kickboxer is the low end everywhere: the careless bot cannot keep his range.)
The hardest single cell for a Boxer is the Wrestler at every step: careless 48 / 8 / 0 / 0, thinking 75 / 56 / 69 / 40.

What one reward is worth to a plain man (90 bouts a row, both men think, noise about 5 points):
- Throw out the right card: +15 to +25 (Read Him for the Boxer, Kickboxer, BJJ; the Wrestler's best is Underhook +6). The wrong one: down to -19.
- Make the right card stronger: +8 to +27 (Lead Hook +18, Head Kick +9, Pass +8, Angle +27). A few do nothing or hurt.
- Take a card: Boxer up to +19 (Liver Shot), Wrestler +14 (Second Wind), BJJ +12 (Liver Shot), Kickboxer +1 at best.
- Three rewards of one kind, plain Boxer 39 %: three thrown out 95 %, three stronger 67 %, one of each 71 %, three cards 52 %.
  Kickboxer 53 %: 88 / 72 / 68 / 51.

## Decided from the numbers
- **One card thrown out in a run.** Without the cap it is the only pick (95 %).
- **A run offers only cards measured as a gain for that style** (run.mjs GOOD): 12 of the 14 other-style cards made the Boxer
  worse or did nothing. The Kickboxer has no card above +1: he is offered the least bad ones.

## Played by hand (the page, as the Boxer)
- Bout 1, Novice Kickboxer: won by a body shot in round 3 with 6 health left; damage 36 to 30. He chops the legs when he is at
  range and does nothing when you stand close.
- Reward: Lead Hook made stronger, Speed and Conditioning +1; the road screen shows NEW on the card and 4 -> 5 on the numbers.
- Bout 2, Amateur Wrestler: lost 28-29 on points; taken down three times. Getting up was stopped twice by Sit Heavy (1 breath for
  him, 4 and the turn for me); I got up the third time by waiting until he had no breath left.
- Faults found and fixed: a clean Lean Back moved him out of reach without a line; "+" on a stronger card was not explained.

## Open (next, in this order)
1. **The cards you can win are weak.** Three won cards are the worst reward for every style, and the Kickboxer's own won cards
   (Elbow, Question Mark Kick, Thai Clinch, Kick Off the Jab, Conditioned Shins) all measure below zero. This is his "your cards do
   not seem to ... have any real impact". Rework them, measured with `runlab.mjs won`.
2. **Read Him is a dud** in three of four starting decks (throwing it out is worth +15 to +25).
3. **A thin deck is far too strong** (three cards out: 39 % -> 95 %), and answer cards that stay in the hand crowd out attacks.
   The deck rules need a counterweight before decks are built in the career (a floor, or a price for a reshuffle).
4. The level 4 Kickboxer test fighter holds two cards that measure as a loss (Kick Off the Jab, Superman Punch).
5. From BALANCE_S618.md, unchanged: level 4 Kickboxer v BJJ 71, plain Kickboxer v Wrestler 27, hits from underneath, uneven perks.
6. Being held down by the Wrestler (a stopped get-up costs 4 breath and the turn) is the hardest thing for a new player; the
   bots are even at it (Boxer v Wrestler 50), so nothing was changed. His call once he has met the Novice and Amateur Wrestler.

## How to run it
- Page: `?run=box|kick|wres|bjj` starts a run; `&fast=1` speeds it; one bout: `?go=1&me=..&him=..&mind=novice|amateur|contender|champion`.
- `node runlab.mjs check` (672 checks) · `ladder 24` · `worth box 30` · `won box 30` · `far box 30` · `mix box 40` with ROWS.
