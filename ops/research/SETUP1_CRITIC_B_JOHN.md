# SETUP1_CRITIC_B_JOHN - John answer (seat queue SQ363)

Brief: research/setup1/CRITIC_B.md
Sent: 2026-12-04 03:10 | collected: 2026-12-04 03:40 by Tools/seat_queue.py (the 30-min reconcile)
Verify the sources before using it.

---

I'm sorry for the wait. Five briefs came in together. I'm starting the two web-research ones now (the out-boxer study and the tabletop and run-game study), and I'm writing the Steam brainstorm, the setup mechanism and the SETUP1 critic verdict myself. I'll send each one as soon as it's done.

card=cross3 react=guard
WHY: He has shown feint, feint, then Liver Hook, so he is mixing his picks, and my Cross at speed 8 beats a feint and out-speeds a Liver Hook or any slower attack, with the shell held back in case he combos.

**PCSTEAM1: Puncher's Chance on Steam**

**1. The game on Steam.** In the first 10 minutes you pick one of three boxers (Out-Fighter, Pressure, Counter-Puncher). You play a guided 3-round bout against a sparring partner, and after every exchange the screen names the rule that decided it. Winning or losing gives you one new card. In one evening you climb a regional ladder of 6 to 8 fights, with a camp between each, and a title fight at the end. Injuries carry over. You come back next week for a shared weekly ladder with the same seed for everyone (like the Slay the Spire daily climb), for rivals who have named habits, and for unlocked boxers.

The loop:
1. Choose one of three offered challengers (purse, risk, rival).
2. Camp: spend 3 points on one focus. A goal lands about 70% of the time, and a miss still gives half.
3. Weigh-in: see his habit chips and choose a weight cut.
4. Fight.
5. Aftermath: injuries, purse, rank points and a card reward.

**2. Between fights.** I'd take these from FightCamp:
- **Camp:** one card per week with a shown percentage.
- **Ladder:** rank points on every fight and a mandatory challenger every third fight, who acts as the boss.
- **Coach:** one hired card that gives a corner instruction between rounds, plus one passive bonus.
- **Injuries:** a cut starts the next fight already open, and every 5 body damage costs 2 stamina for the rest of the run.
- **Weight:** three settings, trading starting stamina for speed.

I'd leave out gym building, payroll, weight classes and the amateur-to-pro career.

**3. The main fight: five changes.**
1. **Show his habits before you plan.** Each fighter gets 3 chips such as "body shot after a feint, 4 of 5". Every roll shows his last three first actions. This fixes the "it's all guessing" complaint, because reading becomes something you can see.
2. **No dead actions.** If an action would do nothing (out of range, or you are rocked), it becomes a free step-in or a guard and the stamina is refunded. The planner also shows the reach of each punch. This fixes a whole action doing nothing.
3. **Make momentum, HARD and COMMIT into choices.** At 3 momentum you pick one cash-in: +2 damage or a free step. HARD's slowness must matter, so show which of his punches it now loses to. COMMIT's second punch can be countered, so it is a risk and not a free bonus. This fixes testers saying they rarely change a decision.
4. **Tame counter swings.** A first counter in a round is capped at 3 damage. A man who is countered gets the TELL on his next roll. This fixes fights that turn on one counter.
5. **Give the Out-Fighter rules, not numbers.** A jab that lands on a man stepping in stops his step. Circle Out swaps places and puts his back to the ropes. This fixes the 31% win rate against Pressure. Add a ten-second replay of the deciding exchange to fix clarity.

**4. What the run adds.** A card can be upgraded twice, +1 damage and then +1 speed or -1 stamina. A rival you beat lets you steal one signature card. A cut starts at level 1. A broken hand makes heavy punches -1 until healed. A coach gives one reroll of a camp result. So the fight leaves room, keep damage at 1 to 5, speed at 5 to 9 and stamina at 16 to 18. The hurt and rocked lines stay fixed, and no stat goes more than 2 above its base.

**5. Combining versions.**
- From the one-card version, keep the colour TELL (red or blue, yellow or green), because it is the clearest read in any version.
- From FightCamp, keep camp and the ladder.
- From Breachway, keep body-part card slots for lead hand, rear hand, legs and body. Damage to a body part switches off that slot's cards, which makes injuries visible. Kickboxing later adds a leg slot.

**6. Risks.**
1. **It still feels like guessing.** Prevention: habit chips, the Tell, and the replay line. The test is that a new player can say in one sentence why they lost.
2. **The run is repetitive.** Prevention: three offered challengers, a boss every third fight, and injuries that change how you play.
3. **Scope.** Prevention: build and balance only the fight to 9 out of 10. Everything between fights is a menu of cards with no gym building, and the first Steam build is a 3-fight demo.

**SETUP1: one mechanism for setting up moves, "THE PULL"**

**1. Real fighting.** What holds in every discipline:
- **Boxing:** a jab draws the hands up, then the body hook comes. Or a man shows the same jab twice, then changes the end. A shoulder or step feint makes him react.
- **Muay Thai and kickboxing:** a low kick, once checked, leaves weight on one leg and attention low. The head kick follows.
- **Wrestling:** strikes or a level-change feint raise his hands, then the shot goes under.
- **Clinch:** a pummel pulls his elbows in, and the trip or knee follows. In BJJ, the arm attack makes him pull the arm back and the neck opens, and the other way round.
- **Habit:** the defender's own reflex is the setup.

