# DESIGNREV1 PACK - everything you need, in one file


=============== THE BRIEF ===============

# TASK DESIGNREV1 - five designers review the five-game breakdown and each propose THEIR OWN Puncher's Chance (S606)

Kind: design (a proposal document; no code). Seats: Fable (console worker), Dola, Ludo, Ziva, Arena - each one alone, never
seeing the others' answers. Answer file: `ops/research/DESIGNREV1_<SEAT>.md` (Fable writes it; the chat seats' answers are
saved there by Claude).

## The ask (the owner, S606, word for word)
"i want dola,ludo,ziva,arena,fable to review this document and propose their own design version of the fight/progression/and
everything else"

"This document" = the breakdown of five card fighting games / deckbuilders the owner owns (Slay the Spire 2, Breachway, Mixed
Martial Cards, Kungfu Card, MMA Arena): every card, mechanic, synergy, progression layer and enemy, the 10 ideas each game offers
us, and 24 lessons on how to make a card deckbuilder. It is attached (DESIGNREV1_PACK.md) with a page on our game as it plays now.

## Who you are
A lead game designer of card battlers / roguelike deckbuilders with shipped titles. The owner is a 40-year player, not a
developer: plain words, no jargon, and every rule you propose must be something a player can see and understand on screen.

## What to write (one document, in this order)
1. **Your verdict on the breakdown** (5-10 lines): what in it matters most for us, what it gets wrong or misses.
2. **Your Puncher's Chance - the fight.** The whole turn as you would make it: what the player sees, decides and risks each turn;
   the cards (kinds, costs, keywords - at most 8 keywords); resources; what is hidden and how it is uncovered (keep or replace our
   ? strip and Reads, and say why); how a round and a bout end; how a fighter's style shows. Give the numbers you would start with.
3. **Your fighters and styles.** How a boxer, kickboxer, wrestler and BJJ fighter differ (one signature mechanic each?), and how
   more arts would join later.
4. **Your progression** - inside a fight (what builds up), between fights (rewards, removing, upgrading cards), and the career
   (amateur to pro, belts, a gym). How the deck grows and thins. What the player chases for 20+ hours.
5. **Everything else you would change** - the screen (one 1920x1080 screen; what is on it), the opponent AI, difficulty, modes.
6. **What you would steal from each of the five games** (a line or two each) and **what you would cut from ours**.
7. **The three biggest risks** of your design and how you would test each before building it.
8. **A one-page summary table**: area | your design | what we have now | why yours is better.

## Rules
- Your own design: not a list of the breakdown's ideas pasted together. Choose, cut, and connect.
- Every number is a starting value to test, say so; never an average of the five games.
- Plain words. No code. Length: as long as it needs, but the summary table must stand alone.
- Do not copy any game's card text, art or names into our design: ideas, not their content.

## Feedback loops
For each loop your design creates (e.g. winning -> more cards -> more winning; damage -> fatigue -> more damage taken), name it,
say whether it feeds back into itself, and give its cap. Our past failure: a loop with no cap (members followed classes that
followed members) ran away in every test. A loop without a cap makes the design unfinished.


## Prior research
docs/deckref/ (the breakdown), docs/MMACORE4_RESULT.md, ops/research/CARDREF1_REFERENCE_GAMES.md, SYNERGY1_*.md.

## What would a human do?
Read the five games' best ideas, then design one coherent game around the fight the owner already chose - not a museum of parts.

## Prefab check
None: a design document.


=============== OUR GAME TODAY ===============

# Puncher's Chance - the fight as it plays today (web prototype v0.606.5, rules v13)

Puncher's Chance is a fight-gym game: you run a gym, sign fighters, train them, book bouts. Every booked bout is played by the
player as a card duel (this document). The full game is a 2D management game first; a 3D view of the fight comes later.

**The duel.** Two fighters, each with his own deck of 22-24 cards (17-21 different, from a pool of 69). Four styles today:
Pressure Boxer, Range Kickboxer, Chain Wrestler, BJJ Technician (14 martial arts are planned later, each a deck; fighters are
unique by their origin). 3 rounds; each round both fighters get 4 turns, one after the other.

