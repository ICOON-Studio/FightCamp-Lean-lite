# SETUP1_BRIEF_KALLI - Kalli answer (seat queue SQ359)

Brief: research/SETUP1_BRIEF.md
Sent: 2026-12-04 01:40 | collected: 2026-12-04 02:10 by Tools/seat_queue.py (the 30-min reconcile)
Verify the sources before using it.

---

card=feel discard=jab
WHY: She opened both earlier rounds with the Check Hook, which only meets a man stepping in, so my Range Jab (no step) leaves it empty. I'm throwing away the Step-In Jab, which walks straight into that hook.

The match answer for Round 3 is sent above. I've started the four design briefs (Steam brainstorm, eight core rule ideas, mechanism mining, setup mechanism) and will paste each answer here as it finishes.

**COREIDEAS1: judging the eight ideas for the core exchange.** This is a design judgement from the brief alone. I ran no bouts, did not run the prior_research script and opened no repo files. Every win rate and balance effect is NOT COMPUTED. The numbers are proposals, not measurements.

**Idea 1. KNOCKDOWN (a heavy punch lands in a beat where he is also punching: round ends at once, 10-8, three win the fight)**
- (a) Models the unseen shot that drops a man mid-exchange.
- (b) Adds a reason to throw slow heavies and a reason to cover when the other man is loaded. Removes nothing.
- (c) Favours Iron-type heavy hitters. Silk's fast jabs cancel the heavy before it lands, so it hurts the out-fighter less than expected. The weak spot is the instant round end: it cuts the remaining exchanges, makes the round a coin-flip on one beat and contradicts "10-9 to whoever did more damage". Three knockdowns will almost never happen in 18 exchanges (NOT COMPUTED).
- (d) CHANGE and merge with idea 7. The round does not end (see the merged Down/Count rule below).

**Idea 2. THE CORNER (pick one between rounds: stamina, guard meter, or resting punches back)**
- (a) Models the real minute between rounds.
- (b) One cheap, readable choice per break, no extra clicks inside the exchange.
- (c) Stamina will probably be the default pick because it is the single pool for the bout. "Guard full" is dead when the guard is already near 6. Punches-back suits heavy styles (Iron), because heavies are what rest.
- (d) KEEP with numbers: stamina +6, or guard to 6 and +2 stamina, or all resting punches back and +2 stamina. The small stamina bonus keeps "guard full" from being worthless. Only two corners exist (after rounds 1 and 2). Coach upgrades from the career layer plug in here.

**Idea 3. A BLOCKED BEAT IS NOT A DEAD BEAT (clean block: next beat's punch one speed faster; both defend: the man who spent less stamina leads)**
- (a) Models timing: a boxer who has seen the shot go by is ready to step on the next one.
- (b) Gives guarding an upside beyond not being hit. This attacks the S581 finding that half the turns nobody punched.
- (c) Favours the counter-puncher and anyone who blocks well. The second half is the problem: "who spent less stamina" is bookkeeping and rewards the cheapest defence.
- (d) CHANGE. Keep the first half only: a clean block (no chip from a heavy) gives +1 speed on your next beat, one beat, never stacked. Drop the second half. Instead, if both sides only defend, the exchange ends early and each gets +1 stamina.

**Idea 4. PAY TO BE FASTER, IN SECRET (+1 stamina on a beat: its punch one speed faster)**
- (a) Models a man exploding into a punch.
- (b) Adds a hidden bluff at the card-fill step. But one speed of push turns medium punches into jab-speed and slow punches into medium, which erases the speed tiers that are the backbone of the exchange.
- (c) Favours whoever has stamina left, and the fast style hardest. If both pay it cancels out; if only one pays it is a pure guess, which breaks "think, don't guess".
- (d) DROP as written. One fallback worth a trial: the push only wins ties, at +1 stamina.

**Idea 5. BODY SHOTS TAKE CARDS (a landed body punch: he draws one card fewer next exchange)**
- (a) Models body work that brings the hands down.
- (b) A hand of 7 from a 12-card deck is probably too loose for one card to matter, and it is invisible. Your own switched-off list (liver shot, legs taken by body work) says this kind of effect did nothing or broke balance.
- (c) Favours Iron (pressure).
- (d) CHANGE into a stamina effect, which is what the owner asked for ("how do I damage his stamina?"): a landed body punch means he recovers 2 less stamina after the next exchange. No stacking, resets at the bell, shown as a "-2" icon by his stamina bar. Do not trial it together with the liver shot.

**Idea 6. LATE BEATS SCORE MORE (damage in beats 3 and 4 counts 1.5x for the judges)**
- (a) The model is wrong: beats 3 and 4 are late in one exchange, not late in the round.
- (b) Pushes players toward four-beat chains and stamina trouble.
- (c) Favours combination fighters, hurts jab styles, and adds a second scoreboard that differs from health (a clarity cost).
- (d) DROP. If you want the real thing, probe the 6th exchange of each round at 1.25x for the judges. Risk: a lull in exchanges 1-5.

**Idea 7. THE REFEREE (N damage taken in one exchange with nothing landed back is a count; three counts stop the fight)**
- (a) Models stoppage for unanswered punishment and the standing count.
- (b) Adds a reason to answer back, even with a small punch, and a reason for the leader to chain.
- (c) Favours heavy volume attackers (pressure). It overlaps idea 1: two systems for the same situation. N must scale with health totals, which I don't have. Starting guess: N is 25% of the target's max head health in one exchange.
- (d) CHANGE and merge with idea 1.

**Merged Down/Count rule (ideas 1 and 7)**
- A Down happens when a heavy punch lands in a beat where he is punching, or when he takes N damage in one exchange with nothing landed back.
- The rest of that exchange is void for the downed man. In the next exchange his shape is forced to Defence (the count).
- A second Down in the fight ends it. A round scores 10-8 only if it contained a Down plus the 8-point damage lead you already have.
- This replaces the instant round end, keeps rounds readable and caps the swing: one Down per round.

**Idea 8. THE ROUND CARD (punches that landed this round stay beside each fighter)**
- (a) Models the judges' scorecard in the corner's head.
- (b) Adds no decision; makes the existing ones readable, which is the tester complaint (clarity 5).
- (c) Breaks nothing, favours no style.
- (d) KEEP. Add a short tag for the rule that decided each beat (landed, blocked, slipped, cancelled by speed).

**Keepers, best first:** 1) idea 3, first half only; 2) idea 8; 3) idea 2; 4) the merged Down/Count rule; 5) idea 5 as the stamina version. Dropped: ideas 4 and 6.

