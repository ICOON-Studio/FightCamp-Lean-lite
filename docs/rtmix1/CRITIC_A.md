# RTMIX critic A - "the mix" v0.600.2, code-checked

**BALANCE 4 / 10 - DEPTH 4 / 10** (bar 7: below it on both). No fun score: I have not played it as a person (owner S596).

Critic: RTMIX_CRIT_A (fresh, Opus 5.5), 5 Dec 2026. Read: CRITIC_PACK, CRITIC_ACCESS, rt_data.mjs, rt_rules.mjs, rt_bots.mjs, rt_ui.js, rt.html,
rt_probe.mjs, rt_probe3.mjs. Not read before scoring: everything on the brief's do-not-read list.
Scratch harness (imports the rules, edits nothing): `E:/FightCamp/wt_tmp/rtmix_crit_a/` (h.mjs, grid.mjs, rows.mjs, confirm.mjs, rows3.mjs, dec.mjs; *.jsonl results).
**Population of every row below:** Silk (boxer), Iron (slugger), Ghost (counter), every ordered pair of two DIFFERENT men, corners swapped
every other cycle, 360 bouts a row unless named (the fixed-line screening grid: 120). "reader" = the live reading bot, rt_bots.mjs BOT defaults
(habit guess at 0.15 s, mix 0.4, guessSoft 2) - the same bot the page puts in front of the player (react 0.5 there, 0.45 here).

## In one paragraph
The pairs are balanced and the project's own 26 bars pass (I re-ran them: `probe=bars bars=3 n=360`, fails=0). But a FIXED line with no
reading at all - **stay in Press, alternate Cross / Body cross, clinch every punch of 11+ once it shows, late-block the rest - beats the
reading bot 81.1%**, with zero stoppages. Press alone, dropped into the reading bot, takes it from 50% to 75.8%. The clinch is a free full
defence (it cancels his punch and refills both men) that the bots never use. Reading his habits pays nothing: a man who never guesses
(late block only) wins 48.6% against the habit reader, and a guess only beats the late block when it is right about 85% of the time.
The one real thinking layer is feint v late block: a smart feinter beats the fixed line (81% -> 38%).

## 1. The rules in my own words (25 lines)
1. 50 ms tick, 3 rounds x 75 s, 1.5 s break; head 190, body 240; stamina 100, its top falls by a third of body damage (floor 70, 55 after knockdowns).
2. Stance picks the range he walks to: Press CLOSE (jab every 1.2 s, refill -1), Hold MID (1.6 s, 0), Box LONG (1.8 s, +1). Change once a second.
3. The range moves one step every 0.57 s toward the man who wants it closer; backing out spends "room" (6 half-steps, one back every 4 s).
4. He jabs alone: 1.4 damage, 35% to the body, clean only if you are winding up / hurt / guard broken or 25% luck; a clean jab gives HIM +1 opening.
5. Six power punches, each with damage, cost, wind-up, ranges, cool-down; straights lose 30% at CLOSE; hooks MID/CLOSE; uppercut CLOSE.
6. After a punch, a 1.2 s wait; a punch that lands (clean or blocked) at MID/CLOSE opens a 0.8 s combo window for a DIFFERENT punch: 0.6x wind-up, 1.2x cost, max 3, +0.4 s wait each.
7. His punch shows what it is at 25% of its wind-up. A block up (0.15 s to raise) at the right height BEFORE that takes 75% off and scores him 0; after it, 40% off and scores him 0.27.
8. A guard at the wrong height when his punch shows is stuck there 1 s (no evade, no switch) and the punch lands 20% harder. Switching height takes 0.5 s.
9. Blocking pays 40% of his punch's cost in stamina; at 0 the guard breaks for 1.5 s. A held guard halves your refill, except while his punch is coming; in Box it drains 2/s.
10. Not winding up and not hurt = basic guard, a clean punch loses 20%.
11. Evade (10 stamina, 6 s wait) works if pressed in the last 40% of his wind-up: he misses, you get +1 opening and no wait.
12. Feint cancels your own wind-up before 70%: 5 stamina, 2 s wait, half the punch back - ALL of it if his guard was up (any height) or he evaded; then his guard is open and locked 1.6 s and you get +1 opening.
13. Openings (max 3, gone after 5 s): +10% damage and 15% through a block each; spent by your next keyed punch. A clean body punch sets openings to 1.
14. A clean punch landing while his wind-up is still running cancels his punch (the interrupt). Two due on the same tick both land.
15. Hurt: 26 head damage inside 3 s = hurt 3 s (slower wind-up); a keyed power punch to the head of a hurt man = knockdown. Head or body at 6 = knockdown.
16. Knockdown: 4 s count, 3 = stopped; the man down comes back to at least 50 head / 50 body, loses 15 of his top; 4 s safe from a new hurt after.
17. Clinch: 2 a round at MID/CLOSE, free, cancels both wind-ups, +10 stamina to BOTH, 2 s pause, back to MID.
18. Left alone 3 s, your man covers 60% of shown punches (late) and throws a favourite every 4 s; those punches spend no openings and cannot knock down.
19. Judges: clean power punch 3, late-blocked 0.27, in-time block 0, knockdown 6, jab 0; 10-9 a round, -1 a knockdown, floor 7.
20. A level card is a split card won by the man with more time in Press.
21. Stamina refill a second: 8 at LONG, 5 in (+ stance), x fighter refill, none for 0.5 s after a punch; on the ropes (room 0) halved.
22. Tired (< 25 stamina): wind-ups 15% slower. Hurt: 20% slower.
23. Fighters differ by jab rate, power, hand speed, refill, combo speed, home stance and favourites - the only place training could land.
24. The reading bot guesses a height 0.15 s into your wind-up from your head/body share, blocks late at the right height after it sees, evades heavy or wrong-guard punches, cancels its punch when yours lands first.
25. The page runs the rules at 60% speed.

