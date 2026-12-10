# Slay the Spire 2 - rulebook (our own words, from our research notes)


## About this page

- **Source** How Slay the Spire 2 is played, written in our own words from our research notes (the game's installed files were read; names and numbers are facts). Read from the installed files (v0.111.1, 13 Nov 2026): the game's own C# assembly (sts2.dll, read with our own IL reader, no tools downloaded) and the English text tables inside SlayTheSpire2.pck. Nothing was played. Names and numbers are facts; every effect is in our own words. Files: cards.csv (596), mechanics.csv (69), synergies.csv (26), progression.csv (53), enemies.csv (121).

## 1. The game in five lines

- **Step 1** Pick a character (5), a starting deck of 10-12 weak cards and one relic.
- **Step 2** Walk a branching map (3 acts, ~15 rooms each): fights, elites, ? rooms, shops, campfires, a boss.
- **Step 3** A fight: draw 5, spend 3 energy, read every enemy's shown next move, attack / block / set up; Block wipes each turn.
- **Step 4** After a fight: take 1 of 3 cards (or skip), gold, maybe a potion; relics from elites and chests.
- **Step 5** Shape the deck (add, upgrade, remove) toward one or two engines strong enough for act 3 and the boss; die and unlock more.

## 2. What a turn asks of you

- **Energy is short and Block is perishable** : 3 energy, 5 cards, so every turn is "how much do I defend against THIS shown attack vs how much do I invest".
- **The enemy tells you its move** (intent: attack with exact damage, block, buff, debuff, status, hidden in 5 moves only). The puzzle is answering a known threat with an unknown hand - not guessing the enemy.
- **Second resources** cut across the energy cap: Regent's stars bank across turns, Defect's orbs act at turn end for free, Necrobinder's Osty is a second body with HP, Ironclad turns HP into energy-like value. Each class owns one extra axis.
- **Order matters** : "next Skill twice", "first card each turn", "per Attack played this turn", Sly (discard = free play).

## 3. What you see and what is hidden

- **Shown** Enemy next move + damage, all piles (draw pile order hidden, contents visible), exact numbers on cards after Strength/Vulnerable, Doom vs HP bars, orb values.
- **Hidden** Draw order, which ? room you get, rewards before the fight, boss before the act (a fixed discovery order for new players), the rare-card pity offset (-5%, +1% per common seen). Very little is hidden in a fight; the tension is in the shuffle and in the run (what will the shop / next reward offer).

## 4. Resources

- **Energy** Main play currency: refills to 3 each turn (start of turn); unspent energy is lost unless a card saves it. (3 per turn (base); relics/cards add)
- **Stars** Second currency that does NOT reset each turn: gained by cards/powers, spent on star-cost cards; many Regent cards cost energy AND stars. (banked across turns; Regent star cards cost 1-9*)
- **Block** Shield points that soak damage first; wiped at the start of your next turn unless kept (Barricade-style effects). (resets each turn; Frail x0.75 on gained Block)
- **HP / Max HP** Life total carried between fights; healing is scarce (campfire 30% max HP). (Ironclad 80, Silent 70, Defect 75, Regent 75, Necrobinder 66 start)
- **Gold** Run currency for the shop and some events. (99 start; fights 10-20, elites 35-45, boss 100 (less at A3))
- **Orb slots** Defect holds orbs in slots; channeling into a full row pushes out (evokes) the oldest. (3 slots base; cards add slots)
- **Osty** A bone companion with his own HP that stands in front of the Necrobinder; Osty-attack cards make him hit; if he dies those cards fizzle. (HP grows with Summon; Osty attacks need him alive)

## 5. Rules of play

- **Card draw** 5 cards drawn each turn; draw pile reshuffles from discard when empty; hand holds up to 10. (5/turn, hand cap 10)
- **Read the intent** Every enemy shows its next move above its head (attack with damage number, block, buff, debuff...). Player plans against it. (see intents rows)
- **Upgrade** Each card has one upgraded form (+numbers, -cost or a keyword swap); a few upgrade without limit. (campfire Smith 1 card; reward odds of pre-upgraded cards grow +25%/act (12.5% at A7))
- **Transform** Replace a card with a random other card (or a named one).
- **X-cost** Spends all energy (or stars); effect scales with the amount. (10 cards)
- **Channel / Evoke** Channel puts an orb in a slot; Evoke fires its burst and frees the slot.
- **Status cards** Junk cards enemies (or own cards) shuffle in: unplayable or harmful (Wound, Dazed, Burn, Slimed, Void...). Defect has a Status engine that turns them into value. (12 status cards)
- **Curse cards** Harmful unplayable cards from events, relic deals and Ascension (Ascender's Bane). Some punish while held. (18 curses)
- **Enchantments** Permanent card add-ons from events/relics (e.g. extra damage, Replay) that stay on that copy for the run. (23 enchantments in files)
- **Afflictions** Negative card tags some enemies put on your cards for the fight. (7 afflictions in files)
- **Co-op rules** Up to 4 players share fights; many cards target an ally (give Block/Strength/energy) or count allies' attacks. (29 co-op cards; some multiplayer-only)
- **Quest cards** Deck cards that pay off later in the run (hatch an egg at a campfire, open an event next act, a gold dig site). (4 quest cards)
- **Ancients** At the start of each act an Ancient (Neow, Orobas, Pael, Tezcatara, Nonupeipe, Tanx, Vakuu, Darv) offers a choice of strong boons (Ancient relics / cards). (102 Ancient-rarity relics; 10 Ancient cards)

## 6. Card keywords

- **Summon** Adds HP to Osty (raises him if dead). (Summon N = +N Osty HP)
- **Forge / Sovereign Blade** Forge N adds N damage to the Regent's Sovereign Blade card (created if missing); the Blade is the payoff attack. (Blade base hit 10; Forge 3-12 per card)
- **Soul** Cheap generated card that is fuel for Soul payoffs (draw/damage) and exhausts. (made by many Necrobinder cards)
- **Shiv** 0-cost small hit that exhausts; Shiv payoffs scale it (Accuracy, Phantom Blades). (base 4 dmg, 0 cost)
- **Exhaust** Card is removed for the rest of the fight after use (or when exhausted by an effect).
- **Ethereal** If still in hand at turn end, it exhausts.
- **Innate** Always in the opening hand.
- **Retain** Not discarded at turn end; stays in hand.
- **Unplayable** Cannot be played (curses, most statuses).
- **Sly** If discarded by a card effect, it plays itself for free.
- **Eternal** Cannot be removed from the deck (special curses / quest cards).
- **Replay** Card is played N extra times. (Replay N)
- **Lightning orb** Passive: 3 damage to a random foe each turn end. Evoke: 8 damage. (passive 3 / evoke 8 (+Focus))
- **Frost orb** Passive: 2 Block each turn end. Evoke: 5 Block. (passive 2 / evoke 5 (+Focus))
- **Dark orb** Passive: its stored damage grows by 6 each turn. Evoke: hits the weakest foe for the stored damage. (+6 per turn (+Focus))
- **Plasma orb** Passive: +1 energy at turn start. Evoke: +2 energy. (1 / 2 energy)
- **Glass orb** Passive: hits all foes, weakening each turn. Evoke: a larger burst (value 2 x stored). (starts 4, decays)

## 7. Statuses, buffs and debuffs

- **Strength** +1 damage per stack on every attack hit. Permanent for the fight unless marked temporary. (Counter, no decay)
- **Dexterity** +1 Block per stack on every Block card. (Counter, no decay)
- **Focus** +1 to every orb's passive and evoke value per stack. (Counter)
- **Vigor** Next attack deals +N extra, then it is spent. (spent on next attack)
- **Thorns** Attackers take N damage each time they hit you. (Counter)
- **Plating** Gain N Block at turn end; loses 1 stack when you take unblocked damage (decays 1/turn). (Counter, decays)
- **Intangible** All damage taken is capped at 1 per hit. (lasts N turns, -1 per turn)
- **Artifact** Blocks the next debuff applied (one stack per debuff). (Counter)
- **Buffer** Cancels the next time you would lose HP. (Counter)
- **Vulnerable** Takes 50% more attack damage. (x1.5, -1 stack per turn)
- **Weak** Deals 25% less attack damage. (x0.75, -1 stack per turn)
- **Frail** Gains 25% less Block from cards (mostly enemy-applied). (x0.75, -1 per turn)
- **Poison** Loses HP equal to stacks at its turn start, then stacks drop by 1; ignores Block. (Counter, -1 per tick)
- **Doom** Stacks up; when Doom >= remaining HP at turn end, the target dies outright. (Counter, no decay)
- **Strangle** Target loses N HP whenever a card is played this turn. (per-applier instance, ends at turn end)
- **Ritual** Gains Strength every turn. (used by 3 enemies)

## 8. The opponent

- **Intent: Attack** one hit, damage number shown
- **Intent: MultiAttack** N hits of X shown as XxN
- **Intent: Buff** enemy powers itself up (no number)
- **Intent: Debuff** puts a debuff on you
- **Intent: DebuffStrong** heavier debuff
- **Intent: Defend** enemy gains Block
- **Intent: Escape** enemy will flee
- **Intent: Heal** enemy heals
- **Intent: Hidden** move hidden from the player
- **Intent: Summon** calls more enemies
- **Intent: Sleep** asleep, does nothing
- **Intent: Stun** stunned, skips
- **Intent: StatusCard** shuffles status cards into your deck
- **Intent: CardDebuff** damages/afflicts your cards
- **Intent: DeathBlow** a huge finishing attack telegraphed in advance
- **Intent: Unknown** "?" - not known
- **Who you fight** 121 opponents in the files: Monster 72, event/summon 17, Elite 16, Boss 15, Monster/Elite 1.
- **How their moves repeat** fixed cycle / follow-ups (93 of 121 opponents)
- **How their moves repeat** single move (28 of 121 opponents)

## 9. How the deck grows and thins

- **Grows** +1 card per fight (optional), shop (5 class + 2 colorless cards, one at half price), events, Ancients at each act start, quest cards, tokens made in fight.
- **Thins** Shop removal 75 gold +25 each time, events, transforms; in fight Exhaust / Ethereal / Souls.
- **Upgrades** Campfire Smith (1 card instead of a 30% heal), events; reward cards come pre-upgraded more often each act (+25%/act).

## 10. Between fights: the run and what you unlock

- **run: Structure** 3 acts + final; each act = map of rooms ending in a boss. Act 1 is Overgrowth or (unlocked) Underdocks; Act 2 Hive; Act 3 Glory. (Act rooms: 15 / 14 / 13 (floors = rooms + boss); A10 Double Boss adds a 2nd boss at the end of act 3)
- **run: Act start: Ancient** Each act opens with an Ancient NPC: heals your missing HP and offers a choice of strong boons (Ancient relics/cards). (Act1 Neow; Act2 one of Orobas/Pael/Tezcatara; Act3 one of Nonupeipe/Tanx/Vakuu; Darv unlockable; full heal (80% at A2))
- **map: Room types** Monster, Elite, Unknown (?), Shop, Treasure, Rest (campfire), Boss, Ancient. (branching paths; player picks the route)
- **map: Elites per act** Count of elite rooms placed on the map. (5 base; x1.6 rounded (8) at A1 Swarming Elites)
- **map: Unknown (?) rooms per act** Gaussian count. (mean 12, sd 1, clamp 10-14)
- **map: Rest sites per act** Gaussian / ranged count per act. (Act1 ~7 (6-7), Act2 ~6 (6-7), Act3 5-6, Underdocks ~7)
- **map: Shops per act** Fixed small count (read: 3 in the counts constructor). (~3)
- **map: Weak encounters** First fights of an act draw from an easier pool. (Act1 3, Act2 2, Act3 2)
- **map: ? room roll** A ? room becomes a fight / shop / treasure with rising odds each time it did not; else an event. First 2 ? rooms of a brand-new profile are forced events. (monster 10%, treasure 2%, shop 3%, elite off; each miss raises the odds (hook))
- **map: Bosses** 3 bosses per act; one is drawn; discovery order fixed for new profiles. (Act1 Vantom / Ceremonial Beast / The Kin; Act2 The Insatiable / Knowledge Demon / Kaiser Crab; Act3 Queen / Test Subject / Aeonglass; Underdocks Waterfall Giant / Soul Fysh / Lagavulin Matriarch)
- **rewards: Card reward** After each fight pick 1 of 3 cards (or skip); some relics add choices or rerolls. (3 options)
- **rewards: Card rarity odds (fight)** Common / Uncommon / Rare in normal fights. A hidden offset starts at -5% and grows each time a common shows; resets on a rare (pity). (common 60%, uncommon 37%, rare 3% (A7: 61.5/37/1.49) + offset; offset +1% per common (A7 +0.5%), cap +40%)
- **rewards: Card rarity odds (elite)** Elite fights roll better. (common 50% (A7 54.9%), unc 40%, rare 10% (A7 5%))
- **rewards: Card rarity odds (boss)** Boss reward is all rares. (rare 100%)
- **rewards: Pre-upgraded reward cards** Chance a reward card is already upgraded rises per act. (+25% per act (A7: +12.5%))
- **rewards: Gold per fight** Random within range by room type. (monster 10-20, elite 35-45, boss 100; A3 Poverty multiplies down)
- **rewards: Potion drop** Chance to get a potion after a fight; pity-style. (starts 40%; -10% after a drop, +10% after none; elites +25% bonus)
- **rewards: Relic from elite / chest** Relic rarity roll for chests, elites and shop slots. (common 50%, uncommon 33%, rare 17%)
- **shop: Card prices** 5 class cards (one on sale at half price) + 2 colorless. (common 50, uncommon 75, rare 150 (random spread); colorless x1.15)
- **shop: Relic prices** 3 relics (2 rolled rarity + 1 shop relic). (common 175, uncommon 225, rare 275, shop 200; +/-15% spread)
- **shop: Potion prices** 3 potions. (common 50, uncommon 75, rare 100; +/-5%)
- **shop: Card removal** Remove one card per shop; price rises each use for the run. (75 +25 per use (A6 Inflation: 100 +50))
- **rest: Rest (heal)** Heal a share of max HP. (30% max HP)
- **rest: Smith** Upgrade 1 card. (1 card (relics can raise it))
- **rest: Relic-gated options** Extra campfire actions given by relics/quest cards: Lift (strength), Dig (relic), Cook, Clone, Kindle, Mend, Hatch (egg quest). (one choice per campfire)
- **deck (9 entries)** A list of 9, for example: Starting deck (Ironclad); Starting deck (Silent); Starting deck (Defect); Starting deck (Regent). The full list is in our research notes.
- **items: Relics** Passive run items: starter, common, uncommon, rare, shop, event, Ancient. Ancient relics are the big act-start boons. (302 classes: Starter 10, Common 30, Uncommon 40, Rare 50, Shop 30, Event 35, Ancient 102)
- **items: Potions** One-shot consumables held in belt slots; bought or dropped. (65 classes: Common 20, Uncommon 20, Rare 20, Event 3, Token 1)
- **items: Enchantments** Permanent per-card upgrades from events/relics. (23 in files)
- **characters: Unlock chain** Ironclad and Silent open; Regent after a Silent run, Necrobinder after a Regent run, Defect after a Necrobinder run (files: UnlocksAfterRunAs). (5 characters)
- **meta: Timeline (epochs)** Account-wide progress: finishing runs reveals epochs on a timeline; each unlocks a card, relic, potion, event, act, Ancient, or mode (custom/seeded, daily). (57 epochs; per character 7 (cards at 2/5/7, relic 3/6, potion 4))
- **meta: Card unlocks** Some class/colorless cards stay out of the reward pools until their epoch is revealed. (e.g. Dominate, Drum of Battle, Inferno for Ironclad)
- **meta: Badges / achievements** Run-end badges and Steam achievements. (29 badge classes)
- **difficulty (11 entries)** A list of 11, for example: Ascension ladder; A1 Swarming Elites; A2 Weary Traveler; A3 Poverty. The full list is in our research notes.
- **modes: Daily / custom / co-op** Daily seeded run, custom modifiers (17 modifier classes), seeded runs, up to 4-player co-op with shared fights. (17 modifiers)
