# MATCH31 result - two card-game rules on the fight (S597): Agonia's match-the-last-card and 31's bust

Owner S597: "what if we make the cards work something like a poker hand using some of his opponent cards to combo , same for his
opponent or somehthing like the other fun card like Αγωνια or 31"; told the three readings and the pick, "Yes, test both".
Probed on a COPY of the rules and bots (proto/twohands/tools/match31/, off main 4f9eb57a1); the live game is untouched.
Variant 0 on the copy = today, 0-diff on 50 seeded bouts (`node proto/twohands/tools/match31/zero_diff.mjs` -> diff=0). FIGHT4FIX1
(b41a87fd1, the same night) later switched tiredDef 5 ON in the live rules; the copy does not have it, so "today" here is the rules
before that, and zero_diff puts tiredDef back to 0 on the live side to compare. A build would carry the rules onto the newer live file.
No fun score: these rules are not built into the game nor played by him yet (owner S596).

## The verdict, ranked
1. **B - BUST AT THE LINE (31)** - the best: the thinking premium goes up 6.7 points over today (36.1 v 29.4) and every bar today
   passes still passes (endings 25.4 v 26.1, no card over 30%, busts 7.3% of combinations, both degenerate bots lose 72-75%).
   Stopping short is a real decision: 2-punch leads 20% -> 33%, 3-punch 62% -> 48%; the look-ahead bot never sits at the line.
2. **C - BOTH** - the highest premium (38.5, +9.1) but the endings fall out of the band (20.8 v 26.1, bar +-5) and the leader
   keeps the lead less (36.3% of exchanges v 42.4).
3. **A - MATCH THE LAST CARD (Agonia)** - the smallest gain (+3.5, the intervals touch today's), and the match almost never
   binds: with the whole hand in reach every turn, a card that shares the area OR the kind is nearly always there (openers 8.8 -> 7.8,
   "you pass" 0.8%). The specials work (the 7 on 7.8% of exchanges, the fake / 8 on 23%, the 9 on 28%; clean counters 10.5 a bout).
**Depth fails for every variant AND for today**: more than 2 real choices (within 2 value points of the best) in 17-18% of turns
(40-43% with a 4-point margin), bar 70%. No rule here adds near-equal options a turn; B moves the choice to HOW FAR to go.

## The table (4 seeds x 240 bouts an arm, every pairing of Silk / Iron / Ghost, corners alternating, look-ahead bots both sides; 95% intervals)
| | today (0) | A match | B bust | C both | bar |
|---|---|---|---|---|---|
| THINKING PREMIUM (50 - blind answerer's win %) | **29.4** [27-32] | **32.9** [30-35] | **36.1** [34-38] | **38.5** [36-40] | 8+ and over today's |
| blind answerer wins (per seed) | 20.6% (17.9/20.4/23.3/20.8) | 17.1% (19.8/16.7/15.0/17.1) | 13.9% (15.0/11.7/14.6/14.2) | 11.5% (10.0/12.9/11.7/11.3) | |
| DEPTH: turns with >2 real choices (margin 2) | 18.4% [18-19] | 17.3% [17-18] | 18.0% [18-18] | 17.4% [17-18] | 70%+ - FAILS (all) |
| ... with a 4-point margin | 42.5% | 40.5% | 42.7% | 40.6% | |
| real choices a turn (avg) / legal openers | 1.77 / 8.8 | 1.73 / 7.8 | 1.74 / 8.8 | 1.71 / 7.5 | |
| "you pass" (no punch legal) | 0.9% | 0.8% | 1.0% | 1.0% | under 15% |
| most-used lead card | body jab 21.6% | jab 17.4% | body jab 29.6% | body jab 24.4% | under 40% |
| leader keeps the lead (an exchange) | 42.4% | 39.5% | 39.6% | 36.3% | 45-60 - today fails too |
| the man who led more wins | 69.2% | 71.3% | 72.6% | 71.7% | (other reading of the same bar) |
| bouts ending early (stoppage) | 26.1% [23-29] | 24.7% [22-28] | 25.4% [23-28] | **20.8%** [18-24] | today +-5 -> C fails (-5.3) |
| knockdowns a bout | 0.66 | 0.56 | 0.48 | 0.42 | |
| BUSTS (of combinations) | - | - | **7.3%** [7-8] | **6.9%** [7-7] | 5-20% |
| lead length 1 / 2 / 3 / 4 punches | 18 / 20 / 62 / - | 17 / 25 / 58 / - | 17 / 33 / 48 / 2 | 15 / 34 / 49 / 2 | |
| clean counters a bout (match by both on his card) | - | 10.5 | - | 10.1 | |
| the 7 (2+ landed in a row, pinned) / 8 (the fake) / 9 (slip -> free counter), of exchanges | - | 7.8 / 23.0 / 28.0% | - | 6.1 / 20.0 / 29.7% | each 3%+ |
| DEGENERATE: always the longest legal chain wins | 46.7% [42-51] | 47.6% [43-52] | 27.7% [24-32] | 29.1% [25-33] | under 60% |
| DEGENERATE: always sits at the line wins | - | - | 24.6% [21-29] | 26.3% [23-30] | under 60% |

Bouts: 960 an arm (R reader v reader, B blind answerer v reader), 480 for the degenerate arms. Logs: E:/FightCamp/wt_tmp/MATCH31/fin_*.log,
table: `node proto/twohands/tools/match31/summarize.mjs E:/FightCamp/wt_tmp/MATCH31 fin_`.

## What failed, and the two tuning rounds (1 seed x 60 bouts each, then the final above)
- Round 1 (seed 30, the first numbers: line 28, strain 3, the 7 only on the ropes): the 7 fired on 0-0.3% of exchanges (the ropes are
  rare since the Mid start); busts 3.7-4.7% (under the 5% floor); B's endings rose to 43% at +20% damage, the line at 25 brought them
  back to 25%. -> Round 2 (seed 31): the 7 counts at Close too (sevenAt 2: 6-8%), strain 4 and the line at 25 (B) / 26 with +30% (C):
  busts 7-8%. Those are the final numbers.
- Not fixed inside two rounds: DEPTH (no variant moves it - see above), C's endings (-5.3), and the lead-kept bar (today fails it too).
- Matching cannot bind while the whole hand reaches every turn. Agonia's pressure (nothing matches -> you draw / pass) needs a DEALT
  hand (a few cards a turn), which the fight does not have. That is the one change that would make A a real lever; not tried here.

## The one-rep trial (docs/match31/trial.log)
One printed bout a variant (Silk v Iron, seed 5971): every lead with its chain marks (free / zone / type / both / named zone), the load
line "4 / 25 -> 11 / 25", every bust ("Silk BUSTS: 19 + Check Hook 8 is over 25 - the combination stops, -3 stamina"), every 7
("Iron pins him: Silk -2 stamina next exchange"), the fakes and the counters.

## Prior research followed
`python ops/Tools/prior_research.py agonia crazy eights push your luck bust combo chain` found no earlier probe of either rule. The
verdicts followed: S585 (the thinking premium measures whether a rule rewards thinking - kinds shown help), HIDDEN1's premium measure
(reader v blind answerer, same arms), KICKSPEC1 (a special is worth its answers: the 9 gives a free counter, the 7 a stamina cost,
the 8 a named zone), CORNER3 (bonus size before choice: the +20/+30% damage at the line was sized against the endings first).
