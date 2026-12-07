# Mixed Martial Cards (demo) - breakdown for Puncher's Chance (DECKREF1, worker C)

Read from the installed demo (Electron, `resources/app.asar`): the scrambled rule scripts were unscrambled on paper by our own readers
(three layers: a string table, an RC4 string table, and plain string arrays), outside the repo. Nothing was run or played. Names and
numbers are facts; every effect is in our own words. Files: `cards.csv` (187 = 132 cards + 29 perks + 14 coach strategies + 12 coach
actions), `mechanics.csv` (36), `synergies.csv` (14), `progression.csv` (23), `enemies.csv` (11).

## The core loop in 5 lines
1. Build a fighter: a striking deck (~50 cards in the starters), a grappling deck (~50), 1-2 perks (point budget 4) and a coach (3 actions, 2 strategies).
2. The bout: one fighter holds the initiative and lays an attack card face up with a HIDDEN mode: normal, full power (2x) or feint.
3. The other answers in up to three windows: predict before seeing it, react to the card, then a short surprise window for both.
4. A defended attack hands the lead over; an undefended one keeps it; Combo keeps it even when blocked; a landed counter steals it.
5. Exchanges get dearer in stamina the longer they run; at each rest pick a coach strategy and action. End: KO, body KO, submission or points.

## What makes a turn a decision
- **The mode is the whole game.** You see his card, never the mode. Biting a feint = Off Rhythm, countering a feint = Wide Open, calling it =
  he loses the lead. A feint is a real play, not a bluff button: follow-up cards (Spin Move, Tornado Kick, Question Mark Kick, Hook to the
  Head Not Body) only exist after a feint landed or was called. The coach says it outright: feint first, then go full power.
- **Three bars, one purse.** Head health, body health and stamina (100 each) plus GR 10 on the ground. Body shots drain stamina; stamina pays
  for everything; an empty tank in a submission loses. Every card asks "which bar am I racing?"
- **The lead has a price.** Long exchanges raise every card's SP cost; ending one is a decision, not a default.

## How it shows and hides information
Shown: the attack card, all bars, statuses with counts, your coach and perks. Hidden: the mode, the hand, five cards marked "secret until
the reaction", Diversion hides a card, Superman Punch shows a false name (Calf Kick). Bought information: Read Body Language (see the card
early), Pay Attention (see the mode), Lightning Reflexes (defend after the mode is shown), Spider Senses perk (a free reveal each rest).
**Information is a resource you pay cards for** - the same idea as our Reads, but with three prices instead of one token.

## How the deck grows and thins
Between bouts: deckbuilder unlocks (100 a card/perk/coach item), skill levels 1-2 gate cards, starters give 50+50. Inside one bout it thins
and loops: a destroy pile (Make Adjustments, Feedback), discard-to-hand recursion (One-two, Windmill, Resourceful, Mimic), discard-pile
cards that act from the discard (Liver Shot, Chin Check). The endless mode (Champion's Ascent, L10-L100) scales the foe with boosters
(damage 10%/pt, stats 20/pt, hand, draw, healing), not with a smarter AI.

## 10 ideas to learn
| # | Idea | In Puncher's Chance this would be... | Risk |
|---|---|---|---|
| 1 | Hidden MODE on a shown card (normal / full / feint) | the ? strip shows the card family after a Read but its mode (feint or real) stays hidden; a second Read shows the mode | doubles the Read economy; keep Reads at 2 a round |
| 2 | Feint follow-ups: cards legal only after a feint was bitten or called | "Question Mark" cards: a head kick playable only after your body kick was blocked | dead cards in hand; give each a fallback use |
| 3 | Two answers to a feint punish two mistakes (bite = Off Rhythm, counter = Wide Open) | a fitting specialist answer to a feint costs you the next reaction | too punishing early; show the risk on the card |
| 4 | Three bars + stamina as the shared purse; body shots drain the purse | body damage lowers stamina recovery (we have legs/body/head - link body to recCap) | a death spiral; cap at -1 recovery |
| 5 | Exchange length raises costs | each activation after the 2nd in a round costs +1 stamina | slows aggressive decks; tune with breakSta |
| 6 | Rest = a choice (coach strategy + action) | at our round break pick 1 of 2 corner calls (heal 3 body / +1 Read / remove fatigue) | adds a menu; keep it to 2 options |
| 7 | Discard-pile cards that act from the discard | a "Liver Shot" set-up that sits in discard and boosts the next body hook once | hidden power; show it on the discard pile |
| 8 | Paid information in three sizes (card, mode, late defence) | Reads in two steps: "attack or not" (1 Read) then "which family" (2nd Read) | the owner's own ? idea; fits as is |
| 9 | Two decks per fighter (striking / grappling) switched by a takedown | our fighters keep one deck; a ground sub-deck drawn only on the mat would make grappling a real mode | doubles content; start with 6 ground cards |
| 10 | Endless mode scales the foe with simple boosters | a gauntlet: each win gives the next foe +1 Power or +2 health | cheap content; dull if it is the only challenge |

## Side by side with Puncher's Chance (content_v13.json, rules_v13.json, MMACORE4_RESULT.md)
| | Mixed Martial Cards demo | Puncher's Chance v1.3 | What we lack / they lack |
|---|---|---|---|
| Cards per fighter | ~50 striking + ~50 grappling, 15-22 different, up to 4 copies | 22-24 cards, 17-21 different, from 69 | we have no in-bout thinning or recursion |
| Card kinds | attack, block, dodge, counter, instant, ground (control, position, reversal, submission), basic actions | STRIKE 10, SETUP 15, MOVEMENT 7, REACTION 15, GRAPPLE 21, RECOVERY 1 | close; they split defence into block/dodge/counter by angle |
| Keywords | Combo, Committed, Long range, Unstoppable, Daze, Cut, injuries, Basic action, secret-until-react | families (high/body/low punch/kick, takedown, clinch, subs), CAGE_PRESSURE, LIMPING | we lack a "keeps the lead" keyword (Combo) and a "cannot be feinted" honest shot |
| Resources | HP 100, head 100, SP 100, GR 10, PS, CS, initiative | head 18, body 20, legs 16 (x0.67), stamina 10 (8 start), momentum 3, fatigue 6, AP 3, Reads 2-3 | they lack AP; we lack a ground control track as rich as PS/CS |
| Hidden information | the mode of a shown card; hand; secret cards | the ? strip: attack or not; Reads uncover | they hide HOW, we hide WHAT; both together is the next step |
| Turn shape | lead holder attacks; 3 reaction windows with clocks | 4 activations a round, 4 slots, 3 AP a plan, 3 rounds | they have no plan strip; we have no prediction window |
| Progression | unlocks (100 each), skill levels, starters, ladder bouts 3-8 with branches, endless L10-100, ranked | none yet (fighters fixed) | we lack every long-game layer |
| Coach | 2 strategies + 3 actions picked at rests | coach rule off | a ready model for our corner between rounds |
