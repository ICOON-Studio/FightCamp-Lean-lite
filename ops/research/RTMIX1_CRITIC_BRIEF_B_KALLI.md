# RTMIX1_CRITIC_BRIEF_B_KALLI - Kalli answer (seat queue SQ366)

Brief: research/RTMIX1_CRITIC_BRIEF_B.md
Sent: 2026-12-05 03:06 | collected: 2026-12-05 03:40 by Tools/seat_queue.py (the 30-min reconcile)
Verify the sources before using it.

---

On it. I'll score the real-time fight on balance and depth and come back with the full critique in chat.

**RTMIX1 critic brief B: BALANCE 4/10, DEPTH 4/10.** I haven't played it, so there's no fun score.

**PART 1 of 2**

### 1. BALANCE

**Stamina refill makes Box the solved stance.** I treat the brief's refill numbers (8 a second at long, 5 in reach) as the real rates. The "+1 / −1" stance line doesn't match a 3-point gap, so I don't add it on top. INFERENCE, one 75 s round, jabbing only:

| Stance | Refill | Jab spend (2 per jab) | Net |
|---|---|---|---|
| Box (every 1.8 s) | 600 | 83 | 517 |
| Hold (every 1.6 s) | 375 | 94 | 281 |
| Press (every 1.2 s) | 375 | 125 | 250 |

A Cross cycle is about 2.3 s (1.1 wind-up plus 1.2 wait). At Box it refills 18 and costs 10, so you net **+8**: you gain stamina while punching. An evade costs 10, which Box refills in **1.25 s**. Standing long makes stamina plentiful, which is why the reading bot stays in Box 65% of the time and stance-only still wins 29.2%. Long is also safer, because hooks, uppercut and overhand need close or mid. The brief doesn't say who wins the range when one man Presses and the other Boxes. NOT COMPUTED.

**Damage per stamina** (INFERENCE): jab 0.70 and 0 points, body cross 0.90, body hook 0.92, lead hook 1.08, cross 1.10, uppercut 1.15, overhand 1.19. The overhand has the best rate and the best single hit. Body punches lose the rate fight and only earn their place through openings and the stamina cap.

**Evade is too cheap, and feint doesn't answer it.** Evade-only wins 34.4%, so one button of defence wins a fight in three. It also beats a feinting bot 81% of the time. A drawn evade leaves 6 s of cooldown to punish, so the 81% means that punish isn't landing. A strong human would feint once, then throw a combo during the cooldown. The bots didn't show that line working, and I won't invent a result for it.

