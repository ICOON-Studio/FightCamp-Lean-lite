# Two card-game rulebooks read for fight-rule ideas (S583, owner: "check these if they can give you ideas for the fight rules")

Read on 2026-11-30 in the built-in browser, both in full; notes in our own words, nothing copied into the game.
- **Boxing: the Game** (boxingthegame.com; the rulebook is a two-sided sheet, read on Scribd document 842853370).
- **MMA Combat Card Game** (mmaccg.com/rules; four pages shown as images).

## Boxing: the Game - how it works
- 12 rounds. Both players plan at the same time: 3 cards face down in 3 action slots from a hand of 4 (the fourth is thrown
  away), then the three slots flip and resolve one after the other.
- Three kinds of action in a triangle: a Block stops a Punch, a Feint beats a Block, a Punch beats a Feint. Every card has a
  Speed number.
- **Momentum tokens** (start 2, at most 7): bid in secret on any slot to make that action faster; spent tokens go back to the
  pile at the end of the round.
- **A wide speed gap pays extra, even when the result is the same**: a block that is 6+ faster earns a token; a punch 6+
  faster than the block (or a faster hook) earns the puncher a token though it was blocked; a feint 6+ faster makes the
  feinter's next action +2; a punch 6+ faster than a feint forces him to switch stance.
- **Nothing-happens beats still matter**: block v block or feint v feint - the faster man carries half the speed gap into his
  next action.
- Punch v punch: the faster of two like punches lands; a jab beats a power punch unless the cross is faster; on a tie the
  stances decide (same stance: both land, different: neither).
- **An uppercut that lands on a man who is punching is a knockdown**: the round ends at once, scored 10-8. Three knockdowns
  win the fight.
- Round score: a landed jab is worth 1, a power punch 2, **times the slot number (1, 2, 3)** - the last slot counts most.
  More points = 10-9.
- **Judges** can be bought with momentum; each is +1 point a round and the third one wins the fight outright.
- Between rounds both draft a card from three on show (the round's winner first; in a drawn round both point at once and
  the same pick means nobody gets it). The deck starts at 8 cards and grows during the fight.

## MMA Combat Card Game - how it works
- 3 rounds, 5 turns each, players take turns. 30 Toughness; at 0 you are knocked out.
- **Your deck is your stamina**: a landed card does Toughness damage and Stamina damage; stamina damage turns cards off the
  top of your deck into the discard. A Counter turned over this way stops the attack and ends his turn. With the deck empty,
  stamina damage becomes Toughness damage.
- **A turn goes on until you are countered**: play as many attacks as you like; a counter from his hand, or one turned over
  from his deck, ends it. Passing without playing lets you throw one card and draw two.
- Landed cards stay on the table; each has a points value and the judges add them up (Toughness left breaks a tie).
- Three positions (standing, clinched, grounded) gate which cards can be played; some cards move the fight between them.
- **Between rounds each player picks ONE**: 5 discarded cards back into the deck, 5 Toughness back, 3 cards, or a sponsor card.
- A referee card ends the fight when a strike follows 15+ damage in the same turn.

## What we can use in core2 (most promising first; each is a switch to probe on TWO bots before it goes on)
| # | Idea | From | What it would be in our fight | Why it fits |
|---|------|------|-------------------------------|-------------|
| 1 | The heavy punch that lands on a punching man is a KNOCKDOWN | BtG | Uppercut / overhand landing in a beat where he also throws: knockdown, the round ends 10-8; three = the fight | It is the game's name. Today a slow punch is only ever "beaten to it"; this gives it a reason to exist and a moment to fear. Replaces the OFF "rocked" switch |
| 2 | One choice in the corner between rounds | MMAccg | Pick ONE: stamina back, guard back to full, or two resting punches back in the deck | "Corner between rounds" is already on the board; a single choice is the cheapest deep version |
| 3 | A blocked or dodged beat is not a dead beat | BtG | Block his punch cleanly and your next beat's punch is one speed faster; both defend and the man who spent less keeps the lead | Answers the S581 finding that half the turns nobody punches; makes "guard, then punch" the start of something |
| 4 | Pay to be faster, in secret | BtG | +1 stamina on a beat makes its punch one speed faster; he sees the shape, not the push | A second hidden decision under the shape reveal: the same card can win or lose the race |
| 5 | Body shots take cards, not only a number | MMAccg | A body punch that lands: he draws one card fewer next exchange (back at the bell) | Makes the body game felt in the hand; replaces the OFF "tired / legs" switches with one plain rule |
| 6 | Later beats score more with the judges | BtG | Beat 3 and 4 damage counts 1.5x for the round card (not for health) | Rewards long lines that cost stamina; the judges' eye was an open S581 item |
| 7 | The referee stops a one-sided exchange | MMAccg | N damage taken in one exchange with nothing landed back = a count; three counts = stoppage | A third way to win; the owner's S581 referee idea |
| 8 | Landed punches stay in view as the round card | MMAccg | A small pile of what landed this round beside each fighter | Clarity only: why the round went 10-9 |

Not for us: the draft during the fight (our deck is built in training), taking turns (ours is simultaneous by his choice),
buying judges, the stance tie-break (we have left / right hands instead).