**The page shows what the rules do not do / hides what they do:**
- Hidden: a clean punch into his wind-up CANCELS his punch (rule 14) - the biggest timing fact in the fight has no word or sign on the page.
- Hidden: the clinch cancels his punch (a free full defence); the tooltip says only "both +10 stamina, 2 s, back to MID".
- Hidden: a guard at the wrong height is locked 1 s and the punch lands +20% (only in the version tooltip).
- Hidden: a fooled feint refunds the whole punch and opens AND locks his guard 1.6 s; the tooltip says "half its stamina back, +1 opening".
- Hidden: a feint fools ANY raised guard, not only one at the punch's height (rule 12).
- Hidden: the scoring (3 / 0.27 / 0 / 6) - the page shows the tally but not what earns it; the split card goes to Press time.
- Hidden: a knockdown lifts a man back to 50 head; the top falls below the shown 70 floor after knockdowns.
- Hidden: the opponent reads YOUR head/body share; the page shows neither his habits nor yours - "reading habits" is asked of the player's memory only.
- Block tooltip says "refill halved" - not while his punch is on its way (rule 9).

## 2. Measured rows (reader = live reading bot)
| Row (x v y) | x win % | stopped % | note |
|---|---|---|---|
| reader v reader (control) | 46.9 | 11.1 | project bar row, re-run |
| **FIXED Press / Cross-Body cross / clinch 11+ else late block** v reader | **81.1** | 0 | best fixed line found (grid of 105 lines, then n=360) |
| same, clinch only 13+ | 68.6 | 0 | |
| same, cross only (always head) | 10.8 | 0 | the habit reader eats a one-height line |
| same, no combos | 29.2 | 0 | combos are a must inside the fixed line |
| same, + feint whenever his guard is up | 19.7 | 0.8 | a feint thrown blind costs the line |
| FIXED Hold / Cross-Body cross / evade | 51.9 | 0 | second best family |
| FIXED best v smart feinter | 38.3 | 6.1 | the feint is the counter to the fixed line |
| FIXED best, block only after 70% of his wind-up (anti-feint) v smart feinter | 36.9 | 4.7 | no escape: the 70-86% window is too short |
| FIXED Press/cb/late, no clinch, block after 72% v smart feinter | 3.1 | 28.6 | without the clinch the line dies |
| Grid means by defence (21 lines each, n=120) | none 0.0, head always 0.0, late 1.3, clinch 8.3, evade 13.8 | | |
| Grid means by stance (35 lines each) | Press 8.0, Hold 5.2, Box 0.8 | | |
| (b) late block only (never guesses) v habit reader | 48.6 | 39.7 | **reading habits pays +1.4** |
| (b) never guesses v never guesses | 49.4 | 44.2 | control |
| (b) habit reader, recent habits weigh more (memDecay 0.8) v never guesses | 40.6 | 38.9 | worse than not guessing |
| (b) guess right 50 / 60 / 70 / 85 / 100% v never guesses | 46.1 / 46.4 / 52.8 / 86.7 / 100 | 51 / 44 / 39 / 34 / 26 | the cliff sits at ~75-85% |
| (c) never feints v reader (who only cancels) | 31.1 | 18.6 | cancel-when-his-lands-first is always right |
| (c) smart feinter v never feints | 84.4 | 49.7 | |
| (c) feint on ANY raised guard v reader | 36.7 | 25.6 | blind feinting is punished |
| (d) never changes stance (home) v reader | 35.8 | 11.9 | |
| (d) always Press v reader | **75.8** | 0 | endings: 236 points wins, 37 split wins, 87 points losses |
| (d) always Hold / always Box v reader | 38.1 / 26.1 | 20 / 34 | Box is a trap |
| clinch on a seen heavy (13+) punch v reader | 64.7 | 18.1 | the bots never clinch |
| clinch on any seen punch v reader | 63.3 | 18.6 | |
| reflex 0.20 s v 0.60 s / 0.20 v 0.45 | 52.2 / 49.4 | | reflex barely pays: good |
| no combos v reader | 43.9 | 10 | |
| never evades v reader | 25.6 | 23.3 | the evade is a must |

