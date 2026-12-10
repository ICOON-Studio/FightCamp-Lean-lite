# Lonestar - rulebook (our own words, from our research notes)


## About this page

- **Source** How Lonestar is played, written in our own words from our research notes (the game's installed files were read; names and numbers are facts). Read from the installed game (E:/SteamLibrary/steamapps/common/LONESTAR, Unity 2021.3 Mono). The game keeps its design in plain tables inside resources.assets (ShipUnit, Treasure, KeyWord, Ship, Pilot, Talent, EnemyShip, BossFight, Reward, EventGroup, EncounterEvents, BattleEvent, BattleChoiceOption) with English text maps in sharedassets0.assets; ship layouts and the enemies' scripted turns sit in ScriptableObjects (read with UnityPy + the field layout generated from the game's own Assembly-CSharp.dll). Nothing was run, played or hooked. Names and numbers are facts; every effect is rewritten in our own short notation (fed = energy put in a slot, STR = strength, PWR = Power, en = energy, W/B/O = white/blue/orange, OC = Overclock). Decoded copies stayed in E:/tmp/deckref1/lonestar and were deleted at the end. Files: cards.csv (472 parts = 85 per ship x 3 ships + 1 shared legend + 17 switched off in this build, 43 special/event parts, 156 enemy parts), mechanics.csv (47), synergies.csv (27 incl. 5 bridges), progression.csv (450: run, map, shop, ships, 46 pilots, talents, 230 treasures, battle events, 9 difficulties, meta), enemies.csv (109 ships with their scripted strength by turn), combos.csv (23 trigger chains), synergy_graph.csv (1,147 "feeds" links, built from every part and treasure text).

## 1. The game in five lines

- **Step 1** Your ship is a 3x3 grid of PARTS (the cards). Each turn you get 3 ENERGY (4 on turn 1), each a point 1-9 and a colour W/B/O.
- **Step 2** You feed energy into the slots of parts (a slot takes its colour or better). Attack parts turn points into strength in their row.
- **Step 3** The enemy's three rows already show their strength; when you end the turn each row clashes: loser takes the difference as damage.
- **Step 4** Every row you win takes 1 enemy Durability; at 0 the enemy skips its next turn. Parts fire triggers as you feed them.
- **Step 5** Between fights: pick rewards (a part, a treasure, coins, weight +1), plan vacation stops, shop, re-arrange the grid.

## 2. What a turn asks of you

- **Where each energy goes** One 9 is a single choice among ~9 parts x slots x the colour rule; a low point is junk for strength but full value for "count" triggers (Tripower, Fully Loaded, copies). The same energy has a different worth in every slot.
- **Three rows, seen in advance** You know the enemy strength per row, so you choose which rows to win, which to concede by a little (damage = difference), and whether to spend fuel to slide your ship and dodge the big row.
- **Order matters** Power pays only on the first feed of a turn; Overclock needs one big feed, Sum needs an exact total; makers return energy that must be fed in the same turn or held (hand cap 10).
- **Clicks are free actions** (Activate / Use) beside the energy budget, and they are triggers for other parts.

## 3. What you see and what is hidden

- **Shown** The enemy's whole grid, its planned strength per row this turn (yours - outcome - theirs), countdown timers, "Ready to load" marks, a "Gathering Strength" warning for a big next turn, the upgrade preview of every part.
- **Hidden** Only your future draws (the two bags) and the enemy's later turns (they are fixed scripts per part, learnable - see enemies.csv). Lonestar is a puzzle with open information: the skill is optimisation, not reading. That is the opposite of our ? strip.

## 4. Resources

- **Energy** A token with a point value and a colour. You feed it into a slot of a part on your ship; it is your only action currency. (points 1-9; colours White < Blue < Orange; 3 made a turn, +1 on turn 1; hand holds 10; unused energy stays for next turn)
- **Point pool / colour pool** Each energy is drawn from two bags: one of point tiles, one of colour tiles. Used tiles rest in a cooldown pile and come back when the bag runs dry. This is the deck. (start colour bag 3 White / 2 Blue / 1 Orange (Ship table); point bag 5 entries (read as points 1-5, inferred); rewards and events add or remove tiles)
- **Strength** What an attack part adds to its row this turn: the points fed plus bonuses. (cleared after the clash; Double Strength x2 (does not stack))
- **Durability** Enemy ships only: every row you win takes 1 off; at 0 the enemy skips its next turn (paralysed), then it refills. (minions 4-6, elites/bosses 6-8; refill to full after paralysis)
- **HP** Ship hull. Carries over between fights; repairs come from events, Call for Support and boss rewards. (Shielder 26, Spacewalker 28, Spectra 28 (test ships 35-500); difficulty 2 starts you damaged)
- **Shield** Shielder only: absorbs damage first and fills back up after every fight. (4 at start; treasures +2/+3 max; parts react to every change)
- **Swap** Spacewalker only: move a part to another square mid-fight; refills after every fight. (3 per fight; Swap Machine +2, Swapping Module +2)
- **Paint** Spectra only: mix an extra colour into an energy in hand (it then counts as both). (1 Orange, 1 Blue, 1 White per fight)
- **Fuel / move** Spend 1 fuel to slide your whole ship up or down one row against the enemy, once a turn: dodges a strong enemy row. (3 fuel; partly restored after fights; +1 per normal/elite reward)
- **Weight** Equip budget: the sum of the weights of equipped parts must fit the ship limit. This is the deck-size cap. (parts weigh 0-4 (most 1); +1 limit after elites; Weight mods +/-1)
- **Star Coins** Run money for shops. (3 / 4 / 5 a normal fight by galaxy; boss 5-7; events and treasures)
- **Vacation Days** Map currency between bounties: each planet event costs days. (2-7 days a stop; events cost 0-4 days)
- **Call for Support** One-use services you trigger any time (shop, repair, upgrade, special shops). (start with Shop + Repair; talents and treasures add more)

## 5. Rules of play

- **Slot colour grade** A slot only takes energy of its colour or better: Orange fits all, Blue fits Blue/White, White only White. (O>B>W; a part has 0-6 slots; mods remove the highest/lowest slot or clear all)
- **Clash (Showdown)** After you end the turn each of the three rows compares your strength with the enemy row; the loser takes the difference as damage. (damage = |your row - their row|; 3 rows a turn; win a row = -1 enemy Durability)
- **Directional reach** Adjacent / front / behind / upper / lower reach exactly one square; centre = middle square; same lane = row; same column. (range 1; Phantom and Maze ignore position; Repeater redirects)
- **Gathering Strength** Telegraph icon: the enemy will hit hard next turn. (1 turn warning)
- **Enemy strength preview** At the start of your turn you see each enemy row strength and the outcome per row; you answer after seeing it. (3 numbers per row: yours - result - theirs)
- **Temporary retreat** Undo a fight back to its start if it goes badly. (-)
- **Upgrade** A part has a + version (Bronze Core has 5 tiers); upgrades change slots and numbers. (472 parts, 378 have a + row)
- **Mods (slot refit)** Shop mods change a part: remove highest / lowest slot, weight +1 / -1, clear all slots, or +Power. (see Common text UnitData/SlotRefit_*)

## 6. Card keywords

- **Win / Lose / Draw** Row result of the clash; many parts and treasures fire on it. (win: your row higher; lose: lower; draw: equal)
- **Overclock** Fires when ONE fed energy is at or above the threshold (sums do not count). (thresholds 3-9 in data; Mechanical Valve -1)
- **Tripower** Fires on every 3rd energy fed to the part; progress is kept between turns. (every 3 feeds)
- **Charge** Fires when the total points fed reach a threshold; then resets (overflow lost unless a treasure keeps it). (thresholds 5-18)
- **Fully Loaded** Fires when every slot of the part is filled. (part slot count 1-6)
- **Tricolor** Fires once the part has been fed one Orange, one Blue and one White energy (kept across turns). (3 colours)
- **Sum** Fires when the points fed this turn hit EXACTLY the threshold; overshoot resets; not kept between turns. (thresholds 1-9; Error:1 treasure allows +/-1)
- **Activate** Click the part to fire it, then it cools down for N turns. All start on cooldown. (cooldowns 1-6 turns)
- **Use** Click to spend one of its limited uses; max one use a turn. (1-6 uses per fight; Combo Module +1 a turn)
- **Countdown** Fires when a turn counter reaches 0, then repeats. (2-6 turn timers (enemy self-destruct 6))
- **Destroy** Removes a part for the rest of the fight (it comes back next fight). (-)
- **Chain** Energy fed to one Chain part is fed to every other Chain part too. (all Chain parts)
- **Permission** Marks an ENEMY part you may feed with your own energy (often to hurt them). (-)
- **Ready to Load** Telegraph: the enemy part will be fed next turn. (1 turn warning)
- **Secret Treasure** Battle-event mark on a part: win its row to keep it and gain a random treasure. (lost on a lost clash)
- **Unit Test** Battle-event mark: feed the part 3 times to keep it after the fight. (3 feeds)
- **Timepod** Battle-event mark: after the fight +1 weight limit if its row was never lost. (+1 weight)

## 7. Statuses, buffs and debuffs

- **Power** A lasting bonus on an attack part: the first energy fed to it each turn adds its Power as extra strength. Kept for the whole fight. (pays once per turn; stacks without cap; negative Power reduces strength)
- **Double Strength** The part counts twice its strength this turn; never stacks. (x2)
- **Hibernate** Part cannot be fed, has no strength and cannot fire. (usually 1 turn; Circuit Breaker 3)
- **Jam** The highest-colour free slot cannot take energy from hand (other feeds still work). Spectra builds on it. (targets the highest slot first)
- **Suppression** The next energy fed this turn is wasted. (1 feed)
- **Burn** Taking 1 damage each time the part is fed. (1 damage per feed)
- **Mist** A fixed board square: parts under it cannot be fed from hand or picked. Moving the ship moves parts in and out. (enemy boss gimmick)
- **Corruption** The part takes 1 damage at the start of each turn. (1 a turn)
- **Taunt** Energy from hand must go into the taunted part first. (until fed once)

## 8. The opponent

- **Who you fight** 109 opponents in the files: minion 36, elite 29, boss 24, boss-fight mode (5 levels) 20.
- **How they show what is coming** rows show their strength before you act (yours-result-theirs); Countdown timers and Ready to Load mark next turn; Gathering Strength icon warns of a big turn (89 of 109 opponents)
- **How they show what is coming** as above + forced Choice cards (boss gimmicks) (20 of 109 opponents)
- **How their moves repeat** fixed scripted loads per part, cycled (82 of 109 opponents)
- **How their moves repeat** boss gimmick + scripted loads (20 of 109 opponents)
- **How their moves repeat** effect-driven (7 of 109 opponents)

## 9. How the deck grows and thins

- **Two decks** (1) the PART grid - limited by the ship's weight limit (most parts weigh 1, +1 after elites), parts you do not equip wait in a backpack, so "removal" is free unequipping; true trades come from Waste Conversion; (2) the ENERGY bags - start 3W/2B/1O colours and a 5-entry point bag (read as points 1-5); events add or remove tiles, enemies add bad 1-point / white tiles.
- **Upgrades** (+ versions, 378 of 472 parts) change slot shapes and numbers. 230 treasures, 46 pilots (1 fixed talent + 2 random), 9 difficulty levels and an account level (to 70) that unlocks parts, pilots and ships.

## 10. Between fights: the run and what you unlock

- **run: Career shape** A run is three galaxies (1-, 2-, 3-star hunter). In each you hunt 4 wanted ships: 2 minions, an elite, then a boss. Beating the last boss = Legendary Hunter. (3 galaxies x 4 fights = 12 fights)
- **run: Reward (14 entries)** Prize after this fight. (from coins 3; pick-1-unit TRUE; treasure pick FALSE; weight +1 FALSE; fuel +1; full repair FALSE; legend FALSE to coins 7; pick-1-unit TRUE; treasure pick TRUE; weight +1 FALSE; fuel +0; full repair TRUE; legend FALSE)
- **map: Vacation before (12 entries)** Between fights you get vacation days and pick planets; each planet shows its event type and day cost. (from days 2; planet day-cost sets 2/2/2 (w20) to days 7; planet day-cost sets 2/2/3/3/4/4 (w10) | 3/3/3/4/4/4 (w10))
- **map: Encounter events** Planet events with 1-3 choices each (shops, upgrades, trades, gambles, race-only options, unit and treasure offers). (155 events defined, 1302 option rows; day costs 0-4)
- **map: Service (6 entries)** Call-for-Support / planet service.
- **shop: Shop** Units, treasures and mods for Star Coins. Variants: Premium (rarer), HP shop (pay with hull), Free, Clearance, Slot-refit mods, Another-Dimension shop (other ships units), X shop (copies of your own). (prices are set in code (not in the tables); difficulty 4 raises them; talent Floating Price 25-150 percent)
- **deck: Weight limit** Your deck size: equipped parts must fit the ship weight limit; extra parts wait in the backpack. (most parts weigh 1; some 0, 2, 3, 4; +1 after elites; mods +/-1)
- **deck: Removal** Unequip freely between fights (backpack). True removal: Waste Conversion (remove 1, then choose 1 of 2 of the same rarity), Destruction-type parts only inside a fight.
- **deck: Upgrade** Upgrade Service event, Upgrade talent (all parts start upgraded), Upgrade Device (upgrades neighbours for the fight). (378 of 472 parts have a + row; Bronze->Diamond Core 5 tiers)
- **deck: Energy pool growth** Rewards and events add point tiles and colour tiles to the bags; enemies can add bad tiles (1-point / White). (start colours 3W/2B/1O)
- **content: Parts (13 entries)** Count of parts in this pool. (from 36 to 11)
- **ship: Shielder** Feature: Starts with 4 Shield that can absorb dmg during battles (HP 26; skill SH_Shield 4; fuel 3; unlock level 0; colour weights W/B/O 3/2/1)
- **ship: Spacewalker** Feature: Starts with 3 Swap, allowing you to swap part positions during battles (HP 28; skill SH_Exchange 3; fuel 3; unlock level 5; colour weights W/B/O 3/2/1)
- **ship: Spectra** Feature: Starts with 1 O, B, and W Paint each, allowing you to mix additional colors into en during battles (HP 28; skill SH_Paint 1/1/1; fuel 3; unlock level 10; colour weights W/B/O 3/2/1)
- **pilot (59 entries)** A list of 59, for example: Instructor Zero; Repair Master Dongdong; Meditator Grey; Traveler Talira. The full list is in our research notes.
- **talent (53 entries)** A list of 53, for example: Extra Star Coins; Extra Armor; Association Supply; Extra Shop. The full list is in our research notes.
- **treasure (232 entries)** A list of 226, for example: Energy Droplet; Ball Lightning; Energy Transfer Connector; Echo Antenna. The full list is in our research notes.
- **battle event (36 entries)** A list of 36, for example: Secret Treasure; Electromagnetic Field; Wingman; Rich Spectator. The full list is in our research notes.
- **difficulty (9 entries)** A list of 9, for example: Difficulty 1; Difficulty 2; Difficulty 3; Difficulty 4. The full list is in our research notes.
- **meta: Association Level** Account XP from runs; unlocks parts, treasures, pilots, talents, ships, events. (parts unlock up to lvl 5, pilots up to lvl 70; Spacewalker lvl 5, Spectra lvl 10)
- **meta: Pilot rerolls** Pick 1 of 3 random pilots each run; rerolls are earned. (+3 per elite beaten, +3 per finished run, +1 per new difficulty cleared; one designated pilot can be forced)
- **meta: Talents per run** Each pilot has 1 inherent talent and 2 random talent slots; talent picks also appear as rewards. (talent result slots W1:1 W2:3 B1:8 B2:10 P1:16 (Ship table))
- **meta: Achievements** Steam-style goals. (46)
- **meta: Laser skins** Cosmetic shot colours unlocked by level. (31)
- **meta: Custom mode / seeds** Custom rules (enemy count, shop price, one-HP start, no random talents) and seeded runs; both switch off achievements and unlocks.
