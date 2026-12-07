# Lonestar - breakdown for Puncher's Chance (DECKREF1, worker E)

Read from the installed game (E:/SteamLibrary/steamapps/common/LONESTAR, Unity 2021.3 Mono). The game keeps its design in
plain tables inside `resources.assets` (ShipUnit, Treasure, KeyWord, Ship, Pilot, Talent, EnemyShip, BossFight, Reward,
EventGroup, EncounterEvents, BattleEvent, BattleChoiceOption) with English text maps in `sharedassets0.assets`; ship layouts and
the enemies' scripted turns sit in ScriptableObjects (read with UnityPy + the field layout generated from the game's own
Assembly-CSharp.dll). Nothing was run, played or hooked. Names and numbers are facts; every effect is rewritten in our own short
notation (fed = energy put in a slot, STR = strength, PWR = Power, en = energy, W/B/O = white/blue/orange, OC = Overclock).
Decoded copies stayed in E:/tmp/deckref1/lonestar and were deleted at the end.

Files: `cards.csv` (472 parts = 85 per ship x 3 ships + 1 shared legend + 17 switched off in this build, 43 special/event parts,
156 enemy parts), `mechanics.csv` (47), `synergies.csv` (27 incl. 5 bridges), `progression.csv` (450: run, map, shop, ships, 46 pilots,
talents, 230 treasures, battle events, 9 difficulties, meta), `enemies.csv` (109 ships with their scripted strength by turn),
`combos.csv` (23 trigger chains), `synergy_graph.csv` (1,147 "feeds" links, built from every part and treasure text).

## The core loop in 5 lines
1. Your ship is a 3x3 grid of PARTS (the cards). Each turn you get 3 ENERGY (4 on turn 1), each a point 1-9 and a colour W/B/O.
2. You feed energy into the slots of parts (a slot takes its colour or better). Attack parts turn points into strength in their row.
3. The enemy's three rows already show their strength; when you end the turn each row clashes: loser takes the difference as damage.
4. Every row you win takes 1 enemy Durability; at 0 the enemy skips its next turn. Parts fire triggers as you feed them.
5. Between fights: pick rewards (a part, a treasure, coins, weight +1), plan vacation stops, shop, re-arrange the grid.

## What makes a turn a decision
- **Where each energy goes.** One 9 is a single choice among ~9 parts x slots x the colour rule; a low point is junk for strength
  but full value for "count" triggers (Tripower, Fully Loaded, copies). The same energy has a different worth in every slot.
- **Three rows, seen in advance.** You know the enemy strength per row, so you choose which rows to win, which to concede by a
  little (damage = difference), and whether to spend fuel to slide your ship and dodge the big row.
- **Order matters.** Power pays only on the first feed of a turn; Overclock needs one big feed, Sum needs an exact total; makers
  return energy that must be fed in the same turn or held (hand cap 10).
- **Clicks are free actions** (Activate / Use) beside the energy budget, and they are triggers for other parts.

## How it shows and hides information
Shown: the enemy's whole grid, its planned strength per row this turn (yours - outcome - theirs), countdown timers, "Ready to load"
marks, a "Gathering Strength" warning for a big next turn, the upgrade preview of every part. Hidden: only your future draws
(the two bags) and the enemy's later turns (they are fixed scripts per part, learnable - see `enemies.csv`). Lonestar is a
**puzzle with open information**: the skill is optimisation, not reading. That is the opposite of our ? strip.

## How the deck grows and thins
Two decks: (1) the PART grid - limited by the ship's weight limit (most parts weigh 1, +1 after elites), parts you do not equip
wait in a backpack, so "removal" is free unequipping; true trades come from Waste Conversion; (2) the ENERGY bags - start 3W/2B/1O
colours and a 5-entry point bag (read as points 1-5); events add or remove tiles, enemies add bad 1-point / white tiles. Upgrades
(+ versions, 378 of 472 parts) change slot shapes and numbers. 230 treasures, 46 pilots (1 fixed talent + 2 random), 9 difficulty
levels and an account level (to 70) that unlocks parts, pilots and ships.

