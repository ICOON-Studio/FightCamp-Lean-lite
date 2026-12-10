# Breachway - rulebook (our own words, from our research notes)


## About this page

- **Source** How Breachway is played, written in our own words from our research notes (the game's installed files were read; names and numbers are facts). Read from the installed files only (card scripts, part tables, the English text table, ship data); no play, no runtime hooks. Card names and numbers are facts; every effect in the CSVs is our own shorthand (machine-shortened, numbers filled in). Files: cards.csv (1,713 rows = 2,172 card definitions, 459 "+" copies merged into their base row), mechanics.csv (59), synergies.csv (20), progression.csv (124), enemies.csv (228 enemy ships).

## 1. The game in five lines

- **Step 1** Your ship's PARTS (weapons, shield, hacking console, resource bay...) each bring a few cards; the deck is the sum of the parts.
- **Step 2** Each turn you re-point reactor power over three incomes (Energy, Mass, Ordnance); moving power makes Heat.
- **Step 3** Hand = 1 + 1 per crew member. You play cards; every played OR discarded card rests 0-8 turns (mean 5.3) and never reshuffles.
- **Step 4** Each enemy part shows the one card it is charging, with pips; you shield, break, disable or hack that part before it fires.
- **Step 5** After a fight you draft ONE card into a part with a free slot (or take credits); at stations you buy, merge, upgrade parts.

## 2. What a turn asks of you

- **Tempo is per card, visible** A 6-turn card played now is gone for 6 turns; the question is never "is it good?" but "is THIS the turn?" Discarding costs the full rest too, so even cycling a dead card is a choice.
- **Three wallets + heat** Before any card you decide where power goes; extra power now = heat = hull loss later.
- **The enemy's next card has a target** A precise rail/laser hit on the charging part breaks it (charge lost, 3 turns down); ion or a hack only delays it. Shield decay (halves each turn) makes shielding EARLY a waste: shield the turn before it fires.

## 3. What you see and what is hidden

- **Shown** Every enemy part's current card, its pips and the "fires next turn" border; missiles in flight with countdowns; your cooldown pile with turns left; which cards come off next turn; enemy heat, shields, shred, ionize.
- **Hidden** The enemy's NEXT card after the one shown, and your draw order (weighted toward cards that waited longest). So: one step of the future is open, the second step is not - close to our ? strip, but per part and with a clock.

## 4. Resources

- **Energy** Pays for cards (mostly lasers, ion, hacks). Gains 1 a turn per reactor point put on it; unspent carries over (store cap = 3 x its production cap; production cap raised with credits up to 3 times per resource)
- **Mass** Pays for cards (mostly supports, shields, engineering). Same income rule as Energy (as Energy)
- **Ordnance** Pays for cards (mostly weapons: flak, missiles, rails). Same income rule (as Energy)
- **Reactor power** Points you hand out each turn to Energy / Mass / Ordnance income. Moving a point onto a resource makes 1 Heat; taking it off is free (ships start ~15 max power cap; reactor upgrade 100 credits +50 each (Firebrand +65); can't add power while Overheated)
- **Heat** Your heat bar. Rises from moving reactor power, heat-cost cards and enemy ignite; drops by Dissipation at turn end (above Tolerance = Overheat: 1 hull dmg per point at turn start and no adding power)
- **Hull** Ship health; 0 = fight lost. Carried between fights; repaired at stations / by crew / events (ships 50-65 at start; Reinforced Hull perk +10)
- **Part durability (equipment)** Every part (yours and theirs) has durability. At 0 it is destroyed: stops acting, LOSES the charge on its current card, repairs itself after 3 of its owner's turns (enemy parts 12-18 durability; player parts 2 (as cargo integrity))
- **Command points** Pay for crew abilities in combat; NOT refilled per fight; regained by Morale on each map node (max 3 per crew; abilities cost 1-8 CP, cooldown 2-8)
- **Morale** How many command points come back per map node (ships start at 2; events move it)
- **Fuel** Spent on side paths of the map (1 a node); main path free (start 3, +2 per new sector)
- **Credits** Run money: buy parts, upgrades, repairs, fuel, card removal; skip a draft for credits (part prices 60-600; upgrades 50-450)
- **Faction standing** 0-6 pips with Solarii, Starkin, Free-Roamers, Deadweights; sets docking, hostility, ally help (ship sets the start values)

## 5. Rules of play

- **Heat tolerance / dissipation** Two ship stats: how much heat is safe, and how much leaves each turn end (raised by Radiators, Heatsink (+2 tolerance), Increased Conduction (+2 dissipation))
- **Shielded / unshielded** A test many cards check: do you (or the foe) have any shield points right now
- **Cooldown (rest)** THE core rule. A played or discarded card goes to the cooldown pile for its own number of turns, then back into the draw pile. No reshuffle ever (live player cards: 0-8 turns, mean 5.3, median 6; ticks down 1 at each of your turn starts)
- **Unmanned penalty** Cards from a part with no crew member sitting at it rest 2 turns longer (+2 cooldown; aux mounts are always unmanned)
- **Hand slots** Hand size = 1 + 1 per crew member. You refill empty slots from the draw pile at turn start; unplayed cards stay (cards that waited longest in the draw pile are likelier to be drawn; empty slots stay empty if the draw pile is dry)
- **Discard (reshuffle pip)** Throw a card from hand at no cost; it still takes its full cooldown. A way to cycle a dead card (unlimited in the current build (ship data says 99; older test ships 3))
- **Draw pile empty** If nothing is off cooldown, empty slots stay empty: tempo is capped by cooldowns, not by deck size
- **Precision** Aim type of precise lasers and railguns: drop the card on an enemy part; hull damage also comes off that part's durability 1 for 1
- **Area** Aim type of flak, missiles, beams, ion, point defence: hits the ship; every 1.5 hull dmg chips 1 durability off a random part
- **Missiles in flight** Missile attacks are delayed: launched now, hit after 1+ turns. Both sides see incoming missiles with a countdown; shields or point defence answer them (Torpedo 12 dmg in 2 turns)
- **Enemy intent (charge pips)** Each enemy part shows the ONE card it is charging, with pips. +1 charge per enemy turn; white border = fires next turn. Break the part and the charge is lost (enemy card charge = its cooldown field (1-8))
- **Damage order** Card damage + flat bonuses (incl. brittle, suppression) floored at 0, then all % summed and applied once, round down (two +50% = +100%)
- **Crew / role slots** A crew member sits at one hardpoint (Helmsman / Tactical Officer / Gunner); the role picks which of their abilities is live. Each crew: +1 hand slot, +3 max command points (26 crew in files; 3 abilities levels)
- **Subsystems** Passive mods slotted into a part (up to 3 slots), active all fight (91 subsystem effects in files)
- **Doctrines** Run-long passives in the files (Glass Cannon, Momentum, Force Multiplier...) (36 in files)
- **Faults** Junk cards (Malfunction, Stall, Short-circuit, Cascade Fault) that clog a deck

## 6. Card keywords

- **Deplete** Card leaves the fight once played (one shot) (86 of 425 live player cards)
- **Expel / Void** Leaves the fight when discarded (Expel) or when played or discarded (Void)
- **Exhaustive** Playing it locks the rest of your hand this turn
- **Upgrade (lasting)** Effect stays all fight (a power-like card)
- **Ongoing** Effect lasts only while its part works: off while disabled, ended if broken
- **Upkeep** A per-turn condition (e.g. play a support); miss it and the effect ends and the card goes to cooldown
- **Overload** Needs X active production; then switches X production off until after next turn's income
- **Equipment damage (+X)** Extra durability damage on a precise hit, apart from the hull hit; usually lands only if shields are down
- **Ignite** If the attack reaches hull, adds that much Heat to the target
- **Ion damage** Hits shields only; what would pass to hull becomes Ionize instead
- **Hack** If the target has 0 Security, the hack effect lands; otherwise it only strips 1 Security
- **Bypass** A hack that ignores security

## 7. Statuses, buffs and debuffs

- **Overheated** Heat above tolerance. Hurts your hull each turn start and blocks new reactor power; many cards pay off when YOU or the FOE are overheated (1 hull per overheat point per turn)
- **Temp hull** Extra hull taken first, gone after the fight
- **Shield points** Absorb damage 1 for 1 before hull (halve at each of your turn starts (round down, lose at least 1) unless you spend 1 Shield Duration)
- **Shield duration** A counter that stops your shields from halving: spend 1 per turn start instead (losing all shields also wipes duration)
- **Shield power** Flat bonus/penalty to shield points given by shield cards (+1 per Defense Lattice; -3 at fight start with Glass Cannon)
- **Mark** Marked part takes +2 durability damage from precise hits this turn; does not stack (+2)
- **Shred** Attacks that reach hull add shred counters; every 10 counters = 1 Brittle (10 shred -> 1 brittle)
- **Brittle** +1 damage taken per stack from area attacks while unshielded (per stack +1)
- **Coolant loss** -1 dissipation per stack; 1 stack falls off each owner turn start
- **Ionize** Every 6 on the foe disables 1 random part (aux too) for 1 turn; on you, every 6 cuts 1 random income by 1 for 2 turns. Clears at turn end (threshold 6 (player-side tiers at 12/18/24/30 in the effect file))
- **Disabled** Part shut down by hack or ionize: cannot act until it wears off (keeps its charge)
- **Security** Blocks hacks one at a time (crew Hacker: start 3 fights with 2)
- **Suppression** -1 damage per stack on the owner's attacks; all stacks drop at the end of the owner's turn (enough suppression cancels an attack fully)
- **Blind** Owner deals -50% damage; 1 stack drops per attack played (-50%)
- **Weapon / tactical / shield disruption** That card type is unplayable while it lasts; 1 stack drops each turn end
- **Plating** Reduces the named enemy damage while unshielded; each hull damage point removes 1
- **Obscured / Sealed / Hardened** Enemy part states: obscured = only rails and hacks can target it; sealed = only hacks (opens just before firing); hardened = immune to disable
- **Provisional slot** +1 hand slot until you play a card
- **Empowered** Enemy part state: its next card is stronger

## 8. The opponent

- **Who you fight** 228 opponents in the files: regular 173, elite 33, boss 19, special 3.
- **How they show what is coming** Each part shows the one card it is charging with pips (+1 per enemy turn; white border = fires next turn); missiles show in flight with a countdown; break or disable the part to erase or delay the card (228 of 228 opponents)

## 9. How the deck grows and thins

- **Grows** Only by one pick per fight, and only into parts with a free slot (2/4/6/8 slots a part, max 8): the slot count is the deck cap, bought with credits. Libraries open stronger bands at part tier 3 and 5; rares after N draft wins (pick odds 25% rare, 7% legendary; x2 with a level-2/3 crew member at that part).
- **Thins** By station removal, Deplete (86 of 425 live cards are one-shot), and by swapping a whole part (Transform keeps the cards; Merge adds slots / Mk.II library). Junk enters as Faults (Malfunction).

## 10. Between fights: the run and what you unlock

- **run: Run shape** Travel a node map sector by sector; each sector ends at a station and a boss/elite gate; early access has 2-3 sectors (sector-end stations; escalation 9 moves them 1-2 nodes earlier)
- **run: Map paths** Main paths (blue) are free and only lead forward; side paths go both ways and cost 1 fuel a node (fuel start 3, +2 per new sector)
- **run: Node kinds** Combat, narrative events (faction-flavoured), stations (dock/shop/repair), conflict zones (faction standing changes event odds)
- **run: Enemy strength by sector** Stronger enemies appear 5 nodes into each sector (escalation 4: from the start) (5 nodes)
- **reward: After a fight: draft** Pick ADD A CARD: each part with a free card slot offers cards from its own library; take ONE card in total, or skip for credits (1 card per draft; rare pick rate 0.25, legendary 0.07 (most tables); some tables 0.2-0.5 / 0.09-0.25)
- **reward: Rarity gating** Rares / legendaries unlock in a library after N draft wins (RareUnlockCount 0-4, LegendaryUnlockCount 2-5) (typical 0-3 rares, 3 legendaries)
- **reward: Crew level boosts** A crew member of level 2/3 at that part multiplies rare odds (x2 at level 2 and 3 (some tables x1 or x0))
- **reward: Salvage** Click salvaged parts from beaten ships into cargo (cargo 10-16 slots by ship)
- **reward: Credits** From fights (less at escalation 1), skipping drafts, events, selling parts (50% value) (sell ratio 0.5)
- **deck: Deck = sum of parts** Every installed part adds its cards; the deck is built by choosing PARTS and filling their card slots (card slots per part 2/4/6/8 (max 8); parts hold 1-2 starting cards and are filled by drafts)
- **deck: Card pool size** Live player cards (starter or draftable): 445 base rows incl. +copies; 1,258 player rows in all incl. passives, crew abilities, tokens and cut cards (2,172 card definitions in files)
- **deck: Library tiers (bands)** A part library offers band 1 cards from the start; band 2 opens at tier 3, band 3 at tier 5 (tier +1 per 2 card slots bought, +1 per subsystem slot, +2 for Mk.II library)
- **deck: Card upgrade (+)** On a part with a Mk.II library, a card can be upgraded to its + version at a station for credits (459 + copies linked in cards.csv)
- **deck: Card removal** Stations sell removing a card from a part (price not in the files read)
- **deck: Combine parts** Transform (20 credits: new type, keep cards/slots/subsystems) or Merge (same type: add slots, subsystem slot or Mk.II library) using a spare part; both can move 1 card across (Transform 20)
- **parts: Part prices** Store price per part (60 / 100 / 120 / 150 / 200 / 260 / 340 / 450 / 600 (most 100-260))
- **parts: Part upgrade prices** Per upgrade step (50-450 (most 80-260))
- **parts: Subsystems** Passive mods in part slots, up to 3 per part; rewards, shops, events; move free while docked, sell at half (91 subsystem effects)
- **parts: Hardpoints** Weapon Mount, Utility Bay, Launch Bay, Ext. Attachment, Aux mount; aux and some attachments take no crew (9 hardpoint types in files)
- **parts: Distinct part names** Player parts by display name (108 names, 1,892 variants (tiers, Mk, ship versions))
- **ship: Reactor upgrade** +1 reactor power per buy, costlier each time (100 credits, +50 each (Firebrand +65))
- **ship: Production capacity upgrade** +1 cap on one resource; up to 3 per resource (100 credits, +50 each)
- **ship: Max reactor power / gen cap** Ceilings (15 power; 8 per resource)
- **ship (playable): Avalanche** Start: Missile Rack Avalanche 5p 6cs 2ss Mk1 Avalanche + Shield Charged 5p 4cs 1ss Mk1; quirk Avalanche_MissileFabricator (hull 65; income E1 M2 O2 (caps 2/3/3); morale 2; CP 2; cargo 16; factions {"Deadweights":2,"FreeRoamers":4,"Numen":0,"Starkin":2,"Solarii":5,"Union":0})
- **ship (playable): Arbalest** Start: Laser Pulse 4p 6cs 1ss Mk1 Arbalest + Shield Barrier 4p 6cs 1ss Mk1 Arbalest + Aux Autocannon 3p 4cs 1ss Mk1; quirk Arbalest_Hotreload (hull 50; income E2 M1 O2 (caps 3/2/4); morale 2; CP 2; cargo 10; factions {"Deadweights":3,"FreeRoamers":6,"Numen":0,"Starkin":4,"Solarii":2,"Union":0})
- **ship (playable): Firebrand** Start: Flak Pyroclast 5p 6cs 1ss Mk1 firebrand + Shield Cerberus 5p 4cs 1ss Mk1 + Radiators 3p 4cs 1ss Mk1 Firebr; quirk Friebrand_RadiantCore (hull 50; income E1 M1 O3 (caps 2/3/4); morale 2; CP 2; cargo 12; factions {"Deadweights":4,"FreeRoamers":4,"Numen":0,"Starkin":2,"Solarii":2,"Union":0})
- **ship (playable): Marauder** Start: Flak Quad 4p 6cs 1ss Mk1 Marauder + Shield Burst 4p 4cs 1ss Mk1 Marauder; quirk Marauder_Relentless (hull 60; income E1 M2 O2 (caps 2/3/4); morale 2; CP 2; cargo 10; factions {"Deadweights":6,"FreeRoamers":4,"Numen":0,"Starkin":2,"Solarii":2,"Union":0})
- **ship (playable): Lancer** Start: Rail Railgun 5p 6cs 1ss Mk1 Lancer + Hacking Suppressor 3p 4cs 1ss Mk1 b + Radiators 3p 4cs 1ss Mk1 b; quirk Lancer_Overflow (hull 55; income E3 M1 O1 (caps 4/2/3); morale 2; CP 2; cargo 10; factions {"Deadweights":2,"FreeRoamers":3,"Numen":0,"Starkin":5,"Solarii":3,"Union":0})
- **difficulty (escalation) (10 entries)** A list of 10, for example: Escalation 2; Escalation 7; Escalation 8; Escalation 3. The full list is in our research notes.
- **meta perk: Perk StorageRacks** unlock goal: Sell N items. (N/N)
- **meta perk: Perk MassProduction (2 entries)** Start out with +1 capacity.
- **meta perk: Perk LockAndLoad** Receive a compatible subsystem as a combat reward after defeating the third enemy.
- **meta perk: Perk +2Fuel** Start out with +2 fuel.
- **meta perk: Perk Savings** Start out with + 60.
- **meta perk: Perk +1Reactor** Start out with +1 Reactor power.
- **meta perk: Perk Overstock** +1 Subsystems on sale in shops
- **meta perk: Perk +Hull** Start out with +10 max Hull.
- **ship quirk: Friebrand RadiantCore** Gain resources equal to your regular income when dissipating heat points equaling your reactor power + 2. Reactor upgrade cost is increased from 50 to 65 per level.
- **ship quirk: Arbalest Hotreload (2 entries)** Every 8th attack costs 0.
- **ship quirk: Marauder Relentless** On the 10th attack played, return an attack from cooldown to your hand
- **ship quirk: Avalanche MissileFabricator** Starts with a Fabricate Missile subsystem to replenish depleted Missile cards.
- **ship quirk: Lancer Overflow** Add 1 Battery Surge to your hand for every 10 spent.
- **meta unlock: Quirk Perk Unlock perk Slot 1 (2 entries)** Extra perk slot unlocked
- **meta unlock: AchievementChecker (2 entries)** Have the ability to see an equipment's drafting library.
- **equipment unlock (30 entries)** A list of 30, for example: PulseShield; QuadFlak; Smelter; WeaponsBay. The full list is in our research notes.
- **starting gear unlock (28 entries)** A list of 18, for example: IndustrialLaser; Arbalest Secondary BasicLaser; PulseLaser; ShieldingBay. The full list is in our research notes.
- **ship unlock: Firebrand** Unlock the Firebrand Ship
- **ship unlock: Lancer** Unlock the Lancer ship
- **ship unlock: Marauder** Unlock the Marauder ship
- **ship unlock: Avalanche** Unlock the Avalanche ship
- **meta: Perk slots** Extra perk slots unlock over time; perks are chosen before a run (2 slot unlocks in files)
- **meta: Drafting library view** A meta unlock lets you see each part's library before drafting
- **crew: Crew members** 26 crew assets; each has 3 ability levels gained by XP, one active per role (Helmsman / Tactical Officer / Gunner) (+1 hand slot and +3 max CP each)
- **crew: Station activities** Crew traits unlock station activities: Combat Training (+50% first-turn attacks), Combat Logistics (+1 card slot next fight), Engineer (+1 draft option for 3 fights), Unwind (+2 morale 3 nodes), Mechanic (repair up to 15), Hacker (2 security 3 fights), Negotiator (allied help 3 nodes), Scavenger (+1 salvage) (numbers as listed)
- **faction: Faction standing** 0-6 pips each; Hated 0-1 attacked by station security, Disliked 2-3 refused docking, Neutral 4-5, Allied 6 support ships + repairs (ship sets starting pips)