**A turn.** The active fighter lays a plan on a strip of 4 slots, worth 3 points (most cards 1 point, big ones 2 points and 2
slots). He builds it by clicking the opponent's head, body or legs (the card that fits goes in), the floor (steps) or himself
(set-ups, recovering breath). Every option shows its hit %, crit %, damage and breath cost. Then the cards play out left to right.

**The opponent's side - the ? strip.** On his turn you see his strip as 4 "?" cards. Each ? shows only ATTACK or NO ATTACK.
A Read (you hold 2, +2 each round, 3 at most) uncovers one ? to show the exact card. You have ONE answer per turn: a defence card
(block, slip, parry, sprawl, frame...) against one of his attacks, or Basic Cover (weak, fits everything). A specialist answer
that fits the attack blocks it and hits back 1; after a Read it is a sure stop and hits back 4. A wrong answer does nothing.

**Resources.** Head 12, body 13, legs 11 (0 = stopped). Breath 10 (every card costs breath; +1 a turn). Fatigue 0-6 (from
spending breath to 0; slows breath). Momentum 0-3 (pays for power cards; from feints he bites). Reads 0-3.
Statuses at fixed lines: RATTLED (head 6: -1 to hit), WINDED (body 10: -1 breath back), LIMPING (legs half), GASSED (fatigue 3),
on the cage (cage pressure 1-3). Short ones: focus, opening (an unanswered feint), combo, off balance, chopped, ribs hurt.
Stats per fighter: power, speed, accuracy, defense, cardio, wrestling, grappling, composure.

**Positions.** Standing at long / mid / close range, the clinch, and the ground (guard, half guard, side control, mount, back)
seen as top or bottom. Cards can only be played from the positions they allow (a takedown needs close range, a submission the
ground). Takedowns, sweeps, escapes and stand-ups move the fight between positions.

**Ends.** Knockout (head 0), stoppage (body or legs 0), submission (3 steps of a choke or lock), or three judges score each round.

**Measured (500+ bouts per pairing, bots):** the hidden layer matters - a player who sees every hidden card beats one who never
reads 71 to 29; spending Reads well is worth 12 points of win rate; no fixed plan beats thinking; the four styles win 45-55%.
Weak spots the owner found by playing: Reads are handed out for free (being redesigned to be earned through play), some cards
are near-copies (Step In v Close Distance), no deck growth between fights yet, no signature mechanic per style, few cards that
feed each other.

**Progression today:** none inside the duel beyond momentum and fatigue. Around it, the gym game: amateur bouts (a light fight
week), turning pro at 7 wins + a top-3 ranking, purses, a regional ladder, a gym with members, coaches, money.


=============== THE 24 LESSONS ===============

# How to make a card deckbuilder - lessons from five games, for Puncher's Chance (DECKREF1, S606)

Claude's synthesis of the five breakdowns in this folder (sts2, breachway, mmc, kungfucard, mmaarena). Each line: the principle, where it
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

## What we already do better than they do
- More hidden information than StS2 (the ? strip and Reads; the oracle is worth 71 v 50).
- A real two-sided duel: both men have decks, answers and Reads (StS2 and Breachway fight scripted enemies).
- Three health zones that change what you can do (rattled, winded, limping), close to MMC's bars.

## What we lack most
1. Readability: a short keyword list on the card face.
2. Signature mechanics per style (one extra axis each).
3. Engines: cards that feed named payoffs.
4. The growth loop between bouts (reward, remove, upgrade) - this belongs to the career layer.


=============== GAME REPORT: Slay the Spire 2 ===============

# Slay the Spire 2 - breakdown for Puncher's Chance (DECKREF1, worker A)

Read from the installed files (v0.111.1, 13 Nov 2026): the game's own C# assembly (sts2.dll, read with our own IL reader, no tools downloaded)
and the English text tables inside SlayTheSpire2.pck. Nothing was played. Names and numbers are facts; every effect is in our own words.
Files: `cards.csv` (596), `mechanics.csv` (69), `synergies.csv` (26), `progression.csv` (53), `enemies.csv` (121).

