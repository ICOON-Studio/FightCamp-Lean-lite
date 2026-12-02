# RUNDESIGN2 - result: the road between bouts, revised by its two critics (S593, 2026-12-02)

Brief: `ops/research/TASK_RUNDESIGN2.md`. Console worker, Opus 5.5, in the main checkout. No game code, no page, no rule
changed (`proto/twohands/core/*` untouched; the harness imports it).
The map: `ops/research/RUNDESIGN2_MAP.md`. The mock-up: `ops/previews/s593_rundesign2/fight_week2.html` / `.png`
(1920x1080, opened: a scene of cards with icons and NEXT a% -> b% on each, nothing cut by the bottom).
The sim: `ops/research/roadcrit2/` - `lib2.mjs` (A's lib copied; adds his camp's drill and the damage per card),
`cells2.mjs` (the cells, 263 x 60 real bouts, kept in `cells/`), `road2.mjs` (the road on a logistic fit of the cells;
`node road2.mjs all 6000 <rules>`, `node road2.mjs walk 3`), `sweep2.mjs`, `table2.mjs` (the card numbers),
`levers2.mjs`. Critic A's files are untouched; his road is copied as `A_road_copy.mjs` with `lib.mjs` (his `A_lib.mjs`
under the name his file imports).
Read: both critics whole, RUNDESIGN1_MAP.md, RUNDESIGN1_RESULT.md, CRITIC_PACK.md (sections 1-2), A's sim and lib,
fight4_rules.mjs (odds, answers, punch) and fight4_bots.mjs (the house bot). The PC ran one job at a time (the watchdog
read AMBER with ArcheAge open: jobs=1).

## 1. BEFORE: critic A's sim on RUNDESIGN1 as it is (re-run, `roadcrit2/A_repro.log`)

