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