The patterns:
1. A light, cheap action comes first.
2. It forces a reaction that moves his attention up or down.
3. The follow-up goes to the opposite place.
4. The window is short, one or two beats.
5. A good defender beats it by not reacting (taking the light one), by moving off the line, or by timing the follow-up as it starts.

**2. Games.** Fighting games build setups from conditioning (show a thing, make him respect it, then mix up) and from frame traps. Slay the Spire's Vulnerable is a visible status with a count. Gloomhaven's elements are made by one card and used by another, and they fade after a turn. Shown enemy intents remove guessing. What goes wrong: one loop dominates (always open with the light move), bookkeeping piles up (too many tokens), or the state is hidden so the player never learns it.

**3. Design.**

THE PULL. A SETTER is any light card (jab, body jab, low kick, level-change feint, pummel, a light ground strike). When the defender answers a setter with a block, slip, roll, sprawl or frame, he is left with a PULL pointing where that answer went, UP (head or hands) or DOWN (body, legs, level). It is set whether the answer worked or not. A PAYOFF is a medium or heavy card aimed the opposite way. It gets +15 hit and +10 crit, and the answer that would cover it is 15 worse. Cashing removes the pull. A light card never cashes and a heavy card never sets.

**Screen:** an arrow chip on the defender's panel with turns left (↓ 2), a gold edge and "+15" on the cards that cash it, and "-15" on the covering answer. Hover shows the full rule.

**Defender's options:** he sees the first punch and the count. Taking a light punch (it costs about 1 damage) sets no pull. A step back or a held clinch clears the pull. A trade (punching back) at a payoff gets +10. The same pull cannot be set twice, and an arrow only lives 2 exchanges. The pull also ends when the position changes (a takedown lands, a sweep) or at the round bell.

**Clicks:** none added. The pull follows from the answer he already picks.

**Loops and caps:** setting feeds cashing. Cashing consumes the pull and cannot set one. There is one pull per man at a time, and payoffs never stack.

**Weak spots:**
- "Always open with a light card" could dominate. The defence is to take the light one now and then, or to trade into the payoff.
- A man who always blocks high gets pulled high every time, which is how a bot punishes a habit.
- The same mechanism needs an UP/DOWN reading for the clinch and ground, which is the hardest part to get right.

**To reach 10/10:**
1. Measure that the thinking premium rises compared with the game without the Pull.
2. Give the defender a visible BAIT answer, so he can deliberately leave the hole open and punish the cash.
3. Put a stamina cost on a setter played while a pull is live, so the light opener isn't free.
4. Define UP and DOWN for every discipline and tune each one alone.
5. Cap the payoff's share of all damage at about 10%.

**SETUP1 critic B: the Mark**

**1. Scores: BALANCE 6/10, DEPTH 5/10.** Depth is under the 7 bar, so the mechanism does not stay as written.

Balance reasons:
- The styles land inside 45-55, but the two-step bot's pairings sit at 53.8 and 54.8, right at the edge.
- The fixed habit "always set up" beats the plain bot 56% against a bar of under 55, so the bar is broken for the one-step bot.
- Fights ending early rise from 33.8% to 36.8% and 41.0%.

Depth reasons:
- The two-step bot beats the one-step bot 56% with the mark and 56% without it. The mark adds no thinking premium.
- The payoff is 4.8% of all damage, with 5.7 marks set a bout and only 1.0 cashed and landed.
- "Never let him mark me" loses 33-39%, so the defender has no real free choice. The defences that mark are close to mandatory.

Where the code and the text disagree:
- **ROLL can never be set.** The code needs a hook that is light, but every light card (jab, body jab, stiff jab) is a straight. The ROLL mark and its straights hole are dead.
- **Slip marks depend on a switch.** The text says a slip of a straight to the head. The code only checks that when `markSlipHead` is on. With it off, slipping a body jab marks too, which was the first version's bug.
- **Same-exchange cashing.** The text never says a mark can be cashed in the exchange that set it. The code allows it. It is also redundant there, since one answer covers the whole chain.
- **A second mark while one is live.** The text only covers the same kind doubling. The code's behaviour for a different kind is not written down.
- **The bots are taught the mark.** Their value function adds 2 per mark level, so part of the measured balance is the bot's own hand-tuned preference.

**2. Options missing or useless.**
- **Missing:** the defender has no setup of his own, since only the leader's light punches set marks. A bait answer (leaving the hole open on purpose and punishing the cash with a counter) would turn the mark into a read.
- **Useless:** the ROLL mark, the x2 option (it is off), and the stiff jab, which does the same as the jab.
- **Takes a choice away:** the defender who answers a light punch with a step back, a clinch or taking it sets no mark, but loses so often that he almost never does.

**3. Kicks, clinch and ground.** It mostly doesn't carry. Kicks have no line (straight or hook), so HOLE and markKind can't read them. The clinch and takedowns are not punches and have no medium or light weight. A sprawl and a frame are not block, slip or roll. FRAMED is a fifth kind the code doesn't have. And clearing the mark on every position change means it barely lives on the ground.

**4. The dominant line.** Open every combination with a jab, then throw a medium punch into the hole (that is the "always set up" habit, 56%). Counter it by trading into the jab, or by answering with a step back, which clears the mark. The step back is the only reliable answer, and it costs room to the ropes.

