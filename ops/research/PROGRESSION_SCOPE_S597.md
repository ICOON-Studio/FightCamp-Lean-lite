# PROGRESSION_SCOPE_S597 - the progression, all three: the career path, cards that grow with training, sports that unlock

Owner S597: "how do we add kickboxing fight next and fix the progression ?"; asked which progression, "all of them".
METHOD (CLAUDE.md item 8): this page is the scoped plan; nothing in it is built. The build (phase 4) waits for his board answer.
Prior research followed: DESIGN_PROGRESSION1 (S559) is the design this page builds on - L1 options not power, L2 earn it by
using it (capped), L3 a step up is a choice, L7 pace. PROGP2 / PROGP4's verdict is kept: on the old switch game only the
overhand's "cheaper or faster" pair passed, and no other upgrade pair passed two seeds - so this page does NOT ship
cheaper/faster pairs; the card fight's cards have no speed, so that pair cannot even be carried over (3b below).
Numbers: docs/PROGRESS2_RESULT.md (every probe with its 95% range), raw rows docs/progress2/probe.jsonl, the walk
docs/progress2/walk_harness.txt, the screens ops/previews/s597_progress2/ (local, git-ignored; jump_<name>_real.png).

## 1. The walk (as the player gets it)
How it was walked: tools/career_harness.gd, the sensible player, 2 careers x 60 weeks, pro=1 (takes the pro offer), news=1
(Lucy, the quick start), plus the .exe screens on the hidden desktop through the test jumps training, fight (the versus page),
pro (the offer), proladder (the pro Fights page) and staff. The harness plays every booked bout with the house bot on both
corners of the card fight (BoutActs "sim"), so the walk sees the career's numbers, not his clicks in the bout.
What works: signing, the weekly plan, the first bout a week out, moves reaching Usable on the pads in 2-3 weeks (news d14
"a new weapon: the uppercut (M38)", d21 body hook M43, d28-35 check hook M35 - the decided pace holds), the awards road
(Preliminary d14 ... Silver d77-91), ranking entry at 4 wins, the pro offer (career 1: 9-3, turned pro by week 61; career 0:
8-7, ranked 4 then fell back - no offer, as the rule says), money stays positive (lowest cash $8,305).

| # | Break | Where (code / screen) | What he sees | The fix |
|---|---|---|---|---|
| W1 | **Training never reaches the fight.** The card fight reads the boxer's 7 stats and his style word only; every boxer of a style is dealt the same deck. | scripts/rules/fight4/F4Career.gd fighter_of (stats, style) - scripts/ui/fight4/Fight4CareerMode.gd:60 | "Lucy has a new weapon: the uppercut" - and in the bout an out-boxer still has no uppercut card, a pressure fighter had it from day 1 | Track b: the dealt deck = the moves he knows |
| W2 | **The training page promises what the fight does not do.** | Training page, "This week": "Usable = thrown in a fight (30)" (jump_training_real.png) | a bar he fills for a card he never gets | Track b makes the line true; until then the line is wrong |
| W3 | Combinations drilled on pads ("Lucy can throw the 1-2-3 in a fight now") and perks ("opens a perk on the road: Stiff jab / Body snatcher / Second wind") change nothing in the card fight. | Combos / OwnCombos, PerkRoad (scripts/state/Sim.gd:305) | news of things that never show | Track b: the Stiff jab perk becomes the Sharp jab's card; combinations stay a pad drill (the card fight builds its own combinations) and their news says "pad work" - or they go (main session's call, listed in 4) |
| W4 | **The rank news says "A win lifted" on a loss day.** Career 0, d110: "A win lifted Lucy Jackson to number 4" the day she lost by KO (other results moved her up). | assets/data/world_news.json:37 (a "ranking_up" variant that assumes a win), scripts/state/Region.gd:246 update_rank | a lie in the news | ranking_up lines never name the cause; a climb on a loss day says "moved up to number N while others lost" |
| W5 | **Falls are silent.** Career 0 dropped from 4 to past 8 with no line, then "A win lifted Lucy to number 8" read as a climb. | Region.gd update_rank: news only when now < was | his boxer seems to climb while falling (S544/S545: was -> now) | a fall gets its line too: "Down to number N from M" (RankLine.gd:140 already has the words) |
| W6 | **The versus page shows no cards.** Before the bell he sees record, scales, reach, stance - not what either man can throw. | TapeVersus (jump_fight_real.png) | the deck he earned is invisible until the cards are dealt | Track b: "Your cards 6 (NEW: Uppercut) - hers 7" on the versus page |
| W7 | **The pro page imposes waits.** "Pick one fight by Sat 28 Feb. Fight night is Sat 4 Apr, after a six-week camp"; "next fight 8 weeks on" / "12 weeks on". | ProLadder offer rows (jump_proladder_real.png) | the game decides when he may fight (S546: "the player should be able to book a fight any time his fighters are ready") | the gap becomes readiness: recovery + camp shown as "ready from <day>", booking open the moment he is ready; the 8/12 weeks become the camp the player can shorten at a price |
| W8 | The pro offer says "Same odds in 4 weeks - waiting does not make the first fight easier". With track b it does: 4 weeks of pads is one more card. | ProOffer modal (jump_pro_real.png) | (after track b) a false line | the line reads the cards: "4 weeks more: Uppercut reaches Usable (one more card)" |
| W9 | Amateur bouts are booked 3-5 weeks out (d36 -> d68, d88 -> d110, d140 -> d166) although S428 says amateur bouts are a light fight week, 1-2 weeks out. | Bouts offer days (walk news) | long waits between amateur bouts | check NextOffer / Bouts offer windows against S428 (the main session decides: the harness accepts the first offer only) |
| W10 | No kickboxing coach on the Staff page; the DECKS page says kickboxing is "IN TESTING ... the fight screen does not deal these cards yet". | Staff (jump_staff_real.png), DecksData status | no way to open a sport | Track c |

