# RULEIDEAS1 - fifteen rule, keyword and card ideas from the researched games (the owner, S614, 11 Dec 2026)

His message in chat ("What do you think of these ? :"), word for word. Nothing here is measured or built. Claude's read follows.

## Rule changes
1. Body shots drain breath per hit (Mixed Martial Cards: every body card carries a stamina number). A landed body strike takes 1
   breath. This replaces the Winded threshold rather than moving it.
2. A real puncher's chance (Kungfu Card: Tipsy, Not Drunk; Wing Arm). Every status today punishes the hurt man. At head 4 or
   less, give his strikes extra crit.
3. The corner at each bell (Mixed Martial Cards coach). Pick one: Water (+2 breath, 1 more fatigue off), Advice (+1 Read), or
   Game Plan (fetch one card).
4. Seen it (Warrior's Gambit, Punish the Body Attack). A card that landed on you unanswered shows face up if he plays it again
   that round.
5. Squeeze (Apply Pressure). While a submission is on, a basic adds +1 progress at rising breath (1, 2, 3), so a finish doesn't
   need a second submission card.
6. Answers don't count toward the hand of 7, in the spirit of Retain in Slay the Spire 2. Decks hold 5-7 answers and they crowd
   out attacks.

## Keywords
7. Opener / Closer (Kungfu Card: Triform Elbow, Straight Kick). A bonus for sitting in place 1 or place 3 of the strip makes
   order a choice.
8. Committed (Mixed Martial Cards). The 2-point shots cannot be sold as a feint, and a miss leaves you Off Balance.
9. Kept counters (Lonestar Tripower). "Every 3rd punch that lands", counted across turns and shown. This removes the Pressure
   Wave problem.

## Cards
10. Riders on common strikes (MMA Arena: Stun, Hold, Spirit). Our seven core strikes have no text. Examples: Teep pushes him one
    range out, Low Kick makes his next step cost +1 breath, Hook does +1 damage on the cage.
11. Feint follow-ups (Hook to the Head, Not Body; Question Mark Kick). Two or three cards playable only with an Opening. Today
    an Opening is worth +1 to hit.
12. Sequencers (Slay the Spire 2: Unrelenting, Finisher). After a Jab lands, the next 2-point strike takes one place.
    Jab-Cross-Roundhouse costs 4 points today, so it cannot be thrown.
13. Pair returns (One-two, Windmill). "Jab and Cross come back to hand", as uncommons. That tier has only 5 cards.
14. Dig Deep (Slay the Spire 2's Hemokinesis, Mixed Martial Cards' Dope). +3 breath now, +1 fatigue.
15. Upgrades that change reach (Lonestar). Jab+ reaches LONG and Hook+ reaches MID. This suits the Drill stop and eases range lock.

## Claude's read (checked against content_v19.json, rules_v19.json and the probes' results)
Facts checked: Jab 1 + Cross 1 + Roundhouse 2 = 4 points (the strip holds 3); the uncommon tier is 5 cards of 75; decks hold
5-7 answers of 22-24; the only feint is the Boxer's Shoulder Feint; breath comes back 1 a turn (cap 10); finishes sit at 60.2%
against a cap of 60.

| # | Verdict | Why / the change |
|---|---|---|
| 1 | with a cap | Breath returns 1 a turn: three body jabs a turn would take 2-3 and bring the stuck turns back (DEADTURN2 cut them from 11% to under 4%). First clean body hit of a turn takes 1 breath; the 1-breath floor stays. |
| 2 | take, as a test | Fits the name. You already chose "Knockdowns worth more" (COMEBACK2); this is a second comeback rule on top of Rattled (-1 to hit), so he hits less often and harder. Measure it beside the knockdown rule, not stacked. |
| 3 | take | Two decisions a bout at a natural pause; the clinch critics asked for a cutman choice there too. Advice (+1 Read) is likely the pick every time (a Read is worth about 11 points): bar no pick above 70%. |
| 4 | take | It pays for watching him and punishes repeating; it is information without a sure stop. Risk: the Boxer lives on repeated punches (two copies of each): check him. |
| 5 | with a price | Finishes are already at the cap: an easier submission pushes them over unless the escape gets a matching basic price. |
| 6 | not as written | If answers never count, a man holds every answer all fight and "does he have the sprawl?" stops being a question. A separate guard hand of 3 answers frees the hand without that. |
| 7 | take, small | Cheap; mostly touches 1-point cards (a 2-point card fills two places). |
| 8 | half | We have no feint mode on a card (the feint is its own card), so the first half does not apply. Off Balance on a missed 2-point shot only if those shots measure as too safe. |
| 9 | take | The Combo chain already works this way; move Pressure Wave, Read the Tape, Chop Down and Rib Tax to kept, shown counters. |
| 10 | take three first | Riders that move the fight (the Teep's push) also make the next card on either strip fizzle: measure that. Start with three, not seven. |
| 11 | as a rider | Cards playable only with an Opening are dead in the hand most turns. Make it a second line on existing cards ("with an Opening: ..."). |
| 12 | take, needs a strip rule | The third card has no place unless the Jab lands: the rule must say it is laid at risk and falls off on a miss. A real tempo gain for the Boxer: check he does not beat all three. |
| 13 | take | Fills the thin tier the Gauntlet's rewards draw from. |
| 14 | once a round | With Water at the bell taking fatigue off it becomes free breath every round. |
| 15 | not as written | A Jab that reaches LONG takes away the Kickboxer's edge and the Boxer's own Long Jab. An upgrade that removes the off-range price for that card does the same job. |

Order I would measure in (one change at a time on the ten gates, on the TEST row; LIVE only on his yes): 9, 13, 3, 4, then 1
and 2, then 12 and 10, then the rest.
