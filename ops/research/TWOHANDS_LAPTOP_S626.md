# Two hands measured by the laptop (S626, round 10 part 6, 14 Dec)
Old decks only (61 cards), think v think. 24 cells = 6 pairings x 4 levels; a cell is "outside" when not 40-65 %.

## P2 whole, 600 a cell (noise about 4)
| | T37 | PK | P2 |
|---|---|---|---|
| cells outside | 2 | 5 | 5 |
| gap to 50 | 7.86 | 8.07 | 8.40 |
| box / kick / wres / bjj | 54.4/51.4/43.7/50.5 | 52.1/46.1/49.3/52.6 | 53.4/48.7/45.1/52.8 |
| KO / tap / points | 42.6/19.8/33.0 | 50.8/20.3/25.1 | 51.7/20.4/24.1 |
| reaches round 3 | 66.2 | 59.6 | 58.8 |
| Wrestler takedowns % of attacks | 78.6 | 54.0 | 50.2 |
P2 gives the Wrestler his strikes; it is NOT a balance gain (round 3 -7, KO +9). Clear misses: L3 kick-box 31.2, L2 kick-wres 35.2.

## Step A screen, 200 a cell, one seed set (noise about 7)
1 two hands (5+3), 2 deal by place (2x = setting 2), 3 auto step, 4 reshuffle (4s = setting 2), 5 counter2 45.
| arm | outside | gap | box/kick/wres/bjj | no attack % b/k/w/j | usable | an answer fits |
|---|---|---|---|---|---|---|
| T37 | 4 | 7.39 | 55.5/51.5/43.3/49.8 | 30/36/27/87 | 3.2/2.8/3.0/2.0 | 23 |
| 1 | 13 | 13.34 | 34.8/64.2/45.5/55.6 | 29/36/22/86 | 3.3/2.7/3.4/2.3 | 43 |
| 2x | 14 | 14.71 | 55.5/58.4/35.1/51.0 | 27/29/26/88 | 3.8/3.3/3.3/2.6 | 23 |
| 3 | 7 | 10.73 | 57.0/47.8/39.3/55.9 | 2/2/3/6 | 4.8/4.8/4.9/3.8 | 22 |
| 1234 | 13 | 18.22 | 35.6/61.8/36.0/66.6 | 1/3/3/3 | 4.9/4.8/5.0/4.2 | 45 |
| 1234+5 | 13 | 14.89 | 34.2/51.8/45.0/69.1 | 1/2/2/3 | 4.9/4.9/5.1/4.3 | 57 |
| 1 2x 3 4s +5 (the arm used on test38, less counter2) | 18 | 21.04 | 27.5/51.8/44.7/75.9 | 1/0/2/1 | 4.9/4.9/5.1/4.9 | 71 |
| P2 1234+5 | 13 | 15.64 | 35.2/53.2/40.6/71.0 | 1/2/1/3 | 4.9/4.9/5.1/4.3 | 60 |

## What it says
- The hands are fixed (auto step alone does most of it). The table is not: Boxer -21, BJJ +19 with the OLD decks. Two faults, not thirteen.
- Boxer: two hands alone costs him 20: everybody now holds Slip and High Guard (likely cause, not split out).
- BJJ: 87 % of his turns had no attack, now 3 %; his prices were set for a man who rarely got to shoot.
- `reshuffle 1` allows a loop (a 40-card turn, rare); `reshuffle 2` caps it at 12. Deal by place 2 alone is bad (KO 59.5, round 3 47.9).
- Taps with the victim under 2 breath: about 11 -> 15 per 100 bouts.
- 3.9's rules are the worst of the old ones against a man who resists whenever he can (11 outside).
- Not measured: the new cards, test38's splitDeck, the payer on step A, people.

## Decision (Claude, S626)
1. Step A's base = 1234+5 with `dealPlace 1` and `reshuffle 2` (no loop); that exact mix is unmeasured. Not the dealPlace 2 arm: same dead turns, worse table.
2. P2 stays for the Wrestler (the owner asked for a Wrestler who strikes), as feel, with its price written down.
3. T37's table is no bar for the new decks; the bar is a fresh table on the base above with the new decks.
4. test38's card worths (box_cards_worth_s626.txt) were taken on the dealPlace 2 arm: re-take them on the base before trimming a card.
5. The laptop looks for what brings BJJ down (dearer takedown, his auto step at 2 breath, twoHands 2, fewer head answers in the four basics); the Boxer's side waits for his new cards.

## BJJ's extra points: one line of the patch (found by the laptop after this table)
A stopped Trip took Pull Guard out of the defence pile (1 breath, about once a bout; 0.39 in T37). On the base (1234+5, reshuffle 2, P2), 200 a cell, one seed set:
| | T37 | base | base without that pull |
|---|---|---|---|
| BJJ win % | 49.8 | 73.6 | 58.8 |
| cells outside | 4 | 16 | 12 |
Against a man who always resists the base gave BJJ 90.4 %. Taken out on test38 (S626) with a check that fails on the old line. With two hands the Trip and Pull Guard texts
(docs/fight2/cards.json) must lose their sentence about pulling guard; with the switch off (TEST 3.10) the sentence is still true.