## 10 ideas to learn
| # | Idea | In Puncher's Chance this would be... | Risk |
|---|---|---|---|
| 1 | Three lanes, loser takes the DIFFERENCE | head / body / legs as three lanes: each exchange compares attack and guard per zone and the loser takes the gap | maths on screen: show yours-result-theirs per zone like they do |
| 2 | Durability -> the enemy skips a turn | a Composure bar: each zone won takes 1; at 0 he is rocked and loses his next activation | snowball: refill after use, bosses 6-8 |
| 3 | One energy, two axes (points x colour) | a card's damage AND its tell/family as two separate draws, so the same card fits different slots | two numbers per card |
| 4 | Count-triggers make junk useful | "every 3rd strike in a round" pays, so jabs feed the hook | spam; cap per activation |
| 5 | Persistent in-fight stat (Power) paid once a turn | Rhythm stacks kept all fight, paid on the first strike each activation | uncapped growth: cap at 3 like momentum |
| 6 | Broadcasters (Overclock Driver, Drive Bomb, Micro Calculator) | one card that fires the pending effects of its strip neighbours | once a round, or it solves every turn |
| 7 | Free clicks beside the budget, with listeners | Reads are clicks; cards that pay when a Read is spent | read spam; Reads already capped at 3 |
| 8 | Ship-specific pools of exactly 85 | each art/fighter owns a pool; a few shared legends | content cost |
| 9 | Enemy parts that break one engine each (point decay, colour decay, hand lock) | opponent styles that counter one engine (a counter-puncher breaks combo counts) | feels unfair if unseen: show it before the fight |
| 10 | Open puzzle + undo (temporary retreat) | a practice fight with full information and a rewind | only for practice: our core is the hidden ? strip |

## Side by side with Puncher's Chance (content_v13 / rules_v13 / MMACORE4)
| | Lonestar | Puncher's Chance (Puncher's Chance) | What we lack |
|---|---|---|---|
| Cards per fighter | 4 starting parts on a 9-square grid, up to the weight limit; 85-part pool per ship | 23-card deck per fighter, 69-card shared pool | per-fighter pools; a between-fight loadout |
| Keywords | 8 trigger families (Tripower, Overclock, Charge, Fully Loaded, Tricolor, Sum, Activate, Use) + Countdown, 12 statuses, 8 position words | tags, family, timing, tell, specialist / Basic Cover, Read | trigger families with listeners |
| Resources | energy (point x colour, 3 a turn, hand 10), Power, Strength, HP, Durability, fuel, Shield / Swap / Paint per ship | AP 3 a plan, stamina 10, momentum 3, fatigue 6, Reads 2-3, zone health | a persistent stat that pays once a turn; a tempo bar (Durability) |
| Hidden info | almost none: enemy strength shown, scripts fixed | the ? strip (attack or not), Reads reveal | - (our edge; keep it) |
| Progression | 3 galaxies x 4 fights, vacation map, shop, 230 treasures, 46 pilots, upgrades, 9 difficulties, account level 70 | the gym sim around it; no in-fight relics | relic-like gear and coaches that change rules |

## How Lonestar makes combos deep
1. **Triggers on triggers.** Parts do not only add numbers, they fire on events (fed, energy made, Power added, part destroyed,
   jammed, swapped, fuel used, Overclock/Tripower fired). Many outputs ARE those events, so chains form: a maker part makes an
   energy, which fires Rubbing Core, which feeds itself, which counts for Tripower... The graph names the hub events below.
