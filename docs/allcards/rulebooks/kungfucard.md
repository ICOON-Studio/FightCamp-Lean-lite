# Kungfu Card - rulebook (our own words, from our research notes)


## About this page

- **Source** How Kungfu Card is played, written in our own words from our research notes (the game's installed files were read; names and numbers are facts). Read from the installed files: the game's .NET code (Assembly-CSharp.dll, the card table decoded from its IL by our own reader, no tool downloaded), the English and Chinese text tables (StreamingAssets/Localization) and the run table (StreamingAssets/PVE/PveConfig.json). Nothing was played. Names and numbers are facts; every effect is in our own words (the run-mode, boss and relic texts exist only in Chinese in the files; they were read and written in English by us). Files: cards.csv (1,366 = every card id in the code: 52 shared-deck cards, 10 school cards, 149 school principles/techniques, 115 boss cards, 136 relics, 887 run versions, 16 tutorial/test cards, 1 empty id), mechanics.csv (28), synergies.csv (11), progression.csv (22), enemies.csv (19 bosses).

## 1. The game in five lines

- **Step 1** Pick a school (9), 2 of its 8 principles (face up all duel) and 5 of its 8 techniques (your private technique deck). HP 30.
- **Step 2** Both draw to 5 from ONE shared 52-card deck: moves 1-9 in four suits, 4 defences, 12 stances.
- **Step 3** A round is up to three clashes: attacker lays a card, defender answers; then the clashes resolve left to right (lower card takes the difference).
- **Step 4** Any move that completes a triplet or a straight from both players' cards is a disrupt: the round stops, you draw a technique, flip the deck for damage, his stance falls.
- **Step 5** Who took more damage (or disrupted) attacks next. The attacker may stop early; the defender then takes one card back. Runs: 10 regions, events, relics, 19 bosses.

## 2. What a turn asks of you

- **Every card you lay is also a gift** Your 6 next to his 5 and 7 completes HIS straight if he holds a 4 or 8. Choosing a card is damage now versus the disrupt you leave on the table - the whole game sits on that tension.
- **Techniques are earned, not drawn** Your strongest cards only arrive through disrupts, so the plan is "build the pattern, cash it".
- **Stopping early is a real lever** End the round on a won clash, but give the defender a card back and lose the option next round.

## 3. What you see and what is hidden

- **Shown** Every card laid, both principles, both stances, the deck's make-up (shared and countable), boss rules and their generated fixed cards (the boss's clash 1 "is always a 7" - a readable telegraph).
- **Hidden** Hands, technique decks, face-down cards (Wing Chun's Covering Hand, Shifting Hands' bluff).
- **Bought information** Heart of Mercy and Cannon Chop show his hand; Deflect and Strike previews the disrupt flips. The shared, countable deck is the information engine: a skilled player knows which 4s are gone.

## 4. Resources

- **HP (qi and blood)** Only health bar; 0 loses. Both below 0 and level = keep fighting until they differ. (30 max (duel and run); relics +4/+8)
- **Hand** Refill to 5 at each round start, never more. (5)
- **Shield** Boss-only full-health shields that each disrupt breaks. (1-3)
- **Run coins** Run currency for shops, events and upgrades. (relics 1-6; card 1-5; style reforge 6)
- **Experience** Run events give 1-2 experience. (1-2 per event)

## 5. Rules of play

- **Shared deck** One 52-card deck and one discard for both players; reshuffle when empty. Both can count what is left. (36 moves (1-9 x 4 suits), 4 defences, 12 stances)
- **Round** Up to three clashes left to right; attacker lays first each clash, then defender; then resolve left to right. (3 clashes)
- **Attacker** Next attacker = who took more damage last round or made a disrupt; else the same attacker again.
- **Stop early** After 1+ clash the attacker may end the round; defender then takes back one clash card after resolution. Not two rounds running.
- **Resolution** Move v move or technique v technique: lower takes the difference. Technique v move: full damage. Defence: blocks moves, halves techniques (round up).
- **Disrupt** A move that completes a triplet or a straight with cards from both players (must include a foe move) ends the round: draw a technique, flip a deck move for its value as damage, knock off his stance. (3 defences also count)
- **Technique** Personal deck of 5 from your school; drawn only through disrupts and effects; damage with no value; never counts for disrupts. (damage 1-12 (most 4-7))
- **Principle** Two passive or active school powers, face up all duel. (2 per fighter)
- **Stance** Lay it to the stance slot and draw 1; one at a time; once a round power: Offensive (merge two moves summing 9 or less), Feint (swap 1), Defensive (merge two moves into a defence). (cooldown on Offensive/Defensive)
- **Hidden / face down** Hidden clash cards are unknown and count for nothing until flipped; flipping counts as playing them.
- **Yin / Yang hand (Taiji)** Alternating round states (Yin even, Yang odd) that switch Taiji powers on.
- **Drunken Fist forms** Each 9 adds a form stack (Worm, Rooster, Tiger, Staff); only the top one works. (4 forms)
- **Dice** Shifting Hands rolls a 1-10 die for gambles. (1-10)
- **Counter tokens** Some principles bank counters (Body Conditioning, Deceptive Opening, Hold the Line).
- **Generated card** Bosses lay fixed cards made by their rules (a set clash value or a technique) - the readable telegraph of the run mode.
- **Relic** Run-only passives by family: weapons by suit (spear Fist, saber Palm, staff Leg, hammer Elbow), swords (timing), armour, hidden weapons (disrupt), banners (stance/draw), medicine (HP). (136 in code, 150 in the run table; R/SR/UR)