**A late block is almost as good as a guessed early block.** INFERENCE, assuming a wrong-height early block takes full damage (the brief doesn't say). A correct late block lets 60% through. A 50/50 early guess lets 62.5% through, which is worse. Break-even is about **53%** accuracy, and a 70% habit read lets 47.5% through. So reading pays only once his habit is clear. Against a mixed opponent, the late block is enough.

**Iron over Ghost at 74 is a broken pair, not a healthy rock-paper-scissors.** The cycle exists (Ghost beats Silk 61, Silk beats Iron 56), but 74 isn't a contest. INFERENCE: Hurt needs 26 head damage in 3 s. A plain overhand does 19, but Iron's overhand with +12% and three openings does 19 × 1.12 × 1.30 = **27.7**, enough to Hurt in one punch. Ghost's home stance is Hold (mid), which is overhand range. With 40% of bouts ending early, Iron's power ends fights instead of winning rounds. The overall 55 / 44 / 44 sits inside 40–60 and hides this pair.

**Fast hands already decide bouts.** The 0.60 s reactor wins only 36.7%, which breaks your own rule. INFERENCE: a chained Cross winds up in 0.66 s and its height shows at 0.165 s, leaving **0.50 s** to block late. The slow reactor misses that and the fast one makes it. The evade window on that punch is only 0.26 s, another reflex test.

**The bars are too loose.** The 45–55 bar for even reading bots is right. Most of the others let a failed plan pass. Evade-only at 34.4% should fail a bar of about 15. Stance-only (29.2%) and pressing nothing (16.7%) should fail a bar of 10–15. Spam at 1.1% is fine, but its bar tells you nothing. Combos at 57.5 inside 55–70 is a fair nudge. The 40–60 style bar only works with a cap on pairs too (45–62). The reaction rule needs a number: the slower player should land in 45–55, not 37.

**The solved line a strong human would play,** which the bots only partly found: stand in Box and bank stamina. Block ordinary shots late and evade only the heavy ones. Step in at three openings, throw a two- or three-punch burst to reach Hurt, then throw the knockdown yourself. Feint only to burn his evade, then attack. Never early-block without a habit to read, and almost never clinch.

### 2. DEPTH

At one decision every 4 s that's about **15 decisions a minute** (INFERENCE from your figure). Only about **4 to 6 a minute** have two defensible answers.

| Option | What it is now | Depth (bar is 7) |
|---|---|---|
| Stance | Box is always right for stamina and safety. The only real choice is when to step in and cash openings. | 5 |
| Early block | The only true read, but weakly paid (53% break-even). | 6 |
| Late block | After the reveal you raise the shown height. One answer. | 3 |
| Evade | Almost always right against overhand and uppercut. Too cheap. | 3 |
| Feint | Loses 81% to evade-only, so it isn't a real choice. | 2 |
| Clinch | A 2 s pause with no payoff. | 1 |
| Combos | Real choice of punch, but the 0.8 s window tests hand speed and taking it is usually right. | 6 |
| Openings | Cashing at 3 is usually right. | 5 |

Reading his habits doesn't pay enough. The late block is enough against a mixed opponent. Whether Iron's overhand always goes to the head in this build is NOT COMPUTED.

### 3. THINKING v REFLEX

Fast hands are rewarded, and the 36.7% result proves it: the 0.8 s combo window, half a second after a chained reveal, and evade in the last 40% of short wind-ups. Guessing is rewarded weakly too. An early block on a 1.1 s Cross must be up in the first 0.275 s, which no one can do by reaction. With no habit on screen it's a guess, and a 50/50 guess is worse than waiting.

**PART 2 of 2**

### 4. MISSING and USELESS

**Missing:**
- **A counter punch you choose, not just a Ghost stat.** A correct early block or a drawn evade should open a short window for one power punch, with its numbers shown. Defence then wins exchanges instead of only cutting damage.
- **Jabs and ring control on the judges' cards.** DOCUMENTED: under the WBO 10-point must system, judges score clean punching first, jabs included, then effective aggression and ring generalship ([WBO scoring](https://opensourcesports.io/rules/boxing-wbo/scoring-10-point-must-system)). Amateur rules also count a clean jab ([Curaçao Boxing Association summary](https://boxing.cw/wp-content/uploads/sites/66/2025/09/Scoring-system-summary-on-1-page.pdf)). With jabs at 0 points, a Boxer can't win a round by boxing.
- **A clinch with a job:** end a Hurt, buy stamina, or start a stamina tug.
- **A rule for who wins the range** when stances disagree, plus a paid Step-in and Step-off.
- **Two evades** (slip the straight, roll the hook). Otherwise the early block is the only read of direction. DOCUMENTED: For Honor's Art of Battle has the player match one of three visible guard directions, and its feints exist to move that guard ([For Honor Wiki](https://forhonor.fandom.com/wiki/Art_of_Battle)).
- **A habit strip on screen,** so an early block reads something you can see. DOCUMENTED: Punch-Out!! is built on visible tells, then a dodge or block, then a counter ([Punch-Out!! (2009)](https://en.wikipedia.org/wiki/Punch-Out!!_(2009_video_game))).

**Useless, should go:** clinch as a 2 s pause; feint as built; the left-alone favourite power punch every 4 s (it props up pressing nothing at 16.7%, and likely evade-only); and jabs scoring 0.

### 5. TRAINING

As built, training has nowhere to land. The six punches are the same for every gym fighter. Put it on the buttons: each pad move learned changes one punch (wind-up, stamina, damage, range, or one extra line of text). Attributes scale power, chin, stamina and the jab clock. Style sets a home stance and one engine: Press builds a power pip, Box keeps a small refill edge, Hold lengthens the counter window. If the numbers aren't on the button, the training isn't felt.

### 6. The lists to 10

**BALANCE, most important first**
1. Cut refill to **Box 3.0, Hold 2.2, Press 1.6** a second, so a Cross costs about 4 s of income and Tired (under 25) is reachable in a burst.
2. Evade costs **18 stamina** with a **10 s cooldown**, and works only on wind-ups of **1.2 s or longer**. A drawn evade opens a **1.4 s punish window**. Target: evade-only under 15%, and feint-then-punish over 60% against it.
3. Iron's power drops from **+12% to +5%**, and Hurt rises from **26 to 32**. Target: Iron over Ghost at 55–62, and under 25% of bouts ending early.
4. The late block takes **25% off instead of 40%**. The early block stays at 75%. A wrong height takes **0% off and costs 4 stamina**. Judges score early-blocked 0, late-blocked 1, clean 3, and **1 point per 3 clean jabs**.
5. At least **0.85 s** to block late after every reveal, chained punches included. Target: 0.35 s vs 0.60 s inside 45–55.
6. Disagreeing stances meet at **mid after 1.2 s**. Step-off costs 8 stamina with an 8 s cooldown and forces long for 2 s.
7. Tighter fail bars: pressing nothing, stance-only, one-button defence and spam all under 15% (pressing nothing under 10). Style pairs 45–62.
8. Remove the left-alone power punch.

**DEPTH, most important first**
1. Four numbered answers to every power punch: early block (a read, 75% off, opens a counter), late block (safe, 25% off), evade (full miss, expensive, long wind-ups only) or take it and keep stamina. Each must sometimes be right.
2. Add **COUNTER**: after a correct early block or a drawn evade, a **0.8 s** window (Ghost 1.0 s) for one power punch at 70% wind-up and +15% damage. DOCUMENTED cousins: Fight Night Champion's lean that opens a counter ([manual](https://eaassets-a.akamaihd.net/eahelp/manuals/fight-night-champion-manuals_Microsoft%20XBOX360.pdf)) and Sekiro's posture break into a deathblow ([Polygon guide](https://www.polygon.com/sekiro-guide/2019/3/21/18274151/vitality-posture-damage-deflect-deathblows/)).
3. A habit strip showing his last 8 power punches (type plus head or body) and his last 4 answers.
4. Rebuilt feint: 6 stamina and a 0.6 s fake. If it draws an evade, 1.4 s to punish. If it draws an early block, you may finish at the other height for +4 stamina. If it draws nothing, you eat a 2 s wait.
5. Openings: max 3, fade after 6 s, each +8% damage and −10% off his block, spent only when you press **Spend**.
6. Training as in part 5, with numbers on every button.
7. Combo window **1.0 s**, chained wind-up at **80%** instead of 60%, plus the 0.85 s block floor, so the choice is which punch, not how fast your hands are.
8. Rebuild the clinch or cut it. If kept: twice a round, 8 stamina, a 2.5 s lock, both refill at mid, any Hurt ends, and the man with more stamina may break to mid.

DOCUMENTED warning: Street Fighter 6's Perfect Parry is a two-frame reflex prize ([SuperCombo](https://wiki.supercombo.gg/index.php?title=Street_Fighter_6/Gauges)). Don't copy that.

### The 10/10 version

1. Three 75 s rounds at 60% page speed. Head 280, body 240, stamina 100, cap shown. Under 25 stamina, wind-ups take 15% longer.
2. Refill Box 3.0, Hold 2.2, Press 1.6 a second. A stance change takes 1.0 s and costs 4 stamina. Disagreeing stances meet at mid after 1.2 s. Step-off costs 8 with an 8 s cooldown and holds long for 2 s. Step-in costs 6 and holds close for 2 s.
3. The fighter walks and jabs by himself: every 1.2 s in Press, 1.6 s in Hold, 1.8 s in Box. A jab costs 2, does 1.4, and scores 1 point per 3 clean. He throws no power punches on his own.
4. Power punches (wind-up, stamina, damage, range, cooldown):
   - Cross: 1.2 s, 12, 11, any range.
   - Body cross: 1.2 s, 12, 9, any range.
   - Lead hook: 1.4 s, 14, 13, close or mid.
   - Body hook: 1.4 s, 14, 11, close or mid.
   - Uppercut: 1.5 s, 15, 16, close, 6 s cooldown.
   - Overhand: 1.7 s, 18, 18, close or mid, 10 s cooldown.
   - After any power punch, a 1.4 s wait.
5. Combos: a landed punch at close or mid opens a 1.0 s window. A different punch skips the wait, winds up at 80% and costs 20% more stamina, up to three in a chain. Each chained punch adds 0.4 s to the wait afterwards. A miss or an evade ends the chain. Height shows at the start of each chained punch. There are always at least 0.85 s to block late.
6. Blocks are held. His wind-up bar shows from the start, and the punch name with HEAD or BODY appears at 25%. A correct early block takes 75% off, scores 0 and opens COUNTER. A correct late block takes 25% off and scores 1. A wrong height takes 0% off and costs 4 stamina. A clean power punch scores 3.
7. Evade: only in the last 40% of wind-ups of 1.2 s or longer. Costs 18 with a 10 s cooldown, makes the punch miss, gives 1 opening, scores 0 and opens COUNTER.
8. COUNTER: a 0.8 s window (Ghost 1.0 s) for one power punch at 70% wind-up and +15% damage, with its stamina cost printed.
9. Feint: 6 stamina, a 0.6 s fake. If it draws an evade, 1.4 s to punish with no wait. If it draws an early block, you may finish at the other height for +4 stamina, landing clean if he held the wrong one. If it draws nothing, a 2 s wait.
10. Clinch: twice a round, 8 stamina, 2.5 s. Both refill at the mid rate, any Hurt ends, and the man with more stamina may break to mid.
11. Openings come from a clean jab, a landed body shot or an evade. Max 3, fade after 6 s. Each adds 8% damage and takes 10% off his block, only when you press Spend. His own jabs never spend them.
12. Hurt: 32 head damage in 3 s, lasting 3 s. A power punch you throw on a Hurt man is a knockdown. A man also goes down at 6 head or body left. Three knockdowns end it. A fighter left alone can't score a knockdown.
13. Body damage lowers the stamina cap by 1 for every 12 body damage taken, down to 70.
14. Judges: 10-point must, scored as above. A knockdown is worth 6, and 2 more go to the man who spent more time at his home range. 10-9, one more off per knockdown.
15. Opponents:
    - Silk: home Box, jab every 1.5 s, wind-ups 10% faster, power −5%.
    - Iron: home Press, power +5%, jab every 2.0 s, favours the overhand and hooks (shown on the habit strip).
    - Ghost: home Hold, 1.0 s COUNTER, 1.2 s combo window.
    - Targets: pairs 45–62, overall 42–58, under 25% of bouts ending early.
16. Training changes the printed punch numbers, the jab clock, the caps and the style engine.
17. Nothing drawn on or near the fighters. No glow. A number on every option. Few clicks. Thinking beats reflex.

### Screen layout at 1920×1080
- **Centre:** the two fighters only, with nothing on or beside them.
- **Top centre:** round, clock and bout score.
- **Top left:** your head, body and stamina (cap and the 25 mark), opening pips with fade timers, and Spend.
- **Top right:** his bars, plus the habit strip.
- **Just under the top edge:** his wind-up bar with a tick at 25%, then the punch name and HEAD or BODY. Your own wind-up bar mirrors it on the left.
- **Left rail:** Press, Hold and Box, each showing range, jab interval, refill and change cost, plus Step-in and Step-off with their costs and cooldowns.
- **Bottom centre:** CLOSE, MID or LONG, as text.
- **Bottom row:** the six power punches with wind-up, stamina, damage, range and cooldown, plus the combo and COUNTER countdowns.
- **Bottom right:** BLOCK HIGH, BLOCK LOW, EVADE (18, 10 s, 1.2 s+ only), FEINT (6) and CLINCH (uses left, 8).
- **Under the clock:** this round's running points, any Hurt timer and the knockdown count.

**What is still wrong as built:** evade, feint, clinch, late block and the Box refill all fail the depth-7 bar. Fix the stamina economy, the answer to evade, Iron's one-punch Hurt and the 0.50 s chain window before anything else.