## The core loop in 5 lines
1. Pick a character (5), a starting deck of 10-12 weak cards and one relic.
2. Walk a branching map (3 acts, ~15 rooms each): fights, elites, ? rooms, shops, campfires, a boss.
3. A fight: draw 5, spend 3 energy, read every enemy's shown next move, attack / block / set up; Block wipes each turn.
4. After a fight: take 1 of 3 cards (or skip), gold, maybe a potion; relics from elites and chests.
5. Shape the deck (add, upgrade, remove) toward one or two engines strong enough for act 3 and the boss; die and unlock more.

## What makes a turn a decision
- **Energy is short and Block is perishable**: 3 energy, 5 cards, so every turn is "how much do I defend against THIS shown attack vs how much do I invest".
- **The enemy tells you its move** (intent: attack with exact damage, block, buff, debuff, status, hidden in 5 moves only). The puzzle is
  answering a known threat with an unknown hand - not guessing the enemy.
- **Second resources** cut across the energy cap: Regent's stars bank across turns, Defect's orbs act at turn end for free, Necrobinder's
  Osty is a second body with HP, Ironclad turns HP into energy-like value. Each class owns one extra axis.
- **Order matters**: "next Skill twice", "first card each turn", "per Attack played this turn", Sly (discard = free play).

## How it shows and hides information
Shown: enemy next move + damage, all piles (draw pile order hidden, contents visible), exact numbers on cards after Strength/Vulnerable,
Doom vs HP bars, orb values. Hidden: draw order, which ? room you get, rewards before the fight, boss before the act (a fixed discovery
order for new players), the rare-card pity offset (-5%, +1% per common seen). Very little is hidden in a fight; the tension is in the
shuffle and in the run (what will the shop / next reward offer).

## How the deck grows and thins
Grows: +1 card per fight (optional), shop (5 class + 2 colorless cards, one at half price), events, Ancients at each act start, quest
cards, tokens made in fight. Thins: shop removal 75 gold +25 each time, events, transforms; in fight Exhaust / Ethereal / Souls.
Upgrades: campfire Smith (1 card instead of a 30% heal), events; reward cards come pre-upgraded more often each act (+25%/act).

## 10 ideas to learn
| # | Idea | In Puncher's Chance this would be... | Risk |
|---|---|---|---|
| 1 | Intent shows the threat AND its size | the ? strip after a Read shows "body kick, 4" not only "attack" | our Read value drops if one Read shows too much (tune what a Read uncovers in two steps) |
| 2 | Sly: a cost that becomes a trigger | a card that, if discarded at the hand limit, plays itself (a feint that fires when thrown away) | free value; must be rare |
| 3 | One class, one extra resource (stars bank across turns) | momentum already exists; let it BANK across rounds for a once-a-fight finisher | snowball; cap it (our momMax 3) |
| 4 | Doom: a second bar racing HP | "Finish meter": head damage fills it; when finish >= remaining head health the next clean shot stops the fight | must stay readable; one bar only |
| 5 | Osty: a second body you protect | the corner / coach as a card target (corner advice between rounds), or the guard as a "body" with its own HP | scope; MMA is 1 v 1 |
| 6 | One growing weapon (Sovereign Blade + Forge) | a signature strike card per fighter that grows each time you play its setups (jab, jab -> power cross +1) | dead draw if never drawn; let a setup fetch it |
| 7 | Per-card payoffs on cheap filler (Shivs, Souls) | 0-AP "touch" cards (pawing jab, hand fight) that feed "per strike this activation" payoffs | spam; tie to stamina |
| 8 | Status cards as enemy pressure, then a class that eats them | taking body shots adds "Gassed" junk cards to your deck; a cardio fighter turns them into fuel | junk is unfun if it piles up; cap per round |
| 9 | Act-start Ancients: a big boon choice | camp-start choice: pick 1 of 3 "game plans" (a rule change for this fight camp) | balance; few, loud choices |
| 10 | Card rarity pity + rising upgrade odds | between fights: 1 of 3 new techniques with a pity timer for rare moves | needs the career layer to exist |