**(e) Each pair, best fixed line as x v the reading bot** (n~360 a cell): Silk v Iron 85.3, Silk v Ghost 36.4, Iron v Silk 71.9, Iron v Ghost 60.0,
Ghost v Silk 74.7, Ghost v Iron 83.1. Reader v reader by fighter (project rows, re-run): Silk 50.0, Iron 56.1, Ghost 47.5; cells 40-60.

## 3. The decision count
Method (dec.mjs): 12 reader-v-reader bouts (6 pairs, both corners, 44.8 fight minutes). At each action one man took (a new punch, a guard
raised or moved, an evade, a feint, a clinch, a stance change) every legal alternative (wait, each castable punch, block high, block low,
evade, feint, clinch, each other stance) was played out 6 s with fresh reading bots, 8 seeds (common seeds across alternatives), scored by
net damage (dealt - taken, 25 a knockdown). Real choice = the second-best answer within 3 points of the best; else dominated.

| | per minute | real choice | mean gap best -> 2nd |
|---|---|---|---|
| all actions | 48.8 | 31.2 / min (64%) | |
| punch thrown | 14.1 | 75% | 2.4 |
| guard raised / moved | 12.8 | 51% | 4.1 |
| stance change | 20.5 | 66% | 2.8 |
| evade | 0.7 | 44% | 8.1 |
| feint | 0.6 | 32% | 8.1 |

What was best when the bot raised a guard (573): evade 265, the same block 105, clinch 72, wait 56, a punch 47. When it threw a punch (633): the
punch 284, a block 147, wait 84, a stance 81, clinch 37. The bot's own choice was the best one 110/633 punches, 55/573 guards.
Read it with care: the 3-point test over 6 s is noisy, so "real" is a ceiling; 20 stance flips a minute are the bot's jitter, not decisions a
person makes. A person makes ~25 actions a minute; about half are reactions to a shown punch where evade or clinch beats the block.

## 4. Scores
**BALANCE 4.** Fighter pairs and the corner are fair, and every project bar passes. But one fixed line beats the page's opponent 81%, Press
is a stance that wins 76% when dropped in alone (the range always goes to the man who wants it closer), Box is a trap (26%), the clinch is a
free full defence twice a round worth +15 points that no bot uses, the knockdown heals a man to 50, and a level card goes to Press time.
**DEPTH 4.** Six punches, two guards, evade, feint, clinch, combos and stance - but most real answers are reactions to a shown punch;
reading habits (the stated core of v0.600.2) pays +1.4 points because the opponent mixes heights and the late block is cheap; the one
layer that asks for thinking is feint v late block (the fixed line falls 81 -> 38 against a smart feinter), and the anti-feint answer
is a 0.17 s window (70-86% of a 1.1 s wind-up): reflex.

