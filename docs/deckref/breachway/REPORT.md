# Breachway - what its cards, rules and run teach us (DECKREF1, worker B, S606)

Read from the installed files only (card scripts, part tables, the English text table, ship data); no play, no runtime hooks.
Card names and numbers are facts; every effect in the CSVs is our own shorthand (machine-shortened, numbers filled in).
Files: `cards.csv` (1,713 rows = 2,172 card definitions, 459 "+" copies merged into their base row), `mechanics.csv` (59),
`synergies.csv` (20), `progression.csv` (124), `enemies.csv` (228 enemy ships).

## Core loop in 5 lines
1. Your ship's PARTS (weapons, shield, hacking console, resource bay...) each bring a few cards; the deck is the sum of the parts.
2. Each turn you re-point reactor power over three incomes (Energy, Mass, Ordnance); moving power makes Heat.
3. Hand = 1 + 1 per crew member. You play cards; every played OR discarded card rests 0-8 turns (mean 5.3) and never reshuffles.
4. Each enemy part shows the one card it is charging, with pips; you shield, break, disable or hack that part before it fires.
5. After a fight you draft ONE card into a part with a free slot (or take credits); at stations you buy, merge, upgrade parts.

## What makes a turn a decision
- **Tempo is per card, visible.** A 6-turn card played now is gone for 6 turns; the question is never "is it good?" but "is THIS the
  turn?" Discarding costs the full rest too, so even cycling a dead card is a choice.
- **Three wallets + heat.** Before any card you decide where power goes; extra power now = heat = hull loss later.
- **The enemy's next card has a target.** A precise rail/laser hit on the charging part breaks it (charge lost, 3 turns down);
  ion or a hack only delays it. Shield decay (halves each turn) makes shielding EARLY a waste: shield the turn before it fires.

## Information: shown and hidden
Shown: every enemy part's current card, its pips and the "fires next turn" border; missiles in flight with countdowns; your
cooldown pile with turns left; which cards come off next turn; enemy heat, shields, shred, ionize. Hidden: the enemy's NEXT card
after the one shown, and your draw order (weighted toward cards that waited longest). So: one step of the future is open, the
second step is not - close to our ? strip, but per part and with a clock.

## How the deck grows and thins
Grows only by one pick per fight, and only into parts with a free slot (2/4/6/8 slots a part, max 8): the slot count is the deck
cap, bought with credits. Libraries open stronger bands at part tier 3 and 5; rares after N draft wins (pick odds 25% rare,
7% legendary; x2 with a level-2/3 crew member at that part). Thins by station removal, Deplete (86 of 425 live cards are one-shot),
and by swapping a whole part (Transform keeps the cards; Merge adds slots / Mk.II library). Junk enters as Faults (Malfunction).

## The 10 best ideas for us
| # | Idea | In Puncher's Chance this would be... | Risk |
|---|---|---|---|
| 1 | Per-card rest instead of a reshuffle | A Spinning Back Kick rests 4 activations after use, a Jab 0-1; the fighter's best shots come back on a known clock | More numbers on cards; fights need enough length for rests to matter (we have 3 rounds x 4 acts) |
| 2 | Intent with a clock: one card shown per enemy "part", pips fill, border = next | The ? strip gains a 1-2 pip charge: a big shot shows its pips filling, so the Read is WHEN, not only WHAT | It can make guessing too easy; MMACORE4 found that showing timing gave the card away - test pips on big shots only |
| 3 | Answer the telegraph by breaking its source | Body/leg damage "breaks" a limb tool: leg kicks that drop the legs bar cancel a charging kick card; a hard body shot resets a charging takedown | Needs our limb bars to gate cards; tuning to avoid lock-outs |
| 4 | Shield decay (halve each turn) + "duration" | Guard / High Guard as a stack that halves each activation; a Chin Tuck type card holds it | Simple; risk of feeling punishing if not shown |
| 5 | Deck = sum of equipment / kit | Each fighter's deck = his style kit + gym gear/coach modules (a wrestling coach adds 2 slots of takedown cards) | Big content and UI work; fits the fighter scale-up |
| 6 | Discard costs the full rest | Throwing away a card (resetting a position) still takes its time; stops free cycling | Minor; easy to probe |
| 7 | Push-your-luck bar with two exits (heat) | Fatigue/adrenaline: hard output builds it, over the line hurts you, but some cards spend it for damage (a desperate flurry) | We already have fatigue and momentum: must replace, not add a fifth bar |
| 8 | Disable vs destroy as two answer strengths | A Read + specialist = destroy (cancel + counter); Basic Cover = disable (delay the shot a beat) | Adds a rule to the answer table; measure the Read premium again |
| 9 | Unmanned penalty (+2 rest without crew) | A move outside the fighter's art rests +2 (a boxer's takedown) - style identity without banning cards | Already partly true via stats; avoid double-punishing |
| 10 | Tiered libraries opened by upgrades | Camp training opens band 2/3 cards of a style at fighter level 3/5; drafts only from the fighter's art libraries | Progression design, after the fight core is locked |

## Side by side with Puncher's Chance (proto/mmaduel v13)
| | Breachway | Puncher's Chance v13 | We lack |
|---|---|---|---|
| Cards per side | 16-30 in play (2-8 per part, 3-4 parts); 445 live player cards, 108 part types | 22-24 a fighter, 69 distinct cards | a pool large enough for drafting |
| Card types | Attack / Tactical / Support + lasting, crew abilities, faults | Strike, reaction, move, takedown, ground, sub, special... (18 kinds) | lasting (all-fight) cards; junk cards |
| Keywords / statuses | ~45 (shred, brittle, ignite, ionize, hack/security, suppression, blind, deplete, upkeep, overload, ongoing...) | 2 statuses (Cage Pressure, Limping) + tags | debuffs that stack to a threshold |
| Resources | Energy, Mass, Ordnance, reactor power, heat, shields + duration, command points, hull, part durability | AP 3 a plan, stamina 10, momentum 3, fatigue 6, Read tokens 2-3, 3 health bars | a per-card clock (68 of 69 cards have cd 0) |
| Hidden info | enemy's 2nd card on; draw order. Shown: current enemy card + pips per part, missiles in flight | the ? strip: attack-or-not shown, which card hidden until Read | timing as information; per-source intent |
| Draw | refill to hand slots, no reshuffle, cooldown returns cards | 5 opening, 2 a activation, limit 7 | |
| Answering intent | break / disable / hack / shield the timed hit | Read + fitting specialist (sure block + 4 back), Basic Cover | an answer that removes the threat's SOURCE |
| Progression | parts, slots, tiers, Mk.II, subsystems, crew levels, 5 ships, 60+ unlocks, 10 escalation levels | none in the duel yet (gym career outside) | the whole layer - by design later |

## Honest limits
Numbers inside the card scripts were read from named variables; where the shown number is computed at play time the CSV says X.
"Doctrines" (36) are in the files but where they are granted was not found. Card removal and repair prices are not in the read
tables. Effects are shorthand made by a rule-based rewriter from the card scripts' own fields - checked by eye on samples, not all.