| strategy (200 roads) | belt | A's number |
|---|---|---|
| random man, random week card | 6.5% | 6.5% |
| EVEN man; REST when hurt, else LEARN | 12.0% | 12.0% |
| always LEARN | 6.0% | 6.0% |
| always REST | 8.5% | 8.5% |
| always the TUNE-UP | 19.0% | 19.0% |
| always the DANGEROUS man | 24.0% | 24.0% |
Reproduced exactly (same seeds). Choice premium (A's definition: the even rule of thumb over random) +5.5.

## 2. One-rep trial: one road by hand (Silk, seed 3, the final rules; `roadcrit2/trial_walk.log`)

Every option is printed with the odds the card would show (from the fitted cells), then the pick.
- **Bell 1** (club, the even man, no week): Silk v a counter-puncher, 52%. **Lost on the cards.** CUT EYE: head 90%. His
  camp drills against Silk's best punch.
- **Week 1** (2 days, head 90%, losses 1). REST 52%; LEARN Overhand + TAPE 57%; LEARN + SPAR **65%**; TAPE + SPAR 54%. The
  same weeks against the tune-up man read 55-68% and against the dangerous man 49-62%. I took the DANGEROUS man with LEARN +
  SPAR (62%): a tune-up win moves nothing, and a dangerous win buys a third day. TAPE adds nothing for Silk (his camp is
  worth 0 against him) - the card says so.
- **Bell 2: lost** (a stoppage). Head 80%, losses 2, the Overhand stays in the hand.
- **Week 2** (head 80%, one loss left). REST now reads 70% against LEARN-less weeks at 52-58%: **rest is right here**, and
  the card shows why (the cut is -13 to -19 at 80%).
- **Bell 3: won.** Head 100%, up to Regional.
What it changed in the map: (1) the printed odds alone push toward the tune-up (it is always the highest number) -
the offer card must print what a win does beside the %, so it does (the mock-up's "Win: Regional"); (2) TAPE prints
"42% -> 42%" for Silk: honest, and it is the weakest card for two styles (section 5); (3) REST was right once in two
weeks, not always.

## 3. AFTER: the road on the revised map (6,000 roads a line, +-1.2; thinker 1,500, +-2.5; `roadcrit2/final_after.log`)

Rules: Club 1 / Regional 2 / National 1 / Title 1, levels -1 / 0 / +1 / +1, three losses (a tune-up loss half), twelve
fight dates, CUT EYE 90% after a loss (80% after a stoppage loss), +10 a bout, two days and four cards, his camp +1 defence.

| strategy | belt | Silk | Iron | Ghost | days resting |
|---|---|---|---|---|---|
| random man, random week | 24.6% | 37 | 8 | 29 | 42% |
| random man, sensible week (A's offer arm) | 26.8% | 39 | 8 | 33 | 45% |
| always DANGEROUS | 27.8% | 43 | 11 | 30 | 55% |
| always TUNE-UP | 0% | 0 | 0 | 0 | 34% |
| always REST | 23.5% | 31 | 19 | 21 | 100% |
| always LEARN (never rest) | 33.6% | 49 | 12 | 40 | 0% |
| REST when hurt, else LEARN (A's even rule) | 35.4% | 51 | 14 | 41 | 39% |
| LEARN when hurt | 35.1% | 51 | 12 | 43 | 0% |
| TUNE-UP when hurt | 33.6% | 50 | 9 | 42 | 0% |
| **the READER** (takes the best printed odds) | **38.2%** | 50 | 18 | 47 | 41% |
| the THINKER (plays every option out 24 times) | 38.3% | 54 | 12 | 50 | 10% |

The bars of the brief:
| bar | result | |
|---|---|---|
| no fixed strategy more than 4 belts over random (24.6) | DANGEROUS +3.2, TUNE-UP -24.6, REST -1.1 pass; **LEARN +9.0, REST-WHEN-HURT +10.8, TUNE-UP-WHEN-HURT +9.0 fail** | FAIL |
| the same, read as A's offer bar (fixed man v random man, same week) | DANGEROUS +1.0, TUNE-UP -26.8 pass; **always EVEN +8.6 fails** | FAIL (one) |
| rest-when-hurt within +-4 of learn-when-hurt | 35.4 v 35.1 (+0.3) | PASS |
| choice premium +10 over random | reader +13.6, thinker +13.7, A's even rule +10.8 | PASS |
| an even player reaches the belt in 30-40% | the reader 38.2%, A's even rule 35.4% | PASS |
| rest share of the even player under 40% | A's even rule 39%, the reader 41% | BORDER |

**The two bars cannot both pass as written.** A's even rule (REST when hurt, else LEARN) is in the brief's list of fixed
strategies AND is the strategy A's premium is measured with: premium >= +10 means that fixed rule is >= 10 over random.
The question under both bars is "is there a line that needs no reading?", and the honest answer is: **nearly**. The best
habit (rest when hurt, else learn, always the even man) reaches 35.4%; the best player I could build reaches 38.3%. A
habit gets 92% of best play. What RUNDESIGN2 did fix: DANGEROUS (24% -> 27.8%, now level with random) and TUNE-UP (19% -> 0%)
are no longer the answer, and REST is no longer always right (rest-when-hurt = learn-when-hurt).

Why the gap between a habit and the best play is small: every lever the fight gives the road is small (map section 0):
a rung is -3 to -7, a card +0 to +11, his camp 0 to 6. A choice can only be worth what its lever is worth. The
thinker's gain over the habit comes from TUNE-UP when hurt and LEARN + SPAR when not; it almost never takes the
DANGEROUS man (11 times in 4,245 offers): **the dangerous man is a dead option for the best player** - a third day does
not pay for a rung harder.

Style balance on the road: **Iron wins 8-19% of roads, Silk 31-54%, Ghost 21-50%.** Iron has no lever (section 5).

## 4. Each critic item and what it became

Critic A (to 10/10, in his order):
| # | item | became |
|---|---|---|
| 1 | the hurt fades; set once; +10 a bout not a stoppage loss; REST takes both days | DONE, plus: a loss sets 90% (a stoppage 80%), a win sets nothing - 99% of full bouts end under 80%, so "under 80% sets it" taxed every bout. Bar met (+0.3) |
| 2 | DANGEROUS never skips, pays a belt-night pick; TUNE-UP no rung step, heals 10, shows a habit | DONE. The pick is paid as a third day next week (measurable) + the belt-night pick (not measurable). Tune-up loss counts half (with a full loss nobody takes it; with none, "tune-up when hurt" became a line: 39.5%) |
| 3 | two days, four cards (LEARN 1, TAPE 1, SPAR 1, REST 2) | DONE |
| 4 | his camp reacts: shows what he drills against your last best punch; LEARN cards say what they beat | DONE as screen; MEASURED weak: the drilled answer is worth -4 to +6 (a habit you can read), so the camp is +1 defence for him (0 to 6). LEARN prints what it beats from the fight's own rule (a hook into a slip) |
| 5 | numbers on the cards from a measured table per style and rung | DONE: `table2.mjs` / `card_odds.md`, NEXT a% -> b% on every card, YOUR WEEK sum |
| 6 | Iron's offers: a cardio card for one bout (under +10), a sharpened Body Hook | MEASURED, FAILED: Iron +1 cardio for a bout -6 to +5, +1 chin -11 to +4, +1 speed -7 to -1, +1 defence about +1 - all noise. Sharpened Body Hook not measurable (per-fighter cards). Iron's week is REST / TAPE (his camp costs Iron 2-6). Handed to the fight work |
| 7 | wire the fight (head at newGame, habits module in a browser, per-fighter cards, the "what you know" box) | map section 6/8 lists what the slice needs; no code (not allowed here) |
| 8 | the title man +1, not +2; even player 30-40% | DONE (35.4 / 38.2) |
| 9 | close on the choice premium with A_road | DONE with A's road rebuilt on fitted cells (road2.mjs); +10.8 / +13.6 / +13.7 |

Critic B (to 10/10):
| # | item | became |
|---|---|---|
| 1 | break "learn, then rest": an unrested cut OPENS (he aims at it, crit +10) | DROPPED: it contradicts A item 1 (the hurt fades) and makes REST more right, not less (the head lever is already the biggest, -2 to -19). The fade does the job: rest-when-hurt = learn-when-hurt |
| 2 | the first bell before the first week | DONE |
| 3 | DANGEROUS does not skip; a belt-night pick of 3 | DONE (with A 2); always-DANGEROUS 27.8 v always-EVEN 35.4: within 5 of each other is NOT met - the dangerous man is now too weak, not too strong |
| 4 | TAPE changes the fight screen: his habit's odds on my answer cards, face up beside him; tape is the only way to see the dangerous man | DONE as screen ("his odds on your cards"); the dangerous man shows nothing but his camp |
| 5 | each LEARN dealt against the man: 6+ cards a style, each +3 to +8 | PARTLY: the fight has 2 cards for Silk, 2 for Ghost that help; "against the man" is the BEATS HIS SLIP chip. Six a style needs new cards in the fight |
| 6 | Iron gets a week; fix the Stiff Jab before WHAT GOES | WHAT GOES removed (cap 9); Iron: see A 6 |
| 7 | cut TUNE-UP, or make it the only bout that heals | KEPT as the bout that heals (+10 more), no step |
| 8 | measure the road: random 25-35, thinking +10, no single rule above 70% | random 24.6, thinking +13.7, no rule above 36% |
| 9 | the screen: the man as the picture, his habits as cards, each week card showing what it changes in the ring | DONE in the mock-up (icons, chips, NEXT %, his camp as two tiles) |

## 5. Findings for the owner and the fight work
1. **A drilled answer is not a brake** (40 pairs, 2,400 bouts a style): a man who answers your best punch the same way
   every time is read and beaten. The road's brakes have to be numbers.
2. **Iron has no lever** anywhere in today's fight: no card, no single attribute point is outside the noise. Until the
   fight gives the pressure fighter one, a third of the roads are played on dice (Iron 8-19% of roads).
3. **The fight's levers are small**, so the road's choice premium is capped near +10 over random and a good habit gets
   92% of best play. A deeper road needs a bigger, situational lever from the fight (a card worth +10 against one style
   and -5 against another would do it).
4. **The dangerous man is unpicked by the best player.** Its reward needs to be worth about one rung (4-7 points).
5. RUNDESIGN1's "+1 cardio = +16 for Iron" and "Iron +1 defence +5" do not reproduce on today's rules (-6 to +5, 0).

## 6. The brief for two FRESH critics (game only, never this page's reasons or any score)

Two critics, fresh chats, one code-checked (it reads `proto/twohands/core/fight4_rules.mjs`, `fight4_bots.mjs` and may run
`ops/research/roadcrit2/road2.mjs`). Open with `ops/research/CRITIC_PACK.md` and `CRITIC_ACCESS.md` (S403); for Puncher's
Chance give the fight as it is: `fight4.html` from http://127.0.0.1:8797/fight4.html (one full bout as Silk against Iron),
then `ops/research/RUNDESIGN2_MAP.md` and `ops/previews/s593_rundesign2/fight_week2.png`. Do NOT give them this result
page, RUNDESIGN1, the ROADCRIT1 reviews or any score.
Ask, in this order:
1. Play one bout. Read the map. Which choice between bouts would you think about longest, which would you click without
   thinking? Name the dead one.
2. For the offer, the week (each of the four cards) and his camp: does it show in the next fight, and could you tell in
   the fight that you chose well or badly?
3. Which options are missing, which are useless, what does each change?
4. Find a line that wins a road without reading anything. The code-checked critic tries it with `road2.mjs` (add a
   strategy to STRAT) and reports its belt % against random and against the reader.
5. The feedback loops: which one runs away, and where is the cap?
6. Score DEPTH and PLAY out of 10 for the week and for the whole road, plus SPEED and THE FIRST FIVE MINUTES, each with
   the list of changes that would reach 10/10, most important first, specific enough to build (S405), and draw the 10/10
   FIGHT WEEK screen as a 1920x1080 HTML page rendered with `tools/render_mockup.py` (S411).
The bar: 8+ DEPTH and 8+ PLAY from both before anything is built (S534).

## 7. What this task did not do
- No critic run, no score of my own (the brief says so).
- Belt-night sharpenings, TAPE's habits on the screen and SPAR's "his first lead shown" are not in the sim (they need a
  human reading or per-fighter card copies); their sim value is 0, so TAPE and SPAR are counted only by their numbers.
- The fitted line assumes the hurt, the rung and each card add up (one logistic line a pair); cells were 60 bouts.
- The opponent's level is a random +1 attribute (A's model), not named habits.

RUNDESIGN2 DONE