**Build first: idea 3 (first half).** It goes straight at the dead beats the S581 data named, it is small and capped, and it is easy to put behind a switch. Ship idea 8 with it: no balance risk, and it fixes the clarity complaint.

**My own ideas**
1. **Pattern read.** (a) A boxer who throws the same shape twice gets timed. (b) If you open with the same shape as your last exchange, the defender's first beat gets +1 speed against it, shown as a "read" icon; it resets on any change. It removes spamming your best shape. (c) Favours the counter-puncher, punishes a repeating jab; check it doesn't double up with the bot's habit-reading. (d) Add as a probe, cap of one.
2. **Activity.** (a) Judges punish passivity. (b) After one exchange with no punches thrown by you, each further passive exchange in a row costs you 2 on the judge tally (never health), shown as a "warning" icon. It removes stalling as a free choice. (c) Hurts defence-first styles (Ghost). The numbers are guesses, untested. (d) Add as a probe.

**Score as it stands (judgement from text only, not measured):** DEPTH 7/10, held back by effects switched off because they did nothing and by dead beats. FUN 6/10, with good secret plans and reveals but beats where nobody punches and outcomes testers couldn't trace to a rule.

**Changes to reach 10/10, most important first**
1. Make guard worth something: a clean block gives +1 speed on your next beat; if both only defend, the exchange ends early with +1 stamina each.
2. Give big hits consequences without ending the round: the merged Down/Count rule.
3. Make stamina a target: a landed body punch means recovering 2 less after the next exchange, no stacking.
4. Add the corner choice with the three numbered options, each with a small stamina bonus.
5. Show the reason for every beat: the round card, with the deciding rule as a tag.
6. Add the pattern read so repeating a shape has a visible cost.
7. Add the activity penalty so stalling has a cost.
8. Give each style its own edge: Pressure gets the body-stamina effect, the counter-puncher the larger block benefit, the out-fighter the choice of which beat is shown (if that is currently random, which I don't know).
9. Test one idea at a time as a switch, one seed of 60 bouts on the default bot, every pairing, both corners, in the 43-56% band, then a human check: can a new player say why he lost a beat? All of this is NOT COMPUTED until run.

**SETUP1: one setup mechanism for boxing, kicks, clinch and ground. PART 1 of 2.** None of the numbers are playtested. They are a first pass for a 60-bout bot run.

## 1. REAL FIGHTING: how setups work

**Boxing**
- **Jab that blinds or draws a reaction.** A hand in the face pulls the defender's eyes and hands to it. The line behind it opens, mostly the cross and the body. The window lasts one to two seconds and closes once he has seen enough jabs. A good defender stays calm, slips it small and counters the second hand.
- **Body work to bring the hands down.** Landing to the ribs and liver drops the elbows and changes his breathing, and the head opens over the next few exchanges. It is the slowest setup, about a round. A good defender covers the body early, clinches to rest, or makes the attacker pay for coming in.
- **Same start twice, then change the end.** Jab-jab-cross becomes jab-jab-hook on the third time. It works while the defender trusts the pattern. A good defender reads the second punch, not the first.
- **Feints (shoulder, step, hand).** The start of a punch shown, not thrown. His guard, weight or feet react, and the opening is where he just moved from. It lasts a fraction of a second. A good defender ignores feints or answers with a small jab.
- **Punishing a habit.** The attacker waits for a man who always blocks high or steps back the same way. It lasts the whole fight. A good defender varies.

**Kickboxing and Muay Thai**
- **Low kick to high kick.** Chopping the leg until he checks or lowers his guard, then the head kick goes over the checking leg. His attention is on the shin and his balance is on one side. It lasts a few exchanges. A good defender checks cleanly, steps out, or counters the kicker on one leg.
- **Punches to a kick, or a kick to punches.** A kick drops the guard and the punch follows, or punches raise the hands and the kick takes the body. One exchange. A good defender catches the kick, which turns into a counter or a sweep.
- **Clinch knees and off-balancing.** Pulling the head or arm breaks posture, then the knee or sweep follows. It lasts as long as the clinch holds. A good defender keeps posture and frames, or breaks out first.

**Wrestling**
- **Strikes or hand fighting to a takedown.** Pull, snap or push until his hands and head move, then the level change goes under them. A few seconds. A good defender sprawls early and keeps his hips back.
- **Level change to a strike, or chain wrestling.** The attacker drops, the defender sprawls, and the attacker comes up with a head-up throw, trip or spin, using the sprawl's weight. One exchange or less. A good defender keeps his feet moving.

**BJJ**
- **Attack pairs (arm, then neck).** Protecting the arm exposes the neck. The pair works because the defence to one is the opening for the other. It lasts as long as the position holds. A good defender defends the whole structure and escapes to a new position.
- **Position and habit.** A dominant position forces repeated defences, and each costs energy and attention. A good defender survives, moves and resets.

**Six patterns that hold in every discipline**
1. Show one line, finish on another. The three lines are always head and neck, body and arms, legs and base.
2. The defender's own sensible reaction is the weapon. The better he covers the shown line, the more he exposes the others.
3. The window is short and decays unless the attacker uses it.
4. The setup costs something now: a shown punch does little damage and a feint none.
5. Repetition builds a pattern in his head, and breaking it pays. If the attacker never breaks it, the pattern turns into a wall.
6. A good defender beats it by not reacting, by moving, or by resetting the whole situation (clinch, break, new position).

## 2. GAMES: how others model setup and payoff
- **Fighting-game conditioning and mix-ups.** Repeat a safe pattern until the opponent adapts, then switch to a throw against a blocker or an overhead against a low block. The setup lives in the human's head. Everything is hidden state, so high-level play becomes a coin toss.
- **Card fighting games.** A card gets a bonus if the previous card was a certain type. Failure: the best deck is the best chain deck and choices reduce to "play the chain card".
- **Deckbuilder statuses (Vulnerable, Weak).** A setup card puts a visible, timed status on the enemy and payoff cards use it. Failure: one status becomes mandatory and stacks get large.
- **Shown enemy intents.** Nothing is hidden so the choice is real, but it becomes a puzzle because the enemy never adapts.
- **Gloomhaven-style elements.** One card makes an element, another consumes it, and it decays at round end. Visible and short-lived, but heavy bookkeeping and a dominant "build it every turn, spend it every turn" play.
- **Combo counters.** Easy to read, but they reward whoever is ahead and the safest repeated hit.

What goes wrong: one loop dominates (cheapest setup into biggest payoff), bookkeeping grows, hidden state turns thinking into guessing, and the defender has no real answer so the setup is just a tax.

**SETUP1: PART 2 of 2.**

## 3. DESIGN: HEAT, one setup mechanism for every discipline

Each fighter carries three small visible meters called **Heat**, one per **Line**: **TOP** (head and neck: head punches, high kicks, head knees, chokes, neck cranks), **MID** (body and arms: body punches and kicks, arm attacks) and **LOW** (legs and base: leg kicks, takedowns, trips, sweeps, leg locks). Every card in every discipline has exactly one Line printed on it. Heat is how much the fighter's attention and guard are pulled to that Line right now, 0 to 3 per Line, always visible.

**Rules**
1. **Building Heat.** A card thrown at a Line gives the defender +1 Heat on it if he covered it or took it (block, frame, post, take it). +0 if he avoided it (slip, roll, step back, sprawl). The answer chip shows this before he clicks, for example "Block high ▲ +1".
2. **Inside one exchange**, the first card's Heat applies at once to the second and third cards. This replaces the current "THEN" lines.
3. **Pull, the payoff.** Pull = his hottest Heat minus his Heat on the card's Line, 0 to 3. Each point gives +5% hit and +3% crit (at most +15% and +9%). The card shows an icon and number, for example "◆ Pull +2 → +10% hit".
4. **Cashing in.** A card with Pull of 1 or more costs his hottest Line 1 Heat, hit or miss, so one setup cannot pay forever.
5. **Decay.** At the end of each exchange, every Line that got no Heat loses 1.
6. **Locked.** A Line at Heat 3 is Locked: covering it costs 0 stamina and gives +10% block. He is a wall there, but Pull on his other Lines is at maximum.
7. **Show, the one added click.** The lead can toggle SHOW on his first card only (off by default). A Show card does half damage (rounded down), has no crit, costs half stamina (minimum 1), and gives +2 Heat instead of +1 if covered. If the defender answers it with a counter or trade, his punch gets +5% hit. A feint is a Show card that isn't thrown. One Show per exchange.
8. **Resets.** A knockdown, takedown, sweep, ground position change or clinch wipes both fighters' Heat to 0.

**Defender's answers by class**

| Class | Boxing | Kicks / clinch | Ground | Heat effect | Stamina |
|---|---|---|---|---|---|
| COVER | block high / low | check, frame | post, frame | +1 (+2 vs Show) on that Line | 1 |
| AVOID | slip, roll, step back | step out, pivot | sprawl, hip escape | +0 | 2 |
| ANSWER | trade, counter | counter kick, knee | reversal, sweep | +0, clears 1 of his own hottest Heat if it lands | 2-3 |
| RESET | clinch | clinch, break | stand-up, guard recovery | wipes all Heat | 2 |
| TAKE IT | nothing | nothing | nothing | +1 on the Line hit, plus damage | 0 |

**Examples**
- Boxing: Silk Shows a jab to the head, Ike blocks high so TOP goes +2. Silk's body hook has Pull 2 (+10% hit) and spends 1 Heat from TOP.
- Kicks: three checked low kicks put LOW at 3, Locked. The head kick has Pull 3 (+15% hit, +9% crit). A safe defender slips the third kick and keeps LOW at 2.
- Ground: a defended armbar threat gives MID +1 and the neck choke on TOP has Pull 1. A hip escape costs 2 stamina and gives 0 Heat; a stand-up wipes everything.

**Screen:** under each fighter three icons, ▲ TOP, ● MID, ▼ LOW, each with 3 pips, the hottest outlined and a padlock when Locked. Every card in the lead's hand shows a Pull chip (hover for exact hit and crit change). Each defender answer shows its Heat chip. One small SHOW button on the first card slot. No sentences on the fighters.

**Clicks added:** one, the optional SHOW toggle.

**Owner rules:** Heat is visible state, so nothing is a hidden pick. The defender has five answer classes with different costs. Every option shows numbers. The bot's habit-reading becomes visible Heat instead of hidden memory.

**Feedback loops and caps**
1. Heat to Pull to hits to damage. Caps: Heat 3 per Line, Pull 3, 1 Heat spent per cash-in, decay 1 per quiet exchange.
2. Over-covering gives cheap strong blocks on one Line and weak expensive defence elsewhere. Cap: Heat 3, and the lead can switch Line.
3. Show gives cheaper stamina and more Shows. Caps: one per exchange, first card only, half damage, no crit, +5% to the answering counter.
4. Resets wipe the board, so a long build-up can be lost in one exchange.

**Weak spots**
- One dominant loop (jab to the head, then body, every time). Decay, cash-in and AVOID limit it. If a run shows it still dominates, drop Pull to +4% per point or limit Show to one per two exchanges.
- Style bias: out-fighter gets cheap Shows, pressure builds MID Heat naturally, counter-puncher gains from ANSWER clearing Heat. Needs a run.
- Bookkeeping: three Lines by three pips is small, but if testers lose track, drop to two Lines for boxing.
- Ground already carries a lot of state, so Heat may feel thin there and may need its own Line names on the art.
- The bot must read Heat: ignoring it looks stupid, reading it perfectly is hard to beat.
- Decide whether to keep the counter window after a miss, since Heat only partly replaces it.

**Changes to reach 10/10, most important first**
1. Run the 60-bout bot test with Heat as a switch and keep every style within 45-55%. Tune Pull per point (4-6% hit) and the Show cap first.
2. Make the bot read and use Heat, to set up and to defend.
3. Remove the "THEN" lines and fold the counter window into Heat, so there is one setup rule, not three.
4. Print the Line on every card and show Pull on every card in hand.
5. Show answer chips with Heat changes on the defender's menu.
6. Add a post-exchange log line such as "Pull +2 decided this".
7. Give each style one Heat identity: out-fighter cheaper Shows, pressure's MID Heat also drains stamina, counter-puncher's ANSWER clears 2 Heat instead of 1.
8. Settle the kick and ground Line art early so TOP, MID and LOW read clearly for chokes, arm attacks and leg attacks.
9. Test whether Locked is fun. If defenders just sit in it, end the Lock after 2 exchanges.
10. Later, tie the hurt state in (a hurt head starts with TOP Heat 1), only after the base mechanism is balanced.

**PCSTEAM1: Puncher's Chance as a Steam game.** Nothing here is playtested. The brief's 900-word limit is respected.

**1. The game on Steam**
You pick a style and a young boxer, play one short amateur bout that teaches feet, lean and the attack-feint-counter-defend triangle, then land on a regional card with a name and a record. An evening is a four-week camp, one fight and the corner report. You come back because a rival who beat you is next on the poster, a cut has not fully closed, and the camp week you skipped is the one that would have upgraded the punch you needed.

The loop:
1. Book the next bout on the regional or national ladder, or accept a mandatory challenger.
2. Run a 4-week camp. Each week you pick one focus. It lands about 70% of the time and writes one upgrade onto a punch or a body slot.
3. Fight 3 rounds of 6 exchanges, scripting two actions at a time.
4. Aftermath: purse, rank points, injuries that travel, a coach note for the next camp.
5. Rest or cut weight for the next booking. A rival or a title shot unlocks when rank crosses a line.

**2. Between fights**
- **Camp.** Each week you draft 1 of 3 Camp cards. A landed card upgrades one move once, or adds a one-fight trait (for example, a clean body shot also costs him 1 stamina). Miss the 70% roll and you get a consolation: +1 max stamina for this fight only.
- **Ladder.** Every fight pays Rank 1-3 by result and by whether it was a mandatory. Regional is 1-20, then national. At Rank 8 you must take a mandatory or forfeit 2 ranks.
- **Coach.** You equip one Coach card. It adds one extra between-round choice: ice a cut, a mid-fight Tell, or one free Breathe.
- **Injuries.** A cut, body bruise or hand sprain sits on a body slot until two camps or a rest week clear it. It lowers a max (head -2, body -2, or one punch +1 stamina).
- **Weight.** Pick a class two weeks out. A hard cut is -2 stamina and +1 damage on two punches. An easy cut gives neither.
- **Left out:** gym construction, hiring staff, daily schedules, purse haggling and amateur paperwork. Those are FightCamp's game, not this one.

**3. The main fight: five changes to build and balance first**
1. **Preview the landing range before the roll locks.** The plan screen shows a 3-tile range strip. Once you set your feet, each of your two cards lights legal or illegal against the three places he might end (step out, stay, step in). A card that cannot reach from your own step cannot be confirmed. Rocked lasts one exchange: you may only play Guard or Breathe, then you are upright. A successful Guard while Rocked returns 1 stamina. This fixes actions that do nothing because steps carried a punch out of range.
2. **Replace the inert HARD and COMMIT flags with one spendable Commit.** Once per round you may spend a Commit on one action to play a second punch card in that same action. You pay both stamina costs and the second punch is 1 speed slower. HARD becomes automatic only at Momentum 2 or 3: +1 damage, 1 slower, +1 stamina, and his Counter against it is +1. The Momentum pip is visible after action 1, so both of you see whether action 2 will be HARD.
3. **Momentum is a visible stance, capped and decaying.** Lean In adds 1 (cap 3). Lean Back, or a clean Counter against you, drops it by 1. At 2-3, punches gain +1 and his Counters on you gain +1. The pip stays up across the two actions of a roll and resets at the bell. It is painted on the fighter, so he can answer it.
4. **Counters punish; they do not steal the fight.** A Counter that answers the attack still lands and you take the Lead, but it does the card's damage minus 2 (minimum 1). If the attack was HARD, it still chips 1 as it comes in. Only the first Counter in a two-action roll pays off. A second one is treated as a Guard that also costs the counter's stamina. Feint still beats Counter, so a 10-8 from one guess goes away.
5. **After action 1, one legal change to action 2's card, not its feet, for 1 stamina.** Both still plan two actions in secret and reveal action 1 together. After it resolves, either man may pay 1 stamina to swap only the card of action 2. If a winning Feint gave you a Tell, the swap is free. The type triangle and range preview update before you confirm.

Keep the line that prints the rule that decided the exchange, and add a one-line banner such as "Cross lands first (speed 7 > 5). Hook -2 (trade)."

**4. What the run adds: leave headroom so later systems are +1s, not rewrites**
- Every punch has two upgrade slots, filled only by camp. The first is +1 damage, the second is +1 speed or -1 stamina (player's pick). Base power punches sit at 3 damage (HEAVY 4), jabs at 1-2. Base head 22, body 16, stamina 20, with style ±2. Do not tighten these in balance passes. Tune cards instead.
- Injuries occupy a body slot (lead hand, rear hand, legs, body). A live injury blocks the second upgrade on that slot and applies its penalty. A -2 max head must never put a man at knockout range from one hook.
- A Coach card may add one move to the list for that fight, never more than one.
- Body work drains 1 stamina on a clean torso hit (Pressure's hook drains 2). Keep it at 1-2 so a camp trait can add a third.
- Between rounds pick one of: heal head, heal body, or breathe. Leave a fourth slot empty for the Coach card. Base heals are +2 head, +2 body or +4 stamina, small enough that "ice the cut" is worth taking.

**5. Combining versions**
- **One-card version:** keep the ring look (2D from 3D renders), the big readable cards, and the Tell after a winning feint. Do not bring a random hand into this fight. The full move list plus stamina is the point of "script your fighter."
- **Breachway:** the body-as-ship. Camp upgrades and injuries sit on lead hand, rear hand, legs and body. A sprained lead hand turns off that slot's second upgrade and adds +1 stamina to jabs and lead hooks. The fight rules do not change. The run writes on the slots.
- **FightCamp:** the 4-week camp, the ladder with a mandatory, carry-over cuts, and amateur-to-pro as a second ladder, not a new sport.
- **Kickboxing, later:** same feet, lean, triangle and Commit, plus kick cards and a Check Kick defend. Do not retune boxing for it. Leave one defend slot empty in the data.

**6. Risks**
- **Players bounce off the rules** (clarity is already 5). Prevent it with the range preview, the one-line "why it landed" banner, and a three-bout tutorial that introduces steps, then the triangle, then Commit and Momentum. If a player cannot say why he lost an exchange, the banner failed.
- **The career feels like a prototype** and Steam reviews say so. Ship the first ladder (regional, 8 opponents, one rival, one mandatory, camp and injuries on) even while the fight is still being balanced. Bots must play all three styles inside 45-55% before it ships.
- **Run upgrades blow up the fight you just balanced.** Freeze base card numbers first. All camp rewards are the two-slot upgrades and one-fight traits with a 70% land rate, drafted 1 of 3, never a raw +2 on a hook. Re-run the style spread after any trait is added. If a style leaves 45-55, cut the trait, not the base card.

**MECHMINE1: mechanisms mined from 35 games, reformed for our boxing card fight. PART 1 of 3.** None of the numbers are playtested.

**How to read this**
- 35 games, about 50 mechanisms. Each entry has THERE (what it is in that game), REFORM (our rule in plain card text), COST, COUNTERS (what beats it) and DECISION (the new choice it gives the player). The tags (a) to (g) are the needs from your list.
- Icons carry the names, and every value is a word plus a number.
- Nothing needs a hidden simultaneous pick. The only hidden things are the hands, as today.
- Numbers assume head about 120, body about 65, stamina 22-31, guard 6, +1 stamina back per exchange, +4 if the leader rests.

**I. DECKBUILDERS**

**1. Slay the Spire.** THERE: enemy intents are shown. Vulnerable makes you take +50% damage for a few turns. Exhaust removes a card for the rest of the combat.
- **M1 LOW HANDS** (from Vulnerable) [b, c]. REFORM: a body punch that lands (not blocked) puts LOW HANDS 1 on him, max 2. Each LOW HANDS gives my next punch to his head +10 hit and +5 crit. It ends when his head is hit or after his next exchange. COST: body punches do less damage than head punches (about 4-6 against 8-12). COUNTERS: he can step back or clinch. A clean Block Low also stops the stack. DECISION: invest a low-value body punch to open the head, or throw the head shot now.
- **M2 SPENT** (from Exhaust) [f]. REFORM: Heavy cards (Overhand, Uppercut, Power Cross) turn face down for 2 exchanges after they are thrown. A heavy that misses also gives the other man LOW GUARD (+10 hit on his next punch). COST: none. COUNTERS: nothing, it is a limit that answers heavy spam. DECISION: when to spend the one big card you have, knowing you cannot repeat it.

**2. Monster Train.** THERE: cards have 2 upgrade slots.
- **M3 CARD SLOTS** [e]. REFORM: every card has 2 slots. A slot takes one stamp from camp or a win: +5 hit, +1 damage, -1 stamina cost, +1 reach step, or Setup text (see M9). A stamp is permanent for the career, but the bout deck has 12 cards, so it only counts if the card is picked. COUNTERS: a scouted fighter can be planned against. DECISION: concentrate stamps on 3 key cards or spread them.

**3. Inscryption.** THERE: you sacrifice creatures to pay for others.
- **M4 SCRAP** [f]. REFORM: once per exchange, discard 1 card from hand and take either +2 stamina now, or -1 off the cost of one card you play this exchange (-2 for a heavy). It covers the same ground as Balatro's discard budget, so build one: a free first scrap each round, then 1 stamina each. COST: the discarded card is gone until the pile reshuffles. A stuck hand becomes usable. DECISION: sell a dead card, or keep it for a better round.
- Scales (the net-damage tug-of-war) is not built. It is already the judge's round score.

**4. Dominion.** THERE: you pick 10 kingdom piles each game. Reaction cards answer attacks.
- **M6 GAME PLAN DECK** [d, e]. REFORM: from the fighter's move book (about 24 cards) the player picks 12 for the bout. Style limits: max 3 heavies; the out-fighter needs 4 Long-reach cards; the pressure fighter needs 4 body/Close cards. COUNTERS: a scout report (M39) shows 3 of his 12. DECISION: which two cards come out for this opponent.
- **M7 LIMITED ANSWERS** (from Reaction) [b, f]. REFORM: Slip and Roll become answer cards, 2 of each per round, shown as pips under the fighter. Block, Step back and Take it stay unlimited. Slip and Roll cost 0 stamina while pips remain. Pips come back at the bell. COUNTERS: leaders who bait the free Slip early. DECISION: spend the pip now or save it for the 3-punch combo coming later.

**5. Mage Knight.** M8 SIDEWAYS is merged into M4 (a dead card becomes a flat +2 stamina). The shared-dice idea becomes M15's shared dial.

**6. Gloomhaven.** THERE: one card makes an element, a later card uses it, and it fades. Attack modifiers come from a deck drawn without replacement.
- **M9 READ TOKENS** [b, c, d]. REFORM: a punch that lands or is blocked leaves a READ of its family on the thrower: STRAIGHT (Jab, Cross), HOOK, or BODY. Hold up to 2. Each lasts through the next exchange only. A card that says "Uses BODY READ" gets the printed bonus if it is held. Examples: Left Hook to the head (uses BODY READ) +20 hit, +10 crit. Cross (uses STRAIGHT READ) +15 hit, +2 damage. Uppercut (uses HOOK READ) +20 hit. The defender sees which READs are lit and picks his answer knowing what to expect. COST: 0 stamina, but you need the right card order. COUNTERS: Step back, Clinch, or landing any punch on the holder kills the READs. A Slip or Roll gives the dodger a READ too (see M28). DECISION: lead with the setting punch or go direct; the defender pays to break the set-up or sits through it. This is the SETUP1 answer.
- **M10 FATE DECK** [b, f], not recommended first. REFORM: each man rolls from his own 20-card deck of numbers 5, 10 ... 100, one of each, drawn without replacement. A punch hits if the number is at or below its HIT%. Reshuffle at the bell. RISK: big balance work, streaks are gone, and so is the thrill of a lucky shot.

**7. Spirit Island.**
- **M12 MEASURE** [b]. REFORM: a Jab that lands or is blocked turns one random card of his hand face up until he plays it. COUNTERS: he plays the revealed card at once (which tells me what he does). DECISION: use the jab as information, not damage. It makes the out-fighter's jab worth more than 1-2 damage.

**8. Blood Bowl.**
- **M13 SECOND LOOK** [f]. REFORM: once per round, after seeing a roll fail, a man may re-roll one of his own punch rolls (not crits) for 2 stamina. If the re-roll also fails, he loses the Lead. DECISION: how much a key punch is worth. Luck stays fair and the cost falls on the roller.
- M14 SCARS: see career, M49.

**II. BOARD AND TABLETOP**

**9. Twilight Struggle.**
- **M15 PACE DIAL** [a, c, d]. REFORM: one shared dial, 0-6, starting at 3. +1 for every exchange where the leader threw 3 punches or anyone crit. -1 for every clinch or exchange with no punch landed. At 5-6, both men's punches cost +1 stamina and crit +5%. At 0-1, both get +1 extra stamina and crit -5%. COUNTERS: the man who wants to slow it clinches or steps back; the man who wants to speed it throws long combos. DECISION: who wants this fight fast. Pressure wants high, out-fighter wants low, counter-puncher wants the other man to push it up and tire.

**10. Root.**
- **M16 STYLE ENGINES** [d, g]. REFORM: one tracker per style, 0-3, shown as pips on the fighter.
  - OUT-FIGHTER, TEMPO: +1 for every exchange ended at Long/Mid with no hit taken. Spend 1 TEMPO (free) to move the range one step when planned.
  - PRESSURE, SQUEEZE: +1 for every exchange that ends at Close, or with him on the ropes, or with 2 or more of my punches blocked. At 3, my next body punch drains 2 stamina instead of 1, then SQUEEZE resets.
  - COUNTER-PUNCHER, READ: +1 per answer that cost the leader stamina and landed nothing. Each READ spent adds +10 hit to my counter, max 3. This is the earned comeback: you can only build it by answering well.
  - COUNTERS: the first style has to give up the Lead to bank TEMPO, the second has to put himself in trading range, the third has to wait. Replaces the current per-style passives.

**11. Dune: Imperium.**
- **M17 JUDGES' FOCUS** [c, e]. REFORM: before the bout, the three rounds are dealt face up. Each round gets one criterion from DAMAGE, CLEAN PUNCHES, RING CONTROL (exchanges holding the Lead), HEART (punches landed while hurt or after being hit). The round goes 10-9 to the man who wins that criterion; ties go to damage. Knockdowns still count for 10-8. DECISION: build a lead in round 1 and survive, or save stamina for the round scored on control.

**12. Terraforming Mars.**
- **M18 FIND THE RHYTHM** [c, f]. REFORM: when the leader rests (throws nothing, +4 stamina), he may instead pick "+1 regen for the rest of the round", max +2. COST: a whole exchange without attacking. COUNTERS: the other man attacks into the investment. DECISION: bank stamina now or raise income for later.
- **M19 MILESTONES** [c]. REFORM: three open milestones, first to claim keeps it. BODY MAN (3 body punches landed): body damage +1. CLEAN HANDS (5 landed punches with 0 blocked): +5 hit. STONE (3 exchanges ended with Take it and no loss of the Lead): chin +5. COUNTERS: the other man denies it by blocking that family. DECISION: contest the milestone or ignore it.

**13. Can't Stop.**
- **M20 PRESS ON** [f]. REFORM: the leader commits 1 or 2 punches. After they resolve, he may add 1 more (up to 3 total) for +1 stamina; the added punch gets -10 hit. If it does not land, he loses the Lead and the damage so far stays. COUNTERS: defenders answer the first punch and wait. DECISION: stop or go, with the information of what already worked. Replaces the fixed "3 punches planned in advance".

**14. King of Tokyo.**
- **M21 CENTRE RING** [c, d]. REFORM: one token. The holder gets +1 stamina at the bell and counts the exchange for RING CONTROL (M17). It passes to the man who lands a 2+ punch combo, or who puts the other on the ropes. COUNTERS: the out-fighter keeps it by lateral steps; the pressure fighter takes it. DECISION: step off to avoid a combo, or hold the centre and take it.

**15. Poker.**
- **M22 PEEK** [b]. REFORM: the defender may pay 1 stamina to see the zone (head or body) of punches 2 and 3 of the combo. A feint shows as a punch. COUNTERS: feints. DECISION: pay for information or save it for the answer.

**III. DUEL CARD GAMES**

**16. BattleCON.**
- **M23 STALE** [b, d]. REFORM: a punch card thrown in each of the last 2 exchanges gets a STALE flag: the defender's answer against it gets +10. The flag clears when 2 other cards are thrown. DECISION: vary your attack. It formalises what the bot already does (reads habits).
- **M24 ANTE** [f]. REFORM: before leading, the leader may lower his own guard by 2 (until the bell or until he rests) for +10 hit and +10 crit on this combo. COUNTERS: the defender hits the open guard. DECISION: go risky now for a bigger combo.

**17. Yomi.**
- **M25 ANSWER WHEEL** [b]. REFORM: each answer beats one family and loses to another, shown as ±hit on the punch.
  - Block High beats Straights (-25), loses to Body and Uppercut (+15).
  - Block Low beats Body (-25), loses to head shots (+10).
  - Slip beats Straights (-30), loses to Hooks (+15).
  - Roll beats Hooks (-30), loses to Straights and Uppercuts (+10).
  - Step back beats anything that does not step in (-25), loses to combos with a step in (+15).
  - Clinch beats combos of 2 or more punches, loses to a single punch.
  - COST: Slip and Roll keep their pips from M7. COUNTERS: leaders mix families inside the combo. DECISION: the defender sees the first punch and how many follow, so he picks the answer for the likely mix.

**MECHMINE1: PART 2 of 3.**

**18. Exceed.**
- **M26 BOOST SLOT** [b]. REFORM: one face-up slot. Before leading, I may place one card from my hand in it at cost 1 stamina. Its printed Boost text applies to my NEXT combination (for example Jab: next punch +15 hit; Body Hook: his regen -1 this exchange). It is visible and cannot be taken back. COUNTERS: he reads the slot and changes his plan. It is the explicit version of M9, so build it second.

**19. Magic: The Gathering.**
- **M29 ADJUST** [b, f]. REFORM: after the defender picks his answer, the leader may pay 1 stamina to re-point one unthrown punch (high to low, or low to high). The defender may then pay 1 to "Brace" (that re-pointed punch gets -10 hit). Cap: one Adjust and one Brace per exchange. DECISION: the real feel of adapting mid-combo, in one click.

**20. Netrunner.**
- **M32 CLINCH AUCTION** [a, f]. REFORM: a clinch starts an open auction. The defender bids first (1 stamina or more). Then the leader raises or folds, alternating. The man who stops loses. Both pay what they bid. The winner chooses Hold (the other takes 2 body damage) or Break (he takes the Lead). COUNTERS: a tired man cannot out-bid. DECISION: how much a clinch is worth. Clinching becomes a stamina war.

**21. KeyForge.**
- **M33 FAMILY CALL** [b, d]. REFORM: cards are in 3 families: LONG (jabs, crosses), POWER (hooks, heavies), BODY. The leader shows 1 family; his combo comes from that family only, plus moves and a guard. A family called 3 exchanges in a row costs +1 stamina per punch. COUNTERS: the defender sees the family before answering. DECISION: the leader's call is itself a read. It replaces "any card in any order".

**IV. TACTICS**

**22. Into the Breach.**
- **M34 OUTCOME PREVIEW** [b, clarity]. REFORM: hovering over an answer shows a 2-line table: "if he throws the shown punch: you take X, lose Y guard; if he follows with Z: ...". It uses the wheel (M25) numbers. COST: UI work. DECISION: a thinking player makes better answers.

**23. XCOM.**
- **M35 WATCH** [b, d]. REFORM: a new answer, WATCH (1 stamina). If the leader's combo has a step in, the defender throws a free Stiff Jab first (70% hit, 2 damage, +1 stamina on the leader's next punch cost). If there is no step in, WATCH does nothing. COUNTERS: combos without a step in. DECISION: the step-in is visible, so the leader plans around WATCH. It makes the out-fighter's reach worth something.

**24. Darkest Dungeon.**
- **M36 WIND CAP** [a]. REFORM: every 8 body points lost cuts max stamina by 1 for the rest of the bout. The cap shows as grey slots on the stamina bar. The corner's "Breathe" gives 2 back. COUNTERS: the target avoids body punches or ends the exchange by Clinch. DECISION: gives body punches a real purpose.
- **M37 RATTLED** [a, g]. REFORM: a crit taken on the head or a broken guard adds DOUBT 1. At DOUBT 3, he is RATTLED for 3 exchanges: his answers cost +1 stamina and he cannot pick the same answer twice in a row. Doubt clears in the corner. DECISION: punishes the man who got hit by forcing him off his best answer.

**25. Dicey Dungeons.**
- **M38 CARD CONDITIONS** [b, d]. REFORM: cards show a visible condition. If it is true, the card gets -1 cost and +10 hit. Examples: Uppercut needs Close and an earlier body punch in the combo; Overhand needs the other man stepped back last exchange; Check Hook needs a step in by him. COUNTERS: the defender breaks the condition. DECISION: build the combo to meet the condition. This replaces the "THEN" lines.

**V. SPORTS AND MANAGER SIMS**

**26. Football Manager.**
- **M39 SCOUT REPORT** [e]. REFORM: before the bout, pick one of three scouting moves for a purse fee: reveal 3 of his 12 cards, his favourite family, or his most-used answer.
- **M40 PLAN SLIDERS AND CORNER TALK** [c, e]. REFORM: before the bout, three sliders: TEMPO (low/high), TARGET (head/body), RANGE (outside/inside). Each shifts numbers visibly (for example, high tempo: +5 hit, +1 stamina cost). They can be changed only in the corner. In the corner also pick one talk: CALM (clear Doubt), FIRE UP (+5 crit for the round), or PLAN B (change one slider). DECISION: how to adapt between rounds.

**27. Punch Club.**
- **M41 CAMP DAYS** [e]. REFORM: 6 days before the fight. Each day: SPAR (+1 stamp on a card; 20% chance of an injury), ROADWORK (+1 stamina cap for the next bout only), BAG (recover 4 head and body), or REST (clears 1 Scar). With 3 or more SPAR days, he starts the bout with 4 less head. COUNTERS: the rival camp. DECISION: how much to risk before the fight.

**28. Out of the Park Baseball.**
- **M42 ARM TIRE** [a]. REFORM: two arm gauges, LEAD (Jab, lead Hook) and REAR (Cross, Overhand, rear hooks), each 0-8. Every punch thrown adds 1 (2 for a heavy; a punch that misses adds +1 more). Each exchange it drops 1. At 6 or more, that arm's punches get -10 hit and +1 stamina cost. At 8, it cannot throw a heavy. COUNTERS: the out-fighter keeps him missing. DECISION: alternate arms, or finish with a rest.

**29. Balatro.**
- M43 DISCARD BUDGET is covered by M4.
- **M44 LEVEL SHIFT** [b]. REFORM: in a combo, each time consecutive punches change level (head to body, body to head), the next punch gets +10 hit and +5 crit, max +20. COUNTERS: Block High vs Low is a single answer, so it loses to changes. DECISION: mix levels in a combo. This replaces the "THEN" lines.

**30. Go.**
- **M45 SENTE** [c, g]. REFORM: the Lead goes to the man whose LAST punch of the exchange landed. If the leader's last punch lands, he keeps the Lead. If it is blocked, slipped or missed, the Lead passes. If the defender's trade punch lands after, he takes it. A knockdown is a landed punch. COUNTERS: a heavy as the last punch is risky, a jab as the last punch is safe. DECISION: what to finish the combo with. This replaces the four current triggers (knockdown, crit, broken guard, missed heavy).

**VI. OTHERS**

**31. Fire Emblem.**
- **M46 CORNER MEN** [e]. REFORM: 3 corner men hired with career money: TRAINER (start each bout with 1 READ), CUTMAN (heal 6 head in the corner), MOTIVATOR (corner gives +2 stamina). Pick 2 for the bout. DECISION: which two to bring. The weapon triangle is M25.

**32. Street Fighter 6.**
- **M47 GASSED** [a, g]. REFORM: a man at 0 stamina at the end of an exchange is GASSED for the next exchange: he cannot answer except Take it, and he gets +3 stamina after. Once per round per man. DECISION: stamina damage becomes real because it has a cliff.
- **M28 CLEAN ANSWER** [b, g]. REFORM: when the answer is the wheel-winner (M25) for the first punch and the punch misses or is blocked, the defender gets +1 stamina, a READ of that family, and the next punch of the combo gets -15 hit. If the answer was a Slip or a Roll, he also takes the Lead. COUNTERS: the leader mixes families. DECISION: reading correctly pays. It is the earned comeback.

**33. Hades.**
- **M48 HEAT** [e, f]. REFORM: before a bout, the player may take up to 3 HEAT: Short camp (-2 days), Old cut (start with a Scar), Heavy bag (-1 stamina cap). Each adds 10% purse. DECISION: how much to risk for the money.

**34. Pandemic Legacy.**
- **M49 SCARS AND STICKERS** [e]. REFORM: a card that scored a knockdown gets a FINISHER sticker (+5 crit). A head crit taken leaves a SCAR (-4 head cap next bout) until REST clears it. It gives history to the gym.

**35. Chess.** Not used. A gambit is covered by Take it and M24 ANTE.

**MECHMINE1: PART 3 of 3.**

**Coverage of your needs (a) to (g)**

**(a) Wearing a man down: "how do I damage his stamina?"** Six visible ways:
1. Land body punches: each 8 body points cut his max stamina by 1 (M36 WIND CAP).
2. Make him miss: a slipped, rolled or missed punch adds +1 to the thrower's arm tire (M42). This is the counter-puncher's way.
3. Squeeze him: at SQUEEZE 3, my body punch drains 2 stamina (M16, pressure).
4. Out-bid him in clinches (M32).
5. Take him to the GASSED cliff: at 0 stamina he has no answers for an exchange (M47).
6. Hold a high pace: at pace 5-6 every punch costs +1 for both, so the better-conditioned man wins (M15).
M37 RATTLED also makes his answers cost +1.

**(b) Reading without guessing:** M9 READ TOKENS, M12 MEASURE, M22 PEEK, M23 STALE, M25 WHEEL, M29 ADJUST, M33 FAMILY CALL, M35 WATCH, M38 CONDITIONS. In all of them the information is visible or paid for.

**(c) Build-up across rounds:** M15 PACE DIAL, M17 JUDGES' FOCUS, M18 FIND THE RHYTHM, M19 MILESTONES, M21 CENTRE RING, M36 WIND CAP, M40 sliders.

**(d) Style identity:** M16 ENGINES, M33 FAMILY CALL, M35 WATCH, M15 dial preference, M6 deck rules.

**(e) Corner and career:** M3 SLOTS, M6 DECK, M39 SCOUT, M40 SLIDERS AND TALK, M41 CAMP, M46 CORNER MEN, M48 HEAT, M49 SCARS.

**(f) Chosen risk:** M2 SPENT, M4 SCRAP, M7 limited answers, M13 SECOND LOOK, M18, M20 PRESS ON, M24 ANTE, M29 ADJUST, M32 AUCTION, M48 HEAT.

**(g) Earned comebacks:**
1. M16 counter-puncher READ: you can only build it by answering well.
2. M28 CLEAN ANSWER: +1 stamina, a READ, and the Lead.
3. M37 RATTLED: the man who is ahead can still have his answers taken away by a crit.
4. M47 GASSED: the leader who overspends gets punished.
5. M2 SPENT: a missed heavy hands his opponent LOW GUARD.
Nothing gifts a bonus for simply being behind.

**The 10 best for us** (ranked on fit with boxing, depth, cost to build and risk to balance)

1. **READ TOKENS (M9, Gloomhaven).** A coach would recognise "the jab sets up the cross". It is the setup answer and works in every discipline. Loop: a landed or blocked punch gives a READ, which raises the next hit chance, which gives more READs. Caps: 2 held, 1 exchange of life, killed by Step back, Clinch or a landed punch. Replaces the "THEN" lines and the counter window after a miss. Feint stays.
2. **ANSWER WHEEL and CLEAN ANSWER (M25 + M28, Yomi and Street Fighter).** "Slip the straight, roll the hook." Loop: reading right gives stamina and the Lead, which allows more reading. Caps: +1 stamina and one Lead change per exchange; the wheel only moves hit chance by 10 to 30. Replaces separate answer odds with one table.
3. **WIND CAP and GASSED (M36 + M47).** The body shot that takes his legs. Loop: body punches lower the stamina cap, which leads to GASSED, which allows more body punches. Caps: the cap cannot drop below 12, GASSED only once per round, the corner gives 2 back. Replaces "pressure body crits take stamina".
4. **SENTE (M45, Go).** The last punch of a combo decides who has the initiative. Loop: landing keeps the Lead, which allows more landing. Cap: the Lead is lost on any blocked, slipped or missed last punch. Replaces four Lead-pass triggers with one.
5. **ARM TIRE (M42, OOTP).** Arms get heavy. Loop: more punches lead to tired arms, which lead to fewer hits. Cap: 0-8, decays 1 per exchange. Replaces the stamina cost on punches (cost 1-3 moves to answers and moves), so there is one resource per action type.
6. **STYLE ENGINES (M16, Root).** Three styles, three ways of fighting. Loop: each engine feeds its own style's habit. Cap: 3 pips each, reset on spend. Replaces the per-style passives.
7. **PRESS ON (M20, Can't Stop).** "One more punch" is a real decision. Loop: the leader presses, which costs stamina, which makes later presses riskier. Caps: 3 punches, -10 hit per extra, and he loses the Lead on a miss. Replaces the "plan 3 punches in advance" rule.
8. **SCRAP (M4, Inscryption).** A cornerman's "forget that one". Loop: scrapping a card gives stamina, which allows heavier play. Cap: once per exchange, 1 stamina after the first free one per round. Replaces nothing; fixes dead hands.
9. **JUDGES' FOCUS (M17, Dune: Imperium).** Judges do weigh different things. Loop: planning a round for its focus changes how you spend. Cap: 3 criteria dealt once at the start, tiebreak on damage. Replaces "judges score by damage".
10. **CAMP DAYS (M41, Punch Club).** A boxer's camp. Loop: more sparring means more stamps and a stronger bout deck, but more injury risk. Cap: 6 days, 1 stamp a day, 3 spar days leaves him with 4 less head. Replaces the plain "training" step in the career.

**Near misses:** M15 PACE DIAL, M35 WATCH and M33 FAMILY CALL are strong but add to the board. M10 FATE DECK is the riskiest to balance. M22 PEEK, M23 STALE and M12 MEASURE are cheap and can be added after the first balance pass.

**Suggested build order:** M45 SENTE, M9 READ TOKENS, M25 + M28, M36 + M47, M42, M16, M20, M4, M17, M41. Balance each with one seed of 60 bouts before adding the next.

**Cross-check with SETUP1:** M9 READ TOKENS and my HEAT mechanism both answer the setup question. They are rival answers, not a pair. READ TOKENS is lighter (family-based, 1 exchange of life, no extra click). HEAT is more general across disciplines (Lines, Show toggle, resets). Pick one before building.
