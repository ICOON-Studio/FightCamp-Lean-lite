# TURNAP1 greybox - playtest review (the owner's doc, 3 Dec 2026)

Copy of https://claude.ai/artifact/US2W1bd5gpwKz7FVQ2s7Np (Claude Docs, the owner's), exported 3 Dec for TURNAP3.

## Verdict
The turn works. The fight is decided on the opponent's turn, not on yours, and the crit formula already pays off the
out-fighter who makes a presser gas out - a check hook on a man at 0 stamina landed for 31, roughly ten clean punches in one card.

The problem is that none of it is visible. I played five of my first seven turns wrong, went 5-10 down on the scorecard doing
it, and only found the real system by reading the combat log after the fact. The help text actively taught me the wrong model.

So the work to do here is teaching and feedback, not maths. One number needs rebalancing; everything else on the list is about
showing the player what the engine is already doing.

## How it was tested
One bout of v0.596.turnap1, played live in the browser. Silk (out) as the player, Iron (press) as the opponent, default
matchup. Round 1, turns 1 through 7, stopped mid-round with the player holding the initiative. Every claim below comes from
the on-screen combat log, not from reading the source.

| | Silk (player) | Iron (AI) |
|---|---|---|
| Head | 85/122 | 99/124 |
| Body | 59/65 | 65/69 |
| Stamina | 17/31 | 0/22 |
| Round 1 points | 10 | 12 |

The shape of those seven turns: five turns of passive, textbook-wrong play that lost the round, then two exchanges of
correct play that nearly recovered it.

## What the system actually does
| Mechanic | What the UI implies | What actually happens |
|---|---|---|
| Throwing a punch | Your card resolves, then he takes his turn | He answers almost every card. My Jab (3 dmg) drew `Trade, Overhand` for 12. My Cross (5) drew the same Overhand for 12. My Body Cross (4) drew `Trade, Left Hook` for 9. |
| Cost of answering | "answer it from the AP you kept" | Answers cost **stamina**, not AP. The buttons read `1 st` and `2 st`. This sentence taught me the wrong model for three turns. |
| His ability to trade | Gated by his AP | He traded while holding 0 AP and 2/22 stamina. Nothing visible stops him. |
| Feints | Cheap and low-risk - 1 AP, "shown, not thrown" | The riskiest card in the deck. Turn 1: `Silk's Jab was a FEINT: Iron did not bite` -> `Iron has the lead (he read the feint: his turn)`, then a free counter. |
| Guard | A flat damage reduction ("Guard 6") | A consumable pool. One Block high took it from 6 to 2. It refills between turns. |
| GUARD UP | Ends the turn; his punches meet your guard | It still prompts you to answer each punch individually. Take it then rolls a block at 70-88% and spends 1 guard per block. |
| Crit | A flat percentage printed on the card | Composed at resolution: `crit 37% (+15 Check Hook, +0 Timing, -4 his Chin, +10 behind the jab, +10 he has no stamina)` - 31 damage. The card face said 27%. |
| Fatigue | "A tired man gets fewer AP" | Works as advertised. At 2/22 stamina he dropped from 5 AP a turn to 2. |
| Step in / Step back | 1 AP, same as a punch | The only actions in the game that draw no answer. Free repositioning. |

The through-line: the engine is richer than the interface. Combos, fatigue scaling, chin, guard attrition and
read-and-counter are all implemented, and all of them are invisible until after the dice have been rolled.

## What works and should be protected
- **The fight is won on his turn.** Five turns of answering with Take it and Block high achieved nothing and lost the round
  5-10. Two turns of answering with `Trade: Check Hook` put 37 damage on him and took the initiative. Defence is not a safe
  default, it is a choice to do nothing.
- **The gassed-man payoff.** `+10 he has no stamina` plus `+10 behind the jab` turned a 6-damage card into a 31-damage one.
  The out-fighter's whole game is already in the numbers. Do not flatten this; it is the reason to play Silk.
- **Range is free.** Step in and Step back draw no answer; it lets the out-fighter fight going backwards.
- **Fatigue scaling into AP.** Dropping him from 5 AP to 2 made his exhaustion legible. More state should reach the player this way.
- **One card at a time.** Playing a card, seeing his answer, then choosing again is a genuinely good turn. Worth building the
  rest of the game around.

## What is broken or misleading
- **The help text teaches the wrong model.** "answer it from the AP you kept" is wrong - answers cost stamina.
- **The combo system is invisible.** `+10 behind the jab` fires when a jab precedes a hook; nothing on the hook's card says so.
  Face `crit 27%`, engine 37%.
- **His gas is a number, not a signal.** `Stamina 2/22` sat in a corner while the largest swing (+10 crit, his AP halving) hung on it.
- **Iron's Overhand trade is overtuned at full stamina.** I throw 3, he answers 12; 5 -> 12; 4 -> 9. Round 1 reads as unwinnable.
- **The breath still pays you for standing still.** `a breath +4` appears on END TURN only when you have thrown nothing all turn.
  In boxing, recovery is bought with movement and range, not inactivity - and a scorecard should punish a man who does nothing.
- **Nothing distinguishes a good defensive answer from a passive one.** Take it, Block high and Trade sit in one row.

## Recommendations
| | Change | Why |
|---|---|---|
| P0 | Fix the help text: answers cost stamina, not AP. | Teaches every new player the wrong economy. |
| P0 | Recompute card faces against live state (crit 37% after a landed jab on an empty man); the modifier stack on hover. | The combo and fatigue systems already decide fights; making them visible is the biggest gain, no new mechanics. |
| P0 | Give exhaustion a tell in words ("hands dropping", "blowing") and mark the cards that gain from it. | The turning point should be felt as it arrives. |
| P1 | Split the answer row into Defend (take, block, slip, roll) and Counter (trades: cost and threat). | The correct play and the passive mistake look identical. |
| P1 | Rebalance Iron's trade while he is fresh - or give his counter a visible tell. | 12 back against 3, 12 against 5, 9 against 4. |
| P1 | Move recovery onto range: breath at Long, reduced at Mid, none at Close; no breath for a turn with nothing thrown. | Resting by standing still points away from boxing. |
| P1 | Show the scoring rule on the round card. | If judges reward activity, say so. |
| P2 | Group the log by exchange, indent the answer under its card, flag crits and reads. | The log is the only place the real system is visible. |
| P2 | Give Long range a mechanical edge for the out-fighter (reach, or a cost to close). | Archetypes should be felt at range. |
| P2 | Consider showing his intent before you answer (a tell, not the card). | A guess becomes a read. |

The three P0 items are a display pass, not a design change - most of what looks like a balance problem is a visibility problem.

## Bugs and polish
- Fakes vanish and do not come back: in hand at Mid on turn 1, gone at Close, still missing back at Mid on turns 3-6.
- `AP tyour turn` typo in the player panel.
- The player panel reads `his turn` while it is your turn.
- GUARD UP's description oversells it (you are still prompted per punch).
- Blocked jabs cost a full guard point (1 for a jab, 4 for an overhand - check it is deliberate).
- Crit on card faces disagrees with the resolver (27% v 37%).

## Open questions
- Does the AI ever decline to trade? If it always trades, it is a flat tax on throwing punches.
- Is the bank meant to enable a 15 AP alpha turn? Two idle turns fill it to 10.
- What is the intended counter to a fresh presser in round 1?
- How does Ghost (counter) differ from trading as Silk?
- Does body damage do anything beyond its own pool (stamina drain, guard decay, late-round AP)?
- Is the 10-turn round meant to be fully spent? Can 3 rounds produce a stoppage?
