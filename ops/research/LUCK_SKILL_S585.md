# LUCK_SKILL_S585 - is core3 a guessing game? What thinking and what information are worth (measured)

Owner, S585, after playing core3.html: "it is too much based on luck guessing ,how can we make it so player needs to
think more for the right actions". Prior study followed: DESIGN_CARDGAME_SCOPE (S537-S539) bars B8 "a ladder of skill"
and B9 "the hidden card is a bet, not the game: all-seeing beats the reader by 5 to 20 points".

## The instrument
`node proto/twohands/core/core3_skill.mjs a=<arm> b=<base>`: side A v side B, every style v every style (mirrors
too), both corners; A's share of the bouts (50% = the arm is worth nothing). Round: `sh ops/research/s585_core3/skill_round.sh`,
table: `python ops/research/s585_core3/skill_table.py`. Population: Silk, Iron, Ghost, core3 as it stands; 3 seeds,
324 bouts an arm (+-4 to 6 points). Files: ops/research/s585_core3/skill/.

## What it reads (A's share)
| arm | A | B | A wins |
|---|---|---|---|
| noise | the bot | the same bot | 49% |
| THINKING, as the game is (he sees the kind of one beat) | samples 200 lines, models his answer | samples 30, models nothing | 85% |
| of that: modelling what he will do | level 2 | level 1 | 83% |
| of that: trying more lines of your own | 200 | 30 | 61% |
| thinking when the kind of ALL his beats is shown | strong | weak | 95% |
| thinking when nothing is shown | strong | weak | 81% |
| thinking when the CARDS of his first beat are shown | strong | weak | 67% |
| INFORMATION: one kind v none | sees one | sees none | 65% |
| the kind of all four v one | sees all | sees one | 71% |
| the cards of his first beat v one kind | | | 82% |
| his whole line (trial, 18 bouts) | | | 100% |
| remembering his last line | memory | none | 50% |

## Reading
1. The RULES reward thinking: the strong thinker wins 85%. Almost all of it is modelling what HE will do from what is
   public (his stamina, his momentum, the distance, what reaches, each punch once) - not trying more lines of your own.
2. The PAGE gives the player none of that. He sees one word on one of four beats; what his man can still throw and
   afford has to be worked out in the head from three bars and a ring strip. So for a person it is a guess.
3. The hidden part is still the game: the all-seeing bot wins 100% (the old bar B9 wanted 55-70). Showing the kind of
   every beat is worth 21 points to the man who sees it and lifts the thinking premium to 95%; showing a CARD hands
   over the answer (premium falls to 67%): kinds make you think, cards do not.
4. BUT showing all four kinds to both men breaks the style balance today (4 seeds a bot): Silk / Iron / Ghost
   69 / 34 / 47 and 66 / 33 / 52, Silk v Iron 78 / 76 (today 53 / 47 / 50 and 53 / 46 / 51). The out-fighter reads
   the steps and jabs the man coming in. Early endings fall to 38% / 27% (in the bar). Fixed lines stay at 0-3%.
   So "show all four" needs the pressure fighter's rebalance in the same step (IRONFIN1), never alone.

## Recommendation (in order)
A. PAGE ONLY, no rule change: (1) HIS OPTIONS - his cards, the ones he cannot pay for or that cannot reach from this
   distance greyed, beside his plate; (2) LAST EXCHANGE - the line he played last time, one row. Both are what the
   bot already uses to win 85%.
B. THEN, as a measured rule change with the pressure fighter's finishers: the kind of all four beats shown.
C. Not recommended: showing cards (it replaces thinking), more dice, more hidden bonuses.
Not measured: two kinds shown; beats played two at a time with a re-plan between.

## Later the same session - he played it: one step, the knockdown, the number of beats (all measured)
His words: "i dont think we need the confirmation since youcant change anything"; "idont understand what heppenned here ,
why ami knocked down ?", "why the round finished with 2 exchanges ?", "how your rule made sense for you ?"; "also i think
1 or 2 beat instead of 4 should be better what do you think".
Rounds: `sh ops/research/s585_core3/one_round.sh "<cand>"` (reveal=0 = ONE step), `python ops/research/s585_core3/table.py one_`;
4 seeds a bot, stronger bot / default bot, Silk / Iron / Ghost. Files c3_*_one_*.txt (v_2 = the new knockdown rule).
| the fight | styles | pairings S v I, S v G, I v G | early | counters-only line | thinker's edge |
|---|---|---|---|---|---|
| two steps, old knockdown (v0.585.5) | 53/47/50, 53/46/51 | 56/50/51, 59/47/52 | 45% / 34% | 7% | 85% |
| ONE step, old knockdown | 39/70/40, 39/67/44 OUT | 30/49/71, 30/48/65 | 67% / 53% | 40-47% | - |
| one step, knockdown only on a hurt man, round ends | 48/56/46, 50/52/48 | 38/60/50, 49/52/54 | 30% / 16% | 8-9% | - |
| one step, hurt man, the round goes on, 3 knockdowns (v0.585.6) | 44/59/47, 48/53/50 | 37/51/55, 45/52/50 | 28% / 13% | 4-7% | 87% |
| the same, 3 beats x 8 | 50/50/50, 62/38/50 OUT | 49/53/48, 60/63/36 | 26% / 14% | 7-13% | - |
| the same, 2 beats x 12 | 65/35/50, 67/35/49 OUT | 72/58/42, 71/62/40 | 70% / 58% | 3-9% | 96% |
| the same, 1 beat x 24 (v0.585.7 default) | 50/50/51, 49/48/53 | 54/46/53, 54/45/49 | 36% / 35% | 14-19% | 97% |
Reading: (1) the second step was not a formality for the bots - it was where a man avoided walking into a counter;
without it, ONE hidden counter flooring a FRESH man was the luck (the counters-only line 40-47%). (2) The knockdown only
on a man the punch finds or leaves under the head mark removes it (4-9%) and is boxing: he beats the count, the round
goes on, 10-8 at the bell. My old rule (any counter with a cross or hook, the round ends at once) was tuned to the
"25-40% early" bar and never judged from the receiving chair. (3) Fewer beats = more thinking: 87% -> 96-97%. One beat is
the only length inside every bar on both bots as it stands; two beats needs the out-fighter rebalanced (he re-plans
around every step in). Open on 1 beat: draws 10-14%, the counters-only line 14-19%, 72 presses of Fight! a bout.
Other candidates that lost: the round going on with a fresh man still going down (38/77/36); a man hurt at the START
of the exchange only (9-11% early); 2 beats with 1 stamina back (counters line 23-32%).