## Side by side with Puncher's Chance (content_v13.json, rules_v13.json, MMACORE4_RESULT.md)
| | Slay the Spire 2 | Puncher's Chance now | What we lack |
|---|---|---|---|
| Cards per fighter / class | 90-91 per class pool (+65 colorless, 28 event); run deck 10 -> ~25-35 | 69 unique cards; decks 22-24 per fighter, fixed | a pool to draft from; per-fighter signature cards |
| Keywords | Exhaust, Ethereal, Innate, Retain, Unplayable, Sly, Eternal, Replay, X-cost + ~50 statuses | ranges, positions, zones, timing, response tags, statuses | 4-6 named card keywords a player can read on the card face |
| Resources | energy 3/turn, Block (resets), HP; per class: stars / orbs / Osty / HP | AP 3, stamina 10, momentum 3, fatigue, Reads 2-3, three health zones | none missing; we have MORE resources - the risk is readability, not depth |
| Hidden information | almost none in a fight (intent shown); hidden draw order | the ? strip (attack or not), Reads uncover; oracle 71 v no-read | our hidden layer is deeper than theirs; keep it, but show the size once uncovered |
| Opponent | scripted enemies with telegraphed move cycles (155 single attacks, 52 multi, 62 buffs, 39 debuffs...) | a mirror fighter with a deck | enemy "personalities" = move-cycle patterns per opponent |
| Progression in the fight | Powers persist all fight; Strength/Focus stack | momentum, fatigue, round breaks | in-fight permanent buffs ("he found his range": +1 hit for the round) |
| Progression in the run | map, rewards, shop, removal, relics (302), potions (65), Ascension 10, 57 unlock epochs | none yet in the duel (career sits in the gym game) | card rewards after a bout, a removal cost, relic-like "corner items" |

Decision for us: Puncher's Chance already has more hidden information and more resources than StS2; what StS2 has that we do not is
**readability** (one keyword = one line, numbers shown after modifiers) and **a growth loop** (reward, remove, upgrade). Steal those first.


=============== GAME REPORT: Breachway ===============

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


=============== GAME REPORT: Mixed Martial Cards ===============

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


=============== GAME REPORT: Kungfu Card ===============

# Kungfu Card - breakdown for Puncher's Chance (DECKREF1, worker C)

Read from the installed files: the game's .NET code (`Assembly-CSharp.dll`, the card table decoded from its IL by our own reader, no
tool downloaded), the English and Chinese text tables (`StreamingAssets/Localization`) and the run table (`StreamingAssets/PVE/PveConfig.json`).
Nothing was played. Names and numbers are facts; every effect is in our own words (the run-mode, boss and relic texts exist only in Chinese
in the files; they were read and written in English by us). Files: `cards.csv` (1,366 = every card id in the code: 52 shared-deck cards,
10 school cards, 149 school principles/techniques, 115 boss cards, 136 relics, 887 run versions, 16 tutorial/test cards, 1 empty id),
`mechanics.csv` (28), `synergies.csv` (11), `progression.csv` (22), `enemies.csv` (19 bosses).

## The core loop in 5 lines
1. Pick a school (9), 2 of its 8 principles (face up all duel) and 5 of its 8 techniques (your private technique deck). HP 30.
2. Both draw to 5 from ONE shared 52-card deck: moves 1-9 in four suits, 4 defences, 12 stances.
3. A round is up to three clashes: attacker lays a card, defender answers; then the clashes resolve left to right (lower card takes the difference).
4. Any move that completes a triplet or a straight from both players' cards is a disrupt: the round stops, you draw a technique, flip the deck for damage, his stance falls.
5. Who took more damage (or disrupted) attacks next. The attacker may stop early; the defender then takes one card back. Runs: 10 regions, events, relics, 19 bosses.

## What makes a turn a decision
- **Every card you lay is also a gift.** Your 6 next to his 5 and 7 completes HIS straight if he holds a 4 or 8. Choosing a card is
  damage now versus the disrupt you leave on the table - the whole game sits on that tension.
- **Techniques are earned, not drawn.** Your strongest cards only arrive through disrupts, so the plan is "build the pattern, cash it".
- **Stopping early is a real lever.** End the round on a won clash, but give the defender a card back and lose the option next round.

