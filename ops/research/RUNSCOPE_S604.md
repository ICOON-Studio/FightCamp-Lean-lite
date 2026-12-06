# RUNSCOPE_S604 - the career as a roguelike deckbuilder RUN: one design page per mechanism (S604, 6 Dec 2026)

His words (board, 6 Dec): Q-416 "i want to see proper design for each mechanism first"; Q-417 "yes also consider how can we make it
so each player options on how train him (train cards , check new star mangers system) the way he wants and the building up feels
like unique builds , and maybe can compete with other player builds".
METHOD: DESIGN ONLY until he approves (the plan order stands: lock the boxing fight -> scale-up -> 2-hour .exe -> strangers; this
run IS the scale-up's shape). Nothing here is built. Fun is not scored before it is played (S596); critics score DEPTH and BALANCE.
Prior research followed (read, not summarised from memory): RUNDESIGN1/2 (THE ROAD: offer 1 of 3, fight week of 4 cards, his camp,
belt night; measured choice premium +13.7 over random, capped by the fight's small levers), PROGRESSION_SCOPE_S597 (W1: training
never reaches the fight - the dealt deck must be the moves he knows), ARTS_SCOPE_S601 (six pilot schools: a starting card, one edge,
one gap; never on the crit; gaps in stamina or a missing card, never hit %), PROGRESS2-7 (upgrades pass their own edge; the base
fight has a fixed plan at 72% - LOCK2 owns it), John's RUNDESIGN1_JOHN_JOHN (New Star Manager, StS, Monster Train, Balatro,
Inscryption, Backpack Battles, Super Auto Pets, The Bazaar, Punch Club 2, FM24; his sources are to be spot-checked by the page
writer before a number is used).

## Decisions (Claude, the developer - taste calls are marked for him)
1. A RUN = one fighter's career, signing -> a title belt (or retirement). THE ROAD (RUNDESIGN2) is the spine: belts as acts
   (Club -> Regional -> National -> Title), 12 fight dates, 3 losses end it. What changes: between bouts the player BUILDS the
   fighter, not just picks weeks.
2. THE GYM carries over between runs (the meta layer): coaches' tiers, the card pools they unlock, a legacy card per retired
   fighter. The fighter does not carry over (a run is one man).
