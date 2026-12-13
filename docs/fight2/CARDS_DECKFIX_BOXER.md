# Boxer: 14 cards -> 32 (DECKFIX step B, S625, 13 Dec 2026) - DRAFT on paper, no number measured, nothing in the game

Rules it assumes: ops/research/DECKFIX_SCOPE_S625.md (attack hand on your turn, defence hand on his, dealt where you are, a wrong range costs +1 breath).
Terms as in the game: breath = price, Rhythm = punches landed in a row, crit = half again, Winded = less breath back, KD at 9 to the head in one turn.

Three builds: **COMBO** (many cheap punches, Rhythm), **BODY** (empty his tank, then finish), **COUNTER** (let him lead, punish). A card names the build it feeds.

## Attacks: 7 now, 7 new
| Card | Breath | Range | Does | Build |
|---|---|---|---|---|
| Jab (now) | 1 | mid, close | 1 head. Lands: draw 1 | all |
| Cross (now) | 3 | mid, close | 3 head, costs 1 less straight after a Jab | all |
| Lead Hook (now) | 2 | close | 2 head, +1 per Rhythm (max 3) | COMBO |
| Body Hook (now) | 2 | close | 2 body, Winded 1 | BODY |
| Uppercut (now) | 3 | close | 5 head. On a Winded man it cannot be answered | BODY |
| Overhand (now) | 3 | mid | 4 head, sure crit after a feint or a slip | COUNTER |
| Liver Shot (now) | 3 | close | 3 body, +2 per Winded, then Winded clears; his next turn starts with 1 less breath | BODY |
| **Double Jab** | 2 | mid, close | 1 head, twice. Each counts for Rhythm | COMBO |
| **Body Jab** | 1 | mid | 1 body. He covers low: your next head punch +2 | BODY |
| **Check Hook** | 2 | mid, close | 2 head, then you end at mid | COUNTER |
| **Shovel Hook** | 2 | close | 2 body. On a Winded man: costs 0 | BODY |
| **Cross to the Body** | 2 | mid | 2 body. His next attack costs 1 more | BODY |
| **Corkscrew Uppercut** | 2 | mid, close | 2 head. Guard up (cover, High Guard) does not reduce it | COMBO |
| **Finishing Hook** | 4 | close | 3 head, +1 for every punch that landed this turn. Once a fight | COMBO |

## Boosts: 3 now, 4 new
| Card | Breath | Does | Build |
|---|---|---|---|
| Breathe Behind the Jab (now) | 0 | +1 breath, +1 per punch landed this turn | COMBO |
| Shoulder Feint (now) | 0 | he pays 1 breath or cannot answer your next punch | COUNTER |
| One-Two (now) | 1 | takes your last Jab and last Cross back into your hand | COMBO |
| **Find the Rhythm** | 1 | Rhythm +2 | COMBO |
| **Level Change Feint** | 0 | your next body punch cannot be answered | BODY |
| **Cut the Ring** | 1 | go to close range; he cannot step out next turn | BODY |
| **Draw Him In** | 0 | your next defence card this round costs 0 and its counter hits 1 harder | COUNTER |

## Defence: 3 now, 5 new (4 counters that hit back in bold italics)
| Card | Breath | Stops | Clean | Build |
|---|---|---|---|---|
| Slip (now) | 1 | head punch | his turn ends, your first punch next turn is free | COUNTER |
| High Guard (now) | 1 | takes 3 off a hit to the head | - | all |
| ***Counter Right*** (now) | 1 | a head strike, or he steps in | he takes 3 | COUNTER |
| ***Catch and Jab*** | 1 | jab, cross | he takes 1, Rhythm +1 | COMBO |
| ***Pull Counter*** | 2 | head punch, head kick | he takes 3, you end at mid | COUNTER |
| ***Roll and Hook*** | 2 | hook, overhand, elbow | he takes 2 to the body, Winded 1 | BODY |
| **Elbows In** | 1 | body punch, knee, body kick | takes 3 off; his breath -1 | BODY |
| **Pivot Out** | 1 | takedown, clinch | you end at mid, he is turned: your next punch +1 | all |

## Powers (one copy, the whole bout): 1 now, 2 new
| Card | Breath | Does | Build |
|---|---|---|---|
| Pour It On (now) | 1 | until your turn ends every punch that lands gives 1 breath back; the first one he stops ends your turn | COMBO |
| **Body Investment** | 2 | Winded on him does not clear at the bell | BODY |
| **Philly Shell** | 2 | your first defence card each turn costs 0 | COUNTER |

## Starting deck (12 + 6)
Attack: Jab x3, Cross x2, Lead Hook x2, Body Hook x2, Breathe Behind the Jab, Shoulder Feint, Deep Breath. Defence: Slip x2, High Guard x2, Elbows In, Catch and Jab.
Won in a run: 20 boxer cards + 22 shared, 1 of 3 after each win.

## To check before the engine
- Does each build beat the starting deck by 5 to 10 in 100 with 4 of its cards, and is none above 10?
- Is any card taken more than 60 % of the time it is offered, or under 10 %?
- Counters: he must still want to attack. Counter damage a bout against damage given up by waiting.
- Names: all real boxing terms; two meanings of "Level Change" (Wrestler) and "Level Change Feint": rename one if he mixes them up.