## 6. Card keywords

- **Suit** Fist, Palm, Leg, Elbow: no power of their own; school effects key off them. (4 suits)
- **Value** 1-9 on moves: base damage and the disrupt pattern. Bonuses change damage, never the value.
- **Extra hit** After the clash, deal the card damage again (or half) straight to the foe, ignoring his clash card.
- **Does not count for disrupts** The card is ignored for triplets and straights - for both players.
- **Counts as a technique** A move treated as a technique: full damage against moves, damage = its value.
- **Search** Find a matching card in deck and discard and take it.
- **Suit Assign (Emei)** Emei techniques force you to set a suit when played. (8 cards)

## 8. The opponent

- **Who you fight** 19 opponents in the files: region boss 19.
- **How their moves repeat** Clash 1 is always a generated defence, clash 3 always a generated 9 / After a disrupt, +1 damage this round (1 of 19 opponents)
- **How their moves repeat** From round 10 he draws 2 more / Heals a third of the damage he deals (1 of 19 opponents)
- **How their moves repeat** +1 damage per 15 HP he has lost / +1 damage per 10 HP he has lost (1 of 19 opponents)
- **How their moves repeat** +3 damage at half HP or less / +3 damage always (1 of 19 opponents)

## 9. How the deck grows and thins

- **In short** In a duel the deck does not grow; it cycles (Iron Kick mills it on purpose and is paid per reshuffle). The personal deck is the 5 techniques.
- **In a run** 284 events (card 48, upgrade 35, heal 30, relic 13, shop 15...), run techniques with +versions (7 -> 10), run principles that fuse with a second school (Baji fully authored, the rest still placeholders), 150 relics (R/SR/UR, price 1-6) by suit, clash slot and family, a style reforge (6 coins). Thinning is in the shared deck (mill, discard) rather than in your own cards.

## 10. Between fights: the run and what you unlock

- **duel: Setup** Pick a school, 2 of its 8 principles and 5 of its 8 techniques; shared 52-card deck. (HP 30; hand 5; settings file: principles 2, techniques 4-5)
- **duel: Round** Draw to 5; up to 3 clashes; resolve left to right; disrupts cut the round. (3 clashes)
- **duel: Modes** Single, tutorial, normal match, ranked, run (rogue), arcade. (6 modes)
- **duel: Tutorial** Seven tutorial houses set HP low to teach one rule each. (tutorial HP 1-15)
- **school: Schools** Nine schools, each 8 principles + 8 techniques + a school card; one empty school slot. (9 schools, 145 school cards)
- **run (10 entries)** A list of 10, for example: Structure; Events; Event results; Heal. The full list is in our research notes.
- **relic: Relic table** Relics with family and rarity tags and a price; many have a 2nd upgraded form. (150 in the run table (136 with text); R 60, SR 57, UR 19)
- **relic: Prices** Shop price by rarity. (R 2-3, SR 2-3, UR 4-6)
- **relic: Families** Spear (Fist) 16, saber (Palm) 16, staff (Leg) 17, hammer (Elbow) 17, sword 21, armour 21, hidden weapon 11, banner 10, medicine 7. (tags M/D/G/C/P/FJ/AQ/HL/YP)
- **relic: Slot tags** Weapon relics are tagged by the clash they help: first, middle, last or every clash. (DBQ 12 / ZBQ 12 / CBQ 12 / TBQ 51)
- **boss: Bosses** Two bosses a region; each boss has 3-6 rule principles and tiered copies (I, II, III) for harder runs. (19 boss sets, 115 boss cards)
- **meta: Arcade** Arcade ladder with first-win awards and a final enemy. (ArcadeData: firstAwards, enemys, endEnemy)
- **meta: Ranked and collection** Online ranked with titles, avatars, card skins, music packs, arenas; quests and a "mouth mission" list. (64 titles; 15 quests)
