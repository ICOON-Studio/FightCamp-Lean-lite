# How to make a card deckbuilder - lessons from six games, for Puncher's Chance (DECKREF1, S606)

Claude's synthesis of the five breakdowns in this folder (sts2, breachway, mmc, kungfucard, mmaarena, lonestar). Each line: the principle, where it
shows, where Puncher's Chance stands (v13), and what we would do. The first table becomes the workbook's "Lessons" tab.

| # | Principle | Seen in | Puncher's Chance today | What we do about it | Priority |
|---|---|---|---|---|---|
| 1 | Every turn is a trade between two good things (defend THIS threat or invest) - a short main resource forces it | StS2: 3 energy, 5 cards, Block wipes each turn; Breachway: three wallets + heat | 3 points a turn, breath, the one answer a turn | keep the short budget; never add a resource that removes the squeeze | keep |
| 2 | Show the threat and its size; hide only one layer | StS2 intent shows move + damage; Breachway shows the charging card + pips; MMC shows the card, hides the mode | the ? strip hides the card; a Read shows it | a Read shows the card AND its numbers (done on the page); a second layer could be the mode (feint or real) | high |
| 3 | Information is a resource you pay for, in more than one size | MMC: Read Body Language (card), Pay Attention (mode), Lightning Reflexes (late defence) | one free Read token, 2 a round | READCARD1: Reads earned by play (cards, landed jabs, clean stops), maybe two sizes | high (running) |
| 4 | One keyword = one line on the card; numbers shown after bonuses | StS2 card faces; MMC status counts | many hidden modifiers (power bonus, combo, focus) - fixed on the page in v0.606.4 | a short keyword list (5-8) printed on cards; the hover explains | high |
| 5 | Each character owns ONE extra axis | StS2: stars bank, orbs fire at turn end, Osty a second body, HP as fuel | four fighters differ by stats and deck only | one signature mechanic per style (boxer: combo keeps the lead; wrestler: cage/top control; BJJ: sub meter; kickboxer: leg damage) | high |
| 6 | Engines are built from enablers + payoffs + glue, and a deep engine has 3+ pieces | StS2 Exhaust, Strength, Discard; Breachway heat, ion, cooldown; MMC feint ladder | few cards feed others (combo, focus, momentum) | per fighter, 2 engines of 3+ cards each; a payoff card that names its enabler | high |
| 7 | A feint must be a real play with follow-ups, not a bluff button | MMC: cards legal only after a feint was bitten or called | the feint gives +1 momentum or +1 to hit | feint follow-up cards ("after your feint was answered: ...") | medium |
| 8 | Tempo as a visible clock per card beats a reshuffle for "is this the turn?" | Breachway: each played or discarded card rests 0-8 turns | 68 of 69 cards have no cooldown | a rest on the big shots (spinning kick, takedowns): known clock, both sides see it | medium (probe) |
| 9 | Answer a telegraph by removing its source, in two strengths | Breachway: break (cancel + 3 turns down) or disable (delay) | answer = stop one card | a Read + specialist = cancel and punish; Basic Cover = delay / take less | medium |
| 10 | A slow debuff with a threshold makes a plan across turns | Breachway shred -> brittle; StS2 Doom; MMC body attrition | statuses at fixed health lines (rattled, winded, limping) | one stacking debuff per style that pays off at a threshold (e.g. body damage -> breath drain) | medium |
| 11 | The lead / initiative has a price | MMC: long exchanges raise every card's cost; Combo keeps the lead | turns alternate 4 a round | test: the 3rd activation in a row of the same man costs +1 breath | low (probe) |
| 12 | The rest between rounds is a decision | MMC coach: 2 strategies + 3 actions at each rest | round break is automatic | the corner call: pick 1 of 2-3 (heal body / +1 Read / fatigue off) | medium |
| 13 | The deck grows by small optional picks and thins on purpose | StS2: 1 of 3 cards a fight, removal 75 gold +25; Breachway: one draft into a free part slot | fixed decks | after a bout: pick 1 of 3 techniques, or remove one; upgrades from training | high (career) |
| 14 | Content in libraries opened by progress, with pity on rares | Breachway tiered libraries; StS2 rare pity + rising upgrade odds | none | the fighter's art library opens bands by level (fits the arts scope, docs/ARTS_SCOPE_S601.md) | later |
| 15 | Junk cards are pressure, and one style eats them | StS2 statuses into your deck; Breachway faults | none | body shots add a "Gassed" junk card; a cardio style burns it | low |
| 16 | Difficulty climbs with simple boosters, not a smarter AI | MMC endless L10-L100; StS2 Ascension 10 | one bot strength | a gauntlet ladder with +power / +health per step | later |
| 17 | Every card you play is also information or a gift to the foe | Kungfu Card: your 6 beside his 5 and 7 completes HIS straight; MMC: the discard pile is public evidence | the strip shows his past turns; nothing rewards reading his habits | a pattern bonus: your answer that matches the family of his last two attacks hits back harder (he builds it, you cash it) | medium |
| 18 | The strongest cards are EARNED in the fight, not drawn | Kungfu Card: techniques enter only on a disrupt; MMC: feint follow-ups | finishers sit in the deck like any card | finishers enter the hand after a right answer to a Read or a knockdown; one at the start so the early game is not dead | medium |
| 19 | Style traits face up for both players | Kungfu Card: 2 principles per school shown all duel | stats in the panel (v0.606.4) | 2 face-up style traits per fighter (fits the fighter-origin scope) | high |
| 20 | Stop early is a lever with a price | Kungfu Card: the attacker may end the round on a won clash; the defender takes a card back | a turn always plays its strip | once a round: end your activation after any slot, keep momentum, he draws 1 | low (probe) |
| 21 | A block is a pool that soaks several hits, so many small shots and one big shot are different answers to it | MMA Arena: block points per target drain attack by attack | an answer stops one card (FULL / PARTIAL) | a Guard card with points that absorb across the activation; jabs break it, a big shot needs it gone | medium (probe) |
| 22 | Cards that move next turn's purse are a second layer of tempo | MMA Arena: Hold (-1/-2 to his regain), Spirit (+), Surge (borrow) | body damage lowers recovery only at a fixed line | a body shot that takes 1 from his next breath; a borrow card | medium |
| 23 | Hand size is a lever (Stun = one card fewer next turn) | MMA Arena: hand of 3, stun shrinks it | draw 2 a turn, fixed | a Stun effect: his next draw -1, once a round | low |
| 24 | Owning a card longer gives copies, not bigger numbers - the numbers stay readable | MMA Arena: rank 1-3 = 1-3 copies | none | progression grants copies / slots, never hidden number growth | later |
| 25 | Depth comes from triggers on triggers: effects fire on EVENTS (fed, made, landed, blocked) that other effects produce | Lonestar: a maker part makes energy, which fires a core, which feeds itself, which counts for a third part (1,147 feeds links; hubs: energy made, energy fed, power added, a click, fight / turn start) | our cards mostly add numbers; few fire on events | name 4-5 event hubs (a strike lands, an answer is FULL, a Read is spent, a round starts) and let cards listen to them | high |
| 26 | Broadcasters: a few cards fire their neighbours' effects - each capped by one slot, a self-destroy or once a round | Lonestar: Overclock Driver, Drive Bomb, Micro Calculator | none | a feint that fires the on-land effects of the strip cards beside it, once a round | medium (probe) |
| 27 | Count triggers and value triggers make every hand a sorting problem (the same card is junk for one, key for the other) | Lonestar: Tripower counts feeds, Overclock needs one big value | damage only | "every 3rd landed strike in a round" next to "a single hit of 4+" | medium |
| 28 | Multiply the GAIN, never the total; persistent stats paid once a turn | Lonestar: Battle Axe doubles Power added; Power pays on the first feed each turn | momentum only | a Rhythm stat kept all fight, paid on the first strike each activation, capped 3 | medium (probe) |
| 29 | Position is the wiring diagram: front / behind / adjacent buffs | Lonestar: supports buff the part ahead; redirectors | strip order matters only by timing | a card buffs the card after it on the strip (Body Jab then Hook +1), shown as an arrow | high (no new resource) |

## What we already do better than they do
- More hidden information than StS2 (the ? strip and Reads; the oracle is worth 71 v 50).
- A real two-sided duel: both men have decks, answers and Reads (StS2 and Breachway fight scripted enemies).
- Three health zones that change what you can do (rattled, winded, limping), close to MMC's bars.

## What we lack most
1. Readability: a short keyword list on the card face.
2. Signature mechanics per style (one extra axis each).
3. Engines: cards that feed named payoffs.
4. The growth loop between bouts (reward, remove, upgrade) - this belongs to the career layer.