## 5. The answers
- **Real choices:** stance (Press v Hold; Box is not), evade v block v clinch on a shown punch, which punch (height mix, the combo follow-up), when to feint.
- **Always right / filler:** cancel your punch when his lands first (never-feint 31%), combos when the window is open, Press, clinch on any big shown punch, the late block (guessing early loses below 75% right).
- **Early block v late block:** the late block is enough (48.6 v 51.4). Reading habits does not pay against a mixer; it only pays against a one-height line (cross only 10.8%).
- **Reflex / guessing:** reflex barely matters (0.2 s v 0.6 s: 52.2) - good. Guessing early is a coin flip with a 1 s lock as the price. The anti-feint block is a reflex window. The evade window (last 40%) is fair, not a reflex test.
- **Openings:** a bonus, not a choice: they come from jabs and evades and are spent by the next keyed punch automatically. No decision to "bank" them.
- **Missing for a boxing fight:** (1) the jab on a key - range and openings are the jab's job in boxing, here it is automatic; (2) a counter as an option and a visible rule (the interrupt already exists, hidden); (3) footwork off the ropes / circling - Box can never keep the range; (4) a height-switch feint (show head, land body) - today a feint is only a cancel; (5) the corner between rounds (1.5 s break: no advice, no plan); (6) a cost to holding (the referee breaks it, a point for repeated holding); (7) round management (a last-30-seconds steal, the judges' last impression).
- **Useless:** Box stance (26% forced, 0.8% across the grid; it cannot hold LONG and its guard drains 2/s). Feinting blind (19.7%). The early guess.
- **Where TRAINING would be felt:** today only through FIGHTERS rows (jab rate, power, hand speed, refill, combo speed) of three fixed men; nothing comes from the career. The levers that would carry it: the reveal point (a trained man shows his punch later: 25% -> 30%), hand speed (wind), chin (hurt 26 and head hp), engine (refill / top), defence (block raise 0.15 s, evade window 40%), footwork (step 0.57 s, room).

### Feedback loops (asked by the brief)
- openings -> damage -> hurt -> knockdown: capped (3 openings, fade 5 s, the knockdown needs a keyed punch; auto punches spend none). Holds in code. A clean BODY punch sets openings to 1, it does not add - a damper nobody is told about.
- combo -> less wait -> more combos: capped (3, +0.4 s wait each). Holds.
- body damage -> smaller top -> fewer punches: floor 70, BUT each knockdown takes 15 more off the top down to 55: the floor is not 70.
- NEW loop: a fooled feint refunds the whole punch (cross: +10 back, -5 cost = +5 stamina) and opens his guard 1.6 s -> a feint that fools pays stamina for the next feint; capped only by the 2 s feint wait.
- NEW damper: the knockdown lifts the man down to 50 head / 50 body: the man behind gets health back for going down.

## 6. THE LIST TO 10 - BALANCE (most important first)
1. **Kill the fixed line: price the clinch.** rt_rules.mjs applyInput clinch: a clinch started after his punch has shown (castInfo known) smothers, not cancels - his punch lands at 50% (`D.clinch.smother: 0.5`); the clincher pays 6 stamina (`D.clinch.cost: 6`), the other man gets no refill. Gate: "clinch on a seen heavy punch v reader" 50-56%, best fixed line found <= 58%.
2. **Fix the range rule so Box can hold LONG.** rt_rules.mjs move(): when both men want different bands, the band moves toward the man with more `step` speed, and the backing man spends room only when the presser has room advantage; add a Circle key (`D.circle: { cost: 4, room: 1, cd: 3 }`) that buys one step of room back. Gate: forced Press / Hold / Box v reader each 42-58%.
3. **Press pays its price.** rt_data.mjs stance.press refill -1 -> -2, and a step IN (band--) while the other man has a straight punch ready gives him +1 opening (walking onto the punch). Gate: always-Press v reader 45-58%.
4. **Make the page's opponent use what the player can use.** rt_bots.mjs reader: clinch (with the new price), smart feint (feintSmart on), Press when ahead. Gate: the best fixed line found by a grid (this critic's grid.mjs, 105 lines) wins <= 58% against it.
5. **Remove the knockdown heal.** rt_rules.mjs knockdown(): drop `if (o.head <= D.kd.back) o.head = D.kd.back` (and body); give the count back as 4 s of refill instead. Gate: reader v reader stopped 15-25%.
6. **A level card is a draw** (or goes to the last round), not to Press time: rt_rules.mjs endRound().
7. **Tune the pair cells for the new rules**: Silk v Ghost with the best line 36 v Silk v Iron 85 - after 1-6, every fighter's best fixed line v each other reading fighter within 40-60.
8. **The top floor is the floor**: `Math.max(D.stam.topFloor - D.stam.kdTop, ...)` -> `Math.max(D.stam.topFloor, ...)` or show 55 on the page.