2. **Broadcasters.** A few parts fire other parts' triggers without their condition: Overclock Driver (one feed fires every
   Overclock it meets), Drive Bomb (all Fully Loaded + Charge), Startup Machine (neighbours' Tricolor), Micro Calculator (the
   column's Sum), Preload Code (all Activate). Depth comes from these, and each is capped (one slot, self-destroy, self-jam).
3. **Multipliers on the gain event, not the total.** Double-Edged Battle Axe doubles Power ADDED, Recipient doubles bonus STR,
   Self-amplifying adds +2 to every gain, Evil Projection turns each Power gain into STR. Double Strength itself never stacks.
4. **Count vs value.** Half the triggers count feeds (Tripower, Fully Loaded, Sixfold), half read values (Overclock, Charge, Sum).
   The same energy is junk for one and a key for the other, so every hand is a sorting problem.
5. **Position.** Front / behind / adjacent / row / column / centre. Supports buff the part ahead or behind; Phantom and Maze ignore
   position; Repeater and Cross Linkage redirect. The grid is the combo's wiring diagram.
6. **Timing windows.** Fight start, turn start, turn N, after the clash, first feed of a turn, last energy in hand. Treasures like
   Backup Engine (fight-start effects twice) and Acceleration Watch (turn-N effects on turn 1) bend the windows.
7. **Resource conversion.** HP -> energy (Armor Smelter), shield -> STR (Shield Igniter), fuel -> energy / Power, destroy ->
   Power / energy, jam -> Power / energy, coins -> shield. Every resource can become another.
8. **Persistence.** Power, Tripower / Charge / Tricolor progress and Countdowns carry across turns; strength and loads reset.
9. **Self-limits instead of hard caps.** One-shot parts destroy or jam themselves; slots run out; hand caps at 10; Power has no
   cap but fights last 4-6 turns. Enemies carry the counters (point decay, colour decay, hand locks, hibernate).

Hubs of the "feeds" graph (links in `synergy_graph.csv`, counted on event nodes): Always on 170; Energy made 114; Strength 107; Energy fed (self) 103; Power added 64; Energy fed (other part) 55; Energy fed (bonus) 55; Click (Activate/Use) 43; Fight start 43; Turn start 32; Point boost 22; Unit destroyed 22; Double Strength 20; Slots 20.
The five that most combos run through: Energy made, Energy fed (self and bonus), Power added, Click (Activate/Use), Fight/turn start.

## 10 combo rules we could use in Puncher's Chance
Our terms: a plan is up to 4 strip slots for 3 AP; 4 activations a round, 3 rounds; Reads 2 a round (hold 3); momentum cap 3.
| # | Rule (from Lonestar) | Example in our fight | Risk / cap |
|---|---|---|---|
| 1 | **Count trigger** (Tripower): every 3rd landed strike in a round fires a bonus | strip Jab, Jab, Body Jab: the Body Jab is the 3rd landed -> the next Hook +2 damage | progress resets at the bell; once per activation |
| 2 | **Single-big threshold** (Overclock): a strike of 4+ damage on its own fires its "heavy" effect | Focus, then Cross (4): heavy -> his next recovery -1 | sums never count, so it rewards set-ups not spam |
| 3 | **Carried meter** (Charge): body damage this round fills a meter; at 6 his stamina regain -1 next activation, overflow lost | Body Jab 2 + Teep 2 + Body Jab 2 = 6 -> he regains 1 less | one fire per meter fill; resets at the break |
| 4 | **Persistent stat once a turn** (Power): landed Jabs give Rhythm, kept all fight; your first strike each activation adds it | 3 Jabs landed in round 1 -> Rhythm 3 -> every first strike +3 for the rest of the fight | cap Rhythm at 3; a clean Parry removes 1 |
| 5 | **Gain multiplier** (Battle Axe): one card doubles the NEXT Rhythm / momentum gain, not the total | Pressure Burst then Jab lands: +2 Rhythm instead of +1 | doubles a gain once; never stacks with itself |
| 6 | **Broadcaster** (Overclock Driver): Shoulder Feint fires the pending "on-land" effects of the cards next to it on the strip | strip Jab, Shoulder Feint, Hook: Feint makes the Jab and Hook bonuses fire even if he blocks | once a round; it is the strip's set-up card |
| 7 | **Click listener** (Kinetic Core): each Read you spend this round gives your next strike +1 | 2 Reads spent -> next Roundhouse +2 | Reads stay capped at 3; no Read refunds |
| 8 | **Strip position** (front / behind): a card buffs the card after it on the strip | Body Jab in slot 1 then Hook in slot 2: hook +1 (level change set-up); Teep before Low Kick: kick cannot be checked | only the next slot; show the arrow on the strip |
| 9 | **Refund maker** (energy makers): a perfect defence returns something to spend this activation | Parry FULL -> +1 stamina; Slip FULL -> draw 1 | refunds only on FULL; hand limit 7 throws away overflow |
| 10 | **Tempo bar** (Durability -> skip a turn): each zone won takes 1 Composure; at 0 he is rocked and loses his next activation | win head and body twice in round 2 (Composure 4 -> 0): he skips his next activation | refill after a rock; champions get 6-8 |

The cheapest first step (no new resource): rules 1, 6 and 8 use only the strip we already have. Rules 4 and 10 add one bar each and
must be measured with the MMACORE bots (fixed-plan grid search) before they are kept - Lonestar caps them with fight length and
enemy counters, we would need explicit caps.
