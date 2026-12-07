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