## How it shows and hides information
Shown: every card laid, both principles, both stances, the deck's make-up (shared and countable), boss rules and their generated
fixed cards (the boss's clash 1 "is always a 7" - a readable telegraph). Hidden: hands, technique decks, face-down cards (Wing Chun's
Covering Hand, Shifting Hands' bluff). Bought information: Heart of Mercy and Cannon Chop show his hand; Deflect and Strike previews the
disrupt flips. **The shared, countable deck is the information engine**: a skilled player knows which 4s are gone.

## How the deck grows and thins
In a duel the deck does not grow; it cycles (Iron Kick mills it on purpose and is paid per reshuffle). The personal deck is the 5
techniques. In a run: 284 events (card 48, upgrade 35, heal 30, relic 13, shop 15...), run techniques with +versions (7 -> 10), run
principles that fuse with a second school (Baji fully authored, the rest still placeholders), 150 relics (R/SR/UR, price 1-6) by suit,
clash slot and family, a style reforge (6 coins). Thinning is in the shared deck (mill, discard) rather than in your own cards.

## 10 ideas to learn
| # | Idea | In Puncher's Chance this would be... | Risk |
|---|---|---|---|
| 1 | Pattern from BOTH players' cards (disrupt) | a "read" bonus when your answer matches the family of his last two attacks on the strip (he builds the pattern, you cash it) | must stay readable; show the pattern forming |
| 2 | Big cards only through earned events (technique on a disrupt) | finishers (spinning kick, rear naked choke) enter the hand only after a Read was answered right or a KD | dead early game; give 1 finisher at start |
| 3 | Lower card takes the difference (no dice) | a clash of two strikes in the same slot: the stronger lands the difference, both cost stamina | removes our hit % flavour; use only for trades |
| 4 | Stop early + defender takes a card back | ending the activation before slot 4: you keep momentum, he recovers 1 card | a stalling exploit; once per round |
| 5 | Shared, countable deck | not our model; but a public "used" pile per fighter lets the player count his remaining big shots | bookkeeping; show counts on the HUD |
| 6 | Principles face up all duel (2 per fighter) | each fighter shows 2 style traits on the board (e.g. "body puncher: body shots drain 1 stamina") | fine; it is our fighter-origin edge in card form |
| 7 | Boss rules as telegraphs ("clash 1 is always a 7") | elite opponents with 2 face-up habits ("always opens with a jab") the ? strip then confirms | makes the ? strip too easy if every foe has one |
| 8 | Comeback ladder (Drunken Fist: stronger below half HP) | a "Puncher's chance" card that only works when you are behind on cards | rubber-band can feel cheap; cap it to one use |
| 9 | Bluff with a challenge (Shifting Hands) | lay a strip card face down and claim it; the foe may spend a Read to call it; caught = it fizzles | slows the turn; one bluff a round |
| 10 | Relics keyed to a clash slot (first / middle / last) | gear that boosts slot 1 or slot 4 of the strip ("fast starter gloves", "finisher wraps") | strip order already matters; adds one more axis |

## Side by side with Puncher's Chance (content_v13.json, rules_v13.json, MMACORE4_RESULT.md)
| | Kungfu Card | Puncher's Chance v1.3 | What we lack / they lack |
|---|---|---|---|
| Cards per fighter | 2 principles + 5 techniques of 16 school cards; shared 52-card deck | 22-24 cards each from 69 | they have no personal deck building in a duel; we have no shared pool |
| Keywords | suit, value, technique, stance, extra hit, skip disrupt, counts as technique, Suit Assign, Yin/Yang, forms | families, CAGE_PRESSURE, LIMPING, timing, tell | we lack "counts as" conversions and a pattern keyword |
| Resources | HP 30, hand 5, one stance slot, run coins | head 18 / body 20 / legs 16 (x0.67), stamina 10, momentum 3, fatigue 6, AP 3, Reads 2-3 | they have one bar; we are richer on resources |
| Hidden information | hands and technique decks hidden; deck counted; boss rules shown | the ? strip (attack or not), Reads uncover | their "foe builds the pattern you cash" is the reading game we want |
| Turn shape | 3 alternating clashes, attacker first, stop early | 4 activations a round, 4 slots, 3 AP a plan | they have the stop-early lever |
| Progression | 9 schools, run of 10 regions, 284 events, 150 relics, 19 bosses with tiers, ranked, arcade | none yet | every long-game layer |


=============== GAME REPORT: MMA Arena ===============

# MMA Arena - breakdown for Puncher's Chance (DECKREF1, worker D)

Read from the installed game (Steam app 1047380, Unity 2021.3 Mono, installed today 7 Dec; the download finished at 11:06).
CARDREF1 (22 Nov) said the move value table was not on disk. **It is**: it sits in `sharedassets0.assets` as the game's
own SkillData object (754 move cards with value, stamina, target, position, effect and rank thresholds), next to nine other
tables (fight setups, fighter levels, belts, story map, shop, quests, rewards, teams, tutorial). We decoded them with our own
readers (UnityPy + the type layout from the game's script assembly) and read the combat rules from the script code (method
bodies, our own small IL reader). Nothing was run, played or hooked; no network. Names and numbers are facts; every effect
line is written in our words from the decoded numbers. Files: `cards.csv` (754 = 287 player cards + 287 "Misc" twins used
by scripted opponents + 180 scripted tutorial/story cards), `mechanics.csv` (33), `synergies.csv` (14), `progression.csv`
(31), `enemies.csv` (291 = 115 story fights + 176 training fights).

**Corrections to CARDREF1:** health in a fight is **20** (a separate 100 cap exists in code; fights set 10-40); a card's level does **not** raise
its value or cost - rank only raises how many copies you may put in the deck (rank+1, max 3); the "5 attacker / 7 defender"
start is the fallback; a special rule is on: when a fight sets no start values (128 of 306 setups) both start at 1 and regain
+1, +2, +3 on the first three turns, then +4; the other setups name their own starts (5/7, 7/7, 10/10...).

## The core loop in 5 lines
1. A coin toss picks the first attacker; roles flip every turn: one fighter plays only Attack cards, the other only Defence.
2. Each fighter is dealt 3 cards for his role (from his deck, filtered by the fight position) and plays what his stamina pays for.
3. Each attack is matched to a block on the same target (head, torso, leg); the block is a **pool** that soaks attacks one by one.
4. What gets through hits health (20); 9 damage on one target injures it (attacks there cost 2 less for the rest of the fight).
5. Effects ride on cards: combo, stun, hold, takedown, KO and submission attempts. Ends on KO, submission, health 0 or points.

## What makes a turn a decision
- **Stamina is the only purse, and it is tiny.** +4 a turn, cap 10, cards cost 1-8. Hold (-1/-2 to his regain), Surge (your own
  -1 to -4 for a 7-damage card at 1 cost) and Spirit (+1 to +3) all fight over next turn's purse.
- **Blocks are pools, not yes/no.** A 6-point torso block can stop three 2-point jabs, or half of one big hook. Attackers pick
  between many small hits on one target (empty the pool, then land) and one big shot on an unguarded target.
- **The defender guesses the target.** Before the reveal he spreads points over head/torso/leg; a wide guard covers two targets
  with fewer points. The attacker's real choice is *where*, the defender's is *how to split*.
- **Position filters the hand.** 11 positions; a striker taken down is dealt weak ground cards until a Standup lands.

## How it shows and hides information
Shown: both health bars, stamina, injured targets, position, your 3 cards. Hidden: his hand and his choice until both lock
in; nothing telegraphs. Scripted fights deal him a fixed order (learnable by replay). Information is never bought - the only
"read" is remembering which targets he blocked and which he injured. Compared with Mixed Martial Cards and our ? strip this is
the least informative of the three: weak v skilled is mostly deck quality, as CARDREF1 said.

## How the deck grows and thins
Grows: training paths per discipline pay 184 move cards over 8 belts; 50 starter cards come with a discipline; a new
discipline opens at orange belt in one you own. Ranks: 50/250/1000 uses of a card raise its copies from 1 to 3. Deck cap 40.
Thins inside a fight: used cards are burnt until the deck cycles; there is no removal or upgrade of numbers anywhere. The long
game is a fighter level (50 levels, health 20 to 40, stamina cap 10 to 15), belts, a 115-node story map with coin+belt gates,
energy timers and a cosmetic shop.

## 10 ideas to learn
| # | Idea | In Puncher's Chance this would be... | Risk |
|---|---|---|---|
| 1 | Blocks are point pools that soak several attacks | a REACTION card with a number that absorbs across the whole activation, so a burst of jabs can break it | maths on screen; show the pool draining |
| 2 | Per-target injury threshold (9 on one target -> cheaper attacks there) | our legs/body/head bars: crossing a line on one makes attacks on it 1 stamina cheaper | snowball; one threshold only |
| 3 | Stamina ramp 1-2-3 then full | round 1 opens with 1 then 2 AP, so the first exchanges are small reads | slow start; only round 1 |
| 4 | Hold / Spirit / Surge: cards that move next turn's purse | a body shot that takes 1 from his next recovery; a "borrow" card at 1 stamina that costs 2 next activation | stacking starvation; cap at -2 |
| 5 | Stun = fewer cards next turn, with a hand of only 3 | a Stun card that shrinks his next hand by 1 (hand 5 -> 4) | feels bad to receive; limit 1 a round |
| 6 | Position filters the hand | ground cards dealt only on the ground; a striker on his back draws from a small ground sub-deck | dead hands; always 1 escape card |
| 7 | Rank = copies, not power | owning a card longer lets you carry a 2nd/3rd copy; numbers stay readable | grind; give copies by fights, not by pay |
| 8 | Discipline owns its effects (Box combo/KO, KB stun/evade, MT crit/counter, Wr hold/takedown, BJJ sub/spirit) | each art's deck owns 2-3 keywords; hybrids (Dirty Boxer, Sambo) get two sets | sameness inside one art |
| 9 | Deck titles at 80% of a discipline mix (17 names) | name the player's deck by its arts; a title could unlock one corner call | title with no effect is flavour only |
| 10 | Counter blocks that hit back when they soak | our specialist answers already hit back; make the hit-back size printed on the card | defence too strong; keep it 2-4 |

## Side by side with Puncher's Chance (content_v13.json, rules_v13.json, MMACORE4_RESULT.md)
| | MMA Arena | Puncher's Chance v1.3 | What we lack / they lack |
|---|---|---|---|
| Cards per fighter | deck up to 40 from 287 (max 3 copies) + basic fillers | 22-24 cards, 17-21 different, from 69 | they have far more cards; we have curated decks |
| Card kinds | Attack or Defence, by target and position | STRIKE 10, REACTION 15, SPECIAL 11, MOVE 6, GROUND 6, SUB/TAKEDOWN/ESCAPE 3 each... | they have no setup/move/reaction timing |
| Keywords | 13 live effects (combo, counter, critical, evade, hold, KO, surge, fortify, spirit, standup, stun, submission, takedown) | families, CAGE_PRESSURE, LIMPING, specialist answers | we lack Hold/Spirit (purse effects) and Stun (hand size) |
| Resources | health 20, stamina +4/turn cap 10, per-target damage (injury at 9) | head 18, body 20, legs 16, stamina 10 (8 start), momentum 3, fatigue 6, AP 3, Reads 2-3 | we have richer bars; they have pooled blocks |
| Hidden information | his whole hand and choice; nothing telegraphed | the ? strip (attack or not), Reads uncover | ours is deeper; theirs is a guess on target split |
| Turn shape | alternating roles, 3 cards, 20 s, both lock in | 4 activations a round, 4 slots, 3 AP a plan, 3 rounds | they have no plan strip; we have no role swap |
| Progression | 50 levels, belts x5 arts, 184 reward cards, 115-node story map, gates, energy, shop | none yet (fighters fixed) | we lack every long-game layer |
| AI | 13 levels + 26 weight profiles; later foes get more health (to 40) | bots LOOKAHEAD, GREEDY, ORACLE... | their scaling is health, not smarter play |

Honest limits: rules read from code, not play; the KO/submission escape is a mini-game whose odds we did not read; PvP,
league and tournament tables are server-side; the 287 Misc twins and 180 scripted cards are listed but only belong to
scripted foes. Decoded copies were kept outside the repo (E:/tmp/deckref1/mmaarena) and deleted at the end.
