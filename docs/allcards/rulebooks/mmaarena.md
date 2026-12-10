# MMA Arena - rulebook (our own words, from our research notes)


## About this page

- **Source** How MMA Arena is played, written in our own words from our research notes (the game's installed files were read; names and numbers are facts). Read from the installed game (Steam app 1047380, Unity 2021.3 Mono, installed today 7 Dec; the download finished at 11:06). CARDREF1 (22 Nov) said the move value table was not on disk. It is: it sits in sharedassets0.assets as the game's own SkillData object (754 move cards with value, stamina, target, position, effect and rank thresholds), next to nine other tables (fight setups, fighter levels, belts, story map, shop, quests, rewards, teams, tutorial). We decoded them with our own readers (UnityPy + the type layout from the game's script assembly) and read the combat rules from the script code (method bodies, our own small IL reader). Nothing was run, played or hooked; no network. Names and numbers are facts; every effect line is written in our words from the decoded numbers. Files: cards.csv (754 = 287 player cards + 287 "Misc" twins used by scripted opponents + 180 scripted tutorial/story cards), mechanics.csv (33), synergies.csv (14), progression.csv (31), enemies.csv (291 = 115 story fights + 176 training fights). Corrections to CARDREF1: health in a fight is 20 (a separate 100 cap exists in code; fights set 10-40); a card's level does not raise its value or cost - rank only raises how many copies you may put in the deck (rank+1, max 3); the "5 attacker / 7 defender" start is the fallback; a special rule is on: when a fight sets no start values (128 of 306 setups) both start at 1 and regain +1, +2, +3 on the first three turns, then +4; the other setups name their own starts (5/7, 7/7, 10/10...).

## 1. The game in five lines

- **Step 1** A coin toss picks the first attacker; roles flip every turn: one fighter plays only Attack cards, the other only Defence.
- **Step 2** Each fighter is dealt 3 cards for his role (from his deck, filtered by the fight position) and plays what his stamina pays for.
- **Step 3** Each attack is matched to a block on the same target (head, torso, leg); the block is a pool that soaks attacks one by one.
- **Step 4** What gets through hits health (20); 9 damage on one target injures it (attacks there cost 2 less for the rest of the fight).
- **Step 5** Effects ride on cards: combo, stun, hold, takedown, KO and submission attempts. Ends on KO, submission, health 0 or points.

## 2. What a turn asks of you

- **Stamina is the only purse, and it is tiny** +4 a turn, cap 10, cards cost 1-8. Hold (-1/-2 to his regain), Surge (your own -1 to -4 for a 7-damage card at 1 cost) and Spirit (+1 to +3) all fight over next turn's purse.
- **Blocks are pools, not yes/no** A 6-point torso block can stop three 2-point jabs, or half of one big hook. Attackers pick between many small hits on one target (empty the pool, then land) and one big shot on an unguarded target.
- **The defender guesses the target** Before the reveal he spreads points over head/torso/leg; a wide guard covers two targets with fewer points. The attacker's real choice is *where*, the defender's is *how to split*.
- **Position filters the hand** 11 positions; a striker taken down is dealt weak ground cards until a Standup lands.

## 3. What you see and what is hidden

- **Shown** Both health bars, stamina, injured targets, position, your 3 cards.
- **Hidden** His hand and his choice until both lock in; nothing telegraphs. Scripted fights deal him a fixed order (learnable by replay). Information is never bought - the only "read" is remembering which targets he blocked and which he injured. Compared with Mixed Martial Cards and our ? strip this is the least informative of the three: weak v skilled is mostly deck quality, as CARDREF1 said.

## 4. Resources

- **Health** One health bar per fighter; strikes that get past the blocks take it. At 0 the fight ends (technical knockout). (20 base in normal bouts; scripted fights set 10-40 (foes up to 40))
- **Stamina** Pays for every card. Regained at the start of each turn, capped. (cap 10 (some fights 11-15); +4 a turn base; floor 1)
- **Card rank** Each move card gains rank by being used in fights. Rank does not change its numbers; it raises how many copies you may put in your deck. (exp 50/250/1000; copies = rank+1, max 3)

## 5. Rules of play

- **Stamina ramp** In the first round the first three turns give back only 1, 2 and 3 stamina, so the opening turns are small and the fight builds up. (turns 1-3 of round 1: +1/+2/+3; then +4)
- **Attack and defend roles** A coin toss picks who attacks first; each turn one fighter is the attacker and only plays Attack cards, the other only plays Defence cards; roles flip every turn. (coin toss; roles alternate each turn)
- **Hand of three** Each turn you are dealt 3 cards for your role and play any you can pay for, then lock in. A 20 second clock. (3 cards; 20 s turn; Stun lowers it)
- **Burnt cards** Cards you used are put aside and not dealt again until the deck cycles; basic moves fill a hand when the deck has nothing that fits the target or position. (deck 40 max)
- **Target matching** Every Attack names a target (head, torso, leg). It is soaked only by a Defence that covers the same target; an unmatched attack lands in full. (targets head/torso/leg)
- **Pooled blocks** A Defence card is a pool of points for the whole turn: each matching attack is reduced by what is left in the pool, and the pool shrinks. A big block can stop several small hits. (damage = attack - remaining block; block pool shrinks by what it soaked)
- **Position** The fight is standing or in one of five ground positions, each seen from top or bottom (11 in all). A card can only be dealt in its own position, so the position decides what your hand can be. (11 positions)
- **Unused effects** The code also knows Clean Hit (double damage, resolves first), Feint (resolves first), Harden, Sweep, Transition and Defence Transition, but no shipped card uses them. (6 effect kinds at 0 cards)
- **Resolve order** Attacks resolve one by one against the matching block; Critical, Combo, Feint and Clean Hit raise a card's place in the order.
- **Win by points** If nobody is finished when the last round ends, the bout goes to points per round. (3 rounds x 7-8 turns in most pro fights; 1 round in tutorials)
- **Technical knockout** Health at 0 ends the fight at once.
- **Deck** You build a fight deck from the move cards you own; basic moves are not part of it. (max 40 cards; max 3 copies, gated by rank)
- **Deck title** A deck with 80% of its cards from one or two named disciplines earns a title (Boxer, Dirty Boxer, Sambo, Vale Tudo...). 17 titles. (80% of the deck; dec17 MMA Fighter = all five)
- **Turn and round clocks** A turn is 20 seconds; a round is 300 seconds of game clock; a scripted fight sets turns per round. (20 s; 300 s; 4-9 turns)
- **Opponent AI** Computer foes play by one of 13 levels (Easiest to Calculating, plus Fixed scripted hands) and a weight profile for damage, defence and each effect. (13 AI types; 26 weight profiles)

## 6. Card keywords

- **Wide guard** A Defence that covers two or three targets at once (fewer points per target worth).
- **Combo** The strike may repeat: after it resolves it hits again a random number of times up to its number. (values seen: 1, 2, 4, 3, 8)
- **Counter** On a Defence: if it soaks an attack, the attacker takes its number in damage. (values seen: 2, 3, 4, 5, 7)
- **Critical** A chance (first number, %) to add the second number to the damage. (values seen: 50/2, 50/1, 30/2, 30/3, 40/3, 50/4, 50/3, 30/6, 40/4, 20/10, 60/4)
- **Evade** On a Defence: a % chance to cancel the matched attack completely. (values seen: 40, 60, 50, 65)
- **Knockout** If this strike lands as the last hit of the turn, a KO attempt starts: the victim must win a tapping mini-game or is knocked out. (values seen: 0)
- **Standup** If it lands, the fight returns to standing. (values seen: 1)
- **Submission** If it lands, a submission attempt starts (the victim must escape or loses). (values seen: 0)
- **Takedown** If it lands, the fight goes to the ground in the position named by its number. (values seen: 7, 3, 4, 2, 6)

## 7. Statuses, buffs and debuffs

- **Injury (weakness)** Damage is tracked per target. When one target has taken 9, it is injured for the rest of the fight: attack cards aimed at it cost 2 less stamina (minimum 1). (trigger 9 damage on one target; -2 stamina)
- **Hold** The foe regains that much less stamina next turn. (values seen: 1, 2, 3, 5)
- **Surge** A drawback on strong cards: you regain that much less stamina next turn. (values seen: 1, 2, 3, 4)
- **Fortify** On a Defence: adds its number to each of your other blocks this turn. (values seen: 1, 2, 3)
- **Spirit** You regain that much extra stamina next turn. (values seen: 1, 2, 3, 5)
- **Stun** The foe is dealt that many fewer cards next turn. (values seen: 1, 2, 3)

## 8. The opponent

- **Who you fight** 291 opponents in the files: training sparring 136, story fight 99, training gatekeeper 40, story champion 16.
- **How they show what is coming** none shown: you see your 3 cards, his last cards after they resolve (115 of 291 opponents)
- **How they show what is coming** none shown (94 of 291 opponents)
- **How they show what is coming** scripted order (learnable by replay) (82 of 291 opponents)
- **How they pick** Medium Thoughtful ais3 (60 of 291 opponents)
- **How they pick** Hard Thoughtful (57 of 291 opponents)
- **How they pick** Fixed ais3 (51 of 291 opponents)
- **How they pick** Hard Thoughtful ais3 (23 of 291 opponents)

## 9. How the deck grows and thins

- **Grows** Training paths per discipline pay 184 move cards over 8 belts; 50 starter cards come with a discipline; a new discipline opens at orange belt in one you own.
- **Ranks** 50/250/1000 uses of a card raise its copies from 1 to 3. Deck cap 40. Thins inside a fight: used cards are burnt until the deck cycles; there is no removal or upgrade of numbers anywhere. The long game is a fighter level (50 levels, health 20 to 40, stamina cap 10 to 15), belts, a 115-node story map with coin+belt gates, energy timers and a cosmetic shop.

## 10. Between fights: the run and what you unlock

- **bout: Structure** A pro fight is rounds of alternating attack/defend turns; ends on KO, submission, health 0 or points. (3 rounds x 7-8 turns typical (118 of 306 fight setups use 3 rounds); tutorials 1 round x 4-9 turns)
- **bout: Base stats** Each fighter starts with health and a stamina cap. (health 20 (grows to 40 with level); stamina cap 10 (to 15); +4 stamina a turn; ramp +1/+2/+3 on the first 3 turns)
- **bout: Hand** 3 cards a turn for your role; stun removes cards; basic moves fill gaps. (3 cards; 20 s)
- **bout: Injury** 9 damage on one target injures it; attacks on it cost -2 stamina. (threshold 9; -2 stamina (min 1))
- **bout: Finishers** Knockout and Submission cards start an escape mini-game; a failed escape ends the fight. (19 KO cards, 14 submission cards (player decks))
- **deck: Size and copies** Fight deck from owned move cards; copies of one card gated by its rank. (max 40; copies = rank+1, max 3)
- **deck: Card rank** Cards gain rank by being used in fights. (exp 50 / 250 / 1000 for rank 1/2/3)
- **deck: Deck titles** 80% of the deck from named disciplines gives one of 17 titles. (17 titles (5 single, 10 pairs, Striker trio, MMA Fighter all five))
- **deck: Card pool** Player move cards by discipline. (Basic 53, Boxing 44, Kickboxing 46, Muay Thai 47, Wrestling 53, Jiu-Jitsu 44 = 287; Karate, Judo, MMA in the enum but empty)
- **fighter: Fighter level** Account-like fighter level from fight and training experience; 50 levels. (exp to reach: L2 200, L5 2000, L10 9000, L20 38000, L30 87000, L40 156000, L50 245000)
- **fighter: Level rewards** Each level pays 5000 coins plus a stat or coin bonus. (max health +4 every 5 levels (20 to 40 at L25); max stamina +1 every 5 levels from L7 (to 15 at L27); max energy +1 every 5 levels from L10 (to 15))
- **fighter: Fighter slots** Extra fighters cost premium gems. (slots 1-8: 0, 700, 2000, 5000, 12000, 20000, 32000, 50000 gems)
- **fighter: Starting disciplines** A new fighter picks disciplines; their starter cards are given. (50 starter cards across 5 disciplines; a new discipline unlocks at orange belt (belt 3) in one you have)
- **training: Belts** Each of 5 disciplines has belt ranks white to black; a rank needs stars from training nodes. (stars per belt: Boxing 5,7,10,10,12,13,13,18; Kickboxing/Muay Thai 5,7,8,10,10,10,10,18; Wrestling 6,9,12,14,14,16,16,18; Jiu-Jitsu 8,11,12,12,15,15,18,18)
- **training: Training nodes** A path of sparring fights, mini-games and reward nodes per discipline. (176 sparring (136 cost 2 energy, 40 gatekeeper cost 3), 72 mini-games (1 energy), 264 reward nodes)
- **training: Training rewards** What the training paths pay out. (184 move cards, 40 discipline ranks, 35 equipment, 5 bundles)
- **training: Sparring objectives** Each sparring fight has 3 star objectives (deal X damage, win in N turns, use effect Y...). (528 objectives, 8 kinds)
- **training: Mini-games** Tap-to-fill, dot-to-dot, swing bar, golf bar, match colours; scored for stars. (72 nodes; 219 objectives)
- **training: Gatekeepers** A gatekeeper fight per belt to pass it; its AI level rises with the belt. (AI level per belt 6-16 (Boxing/KB), 11-27, 16-32, 21-37 (later disciplines))
- **story: Map** A city map of fight nodes on a main path with side branches; 9 map sections. (115 fight nodes (16 champion fights), 18 coin reward nodes (3000-15000), 14 gates)
- **story: Fight cost and reward** Each story fight costs energy and pays experience; 3 star objectives each. (cost 1-3 energy (96 of 115 cost 2); exp 300 rising to 5415)
- **story: Gates** Gates need coins plus belts or total stars to pass. (7500 coins + 2 red belts ... 217500 coins + 275 stars; 14 gates)
- **economy: Currencies** Coins (soft), gems (hard), energy; real-money packs. (packs $1.99-$99.99; e.g. $9.99 = 3000 gems + 30000 coins; gems to coins 1000 = 30000)
- **economy: Energy** Fights and training cost energy that refills over time. (max energy 10 rising to 15 with level)
- **economy: Shop** Cosmetics and nicknames; equipment changes the look only (no stats found). (630 equipment, 40 bundles, 541 nicknames, 22 currency packs)
- **meta: Quests** Chains of tasks (career, training, misc, basic, VIP) paying rewards. (120 quests; 151 requirements)
- **meta: Achievements** Store achievements. (26)
- **meta: Teams and locations** Pick a team (real gym brands); locations host fights. (7 teams, 41 locations, 14 arenas)
- **meta: PvP and rankings** Online ranked fights, leagues, tournaments, friend challenges, daily mini-game leaderboard (server). (server-side; leaderboard and league tables not on disk)
- **difficulty: AI ladder** Computer foes from Easiest to Calculating plus scripted Fixed hands. (13 AI types; 26 weight profiles (damage 0.3-5, defence 0.32-1.5))
- **difficulty: Foe scaling** Later fights raise the foe health and stamina, not just AI. (foe health 10-40 (most 20-36); foe stamina cap 10-15)