## 2. The three tracks

### a. Career path
The path itself stands (signing -> first bout -> ranking at 4 wins -> the pro offer at 7 wins + top 3 or 9 wins -> the debut).
The fixes are the walk's: W4 + W5 (rank news true, falls shown), W7 (pro bookings open on readiness, not a fixed 8/12 weeks),
W8 (the offer's line reads the cards), W9 (amateur offer windows checked against S428), W2/W3 (no line promises what the
fight does not do). One golden-path test walks walk-in -> pro debut and checks each line.

| Menu | What it shows | Wired to |
|---|---|---|
| Mail / news | "moved up to N" without a false cause; "Down to N from M" | Region.update_rank, RankLine |
| Fights (amateur) | offers 1-2 weeks out | NextOffer, Bouts |
| Fights (pro) | "ready from <day>" per boxer, booking open then | ProLadder offer rows, Injuries, camp |
| Turn pro? | "4 weeks more: <move> reaches Usable (one more card)" | ProOffer, MoveMastery |

### b. Cards grow with training
- **A card is a move he knows (Usable, 30+).** The mapping (career move -> Fight4 card): Jab -> Jab + Body Jab; Cross -> Cross;
  Lead hook -> Left Hook; Body hook -> Left Body Hook; Cross 30 and Body hook 30 -> Body Cross; Uppercut -> Uppercut; Check
  hook -> Check Hook. Sharp Jab (60) -> the Stiff Jab card (the perk road's "Stiff jab", W3). Sharp Cross (60) -> PICK ONE:
  Overhand or Right Hook (the only Sharp choice, measured P4). Floor: Jab and Cross are always dealt (a boxer can always jab
  and throw a right; it keeps the engine whole for a raw novice).
- **A new boxer starts with row 1 as his data says**: technique 55-60 gives Jab ~49, Cross ~43, Lead hook ~36, Body hook ~29
  (PunchStart START_SHARE) = Jab, Body Jab, Cross, Left Hook - exactly the card fight's four basics. The style word keeps its
  Fight4 trait (out = long arms, press = body work, counter = counter windows); it no longer deals cards.
- **Learning is shown, not dealt**: the fighter page lists each move with its card picture and bar ("Uppercut - Learning
  22/30"); a Learning card is dimmed on the fighter page and absent from the bout.
- **Earned by use, capped (L2)**: a card thrown in a bout adds mastery to its move: +0.5 a landed throw, at most +2 a move a
  bout and +6 a bout in all (a week of pads on a studied move is ~16-21 - the training page: "Uppercut 20 -> 41", pads "+8.0 a night" - so a
  bout is worth about a tenth of a week on one move; P2 measured the throws a bout so the cap binds).
- **Sharp (60)**: a plain step, +5 hit on that card ("Jab - Sharp, 89%"), said so - PROGP2/4 found no cheaper/faster pair
  that holds on two seeds except the overhand, and the card fight's cards have no speed. The one real choice is Sharp Cross
  (Overhand or Right Hook). Signature (85) stays out of this build (one per fighter, an effect of its own, its own probe later).
  MEASURED (PROGRESS3, S599, docs/PROGRESS3_RESULT.md): no one-card stat step shows - +10 hit 51.5, +1 damage 48.3, +5 crit
  50.4 v Usable (bar 52-58; cross the same), and the -1 stamina card beats each 57.5-57.9. The step size is NOT settled: next
  probe a stamina step, or a Sharp that moves a family of cards (every straight / every hook). The pick (Overhand or Right
  Hook) holds at 51.2.
- **His opponent's deck** comes from his data the same way (RoundStyle.from_opponent's moves; PunchStart grows them with his
  bouts), so a seasoned opponent holds more cards - the ladder gets harder in a way the player can read.
- **After the bout**: the result page shows was -> now on the cards that grew ("Uppercut 26 -> 28 (+2 from the fight)"; NEW on a
  card that crossed 30).

| Menu | What it shows | Wired to |
|---|---|---|
| Fighter page (Attributes and moves) | each move as its card: word, bar, NEW; Learning dimmed; the Sharp Cross pick (two cards) | MoveMastery, MoveTree, the card map |
| Training page | the bar's line: "Usable 30 = a card in his fights" (W2 true) | PadWeek, LearnSlots |
| Versus page (fight night) | "Your cards N (NEW: ...) - his M" | F4Career.fighter_of(known) |
| The card fight | only his known cards dealt, Sharp +5 shown on the card | F4Career, F4Rules / fight4_rules.mjs (a `known` list) |
| After the bout | was -> now on the cards that grew, NEW at 30 | the capped in-bout gain |
| Turn pro? | the next card 4 weeks away (W8) | MoveMastery, LearnSlots |

### c. Sports unlock
- A deck is LOCKED until the gym can teach it: hiring a coach of that art opens its branch (Staff page: "Kickboxing coach,
  sessional, $450 a week" - the first coach's decided wage). The DECKS page shows LOCKED + the plain reason + what opens it
  ("Hire a kickboxing coach (Staff)"), not COMING SOON for a deck that exists.
- MoveTree gets the kick branch (DESIGN_PROGRESSION1 3c): Check (no needs) -> Teep (step out 30) -> Low kick (check 30) ->
  Body kick (low kick 30) -> Head kick (body kick 60); Knee (teep 30). Learned on the pads like any move (1-2 learning
  slots stay the brake: a week on a kick is a week not on a punch).
- In a kickboxing bout (KICKFIGHT1's deck) a boxer is dealt only the kicks he knows, and his kicking skill (the check's chance
  and his kicks' hit) is 3 + one a kick move known, at most 6 (today 3 for a boxer, 6 for a kickboxer). P3 measured the hybrid.
- Kickboxing bouts are offered (Fights) only to a boxer with 2+ kick cards; boxing bouts never deal a kick (KICKFIGHT1 rule 2).
- The TEST CLUB (four fighters, Q-246) has every deck open and every move known, for the screens and tests.

| Menu | What it shows | Wired to |
|---|---|---|
| Staff | "Kickboxing coach" job card: what it opens, the wage | staff hire -> the gym's arts |
| DECKS page | LOCKED + why + what opens it; READY when a coach of the art is at the gym | DecksData + the gym's arts |
| Training page | kick moves on the coach's three cards once the branch is open | LearnSlots.cards, MoveTree kick branch |
| Fighter page | the kick cards with their bars | MoveMastery |
| Fights | kickboxing bouts for a boxer with 2+ kick cards | NextOffer |
| The card fight (kickboxing) | his known kicks only, his kicking skill | fight4_rules.mjs / F4Rules (deck + known) |

## 3. Feedback loops (each with its cap)
1. Train -> more cards -> more wins -> better opponents -> more in-bout mastery: the in-bout gain is capped (+2 a move, +6 a
   bout) and matchmaking by rating already holds it (Matchmaking); the better opponents hold more cards too (their own data).
   One-rep trial: one bout's throws printed (docs/PROGRESS2_RESULT.md, trial).
2. Bigger deck -> wins: P1's bar 55-70% (the bigger deck helps, never decides alone); stats keep F4Career's slope cap.
3. A coach of an art -> a new deck -> new bouts and earnings -> money for more coaches: the coach's wage is the brake. One
   season, from the decided numbers: a sessional kickboxing coach costs $450 x 52 = $23,400; one kickboxer's 8 amateur bouts
   bring $450 x 8 = $3,600 in ticket cuts, an evening class +$350 x 52 = $18,200 - $21,800 in all, under the wage: the sport is
   a choice of identity, not a money engine (no runaway loop). The harness print with and without the coach is a phase 4 test.
4. Sharp -> more use of that card -> more mastery on it (PROGRESS3: a bigger step did not raise use - overhand 4.8-5.0 throws a
   3-round bout - and the cheaper card 5.8, still under the +2 cap): only Sharp Cross is a pick; the rest is a plain +5 hit step, and
   mastery above 60 adds nothing more until Signature (not in this build).

## 4. For the main session / the owner
- The plan changes what decides a bout: the deck he earned, not his style word. A boxer signed today keeps his cards as his data
  says (old saves: moves already stored; a boxer under 30 on the Cross still gets it - the floor).
- W3 combinations: keep as pad work with honest words, or cut from the news (main session).
- Phase 4 files (two homes): F4Career.fighter_of(stats, name, side, style, known), fight4_rules.mjs newGame's `known` (0-diff when
  every card is known), F4Rules/F4Data, Fight4CareerMode, FighterPage, TapeVersus, the after-bout page, Region.update_rank +
  world_news.json, ProLadder rows, ProOffer, Staff + Data (kick coach), MoveTree kick branch, DecksData/DeckPanel lock, TestClub.

## 5. Probe status (docs/PROGRESS2_RESULT.md)
P1 PASS (58.2% +/- 3.1). P2 pace PASS (moves Usable in 2-3 weeks of pads in the walk). P3 FAIL (hybrid 50.6% +/- 4.5 v a full
kickboxer, bar 25-45%: track c waits on KICKFIGHT1's kick numbers). P4 not run (stopped: low memory). Critics not launched yet.