3. Training is a DRAFT, not a timer and not a shop: pick 1 of 3 or skip. The coach you train with decides what the 3 can be.
   No stat decay, no paid anything that reaches a fight (John's "avoid" list, kept).
4. The fight stays the card fight. A mechanism counts only if it changes the cards he holds, the numbers on them, or the
   choices he gets in the bout - and the page proves it on the fight's own engine (PROGRESS method: best fixed plan grid).
5. Versus other players' builds: GHOSTS first, on this PC (his own past fighters + seeded house builds), the online version is
   a money / scope question for him (a server) - asked only once the ghost page passes.

## The mechanism pages (one page each; this order)
Each page: `ops/research/RUN_<NAME>_S604.md`, and each carries, in this order:
- What he SEES (the screen as a scene with cards, S544/S545 - never key/value rows), what he CHOOSES, how often, what it costs.
- The numbers (a table), each with its source: ours (measured, file) / John (link, spot-checked) / design (to be probed).
- What it changes IN THE BOUT (which card, which number, which choice) - and how he can tell, in the bout, that he chose well.
- The menus it appears on and what each is wired to (S425 table).
- `## Feedback loops` (S541): what it feeds, whether that feeds back, the cap on each loop.
- The probe that would prove its depth on the engine (arms, population, bar), and the one-rep trial.
- What a human would do (how the best game in John's list does it, and why ours differs).
- Risks and the "avoid" list.

| # | Page | The one-line design (to be filled and argued on the page) | Proof it needs |
|---|---|---|---|
| 1 | RUN_TRAINDRAFT | After each bout and at each camp stop: 3 offers from the coach you trained with - a NEW CARD (a move he learns; the dealt deck = the moves he knows, W1), a SHARPEN (one card's upgrade, two branches), or +1 to one stat toward its visible ceiling. Skip = a small cash / rest gain. Remove a card at a rising price. | per offer kind: the best fixed plan gains less than the card's own edge (PROGRESS bar); a skip is right sometimes (10-40% of picks in the harness) |
| 2 | RUN_COACHES | Coaches are the card pools (Pads = punches, Defence = answers, Strength and conditioning = stamina / ceilings, Sparring = habits read / his camp). A coach's tier caps what he can teach (a coach can't train above his tier - FM / MMA Manager); tiers rise in the gym (meta), not in a run. | two runs from the same start with different coaches end with decks that share <= 60% of cards |
| 3 | RUN_SHARPEN | Each card upgrades once, fork of two (e.g. Jab -> Stiff Jab (damage, sets up nothing) or Pawing Jab (no damage, next punch +hit)); never cheaper / faster (PROGP2/4 verdict); never on the crit (LOCK1A). | each branch wins its own matchup and loses another (a situational lever: RUNDESIGN2 finding 3 wants +10 v one style, -5 v another) |
| 4 | RUN_SCHOOLS | The run's character select: six pilot schools (ARTS_SCOPE section 5), a starting card + one edge + one gap; the school sets which coach pools open first; a second style opens at the Regional belt (Monster Train's allied clan). | ARTS_SCOPE's bars: every kit 48-56 v the same man without, all 15 pairs 45-55 |
| 5 | RUN_SIGNATURE | At each belt (the act boss) pick 1 of 3 corner traits; three signature paths of three tiers decide which 3 you see (StS relic / MT champion path). 3-5 trait slots, small on purpose: the fight's clarity is already the weakest score. | no trait over +6 v the field; two different paths reach the Title at rates within 5 |
| 6 | RUN_BELTS | The acts: real belts as gates (his "Yes, real belts"); the belt fight is the boss (a named man with a known habit); a belt win pays a pick from a better pool. THE ROAD's numbers kept where measured. | THE ROAD's bars (an even player 30-40% to the Title; no fixed strategy > 4 over random) re-run on the new draft |
| 7 | RUN_WEEK | Between two bouts: the fight week (RUNDESIGN2's 2 days, 4 cards: REST / LEARN / SPAR / TAPE) folded INTO the draft: the day you spend with a coach IS the draft; intensity half / normal / double with the injury chance shown (FM24 / Punch Club 2 without decay). | rest-when-hurt within +-4 of learn-when-hurt (RUNDESIGN2 bar, kept) |
| 8 | RUN_GHOSTS | After each bout the build is saved (deck, stats, sharpenings, school, answer habits) as a ghost; some fight dates are a ghost of the same bout number and wins, at or under his rank (Backpack Battles / Bazaar); fallback the house bot; 10 wins = a champion, 5 losses = retired; his legacy card is built from 3 of his cards (Inscryption deathcard). Online = his call later. | a ghost of a strong build beats a house man of the same rung by <= 10 (else ghosts become the hard mode by accident) |
| 9 | RUN_GYM_META | What carries over: coach tiers, unlocked pools, legacy cards, the ghost roster. How a run's result pays the gym. Cap: the gym never makes run 10 easier than run 1 by more than a rung's worth. | 10 harness runs in a row: the Title rate rises <= 10 points from run 1 to run 10 |

## Order and who
- Pages 1-4 first (the build itself: draft, coaches, sharpen, schools), then 5-7 (the shape of the run), then 8-9.
- Writer: one Opus console worker (TASK_RUNDESIGN3), design pages only, the roadcrit2 sim may be used for numbers; no code in
  proto/ or scripts/. Then two FRESH critics per batch (CRITIC_PACK first; one code-checked), DEPTH 7+ (bar 7 for now, S596),
  then mock-ups of the run map, the draft screen and the profile showing a build (S544: a scene, cards, at most four facts).
- PROBES WAIT FOR LOCK2: the base fight has a fixed plan at 72% (PROGRESS7); probing a build on that fight measures the hole,
  not the build. The pages name their probes; they run once LOCK2's port lands.

## Not in this scope
- The real-time mix (parked). Selling anything that reaches a fight (never). Online PvP (his call, later). New arts beyond the
  six pilot schools (after the 2-hour .exe, as approved).
