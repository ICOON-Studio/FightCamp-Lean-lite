# BGGMECH1_JOHN - John answer (seat queue SQ377)

Brief: research/TASK_BGGMECH1_JOHN.md
Sent: 2026-12-05 22:40 | collected: 2026-12-05 23:10 by Tools/seat_queue.py (the 30-min reconcile)
Verify the sources before using it.

---

On it. I'm starting with the full BoardGameGeek mechanics list, then the deep reads and the eight effects, and I'll paste the whole answer here when it's done.

**PART 1 of 4** (BGGMECH1, John Research)

# BGGMECH1 (S601): the BoardGameGeek mechanics list, read for our boxing card fight

John Research, 5 Dec 2026. Facts and sources first. My opinions are marked **MY VIEW**. All first numbers are design guesses, to be tested in bots.

## 0. Sources and how I got the list

- **The live page** `boardgamegeek.com/browse/boardgamemechanic` refused our fetches (WebFetch timed out; curl got HTTP 403).
- **The list itself** comes from the Wayback Machine snapshot of that page taken **18 Nov 2026, 21:32 Asia/Nicosia (UTC+2)** ([snapshot](https://web.archive.org/web/20261118193209/https://boardgamegeek.com/browse/boardgamemechanic)). It holds **200 entries**, not 190. Newer entries include Algorithmic Resolution, Expiring Actions, Facing, Handicaps, Lane Battler, Retirement, Single Play and Visual Restriction.
- **The definitions** for all 200 come from BGG's own JSON API, the one its pages use (`api.geekdo.com/api/geekitems?objectid=<id>&objecttype=property`). I fetched it on 5 Dec 2026. Short quotes below come from those texts.
- **Example games.** Where a game is marked **(BGG-tagged)**, I checked on 5 Dec 2026, through the same API, that BGG lists that mechanic on that game's page. Games marked **[memory]** come from my memory and were not checked this pass.
- **Two surprises in the list:**
  - BGG's **"Chaining"** is not about chaining actions. It means "pieces are stationary but are built out in chains", like routes on a map. Pandemic, Catan and Brass are tagged with it.
  - **"Combo" is not a BGG entry.** The nearest entries are Tags, Multi-Use Cards and Hand Management ("rewards players for playing the cards in certain sequences or groups").
- **The two fighting card games I checked** are both tagged **Simultaneous Action Selection + Rock-Paper-Scissors + Hand Management + Variable Player Powers**: Yomi (2011) and BattleCON: War of Indines (2012). BattleCON is also tagged Programmed Movement. Both are BGG-tagged.

## 1. The whole list, one line each (200 entries)

Key: **FIT** = worth taking into the fight. **PART** = useful in a small way, or at gym/camp level, not inside the exchange. **HAVE** = we already do this. **NO** = does not fit a 1-v-1 boxing card fight. Entries marked with a star (*) get a full paragraph in section 2.

### 1a. FIT (the fight can use these)

| Mechanic | Verdict | Why, in a few words |
|---|---|---|
| Action Queue * | FIT | Our lead *is* a batch queue of up to 4 cards played in order. |
| Action Retrieval * | FIT | "Spent until retrieved": a used punch is tired until you spend time to get it back. |
| Advantage Token * | FIT | One shared token (momentum) that the user spends, then it passes over. |
| Betting and Bluffing * | FIT | The bluffing half fits feints and false tells. The betting half does not. |
| Card Play Conflict Resolution * | FIT | Cards modify one clash. That is each of our slots. |
| Catch the Leader | FIT, with care | Helps whoever is behind. A hurt or losing fighter gets small comeback tools. See section 3. |
| Critical Hits and Failures * | FIT | We have crit %. Add the failure side (a whiff that opens you up). |
| Deduction * | FIT | Clues reveal hidden info. That is the ? strip. |
| Events | PART-FIT | Things outside the players' control: a cut, a slip on the canvas, a ref's warning. Small doses only. See section 3. |
| Expiring Actions | FIT | A card is good until a condition removes it, e.g. a "fresh legs" card gone after round 1. |
| Facing | FIT | Orientation matters. In boxing that is stance: orthodox vs southpaw, and lead-hand side. |
| Force Commitment * | FIT | Choose how much to commit, often lost. That is how much stamina you load into one exchange. |
| Hand Management * | FIT | Play cards in sequences or groups. That is how a hand of punches becomes a combo. |
| Increase Value of Unchosen Resources | FIT | Unused options gain value. A punch you have not thrown for a while gets +hit %, which fights one-note habits. |
| Interrupts * | FIT | Act out of turn. That is the counterpuncher stepping into a slot. |
| Lane Battler * | FIT | A line of separate contests. Our 4 slots, or high/low lanes, are lanes. |
| Lose a Turn | FIT, capped | Skip your next chance. Only as "lose slots", within the owner's caps. |
| Memory * | FIT | "Hidden, trackable information whose tracking gives players an advantage." That is the reading game. |
| Multi-Use Cards * | FIT | One card, several uses, choose one. A Jab that is also a range-finder or a feint. |
| Once-Per-Game Abilities * | FIT | One signature move per fight per fighter. |
| Pattern Recognition | FIT | Spot a pattern to gain. That is the ? strip's habit counting (see Deduction). |
| Induction | FIT | Find the hidden rule behind outcomes. The house fighter's habit is a hidden rule. |
| Programmed Movement | FIT | Plan your movement, reveal, then execute. That is the Step In / Step Back slots. |
| Push Your Luck * | FIT | Stop and bank, or risk it all for more. Throwing a 4th punch into a tired man. |
| Rock-Paper-Scissors * | FIT | Strike beats throw beats block beats strike. That is our answer layer. |
| Simultaneous Action Selection * | FIT | Plan secretly, reveal together. The answer could be locked before the lead is shown. |
| Take That * | FIT | Directly cancel, steal or force-discard the opponent's options. This is the owner's ask. |
| Tags | FIT | Cards carry icons that trigger effects: lead hand, rear hand, body, long, short. Needed to aim effects at "2 attacks". |
| Tug of War * | FIT | A marker pulled toward one end. Ring position: centre to ropes. |
| Variable Player Powers * | FIT | Different powers per player. Our schools and traits. |
| Visual Restriction | FIT | Some parts hidden from one player. A swollen eye can hide one side of the ? strip. |
| Zone of Control | FIT, small | Spaces next to a unit limit the enemy's movement. At Close range, stepping out could cost more. |

### 1b. PART (a small use, or at gym/camp level)

| Mechanic | Verdict | Why |
|---|---|---|
| Action / Event | PART | A card is either its punch or its trait event. It doubles card meaning but adds reading load. |
| Action Drafting | PART | A shared pool where each pick is taken once. Only works if both men draft from one "ring" pool. See section 3. |
| Action Points | HAVE/PART | Stamina already is our action points. |
| Algorithmic Resolution | PART (warning) | Steps with no player decision. Our 4-slot playout is one. Keep it short and readable. |
| Bias | PART | A built-in pull, such as wind. The ring's pull toward the ropes when a man keeps backing up. |
| Bids As Wagers | PART | Bid that you can achieve an outcome. "Call the round": promise 3 body shots for a judges' bonus. |
| Campaign / Battle Card Driven | HAVE/PART | Cards drive actions. We already do this. |
| Chit-Pull System | PART | Random draws decide who acts. Could drive the house fighter's habit pool. Not for the player. |
| Closed Drafting | PART (camp) | Pass-and-pick. Possible for camp card picks. Not in the fight. |
| Command Cards | PART | Activate a subset of units. One boxer has no units, but a card could pick which hand acts. See section 3. |
| Contracts | PART | Goals for rewards. The corner's "one instruction" between rounds as a small contract. |
| Deck Construction | PART (camp) | Build a deck before play. Camp builds the fight hand. |
| Deck, Bag, and Pool Building | PART (camp) | Improve a deck over time. Gym and career level. See section 3. |
| Delayed Purchase | PART (camp) | Bought items arrive later. A new punch learned in camp arrives next fight. |
| Follow | PART | One player picks an action, the other may copy it. A mirroring move: "match his rhythm". |
| Handicaps | PART (gym) | Level skill gaps. Difficulty levels for the house fighter. |
| Hidden Movement | PART | Movement not visible to all. Hide in/out until the slot plays. See section 3. |
| Hidden Victory Points | PART | Scores hidden until the end. Judges' cards hidden until the bell, as in real boxing. |
| King of the Hill | PART | Reward for holding a key spot. Holding the ring centre. |
| Ladder Climbing | PART | Each play must beat the last. A combo where each punch must be heavier. |
| Legacy Game | PART (career) | Permanent changes between plays. Scars and wear across a career. |
| Loans | PART | Borrow now, pay later. "Second wind": borrow stamina from next round. |
| Matching | PART | The next play must match a feature of the last. A combo rule: the next punch must share a tag. |
| Narrative Choice / Paragraph | PART (gym) | Story choices. Gym and career events. |
| Predictive Bid | PART | Predict your own future play. Same idea as Bids As Wagers. |
| Prisoner's Dilemma | PART | Cooperate or defect. A clinch where both rest, or one cheats. |
| Questions and Answers | PART | Ask and answer within rules. A corner "scout question" about the opponent. |
| Ratio / Combat Results Table | HAVE/PART | Attack vs defence ratio, then a roll. Our hit % already works like this. |
| Re-rolling and Locking | PART | Reroll or lock dice. One "dig deep" reroll per round, at most. |
| Relative Movement | HAVE | Only relative position matters. That is our range (Long / Mid / Close). |
| Resource to Move | HAVE | Pay to move. Steps cost stamina. |
| Retirement | PART | The game ends when players choose to retire. The corner stopping the fight on the stool. |
| Role Playing | PART (career) | A character that improves. The gym's fighter growth. |
| Roles with Asymmetric Information | PART | Each side knows different things. Scouting tape gives each side different info. |
| Rondel | PART | Moving far costs more. Changing range by two steps could cost more than one. |
| Scenario / Mission / Campaign Game | PART (gym) | Varied setups. Title fights, tune-ups, rematches. |
| Secret Unit Deployment | PART | Pieces enter hidden. Face-down cards in the lead. |
| Simulation | PART | A property, not a rule: a model of real events. Boxing realism. |
| Tech Trees / Tech Tracks | PART (gym) | New actions unlock over time. Skill tracks in the gym. See section 3. |
| Trick-taking | PART | Win each trick in turn. Each slot is like a trick, but suits do not map to boxing. |
| Turn Order: Claim Action | PART | An action that claims first place next round. Seizing the Lead. |
| Turn Order: Stat-Based | PART | Order set by a stat. Who leads first could depend on Ring IQ. |
| Turn Order: Time Track | PART | Costly actions push your next turn back. A big combo could delay your next lead. |
| Variable Phase Order | PART | Turns are not played the same way each time. Hard to make readable in a card fight. |
| Variable Set-up | PART | The start varies. Fight conditions: small ring, hot venue, home judges. |

### 1c. HAVE (already in our fight, nothing new)

| Mechanic | Why |
|---|---|
| Automatic Resource Growth | Stamina comes back by itself. |
| Dice Rolling | Hit % and crit % are hidden dice. |
| Income | Stamina recovery per exchange or round. |
| Movement Points | Steps change range. |
| Player Elimination | A knockout. Alternatives are in section 3. |
| Score-and-Reset Game | Rounds scored by judges, then the next round. |
| Solo / Solitaire Game | One player against the house fighter. |
| Stat Check Resolution | Hit % against a target. See section 3. |
| Sudden Death Ending | Knockout ends a fight decided on points. |
| Die Icon Resolution | Custom-symbol dice. Our hit/crit roll covers it. Nothing new. |

**PART 2 of 4** (BGGMECH1, John Research)

### 1d. NO (grouped; every entry named)

| Group | Entries | Why it does not fit |
|---|---|---|
| Auctions and bidding | Auction / Bidding; Auction Compensation; Auction: Dexterity; Auction: Dutch; Auction: Dutch Priority; Auction: English; Auction: Fixed Placement; Auction: Multiple Lot; Auction: Once Around; Auction: Sealed Bid; Auction: Turn Order Until Pass; Closed Economy Auction; Constrained Bidding; Selection Order Bid; Turn Order: Auction | Nothing is sold in a fight. Force Commitment (1a) takes the useful core: a hidden stake. |
| Maps, boards and movement on a map | Area Majority / Influence; Area Movement; Area-Impulse; Connections; Crayon Rail System; Different Dice Movement; Enclosure; Grid Coverage; Grid Movement; Hexagon Grid; Impulse Movement; Line Drawing; Line of Sight; Map Addition; Map Deformation; Map Reduction; Measurement Movement; Minimap Resolution; Modular Board; Movement Template; Moving Multiple Units; Multiple Maps; Network and Route Building; Pattern Building; Pattern Movement; Pick-up and Deliver; Pieces as Map; Point to Point Movement; Roll / Spin and Move; Slide / Push; Square Grid; Static Capture; Three Dimensional Movement; Tile Placement; Track Movement; Chaining | Our space is one line with three ranges. BGG's Chaining is pieces built out in chains on a map, not chained actions. |
| Trading and economy | Commodity Speculation; Investment; Market; Ownership; Random Production; Stock Holding; Trading; Victory Points as a Resource | No goods or money pass between fighters. |
| Worker placement and drafting | Worker Placement; Worker Placement with Dice Workers; Worker Placement, Different Worker Types; Open Drafting; I Cut, You Choose | No shared board of action spaces in a ring. |
| Several players or teams | Alliances; Bribery; Cooperative Game; Hidden Roles; Hot Potato; Kill Steal; Negotiation; Neighbor Scope; Semi-Cooperative Game; Single Loser Game; Team-Based Game; Traitor Game; Voting | Need three or more players or a team. We are one against one. |
| Party and word games | Acting; Bingo; Communication Limits; Drawing; Paper-and-Pencil; Player Judge; Singing; Speed Matching; Spelling; Storytelling; Targeted Clues | Social or verbal play, not a fight model. |
| Real time and dexterity | Action Timer; Cube Tower; Elapsed Real Time Ending; Flicking; Passed Action Token; Physical Removal; Real-Time; Stacking and Balancing | We are turn based and on screen. |
| Turn order for many players | Turn Order: Pass Order; Turn Order: Progressive; Turn Order: Random; Turn Order: Role Order; Order Counters | We have one Lead that changes hands. |
| Whole-game structure and scoring that does not apply | End Game Bonuses; Finale Ending; Highest-Lowest Scoring; Race; Single Play | Our fight ends by KO or judges. A fight is replayed, not single play. |
| Card-table shapes that do not map to punches | Mancala; Melding and Splaying; Layering; Ordering; Move Through Deck; Resource Queue; Set Collection | Collection or pile-shape puzzles. They do not model a punch or a guard. |

## 2. The 20 best fits, one paragraph each

Each entry gives: the BGG definition (short quote), two games, what it is in our fight, what the opponent sees and can do, who owns it, and the risk. Trait and school names here are mine (Pressure, Counterpuncher, Out-boxer, Body Puncher, Power Puncher, Ring IQ, Chin, Engine). Map them to our real schools.

### 2.1 Action Queue
- **Definition (BGG):** "Players create Action Queues and perform them in sequence", either as a "Batch" queue or a "Rolling" queue.
- **Games:** RoboRally (BGG-tagged); Colt Express is BGG's own example of a batch queue (named in the definition).
- **In our fight:** this is our lead already, a batch queue of up to 4 cards. What is new is the **rolling** idea. The last card of one lead could stay on the table as the first beat of your next lead ("carry-over beat"). That gives a visible link between exchanges.
- **The opponent sees** the carried card face up, so it is a free read. He can plan to answer it.
- **Owner:** Pressure school (keeps the rhythm going).
- **Risk:** low. A face-up carry-over is a free answer for him, so it must carry a small bonus to be worth it.

### 2.2 Action Retrieval
- **Definition (BGG):** actions, once performed, "are spent and may not be performed again until retrieved". Retrieval is "itself an Action, or may take an entire turn".
- **Games:** Concordia and Gloomhaven (both BGG-tagged).
- **In our fight:** each punch card goes to a **tired pile** after it is thrown. It comes back when you spend a slot on Guard or Step Back ("reset"), or at the bell. This makes "he just threw his Overhand, so it is not coming next" a real read. It also gives the house fighter's options a visible shape. It does not reintroduce cooldowns: there is no timer, only a retrieval choice.
- **The opponent sees** your tired pile, face up. He can push the pace so that you never get time to reset.
- **Owner:** Engine / Cardio trait (cheaper retrieval). Pressure school (makes you pay for resets).
- **Risk:** this clashes with our "cooldown-free cards" decision if it is applied to all cards. Use it only on **heavy punches**, or only as an *effect*, as in Telegraphed in section 4.

### 2.3 Advantage Token
- **Definition (BGG):** one player holds a token that "permits them to do a special Action, or modify an Action. Once used, the token passes to another player."
- **Games:** Twilight Struggle's China Card (named in the definition, BGG-tagged); Combat Commander: Europe (BGG-tagged).
- **In our fight:** a single **Momentum** token. Whoever holds it may do one of two things once: see one ? slot of the lead to name level, or add +1 card to his own lead. Using it hands it to the other man.
- **The opponent sees** who holds it at all times. He knows a surprise is loaded and can bait its use, for example with a feint lead.
- **Owner:** shared by both men. Ring IQ could get it back sooner.
- **Risk:** it can swing a close round. Keep the effect small. Because using it gives it away, it limits itself.

### 2.4 Betting and Bluffing
- **Definition (BGG):** players stake resources and "may 'bluff,' by representing through their in-game actions that they hold a stronger position than they do".
- **Games:** Coup and Liar's Dice (both BGG-tagged).
- **In our fight:** the betting half does not fit. The bluffing half does. A fighter can **show a tell he does not follow** ("show the dip, skip the hook"), which READSTRIP1 sourced from boxing coaching. A Feint already exists. The new part is a *declared* tell: one card in your lead is placed face up as a claim, and it may be false only if you pay a Feint cost.
- **The opponent sees** the shown card. He can trust it, or "call" it with a counter answer. A wrong call costs him stamina.
- **Owner:** Counterpuncher and trickster styles.
- **Risk:** READSTRIP1 Rule 1 says the ? strip must never lie. Keep bluffs on cards the leader *chooses* to show, never on strip reveals.

### 2.5 Card Play Conflict Resolution
- **Definition (BGG):** players play cards that "modify the base outcome of a conflict and allow various special abilities to apply".
- **Games:** Air, Land, & Sea and Cosmic Encounter (both BGG-tagged).
- **In our fight:** each slot is already a small clash, punch against answer. The new idea is a **modifier card** that the answerer may add to *one* slot only, such as "tuck chin": -50% crit taken that slot.
- **The opponent sees** that a modifier was used, after the slot plays.
- **Owner:** Chin trait (more modifiers).
- **Risk:** more decisions per exchange. Allow one per exchange at most.

### 2.6 Critical Hits and Failures
- **Definition (BGG):** certain rolls "generate additional success or extreme failure".
- **Games:** Gloomhaven and Star Wars: X-Wing (both BGG-tagged).
- **In our fight:** we have crits. The missing half is the **critical miss**. A whiffed long punch (Overhand, Cross) that misses badly leaves the thrower **open** for the next slot. This is the boxing truth that a big miss gets you countered.
- **The opponent sees** an "OPEN" mark flash on the thrower.
- **Owner:** Counterpuncher (raises his chance to cause a critical miss with a slip). The Power Puncher carries the gap: bigger misses.
- **Risk:** random swings. Cap it at one "open" slot, and never let it chain.

### 2.7 Deduction
- **Definition (BGG):** "Players are trying to determine the identity of hidden information based on clues."
- **Games:** Clue and Love Letter (both BGG-tagged).
- **In our fight:** this is the ? strip, already planned. The new element from BGG is "Questions and Answers": a once-per-round **corner question**, such as "does he lead with a body punch at Close?". It gets a true yes/no answer and costs your one-minute rest bonus.
- **The opponent sees** that you asked, so he knows to change that habit (READSTRIP1 Rule 5).
- **Owner:** Ring IQ trait.
- **Risk:** too much to track. Keep the answer *on the strip*, not in a text log.

### 2.8 Force Commitment
- **Definition (BGG):** players "select how many of their forces they will commit… simultaneous (hidden) or incrementally… Frequently players must lose all forces that they commit."
- **Games:** Dune and Hanamikoji (both BGG-tagged).
- **In our fight:** before the slots play, each man **secretly sets extra stamina** (0 to 3) on the exchange. Stamina staked by the leader adds damage. Stamina staked by the defender adds block strength. All of it is spent whatever happens. This is boxing's "sit down on your punches" against "shell up".
- **The opponent sees** that a stake was set and how big, but only after reveal. A *visible stamina bar drop* is the build-up he can watch over the round.
- **Owner:** Power Puncher (more value per stamina), Cardio (cheaper).
- **Risk:** the richer man snowballs, because the fresher fighter can always stake more. Cap the stake at 3.

### 2.9 Hand Management
- **Definition (BGG):** "The game rewards players for playing the cards in certain sequences or groups."
- **Games:** Yomi and Twilight Struggle (both BGG-tagged).
- **In our fight:** this is where "combo" lives, because BGG has no Combo entry. Named **sequences**, such as Jab then Cross, or Body Hook then Head Hook, get a bonus when played in order. This fits with marks, where a jab sets up a heavy punch.
- **The opponent sees** that combos exist, from a combo list. The ? strip at type level tells him a combo *might* be coming.
- **Owner:** every school, with one signature combo each.
- **Risk:** players solve the best combo and spam it. Fix this with Increase Value of Unchosen Resources (1a) or with the house fighter's adaptation.

### 2.10 Interrupts
- **Definition (BGG):** "Players may take an action that interrupts the normal turn flow."
- **Games:** Magic: The Gathering and Cosmic Encounter (both BGG-tagged).
- **In our fight:** the defender **steals the Lead mid-exchange**. On a correctly read slot, a counter cancels the leader's remaining slots, and the counterpuncher leads the next exchange at once.
- **The opponent sees** a "counter ready" glow, which needs a built-up read. Gun-Shy in section 4 is its defence.
- **Owner:** Counterpuncher school.
- **Risk:** lock-out, if one man can interrupt every exchange. Allow it once per exchange, and only on a slot you named correctly.

### 2.11 Lane Battler
- **Definition (BGG):** areas arranged "in a line… Each location is called a lane… Individual lanes contribute in some way to a global win condition." Its theory base is the Colonel Blotto game (BGG text).
- **Games:** Air, Land, & Sea and Hanamikoji (both BGG-tagged).
- **In our fight:** two lanes, **head** and **body**. Each lane keeps its own running damage. The body lane slowly drains stamina, and the head lane builds knockdown risk. Judges count lanes won per round. This gives "high or low" answers a stake beyond one slot.
- **The opponent sees** both lane meters. He knows which lane is close to a threshold, so he guards it, and leaves the other lane open.
- **Owner:** Body Puncher (body lane), Power Puncher (head lane).
- **Risk:** two meters per man, which is a lot to track. Show them as two bars on the fighter portrait.

### 2.12 Memory
- **Definition (BGG):** "Hidden, trackable information whose tracking gives players an advantage."
- **Games:** Hanabi and Stratego (both BGG-tagged).
- **In our fight:** the reading game. READSTRIP1 found that good Slay the Spire players had memorized everything, so hiding numbers did not matter. For us: whatever the ? strip has earned should stay visible, not be left to memory. Keep memory for **one** thing only, which cards are in the opponent's tired pile, if Action Retrieval is used.
- **The opponent sees** the same thing about you.
- **Owner:** Ring IQ.
- **Risk:** a memory test is not fun on a screen. Show earned information. Do not demand recall.

### 2.13 Multi-Use Cards
- **Definition (BGG):** "Multiple actions are shown on a card, but only one can be used."
- **Games:** Gloomhaven and Root (both BGG-tagged).
- **In our fight:** a card has two faces. For example, a Jab can be thrown as a punch *or* as a range-finder (Step In with a jab), and a Guard can be a block *or* a breather (+stamina). This spreads choices and keeps three real options at every range. That is READSTRIP1 Risk 3.
- **The opponent sees** the card at type level only: "attack-or-move".
- **Owner:** Out-boxer (more dual cards).
- **Risk:** more reading load per card. Use two uses at most.

**PART 3 of 4** (BGGMECH1, John Research)

### 2.14 Once-Per-Game Abilities
- **Definition (BGG):** "a special ability that they can use one time per game", like the 'feats' in Warmachine (named in the definition).
- **Games:** Gloomhaven and 7 Wonders Duel (both BGG-tagged).
- **In our fight:** each school gets one **signature moment** per fight, such as a trait burst. The owner's effects belong partly here, and section 4 uses it.
- **The opponent sees** an unspent signature icon on the portrait. He knows it is still in the gun, so he can play around it.
- **Owner:** each school.
- **Risk:** low. The holder may never use it ("saving it"). BGG notes some games give a bonus for not using it. We could let judges reward "ring generalship" if it goes unused.

### 2.15 Push Your Luck
- **Definition (BGG):** "decide between settling for existing gains, or risking them all for further rewards".
- **Games:** The Quacks of Quedlinburg and Can't Stop (both BGG-tagged).
- **In our fight:** a **flurry**. After slot 4 lands, the leader may add slot 5, then slot 6. Each extra punch is stronger, but if he is countered, he loses the damage bonus banked this exchange and gives up the Lead.
- **The opponent sees** the leader's stamina and how many punches landed. He can hold his counter for the extra slot.
- **Owner:** Pressure / Swarmer school.
- **Risk:** it is only fun when the bust chance is visible. Show the counter risk as a number.

### 2.16 Rock-Paper-Scissors
- **Definition (BGG):** "three possible options, and they are cyclically superior", or any non-transitive system.
- **Games:** Yomi and BattleCON (both BGG-tagged).
- **In our fight:** the answer layer should be a non-transitive loop, so that no answer is always safe. A boxing version, per slot:
  - **Counter beats Punch.** A read counter wins big.
  - **Feint beats Counter.** The feint draws the counter into a miss, and the leader punishes it.
  - **Punch beats Feint-fear.** A defender who only Blocks to avoid being fooled takes chip damage and gives up the Lead.
  - **Block is the safe middle.** It loses a little to everything and a lot to nothing.
  - This mirrors Yomi's attack, throw and block loop [memory for Yomi's exact rules].
- **The opponent sees** the cycle in the rules, so the reading is the game.
- **Owner:** none. It is the base system.
- **Risk:** pure guessing, which is our 50% problem. The ? strip and the section 4 effects are what lift it above guessing.

### 2.17 Simultaneous Action Selection
- **Definition (BGG):** "Players plan their turn secretly and simultaneously. Then, they reveal their plans at the same time."
- **Games:** Yomi and BattleCON (both BGG-tagged); Diplomacy is also tagged.
- **In our fight:** today the defender answers after the lead is laid face down, which is already simultaneous in effect. The new idea is for **both** to lay at once, and *only then* reveal slot by slot. Each revealed slot lets the other man change one later answer, for a stamina fee. This rewards reading within the exchange.
- **The opponent sees** each slot as it plays.
- **Owner:** Ring IQ (cheaper changes).
- **Risk:** slow at 4 slots, 30 exchanges. Allow one change per exchange.

### 2.18 Take That
- **Definition (BGG):** "stealing, nullifying, or force-discarding of one opponent's resources, actions, or abilities". BGG adds: "It is unclear whether this includes 2 player games."
- **Games:** Dominion and Love Letter (both BGG-tagged).
- **In our fight:** this is the owner's ask: switch off 2 attacks, lower the guard. Section 4 builds all eight effects here.
- **The opponent sees** the build-up meter before it fires. That is the difference between a fair surprise and a cheap shot.
- **Owner:** each trait owns one.
- **Risk:** BGG warns it causes "a dramatic change in the players' position of power over a relatively short period of time". That is the snowball. It needs the caps in section 4.

### 2.19 Tug of War
- **Definition (BGG):** "A marker is moved up and back on a track towards or away from a neutral position." In Twilight Struggle it is also a sudden-death trigger.
- **Games:** Twilight Struggle and 7 Wonders Duel (both BGG-tagged).
- **In our fight:** a **ring position track**: ropes, mid-ring, centre, mid-ring, ropes. A step back moves you toward your ropes. Being on the ropes turns off retreat (Cut Off the Ring, section 4).
- **The opponent sees** the marker, so he knows when he is about to be trapped and can spend a lead getting off.
- **Owner:** Pressure school (pushes it) and Out-boxer (escapes cheaply).
- **Risk:** one more track. It can merge with range if Close equals "on the ropes" in a pinch.

### 2.20 Variable Player Powers
- **Definition (BGG):** "grants different abilities and/or paths to victory". Cosmic Encounter gives each player "a random special ability" (named in the definition).
- **Games:** Cosmic Encounter and Yomi (both BGG-tagged).
- **In our fight:** our schools already exist. What BGG adds is the "paths to victory" part: a Body Puncher wins by draining stamina, an Out-boxer wins on cards, a Power Puncher wins by KO. Each school's opponent-effect (section 4) should push *its* path.
- **The opponent sees** the school on the tale of the tape before the fight.
- **Owner:** all.
- **Risk:** balance. Test every pair of schools in bot runs.

## 3. The special-attention list

| Mechanic | Verdict | What we take (one or two lines) |
|---|---|---|
| Action Retrieval | FIT, limited | Tired pile for heavy punches only, or as an effect (Telegraphed, §4). Keeps "cooldown-free" for the basics. See 2.2. |
| Action Drafting | PART | BGG: actions in a shared pool, "once a player has chosen an Action it may not be chosen again". Puerto Rico and Twilight Imperium 4 are BGG-tagged. A 1-v-1 version is a shared **ring-centre** card: whoever takes it this exchange denies it to the other. It is cute but adds a board. **MY VIEW:** skip it for now. |
| Programmed Movement / Action Queue | FIT | BGG calls Programmed Movement "a specialized form of the Action Queue mechanism" that "tends to promote chaos". RoboRally and BattleCON are BGG-tagged. Our Step slots are programmed movement. What we take: the carry-over beat (2.1). The warning is BGG's own word, "chaos". Keep movement readable on the ? strip early, as READSTRIP1 advised. |
| Simultaneous Action Selection | FIT | Both lay at once, then reveal slot by slot, with one paid change per exchange. See 2.17. |
| Rock-Paper-Scissors | FIT | A clean loop of Counter, Feint and Punch, with Block as the safe middle. See 2.16. |
| Bluffing | FIT | A shown card that may be false only at a feint cost. The strip never lies. See 2.4. |
| Hidden Movement | PART | BGG: movement "not visible to all players". Scotland Yard and Mind MGMT are BGG-tagged. Use it only as READSTRIP1's fallback: show "moves" without saying in or out where range maths would leak the punches. |
| Deduction | FIT | The ? strip, plus one corner question per round. See 2.7. |
| Memory | FIT, but show it | Do not demand recall. Show earned reads. See 2.12. |
| Push Your Luck | FIT | The flurry, slots 5 and 6, with a visible bust risk. See 2.15. |
| Hand Management | FIT | This is where combos live, as named sequences. See 2.9. |
| Deck / Bag / Pool Building | PART (camp) | BGG: improve a deck "over time through card acquisition or card elimination". Dominion and Star Realms are BGG-tagged. This is the **gym**: camp adds or cuts cards in the fight hand. Inside a fight it is too slow. One small in-fight use: a **"cut" card** that the hit man must shuffle into his hand, which wastes a draw. That is a Take That form. |
| Variable Player Powers | FIT | Schools, plus each school's own path to victory. See 2.20. |
| Take That | FIT | The owner's ask. Section 4. BGG warns of "dramatic change… over a relatively short period". |
| Once-Per-Game Abilities | FIT | One signature moment per school per fight, shown on the portrait. See 2.14. |
| Force Commitment | FIT | A hidden stamina stake of 0 to 3 per exchange. See 2.8. |
| Command Cards | PART | BGG: a hand "that allows them to activate and perform actions with a subset of their units". Commands & Colors: Ancients and Memoir '44 are BGG-tagged. A boxer has no units, but he has **two hands**. A "lead hand / rear hand" tag (BGG **Tags**) lets effects say "rear hand off for 1 exchange". That is how "disable 2 attacks" becomes readable. |
| Interrupts | FIT | A read counter steals the Lead mid-exchange, once per exchange. See 2.10. |
| Stat Check Resolution | HAVE | BGG: a random number compared to a target. Twilight Struggle and Arkham Horror: The Card Game are BGG-tagged. Our hit % is this. Take one thing from it: **show the target**. Effects should change the visible number, e.g. "Block 75% → 40%", not hide it. |
| Critical Hits and Failures | FIT | Add the critical miss that leaves the thrower open for one slot. See 2.6. |
| Catch the Leader | FIT, with care | BGG: "advantage players that are behind or disadvantage players that are ahead". Quacks and Power Grid are BGG-tagged. In boxing: a hurt man's **desperation**. When behind on the cards after round 2, or badly hurt, one opponent-effect meter fills 1 step faster. **MY VIEW:** this is the safety valve against Take That snowballing. |
| Chaining | NO (as BGG means it) | BGG's Chaining is "pieces are stationary but are built out in chains", like map routes (Pandemic and Catan are BGG-tagged). It is not combo chaining. For action chains, see Combo below. |
| Combo | not a BGG entry | The nearest are Hand Management (sequences "rewarded"), Matching (next play must match a feature) and Ladder Climbing (each play must top the last). For us: combos as named sequences (2.9), with Matching as the rule ("the next punch must share a tag with the last to keep the combo"). |
| Tech Trees / Tech Tracks | PART (gym) | BGG: "new Actions become available to specific players, or existing Actions are improved". 7 Wonders Duel and Twilight Imperium 4 are BGG-tagged. This belongs to the gym's skill tracks, which unlock effect upgrades (§4). Inside a fight, use only a tiny track: the build-up meters themselves. |
| Events | PART | BGG: "Actions occur outside the control of players". Twilight Struggle and Quacks are BGG-tagged. In a fight: a cut that opens (Visual Restriction: one strip lane hidden), a slip on the canvas, or the ref breaking a clinch. **MY VIEW:** no more than one event per fight, so skill decides. |
| Player Elimination alternatives | PART | The KO stays. BGG offers softer shapes. **Score-and-Reset** is already our rounds. **Sudden Death** is the KO itself. **Tug of War** (ring track, 2.19). **Retirement**: the corner can stop the fight between rounds, a choice the losing player makes to save his fighter's career health, a gym-level stake. A **Finale Ending** does not fit. Lose a Turn appears only as "lose slots", capped, in section 4. |

**PART 4 of 4** (BGGMECH1, John Research)

## 4. Eight opponent-affecting effects (MY VIEW; all numbers are first design guesses)

### 4.0 Rules for all eight
- **One exchange = one "turn".** I read the owner's "next turn" as the next exchange, whatever role the victim plays in it.
- **Caps, never exceeded:**
  - at most **2 cards off for one exchange**;
  - or the **guard weakened for at most the rest of one round**;
  - or the **guard off on beats 2–3 of one exchange**.
- **The build-up is visible to both men.** Each effect has a meter of pips on the *victim's* portrait. That is what makes it a surprise you could have seen coming, not a cheap shot. It follows BGG's Stat Check lesson: show the target.
- **No stacking.** A fighter can carry only one active effect. A second meter that fills while one effect is active waits until the first ends.
- **Each effect fires at most once per round.** Meters lose 1 pip at each bell, so nobody banks a round-3 bomb in round 1.
- **The house fighter plays by the same rules,** using his school's effects.
- **Catch the Leader valve:** a fighter behind on the cards after round 2 fills his meters 1 pip faster in round 3.
- **Tags needed:** cards carry *lead hand*, *rear hand*, *head*, *body* and *long* tags (BGG Tags), so that "2 attacks" always means 2 named cards.

| # | Name | Owner (trait or school) | Earned by (visible build-up) | What it switches off or weakens, and for how long | Counter-play | First number (guess) |
|---|---|---|---|---|---|---|
| 1 | **Dead Arm** | Body Puncher | "Arm" meter on the victim. +1 pip for each body punch that lands **or** is blocked low by the arm. | His 2 **rear-hand** punches (e.g. Cross, Overhand) are off for the next exchange. | Slip body shots instead of blocking them (a slip adds no pip). Stay at Long, where body punches do not work. Lead with the lead hand. | 3 pips. |
| 2 | **Picked Apart** | Out-boxer (jab school) | Built on the approved **marks**. When 2 jab marks are standing, the out-boxer may cash both into Picked Apart instead of a heavy-punch cash-in. | His **Block High / Block Low are off on beats 2 and 3** of the out-boxer's next lead. Cover, slip and counter still work. | He knows exactly which beats are open, so he plans slips or a counter there. Clear marks by slipping jabs. A Guard answer wipes 1 mark. | Costs 2 jab marks. |
| 3 | **Heavy Arms** | Pressure / Volume | "Arms" meter. +1 pip each time he blocks anything. | His blocks stop **half their normal amount** until the bell, or until he spends one full exchange slot on a Guard "shell and breathe". | Slip and move instead of blocking, since the meter shows how close it is. Pay the slot to end it early. | 6 blocks in a round. At most **once per fight** (see §5). |
| 4 | **Cut Off the Ring** | Pressure / Ring General | Ring track (BGG Tug of War): ropes, mid, centre, mid, ropes. Each Step In by the presser at Mid or Close pushes the victim 1 step toward his ropes. | On the ropes, his **Step Back cards (up to 2) are off** for the next exchange. | Step In himself, win the Lead, or use an Out-boxer escape trait (cheaper step). The marker moves back 1 step after the effect. | 3 steps from centre to ropes. |
| 5 | **Gun-Shy** | Counterpuncher / Trickster | "Bit" meter. +1 pip each time he answers a **Feint** slot with a Counter (he bit). | His **Counter answer is off on beats 1–2** of the next exchange. | Answer suspected feints with a cheap Block, not a Counter. He can see the meter rising. | 2 bites in a round. |
| 6 | **Rocked** | Power Puncher | Head meter with a marked "wobble" line. A head crit, or 2 heavy head punches landing in one exchange, crosses it. | His **next lead is capped at 2 cards** (2 slots off) for one exchange. | Guard high when the meter is near the line. A Chin trait raises the line. Do not lead from Close against him. | The line is reached by 1 crit, or 2 heavy head punches in one exchange. |
| 7 | **Telegraphed** | Ring IQ | Built on the **? strip**. A slot read to **name** level ("Overhand") **and** answered correctly stamps that card "READ", visible to both. | Up to **2 READ cards go to his tired pile** for the next exchange (BGG Action Retrieval, used only as an effect). | Break habits so the strip cannot name his cards. Feint in that slot. It fits READSTRIP1 Rule 5: once he is read, he must change. | Needs a name-level read and a correct answer. Max 2 cards. |
| 8 | **Punched Out** | Chin / Durability (rope-a-dope) | "Tired" meter on the **attacker**. +1 pip each time one of his punches is Covered (absorbed on the guard; the coverer still takes a little damage). | His **2 most expensive punches cost +1 stamina and -10 hit %** for the next exchange. | Stop throwing into the shell: feint, go to the body, or reset. The meter is on his own portrait, so he sees it. | 4 covered punches in a round. |

Notes on the eight:
- **Range of surprise.** Effects 1, 4 and 6 take away *what he throws or where he goes*. Effects 2, 3 and 5 take away *how he defends*. Effects 7 and 8 punish *habits and over-commitment*. Together they push every school's path to victory (2.20).
- **Push Your Luck is built in.** Rocked and Punched Out are earned by risking damage. Heavy Arms is earned by the victim's own safe choice (blocking), which makes "always block" a losing habit. That supports the Rock-Paper-Scissors loop (2.16).
- **Real boxing anchors.** Working the arms and body to slow a man's hands, cutting off the ring, drawing the counter with a feint and the rope-a-dope are well-known boxing ideas [memory]. I did not source them this pass. The feint and the "count what follows the jab" ideas are sourced in READSTRIP1 (Heavy Bag Pro).
- **The 71% / 50% numbers.** Effects 2 and 5 hand the *defender* exact knowledge of a weak window, and Telegraphed rewards reading. All three should lift answering above guessing. Check this in bot runs: a sharp reader should land between 50% and 71%, as READSTRIP1 set out.

## 5. Build first, and the one not to build as written (MY VIEW)

**Build first:**
1. **Picked Apart** (the owner's "guard off beats 2–3").
   - It builds on the approved jab marks, so there is no new meter.
   - It gives the out-boxer's jab a payoff.
   - The victim knows the exact open beats, so it creates a read for both men instead of a coin flip.
2. **Dead Arm** (the owner's "disable 2 attacks").
   - It is easy to show: 2 rear-hand cards greyed for one exchange.
   - It needs only the Tags step.
   - It gives the Body Puncher his stamina-and-arms path.
3. **Cut Off the Ring.**
   - It uses our ranges, adds one readable track (Tug of War), and gives Pressure a reason to step in.
   - The victim always sees the ropes coming.
- **Wait on Telegraphed** until the ? strip exists. It is the best long-term fit with that work.

**Do NOT build as written: "lower guard for 1 round".**
- **Why.**
  - A round is about 10 exchanges, a third of the fight.
  - Our defence is already close to guessing (50% vs 71%). Removing or lowering the guard for 10 exchanges makes the victim's answers nearly pointless for a third of the fight. That is a lock-out.
  - It is also the snowball BGG warns about under Take That ("a dramatic change in the players' position of power over a relatively short period of time").
  - Both other owner examples last one exchange. This one is about ten times longer.
- **The change (Heavy Arms, effect 3):**
  - It is **earned by the victim's own blocking**, on a visible meter of 6, so he can avoid it by slipping and moving.
  - It **weakens** blocks to half instead of switching the guard off.
  - It lasts **until the bell or until he pays one Guard slot to recover**, whichever comes first.
  - It fires **once per fight**.
  - It keeps the owner's flavour (arms dropping late in a round) without the lock-out.

## 6. What I'm least sure about
- **Example games.** Games marked BGG-tagged were checked against BGG's own data on 5 Dec 2026. Yomi's exact attack, throw and block rules, and the boxing anchors in section 4, are [memory].
- **The list date.** It is the 18 Nov 2026 Wayback snapshot, because the live page refused fetches. BGG may have added entries since. The count was 200.
- **The "Combo" gap.** I found no Combo mechanic in the 200, and BGG's Chaining means map chains. If the owner meant a specific BGG page by "Combo", it is not on this list.
- **All first numbers** (pips, thresholds, -10 hit %) are guesses for bot testing. They are not measured.
- **Block values.** I do not know our real block values, so "half" in Heavy Arms is relative.
- **Assumption:** "one turn" means one exchange.

*End of BGGMECH1.*
