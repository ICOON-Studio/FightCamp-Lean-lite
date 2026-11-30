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
