# PCCRIT1 - Critic A (Opus, code-checked): Puncher's Chance Steam design

Read the design, limb_mode, engine play()/why()/cards, cards_v6, fighters_v4, limb_sim. Ran `limb_sim n=200` (wt_tmp/PCCRIT1/sim_a.txt) + my probes: fixed-line bots (lines_a.txt), matchups (matrix_a.txt).

Bots today: fighters 45-54%, worst matchup Snapshot v Long Night 63%, finishes 49%, fizzles 3%, **momentum avg 0.53**
(3 in 1.9% of actions), commits 0.5 a bout. Biggest counter landed: **9**.

## Claims that are wrong against the code
1. **F2 makes the feint stronger, not dearer.** "A feint that meets an Attack: hit AND the attacker takes the Lead" is
   already today's rule (strike -> winner -> the Lead). Off rhythm punishes the man the feint beat. The feint already costs
   0 (Twitch, Read), beats Guard, Breathe and Counter, and carries a tell.
2. **F3's cap counts bonuses counters never get.** Hard, combo and own momentum apply to type A only (compose). What a
   counter really gets: +2 on a man stepping in or leaning forward (limbCtrIn, counter style only), +1 if his momentum is 2+,
   +1 at IQ 7+, half the power bonus, Pull Counter -1. That is how a 9 lands.
3. **F6's tie line is already built, and it says the wrong thing.** play() already says "same speed (7): X wins it on
   reach". The key is PROFILES.reach = speed x 10 + reach, so hand speed decides and reach only splits equal hands.
4. **Speed is not "card + hand + Lead".** capOne is on: only the single highest bonus counts. The out-fighter's +1 at
   Long, the Pressure hook bonus and the out-fighter's step-out discount test `F.prof === 'out'/'press'`. A pool fighter's
   prof is his id ('silk'), so all three are dead code.
5. **Guard and Breathe cost 1 at Long** (longTax), so Breathe nets +2 there. A step out also costs 1 momentum. The design
   leaves both out.
6. **Bug:** a step out that fizzles (Long, Guard or no hand) still costs ring room and momentum. roll() reads the plan,
   not what happened.
7. **The gates in 4.6/7 cannot be measured yet.** limb_sim prints no matchup table and has no fixed-line bot. planBot never
   reads a tell, so the bots cannot price feints, F2 or F5.

True as written: bout shape, Guard 3, Breathe +3 unhit, lean, hard, COMMIT 1+, room rules, limbBoth reach, bell resets.

## F1-F6
- **F1 pressing costs more.** It hits the whole Pressure style: their plan is attacks in a row. Resetting on a lost Lead rewards being beaten. **Simpler:** limbRepeat for every attack card (the same card
  again +1). It kills spam and leaves pressure alone.
- **F2.** As written it buffs the loop it names. **Simpler:** a feint costs 1, and a feint that meets Stay-with-no-hand or
  Breathe is wasted (-1 stamina, no Lead). Drop Off rhythm.
- **F3.** The cap fixes the 9. "Not twice in a row" does nothing: counter-punchers own three counters and alternate them.
  **Simpler:** limbCtrIn 2 -> 1 plus the cap at 6. Drop the repeat rule.
- **F4.** "Momentum 3 = the Lead" is a snowball that bots reach 2% of the time. COMMIT at 0 = a free combo every round's first roll. **Simpler:** keep COMMIT at 1+, make momentum 3 worth +1 speed, and add the clean-hit drop.
- **F5.** One colour cannot hold it: reach depends on his step. **Better:** three dots per slot, one each for his Stay / In / Out.
- **F6.** Rename the tie to "faster hands win the tie", and show NOW speed on counters and feints too (view() shows it on
  attacks only).

## 1. BALANCE RISK: 5/10
No solved line against bots: feint-only and guard-only lose 0%, jab spam 29%. But **counter-only with zero reading wins 39%
overall and 45-50% for the out-fighters**, and the bots cannot use tells. Break line v a human:
Twitch feint (free) then Pull Counter - to beat the feint he must attack, into the counter.

## 2. Scores
FIGHT: DEPTH 7, FUN 6.5 (momentum, commit and hard barely move a bout). WHOLE GAME: DEPTH 7.5, FUN 7 (the career gives reasons to fight; injury and upgrade cards add numbers to an unbalanced fight).

## 3. Fight screen
Missing: **his last three actions as colours**; **the ring room** for both
men beside the gauges; **momentum's effect** next to its pips (+1 dmg at 2); reach dots for his three steps; what the
tell showed, in his slot. Useless: lean None as its own button (default it); the
separate POWER toggle once hard shows as a loading pose (click a card twice = hard).

## 4. To 10/10 (most important first)
1. Rewrite F2 as a feint that costs 1 and is wasted on Breathe or an empty hand (today's F2 feeds the loop).
2. limb_sim: add a matchup table, fixed-line bots (counter-only, feint-only, Twitch->Pull) that must stay under 40%, and a
   bot that reads tells.
3. Counter: cap at 6, limbCtrIn 1, no repeat rule (fixes the 9 and the wait-to-counter line).
4. Momentum is reachable and worth something: forward lean +1 on any card, momentum 3 = +1 speed, the clean-hit drop.
   Target avg momentum 1.2+ and commits 2+ a bout (fixes the dead switches).
5. limbRepeat on every attack instead of F1 (fixes spam without taxing Pressure).
6. Fix the fizzled step-out bug and the three dead `prof` checks.
7. Three-dot reach per slot (F5 done right). Tie line "faster hands" plus NOW speed on every card (F6).
8. A habit strip under his face-down slots (makes reading a skill you can see).

## 5. My 10/10
ops/research/pccrit1/A_10.html -> A_10.png.

PCCRIT1-A DONE