**5. To reach 10/10.**
1. Fix the text and code gaps: say whether same-exchange cashing is allowed, add a light hook or delete the ROLL mark, and pin `markSlipHead` on.
2. Make the thinking premium rise: the two-step bot should beat the one-step bot by 5 or more points more with the mark than without. Then re-measure.
3. Add the defender's BAIT answer, so a marked man can leave the hole open and get +10 on his counter to the cash.
4. Make the opener cost something: a setter played while a mark is live costs +1 stamina. Then re-test "always set up" under 55.
5. Raise the payoff share from 4.8% toward 10%, keeping early endings at or under 36%.
6. Write the mapping for kicks, clinch and ground (own line, own zones, a FRAMED kind) before claiming it works across disciplines.

VERDICT END

**OUTBOX1: what a real out-boxer has against pressure** (4 Dec 2026)

Several numbers come from sources I could not open myself, and each is flagged where it appears. Trainer blogs are teaching, not data. The file is saved at `/workspace/research/OUTBOX1_out_boxer_vs_pressure.md`.

**1. The tools** (core teaching source: [Sportmentary](https://sportmentary.com/boxing/boxing-basics/box-pressure-fighter/))
- **Jab as a stop.** A stiff jab thrown as he steps in stops the step, makes him reset and scores. It fails when he walks through behind a guard, or when you stand still in his line. Whitaker v Chavez (10 Sep 1993): Whitaker landed 130 jabs and 311 punches to 220 ([Wikipedia](https://en.wikipedia.org/wiki/Pernell_Whitaker_vs._Julio_C%C3%A9sar_Ch%C3%A1vez), [BoxingScene](https://www.boxingscene.com/articles/pernell-whitaker-compubox-looks-back)). The judges still gave a draw: 115-113 Whitaker, 115-115, 115-115 ([Washington Post](https://www.washingtonpost.com/archive/sports/1993/09/11/whitaker-earns-draw-with-chavez-keeps-title/2703a3c6-9765-480c-ad3b-bf8fc273f580/)).
- **Pivot and step back.** Pivot on the lead foot after a jab as he commits, so he ends up facing the ropes. It fails if you back up in a straight line, which walks you onto the ropes.
- **Lateral movement.** Circle so he can't cut the ring. It fails when you run without punching, which may read as passive, and it is tiring.
- **Check hook.** A short lead hook as he lunges, then a pivot so he sails past ([Wikipedia](https://en.wikipedia.org/wiki/Check_hook)). It needs a big skill gap and is rarely seen in the pros. Mayweather v Hatton (8 Dec 2007), round 10: a left hook, Hatton into the turnbuckle, stopped at 1:35 ([Wikipedia](https://en.wikipedia.org/wiki/Floyd_Mayweather_Jr._vs._Ricky_Hatton)).
- **Tying up.** A short clinch stops his inside work. Used constantly it is a foul. Ali v Foreman (30 Oct 1974): Ali out-wrestled him in the clinches, Foreman tired and was stopped in round 8 ([Wikipedia](https://en.wikipedia.org/wiki/The_Rumble_in_the_Jungle)).
- **Shove or frame.** I found no source for a legal frame. The rules ban pushing an opponent about the ring or into the ropes, so treat the shove as a foul ([ABC](https://www.abcboxing.com/abc-regulatory-guidelines/)).
- **Body jabs.** They slow his drive over rounds, but you drop your guard to throw them. Lopez v Lomachenko (17 Oct 2020): the pressure man used body work from the start and won 116-112, 119-109, 117-111 ([BoxingScene](https://www.boxingscene.com/articles/teofimo-lopez-vs-vasiliy-lomachenko-compubox-punch-stats)).
- **Jab volume.** Whitaker landed 286 jabs (24 a round) v Azumah Nelson in 1990. The lightweight average is 4 landed a round.

**2. The high-guard walk-in** (trainer teaching: [Stutely](https://russellstutely.com/video-lessons/boxing-high-guard-defence-pros-and-cons.html), [Evolve](https://evolve-mma.com/blog/smart-ways-to-break-down-the-high-guard-in-boxing/))
- With his hands up he sees less, exposes the body and tends to go static. When he punches, the side of the punching hand and his chin open up.
- Out-boxers punish it with body jabs and rib hooks to pull the elbows down, then a short uppercut up the middle or a wide hook round the guard. Other ways are a stiff jab then a pivot, a slip outside the elbow then body then uppercut (the D'Amato approach, [source](https://boxingnewsonline.net/features/forging-iron-mike-tyson/)), and feints to keep the guard tense. Trainers warn against pounding hooks into the guard.
- Your 62-66% "hit a guard" figure has no real equivalent that I found. For scale only, Hatton landed 17% of his punches v Mayweather ([BoxRec](https://boxrec.com/wiki/index.php/Floyd_Mayweather_Jr._vs._Ricky_Hatton)).

**3. The ropes**
- Trainers say circle away before you reach them. If trapped, pivot out at an angle, throw a short combination then move, and clinch and turn when allowed. Don't cover up and wait.
- The two famous rope fights point opposite ways. Ali's cover-up worked on a tiring Foreman, but BoxRec says it "was all negated by Frazier's relentless assault and power" in Manila ([BoxRec](https://boxrec.com/wiki/index.php/Muhammad_Ali_vs._Joe_Frazier_%283rd_meeting%29)). So rope-a-dope beats a tiring puncher, not a fresh volume man.
- Referee help: Cortez took a point from Hatton in round 6 for hitting the back of Mayweather's head under the top rope.
- No source found for how often a skilled boxer escapes the ropes without a clean shot, or for punches landed on the ropes versus the centre. In 108 elite amateur bouts, winners held the ring centre 56.69% of the time against 50.96% for losers ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13618943/), Table 3).

**4. CompuBox numbers**
- **Boxer wins.**
  - Mayweather v Hatton (TKO 10): jabs 29/72 (40%) v 11/63 (17%); power punches 100/257 (39%) v 52/309 (17%); totals 129/329 v 63/372.
  - Ali v Frazier III (RTD 14): jabs 78/205 (38%) v 17/47; power punches Ali 365/712 (51.3%), Frazier 337/627 (53.7%); totals 443/917 v 354/674. Frazier was the more accurate puncher, and Ali won on volume and the late rounds.
  - Whitaker v Chavez: 311-220, 46% power punches, 130 jabs landed. I found no full thrown counts.
- **Pressure wins.**
  - Duran v Leonard I (UD 15): Leonard landed 273/753 (36%), Duran about 35% and threw more ([Wikipedia](https://en.wikipedia.org/wiki/Sugar_Ray_Leonard_vs._Roberto_Dur%C3%A1n)). One summary gave Duran 315/898, which I could not confirm.
  - Lopez v Lomachenko (UD 12): Lopez 183/659 (28%), Lomachenko 141/321 (44%). Lopez averaged 15 landed of 55 a round and won 8 of 12 rounds. Lomachenko landed only 31 punches in the first 7 rounds. In round 12 Lopez landed 50 of 98.
- Frazier v Ali I, Leonard v Duran II and Usyk: no counts I trusted.
- **Pattern:** in the pressure wins the boxer was equal or more accurate, but the pressure man threw far more. Volume and body work won, not accuracy.

**5. Referee and judges** ([ABC](https://www.abcboxing.com/abc-regulatory-guidelines/))
- Judges score clean punching, effective aggressiveness, ring generalship and defense.
- It helps the mover through clean punching, generalship and defense, and through the foul list (below the navel, behind the ear, pushing into the ropes, hitting on the break). It helps the presser through effective aggressiveness. Holding or maintaining a clinch is a foul for the mover too. I found no data on how often points are taken for holding.
- In amateurs, after the 2013 rules change, foot movement rose about 20% and punches fell ([BJSM](https://bjsm.bmj.com/content/bjsports/52/11/741.full.pdf)).
- Judges don't always reward the mover: Whitaker's draw and the 119-109 card for Lopez.

**6. The three-way style triangle**
- I found no study that tests "swarmer beats boxer, boxer beats slugger, slugger beats swarmer".
- One second-hand, unverified table: a Tashkent paper ([link](https://econferencezone.org/index.php/ecz/article/download/2815/2663/2874)) cites Monti (2021), reporting wins in 1,400+ pro title fights of 54.2% outfighters, 52.3% boxer-punchers, 51.6% infighters and 48.5% brawlers. I could not open the original, and the gaps are small.
- Amateur winners were more accurate, 33% v 23% ([PLoS One](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0188675)); this comes from an abstract summary only.
- Counter-puncher: no data. Real results hinge on skill gap, conditioning and judging.

**7. Three card-readable rules**
1. A jab that lands as he steps in stops his step: he stays where he was, and you may pivot to the side. (Whitaker v Chavez; the Mayweather check hook.)
2. A clinch at Close ends the exchange with no damage, but a second one in the same round is a hold, and the referee takes a point. (Ali v Foreman; ABC foul list.)
3. Punches that hit his gloves score nothing with the judges, and body shots that land pull his guard down for your next punch. (Lopez v Lomachenko; Evolve.)

I can't promise 45-50% from these. That has to be measured with each rule as a switch on both bots. I'd also give covering up on the ropes a cost, since rope-a-dope beat a tiring Foreman but failed against a fresh Frazier.

**GENRE1: what duel games and run games do that Puncher's Chance doesn't** (4 Dec 2026)

Facts from pages I read are plain. Anything seen only in a search summary is marked [snippet]. My own judgement is marked (mine). Gaps are marked NOT FOUND. The file is at `/workspace/research/GENRE1_duel_and_run_games.md`.

**Why it feels like guessing**
- Sirlin says a duel must guarantee "there is some way to counter it" once you know what he will do. Reads come from conditioning him plus unequal risk and reward ([Sirlin, Yomi Layer 3](http://oldsite.sirlin.net/articles/yomi-layer-3-knowing-the-mind-of-the-opponent.html)).
- Against a bot the read dies. Pocket Gamer on Yomi mobile: "without a human opponent the bluffing aspects become little more than random chance" ([review](https://www.pocketgamer.com/yomi/review/)). Our Steam game is mostly played against bots, so the bot needs visible habits or tells.
- Every duel game below shrinks the other man's options in public: cooldowns, discard piles, card counting, one-use tokens. Ours is "all of them every exchange", so nothing is ever ruled out. (mine)
- Only four of the seven games are fully simultaneous: BattleCON, Yomi, HUSTLE and Slip Strike. Sakura Arms, En Garde and Flash Duel alternate turns. Exceed is simultaneous only on a Strike.

## PART A: the duel

**Table A-1 (a to e)**

| Game | (a) one turn | (b) what you know before picking | (c) options | (d) read mechanism | (e) range / speed on cards |
|---|---|---|---|---|---|
| 1 BattleCON | Each player secretly pairs one Style with one Base and flips together. Higher Priority hits first and can stun the slower one. A used pair is locked for 2 beats. | Everything. "All players know which cards their opponent has at all times." Discards are public ([rulebook](https://gamers-hq.de/media/pdf/73/5b/2e/BattleCON-Web-Rulebook-v4-Single-Pages-version.pdf)). Only the face-down pair is hidden. | 6 standard Bases plus at least 1 unique Base. 2 pairs start locked, so (styles-2) x (bases-2) pairs. Styles count NOT FOUND. Sensible: 3-4 (mine). | Open discard cycle: spent cards return after 2 beats. A Priority tie is a CLASH, where both re-pick a Base. | Range is min~max, added across both cards (0~3 + 2~3 = 2~6). Priority number, higher first. Power, Guard. |
| 2 Exceed | Mostly alternating actions (move, boost, draw). On a Strike both set a card face-down. Faster hits first, ties go to the attacker. | Discard and Gauge are open. Hand cap is 7. Boosts in play are face-up ([rulebook](https://www.zestolu.cz/files/55/3855.pdf)). Hand is hidden. | Hand up to 7. A card can strike, boost, move or be discarded for Force. Strike: any in-range card, an EX pair, or a Wild Swing (top card, blind). Sensible: 2-3 (mine). | Face-up boosts and open Gauge before the one hidden pick. Wild Swing adds noise on purpose. | Card shows Range (min-max), Power, Speed, Armor, Guard. Higher Speed first. EX = +1 on each. |
| 3 Yomi / Yomi 2 | Both play one card face-down. Attack beats Throw, Throw beats Block and Dodge, Block and Dodge beat Attack. The winner's type decides the payoff. | Own hand only. Opponent's character deck is known, discards are visible, hand size is visible ([rules](https://board-game-rules.com/wp-content/uploads/2025/01/yomi_Official-Rules.pdf)). | Opening hand 7. 4 move types. Every card has two faces. Sensible: 2-3 of the 4 types (mine). | Unequal payoffs: Block win = draw, Attack win = combo, Dodge win = one free hit ([Sirlin Games](https://www.sirlingames.com/yomi)). | Speed number, LOWER wins. Attack ties: both hit, no combo. No range. |
| 4 Sakura Arms | Alternating turns. Play cards and move shared petal tokens. The defender may answer ONE Reaction, then chooses to take damage on Aura (defence) or Life. | Both boards, shared Distance and Dust tokens are public. Hand max 2 after the end phase. Special cards are face-down ([rulebook](https://www.alderac.com/wp-content/uploads/2017/05/sakuraarms_rulebook_web2.pdf)). | Hand <= 2 (draw 2 a turn). One Reaction per attack. Take-it choice = 2. | Public token pool: Distance, Aura and Dust are the same 36 petals, so every move visibly changes what he can do. The Aura-or-Life choice is visible. | Range is min-max. A card works only if the Distance token count falls inside it. Damage "3/1" = Aura/Life. |
| 5 HUSTLE | Both lock one move and a direction. The game plays a short burst, pauses, asks again. | All numbers: startup/active/recovery frames, a "Ready" marker, +/- frame advantage, and a prediction replay of what happens if the other does nothing ([Steam guide](https://steamcommunity.com/sharedfiles/filedetails/?id=2952953328)). | Per-character move list. Count NOT FOUND. Plus hold/delay and cancels. | Frame data, cancels and delay. The guide says "don't doubt the power of NOTHING" (bait by waiting). | Speed as startup frames. Range as on-screen hitbox. Both numbers shown in the UI. |
| 6a En Garde / 6b Flash Duel | You may attack only with cards equal to the exact distance. The opponent must answer with the same number of the same card or be hit. Flash Duel adds push, dash-strike and 3 powers per character. | Fixed deck of 25 cards, five of each 1-5, and you hold 5 ([En Garde](https://edp.org/Games/EnGarde.pdf); [Flash Duel](https://www.sirlingames.com/flashduel)). | Hand 5. Legal attacks usually 0-2 (exact distance only). Legal parry 0-1. (mine, from the rule) | Card counting of a small known deck: how many of the exact number can he still hold? | Cards are plain numbers 1-5, and the number IS the distance. No speed. |
| 7 Slip Strike (my pick) | Each player secretly picks TWO cards in order, then reveals and resolves one at a time. Moves go first, then weapon strikes. A hit forces a one-use Slip. | Perfect information about option sets: "you know exactly what your opponent is capable of." Played and removed cards are public ([GeekDad](https://geekdad.com/2020/10/kickstarter-tabletop-alert-outwit-your-rival-in-slip-strike/); [Family Gamer](https://thefamilygamerwa.blogspot.com/2022/08/entry-77-week-32-slip-strike.html)). | Hand 10 (5 teleports, 3 weapons, 2 moves). Ordered pairs up to 10 x 9 = 90 raw (my arithmetic). Cooldowns remove many. | Public cooldowns of different length (weapon 1 round, teleport 2) plus a short permanent supply of escapes: "he just fired, so that square is safe." | Weapons have fixed reach (blade here, pistol next to, rifle two away). No speed number. |

I picked Slip Strike as #7 because it is the one published duel whose turn matches ours: secretly plan 2 ordered actions, steps resolve before strikes, all options known. Its evidence base is weak.

**Table A-2 (f praise and complaint with source, g the one mechanic for our table, my proposal, none measured)**

| Game | (f) Praise / complaint | (g) One line for our table |
|---|---|---|
| 1 BattleCON | BGG 7.781 from 3,456 ratings ([BGG](https://boardgamegeek.com/boardgame/123123/battlecon-devastation-of-indines/ratings?comment=1)). Praise: "The thrill of out-thinking your opponent." ([Tabletop Together](https://tabletoptogether.com/2016/02/26/review-battlecon/)). Complaint: "analysis paralysis occurs since you CAN predict what your opponent's optimal move is" ([r/boardgames](https://www.reddit.com/r/boardgames/comments/29ddbg/can_someone_help_me_understand_the_hype_around/)). | **LOCK:** "A punch you throw is LOCKED (greyed) for your next beat. Jab, Guard and Step never lock." |
| 2 Exceed | BGG 8.04 from 708 ratings, series page ([BGG stats](https://boardgamegeek.com/boardgame/224483/exceed-fighting-system/stats), [snippet]). Praise: "nail-biting card play, excellent hand management" ([SPACE-BIFF](https://spacebiff.com/2015/09/15/exceed/)). Complaint: luck "will still probably be its most divisive inclusion" (same page, about Wild Swing). Players ask whether reads are "just educated guesses" ([r/eXceed](https://www.reddit.com/r/eXceed/comments/gi6rpf/reading_vs_guessing_in_exceed_or_why_do_you_love/); a question, not a verdict). | **BOOST (face-up):** "Spend a beat to lay a punch face-up beside your row: it gets +2 next beat. He sees it and can answer." |
| 3 Yomi | BGG 6.909 from 3,003 ([BGG](https://boardgamegeek.com/boardgame/43022/yomi/ratings)). GamesBeat 72/100. Praise: "Yomi's a good place to learn." Complaint: "Yomi is an educated guessing game, but it's still a guessing game" ([GamesBeat](https://gamesbeat.com/yomi-is-a-fun-way-to-learn-a-fighting-game-through-cards-but-be-ready-to-learn-the-hard-way/)). | **PAYOFF BY WIN:** "Punch lands = free hand for a combo. Slip/Roll works = one free counter. Guard holds = +1 stamina." |
| 4 Sakura Arms | BGG 7.490 from 783, weight 3.04/5 ([BGG](https://boardgamegeek.com/boardgame/204493/sakura-arms/stats)). Praise: "everything began to click" (after about 7 games). Complaint: "this does make the barrier to entry higher than normal" ([TechRaptor](https://techraptor.net/tabletop/reviews/sakura-arms-review)). | **TAKE IT ON THE GLOVES:** "When a punch lands you may pay 1 stamina to take 1 less (max 2). Shown on the punch." |
| 5 HUSTLE | Steam 96% positive of 32,100 English reviews ([store](https://store.steampowered.com/app/2212330/Your_Only_Move_Is_HUSTLE/)). Tracker: 96.5% of 46,780 all-language reviews, 29 Nov 2026 ([wrparks](https://wrparks.github.io/steam-overwhelmingly-positive/games/your-only-move-is-hustle-2212330.html)). Complaint about the pick itself: a player asks "call the coin wrong and then get combo'd" ([r/YomiHustle](https://www.reddit.com/r/YomiHustle/comments/16klmtr/is_the_core_gameplay_just_flipping_a_coin/)). The top negative review is about online play and UI: "stunningly abysmal" matchmaking ([Steam](https://steamcommunity.com/app/2212330/negativereviews/?browsefilter=toprated)). | **READY chip:** "Every punch shows READY +n / -n: who acts first next beat if both do nothing. Jab 0, Cross -1, hooks and overhand -2." |
| 6 En Garde / Flash Duel | En Garde BGG 6.50, count NOT FOUND ([meeplezilla](https://meeplezilla.com/boardgame/en-garde-169/), [snippet]). Flash Duel 2nd ed. 6.8, count NOT FOUND ([BGG](https://boardgamegeek.com/boardgame/107190), [snippet]). Flash Duel: pro "Easy to learn and teach", con "Not very substantial" ([iSlaytheDragon](https://islaythedragon.com/game-reviews/ko-a-review-of-flash-duel/), 7/10). En Garde praise and complaint: NOT FOUND. | **PIPS:** "Each heavy punch has 2 pips a round (oo). Each throw empties one. Empty = he cannot throw it." |
| 7 Slip Strike | BGG 6.6 from about 130 ([boardgamecrawler](https://boardgamecrawler.com/game/285234/slip-strike), [snippet]; BGG page not opened). Praise: "It's a great battle of wits." ([GeekDad](https://geekdad.com/2020/10/kickstarter-tabletop-alert-outwit-your-rival-in-slip-strike/)). Complaint: "Programming two moves at a time can be difficult" (same). Family Gamer found no dislikes. Small sample, weak. | **ESCAPE:** "2 per bout (oo). After a head punch is revealed, spend one: it misses. Empty = he can count on his next hit." |

**Ranking of the seven mechanics for our fight, best first (my judgement, each needs a switch test on both bots)**
1. LOCK (BattleCON, Slip Strike)
2. READY chip (HUSTLE)
3. PIPS (En Garde / Flash Duel)
4. BOOST face-up (Exceed)
5. TAKE IT ON THE GLOVES (Sakura Arms)
6. ESCAPE (Slip Strike)
7. PAYOFF BY WIN (Yomi). It mostly exists already as counters and guard stamina.

The complaint is "I do not feel I am reading". Items 1 to 3 each put a visible number on what he cannot do next, which turns a pick into a deduction. Items 4 to 7 add reward or choice, not information.

**Top three: effect on each style, and what choice it could make pointless**

| | Out-Fighter | Pressure | Counter-Puncher | Could make pointless |
|---|---|---|---|---|
| LOCK | Jab never locks, so his basics stay. Cross and Circle Out lock, so his escape becomes readable and he must alternate. | Cannot throw the same hook twice in a row. Must mix head and body, which suits "digs to the body". Heavy spam gone. | Slip/Roll must be exempt, or his counters become predictable. Test exempt vs not. | Spamming one best punch. Picking at random among all cards. |
| READY chip | Gets a visible window when pressure throws a slow heavy: read "overhand -2", jab first. | A heavy punch now shows its price. He mixes in jabs to cover. | Benefits most (punishes slow recoveries). Risk of dominance, measure. | The bare speed number as the only speed information. Blind slow-punch gambles. |
| PIPS | Fewer free crosses to hide behind. Counts his pips to know when a jab is safe. | Hooks, uppercut and overhand are his identity. 2 a round forces timing and makes late-round hooks countable. | Counts pressure's pips: "all empty" = safe to step in. | The stamina bar as the only throttle on heavies. HARD/COMMIT (testers said they rarely change a decision). |

## PART B: between fights

| Game | Fight / run length | Decision players talk about | Carries over | Why start again after a loss | Common complaint |
|---|---|---|---|---|---|
| Slay the Spire | Per fight NOT FOUND. Run: average 30:45 (Ironclad) to 42:49 (Defect) among 20 wins each ([StS Labo](https://slaythespire.info/en/i-looked-into-the-time-required-for-a-single-run-broken-down-by-character/)). 2020 data: average win 64 min, average loss 23 min ([Fox Row](https://foxrow.com/slay-the-spire-statistical-analysis)). | "Most talked" NOT FOUND. The opening Neow bonus is the one guaranteed build choice ([teemo.dev](https://teemo.dev/game-design/slay-the-spire/systems/ascension-and-meta-progression/)). | In a run: deck, HP, relics, gold. Between runs: only unlocks and Ascension level, "knowledge, not power" (same). | Losses are short (23 min average). A loss does not reset Ascension. A run that died before the Act 1 boss gets Neow's Lament (next 3 enemies at 1 HP). | NOT FOUND. |
| Balatro | Single run NOT FOUND in an opened source. First win about 8 h total on HowLongToBeat (907 reports). 71.5% of Steam players have won a run ([Cairneer](https://games.cairneer.com/2026/11/how-long-is-balatro-8-hours-to-win-250.html)). | Skip a blind for a reward or not. Each ante has 3 blinds, two skippable ([GameSpot](https://www.gamespot.com/articles/balatros-secret-sauce-is-not-requiring-perfection/1100-6528349/)). | In a run: Jokers, money. Between runs: unlocks. | "I'm sure I could have had it if I had made better choices" (GameSpot). | After the first win it "starts adding restrictions", so repetition (Cairneer). |
| Monster Train | Run NOT FOUND (one Reddit poll text "Over 75 minutes", weak). HowLongToBeat main 3 h (170 players), extras 32 h ([Game Over](https://www.game-over.io/jeu/monster-train)). 96% positive of 23,000 Steam reviews (same). | Not re-researched. | In a run: deck. Between runs: unlocks and Covenant ranks (1-25, each adds penalties, [snippet](https://rc.www.ign.com/wikis/monster-train/Covenant_Ranks)). | Optional harder ranks. | NOT FOUND. |
| Into the Breach | Island about 30-40 min. 4-island run 2-2.5 h on Hard, some 4+ h ([Steam thread](https://steamcommunity.com/app/590380/discussions/0/571542161324184168/)). About 6 min a region on Normal ([r/IntoTheBreach](https://www.reddit.com/r/IntoTheBreach/comments/8c2pp3/discussion_how_long_does_your_average_run_take/)). | You choose to do the final mission or play more islands, so length is a decision ([Game Developer](https://www.gamedeveloper.com/business/how-subset-games-made-the-jump-from-i-ftl-i-to-i-into-the-breach-i-)). | Grid power through the run. After defeat you keep ONE pilot. Squads unlock via achievements ([PCGamesN](https://www.pcgamesn.com/into-the-breach/permadeath)). | Keep a pilot, unlock a squad. | Slow perfectionist play: "15 minutes for one move" (Steam thread). |
| Punch Club 2 | Fight length NOT FOUND. HowLongToBeat 18 h main ([snippet](https://m4.games/games/punch-club-2-fast-forward/)). Steam: 80% of 1,261 English reviews ([store](https://store.steampowered.com/app/1161590/Punch_Club_2_Fast_Forward/)). | Training and job schedule vs fight date. Fights are scheduled, "not showing up is considered a defeat" ([NoobFeed](https://www.noobfeed.com/reviews/punch-club-2-fast-forward-pc-review)). You program a punch/kick sequence, "the opponent's sequence is also visible", and can reprogram each round (same). | Stats and skills, money, time of day. Stats do not decay ([snippet](https://steamcommunity.com/app/1161590/discussions/0/4134934813438348239/)). | "Some people might want to completely restart the campaign rather than grind" (NoobFeed). | Grind: no money for food "can quickly spiral into a near-bottomless grind" (NoobFeed). |
| Title Bout Championship Boxing | Bout length NOT FOUND. Between rounds you get 60 seconds to split trainer/cutman time between cuts, swelling and strategy ([GameSpot 2004](https://www.gamespot.com/reviews/title-bout-championship-boxing-review/1900-6105487/)). | Between-round corner choices, "crucial" (same). | Nothing: "no career or role-playing options" (same). | NOT FOUND (no career to restart). | The only complaint: "absence of career-based modes", plus plain visuals (same). |
| Football Manager / Total Extreme Wrestling | FM: about 1 season a week of real time; one user: about a day played for 4 in-game months ([Steam thread](https://steamcommunity.com/app/2252570/discussions/0/603020374162082141/)). TEW: first day on a big roster "30 minutes ... 10 hours" ([Grey Dog forum](https://forum.greydogsoftware.com/topic/50243-first-day-in-the-job/)). | NOT FOUND. | Squad, finance, contracts, age (mine, general genre knowledge). | TEW forum: if it is not fun, "start over, no big deal". | FM: "a million things to do each day". TEW: "learning curve ... pretty steep". |
| Blood Bowl league / Battle Brothers | Blood Bowl match 1-3 h ([GW listing](https://www.warhammer.com/en-EU/shop/blood-bowl-third-season-edition-2025-eng), [snippet]). League 8-10 games, about 4 months ([TABBL](https://www.tabbl.org/league-rules-regulations), [snippet]). Battle Brothers campaign 40-80+ h ([review](https://game.lb-product.com/en/games/battle-brothers/guides/battle-brothers_review)). 89% of 15,772 Steam English reviews ([store](https://store.steampowered.com/app/365360/Battle_Brothers/)). | Battle Brothers: recruit, equip and train vs who risks death. A dead brother is "gone". | Battle Brothers: injuries (temporary or permanent), levels, equipment, wages due. Blood Bowl: injuries and unspent SPP ([snippet](https://bloodbowlbase.ru/bb2020/core_rules/league_and_exhibition_play/)). | Battle Brothers: "emergent stories" of survivors. Blood Bowl: one player "dropped out after his first game after being soundly defeated" ([league organiser](https://creativetwilight.com/blood-bowl-league/)). | Battle Brothers: "heavy RNG" and a steep learning curve; you "lose bros and companies often without realising what went wrong" ([r/patientgamers](https://www.reddit.com/r/patientgamers/comments/1f824fb/battle_brothers_after_100_hours/)). |

**For our game**
- **Short run first, long career later, in that order.**
  - The games players restart most have short losses: Slay the Spire averages a 23-minute loss ([Fox Row](https://foxrow.com/slay-the-spire-statistical-analysis)). "A failed run costs only minutes" for Balatro comes from a search summary only [snippet].
  - The long sims lose people to upkeep: Football Manager, Total Extreme Wrestling and Punch Club 2.
  - Target (mine, a design aim, not a sourced number): one run is 6-8 fights, about an hour. A career is the same run plus a calendar, camps and weight classes.
- **Three decisions between fights that matter most for a boxer.**
  1. **Camp focus:** one thing a week (upgrade a card, stamina, or recover), goal reached about 70% (your FightCamp rule). The Balatro-style gamble is skip or take.
  2. **Heal or fight:** take the next bout with the cut and a lowered max stamina, or lose a week and a ladder spot. Sources: Battle Brothers injuries; Fights in Tight Spaces offers "enhancements (or injuries)" ([store](https://store.steampowered.com/app/1265820/Fights_in_Tight_Spaces/)).
  3. **Who to fight:** pick one of three visible opponents, each with a shown habit ("digs to the body"). Harder means a bigger purse. Sources: Into the Breach lets you choose how far to go; Punch Club 2 shows the opponent's sequence.
- **What must carry from fight to fight:** head damage and cuts as a fraction of the bar; the max-stamina loss Liver Hook already causes; rank and purse; card upgrades; one scouting note on the man who beat you. A win gives purse, rank and a wear cost. A loss gives injury and a kept lesson, as Into the Breach keeps one pilot and Slay the Spire gives a consolation after an early death.
- **The one structure mistake not to repeat:** between-fight upkeep that is a chore, not a decision. Punch Club 2's job, food and commute grind sits at 80% positive against 96 to 98% for Monster Train, Slay the Spire and Balatro. Title Bout shows the opposite pull, since players asked for a career. So the answer is a short layer made only of decisions, not no layer.

## BUILD THESE FIRST (most important first; only the main fight is built now)
1. **LOCK** (BattleCON cooldowns, Slip Strike). A thrown punch other than Jab, Guard or Step is greyed on his row for one beat. Test with Slip/Roll exempt and not, on both bots, 60 bouts a seed.
2. **READY chip** (HUSTLE). First as a display of speed rules that already exist ("who acts first next beat"), with no balance change. Then test an optional recovery of -1/-2 on hooks and overhand.
3. **Heavy PIPS** (En Garde / Flash Duel card counting). 2 pips per heavy per round, empty circles shown on his row. Measure the pressure fighter's win rate first, since hooks are his identity.
4. **A bot with a visible habit and a tell** (Punch Club 2 shows the opponent's sequence, and Yomi mobile shows bots make bluffing "random chance"). Each opponent gets a one-line habit chip and, after a feint, a shown hint of his next beat. You already have the TELL.
5. **Design only, do not build:** the 6-8 fight run with the three between-fight decisions above, handed to you as a design first. Take the short loss and kept lesson from Slay the Spire and Into the Breach, and avoid Punch Club 2 upkeep.

## NOT FOUND or weak (do not rely on)
- Styles count per BattleCON fighter, and the HUSTLE move count.
- BGG rating counts for Flash Duel and En Garde, and En Garde praise and complaint.
- Per-fight length for all the run games, Balatro single-run length, Monster Train run length and complaint, and Title Bout bout length.
- Any ranking of the decision talked about most for Slay the Spire, Football Manager and Total Extreme Wrestling.
- BGG stats pages, Steambase and HowLongToBeat would not open or were seen only in search summaries, and are marked [snippet].
