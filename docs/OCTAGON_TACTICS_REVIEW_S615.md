# Octagon Tactics v2.6 (the owner's file, 11 Dec 2026, S615): Claude's read

His message: "what do you think of this ... can you play it". A single HTML page (37 KB, one script, no network), read whole.
Played: my own re-implementation of its rules (scratch, not in the repo), 2,000 bouts against each of its 12 opponents for
each of its 4 fighters and six plans (about 580,000 bouts).

## What the code does (against what the page says)
- THE OPPONENT PLAYS A RANDOM CARD of his deck every exchange - whatever the range, the position or his stamina. Nothing is
  shown before you pick. There is nothing to read.
- RANGE ON A CARD IS NEVER CHECKED: any card works from anywhere, ground cards standing.
- NOT WIRED: reach, reflexes, the grappling stat, relics, cage space (always 3), the tags Chain / Pre-Move / Cut / Leg Injury,
  most boss traits (one works: your most-used card type costs +1 from round 2), 7 of the 10 ascension tiers.
- His takedowns never work: only the player's grapple takes the fight down.
- One loss ends the career.
- "47.9%-51.8% Tournament Balance": nothing in the file measures it.

## Measured
| Plan | a fight won | the 12-fight career won |
|---|---|---|
| cards picked AT RANDOM | Brawler 79%, Sniper 89%, Grinder 93%, Submission Ace 95% | 2.5% / 20% / 41% / 56% |
| the cheapest card every time | 79 / 90 / 89 / 73 | 2 / 22 / 23 / 2 |
| the biggest attack every time | 61 / 47 / 34 / 27 | 0 |
| counters, else the free guard | 24 / 66 / 21 / 27 | 0 |
Picking at random is as good as or better than every plan tried: the choice does not carry the fight.

## Worth taking (ideas, each to be measured on our rules - nothing copied)
1. INITIATIVE: the man who won the last exchange is +2 speed on the next. One readable rule that makes a lead feel like a lead.
2. THE BOSS'S FILM STUDY: from round 2 your most-used card type costs +1. It punishes repeating (kin to his "Seen it").
3. INJURY CARDS: a rough win adds a dead card to the deck until the physio removes it (fits the run design's doctor stop).
4. THE CAMP AS THREE PAID ACTIONS between fights (conditioning, chin, pads, wrestling, coaching, sparring, film study,
   physio): a tight menu; compare with RUNPROBE1's stops and his own build mapping ("the camp as gear").
5. BODY DAMAGE LOWERS THE STAMINA CAP for the rest of the fight (his rule idea 1, in another form).
6. ITS WRESTLING CARDS name what our scope asks for: Sprawl & Front Headlock, Cage Drag Single-Leg, Knee on Entry.
7. A plain colour triangle the player learns in a minute (feint beats counter and guard, counter beats attack and grapple).

## Against ours
Ours has what it lacks: the ? strip and the Read (something to read), cards legal by range and position, numbers measured on
bots. It has what ours lacks: a whole career wrapper on one page and rules a new player grasps at once.
