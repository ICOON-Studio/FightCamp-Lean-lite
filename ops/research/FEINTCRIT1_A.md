# FEINTCRIT1 - Critic A (code-checked): Feint + survival clinch, fight4 v0.594.1

Read the rules, bots, Feint card and `holdLine`. Runs and scratch lines: E:/FightCamp/wt_tmp/FEINTCRIT1/ (check ok=105 bad=0).

**Tool defect:** `fight4_habits.mjs` crashes at *single* (`illegal plan {"combo":["over"]}`): `cut()` drops `feint`, so a feinted Overhand (cost 1) becomes a real one (cost 3). The first six rows were read.

## Code v the text
1. **The bite is mostly an old rule.** A bitten Slip stays his answer for the whole combination. Against the other line it is "moved into it" (+10 crit, +2 damage): 95 times in 165 bites. The -15 only touches punches of the same line.
2. **The feint costs 1 instead of the punch.** That saves nothing on a jab: 46% of feints are the Body Jab, which costs 1 anyway. A feinted Overhand shows the heaviest card for 1.
3. **Each card once:** a feinted card cannot be thrown later in the combination, so feint jab then jab is illegal.
4. **At Close the clinch is checked before the feint:** the hold swallows it, and the leader has still paid for the feint and used his once-a-round.
5. **Block, Trade and Step back ignore the feint completely** (Step back is settled before it). Only Slip and Roll can bite.
6. **Bitten answers are filed under the feinted card** in the habit memory: fake reads in the row bot and page show.
7. **Referee:** only HELD holds count, the warning is free, the point comes off at round end (a stoppage voids it).

## Numbers
- Silk 60/57, Iron 41/44, Ghost 49/49; **Silk v Iron 62/61, over the 60 bar**.
- Feints 4.5 a bout of 6 allowed, 51% bite: the cap binds.
- Habit *feinter* 48% (Silk 57, Iron 44, Ghost 43). *readLine* 40% (it was a 53% hole): closed, with a little to spare.
- *feinter v readLine* 48.6% (plain bot 60.4%): no solved feint line.
- **My line 1, *holdTwice*** (hold whenever possible, never a 3rd): 45%, **Iron 27%**. 6.4 holds and 2.9 warnings a bout, **0 points**.
- **My line 2, *holdHurt*** (hold every time his head is hurt): 33%. 2.3 points a bout; **the point changed the result in 17 of 117 decisions**.
- Plain v plain: 1.7 holds a bout, **0 points in 91 decisions**. *clinchClose* 30% and *clinchAny* 25%: holding at Close when not hurt is a trap (Silk 11-14%).

**Referee:** stops spam and panic; never decides a sensible bout; two holds a round are free.

## Scores
- BALANCE RISK: feint 8, clinch 7, the fight 6 (Silk v Iron). Break attempt: body-jab feint, hook into the Slip - strong, not solved.
- DEPTH: feint 6, clinch 5, the fight with both 6.5.
- PLAY: feint 7, clinch 5, the fight with both 6.5.
- SPEED 8 (one toggle). FIRST FIVE MINUTES 6 (the real bite, item 1 above, is not shown).

## Missing / useless / changes
- **Feint.** Missing: a cost when it is not bitten, any effect on a Block. Useless: the -15 alone. It closes the read-first hole.
- **Clinch.** Missing: a style reason, a price on the warning. Useless: holding at Close unhurt. It is a hurt man's exit only.

## To reach 10/10 (most important first)
1. **An unbitten feint costs the leader:** against a Block or a Step back, the defender gets the counter window (light punch only). *Solves:* a free once-a-round bonus.
2. **Feint cost = half the shown punch's cost, rounded up, and the shown card may follow it (feint jab, jab).** *Solves:* the free body-jab feint; makes boxing's real feint legal.
3. **Show the real bite** on the cards and in the beat strip ("Slip set → hook +10 crit +2", "-15% vs straights"). *Solves:* the hidden payoff.
4. **File bitten answers under "feint", and show his feint rate (x of y leads) on the answer screen.** *Solves:* polluted reads; gives the player what the bot sees.
5. **After a warning his next hold is 60%** (existing `clinch2 60`), and failed holds count. *Solves:* two free holds a round.
6. **A clinch for each style:** Iron leans (-2 stamina to the other man at the break), Silk turns him and breaks to Long, Ghost hurt + held = he takes the lead. *Solves:* the same move for every style; Iron at 27%.
7. **Refund the feint** (stamina and the once-a-round) when a hold at Close swallows it. *Solves:* point 4 of "Code v the text".
8. **Fix `cut()` in fight4_habits** (keep or price the feint), then rerun the full table.
9. **Bring Silk v Iron under 60** before another rule goes ON.

## My 10/10
`ops/research/feintcrit1/A_10.png`: a feint that bites, beat by beat (FEINT stamp, SLIP on air; hook +10 crit +2 CRIT; cross -15%). Referee pips and the feint pip are on the plates, the feint-read bars and hold card in the panels, nothing on the fighters.

FEINTCRIT1-A DONE