## 7. THE LIST TO 10 - DEPTH (most important first)
1. **Habits a person can read, and the page shows them.** rt_bots.mjs: the opponent's punch choice keyed to SITUATIONS (after you block -> head 75%; on your ropes -> body 65%; after a body shot lands on him -> head 75%; each fighter his own table in FIGHTERS.habits), and the page draws "HIS HABITS" (last 8 heights + the situation lines, see the picture). Gate: a reader that keys on situation v never-guesses >= 60% (today 51.4).
2. **Make the late block cost what a read saves.** rt_data.mjs block.offLate 0.4 -> 0.25 and tally.late 0.27 -> 0.6; a guard caught at the wrong height: lock 1.0 -> 0.6 s (the price of a wrong guess comes down as the price of not guessing goes up). Gate: the oracle curve crosses 50% at 60% right (today ~70%), and 70% right wins 60-65%.
3. **The jab on a key (J).** rt_rules.mjs autoJab only while idle; a keyed jab: 0.5 s wind, 2 cost, 1.4 dmg, +1 opening clean, pushes the band one step OUT if it lands (the boxer's range tool). Gate: jab-user v auto-jab 55-62%.
4. **Counter as a named option.** Make the existing interrupt visible: a power punch started after his reveal that lands first scores +1 (tally.counter) and shows COUNTER; the page's wind-up card prints "Cross lands 0.2 s first". Gate: counter-user v reader 55-62%, never a lock (<= 65%).
5. **Feint that switches height (G).** Inside the first 50% of a wind-up, switch head <-> body (3 stamina, +0.2 s wind); the reveal shows the new height. This gives the anti-feint player a thinking answer instead of a 0.17 s reflex window.
6. **The corner between rounds.** breakLen 1.5 -> a pause with three corner cards: one of his habits the corner saw (from the bot's real table), a stamina plan (start the round +15 stamina, -5 top), a target (+10% to body this round). Gate: corner-taker v ignorer 55-60%.
7. **Training from the career.** FIGHTERS rows become views of career attributes: hand speed -> wind, tell -> reveal (0.25 +/- 0.05), chin -> hurt.dmg and head hp, engine -> refill and top, defence -> block raise and evade window, footwork -> step and room. Gate: +5 in one attribute = +4-8 win points, +10 = +10-20 (the pack's "training beats planning" scale).
8. **Numbers on every option at the moment of choice** (owner rule): each tile shows damage / stamina / time, and the wind-up card lists each answer's outcome ("Block high now: -40%", "Evade: miss + 1 opening", "Clinch: 50% lands"). Everything in the hidden list of section 1 gets a line.

## 8. My 10/10
![critic A 10/10](critic_a_10.png) - `docs/rtmix1/critic_a_10.html` rendered with tools/render_mockup.py (opened at full size by the critic).
What it shows: HIS HABITS with situation odds (left), what he reads of you (left), his wind-up card with the reveal mark, the evade zone and
the can't-be-feinted zone, and every answer's outcome (right); a Jab key, a Switch feint, a Counter key and a Circle step; damage / stamina /
time on every tile with gold on the best odds now; the scoring line under the clock; the corner's last advice and where training is felt.
Nothing on or near the fighters, no glow, our own ring and figure pictures.

RESULT: node proto/twohands/tools/rt/rt_probe.mjs probe=trial -> RTMIX1 TRIAL DONE (before and after this review; no game file changed)
