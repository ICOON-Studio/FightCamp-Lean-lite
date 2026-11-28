# PCCRIT2 critic A (Opus, code-checked) - Puncher's Chance design v2

Runs in wt_tmp/PCCRIT2: `limb_sim n=200` 45-53%, momentum 0.53, commits 0.5, fizzles 2%. I also built 4.7's instrument (fixed-line bots v the mixed bot, 2 seeds): **lean forward every action 57-58%, counter-only 46-47%**, Twitch then committed punch 31%, Twitch then Pull Counter 27%, jab spam 24%, yo-yo 3%, feint-only 0%, Guard+Breathe 0%. Top matchup 62% (Ghost v Silk, Snapshot v Long Night).

## Wrong claims
1. **Speed = card + "ONE highest bonus (Lead, IQ, style)"**: IQ is no speed bonus. HAND SPEED (+1 at 7-8) and reach (+1 at Long at 7+, +1 at Close at 3-) add on top of the cap. **Tie "then reach"**: the second key is Ring IQ.
2. **"The faster card lands first"**: left out the trade rule. A faster light punch within 1 speed trades with a heavier one, and both land.
3. **The 9-damage counter is today's maximum, every time**: Pull Counter Cross on a man stepping in at momentum 2+ (probe). pull4's -1 is dead in limb mode: the engine checks the id `'pull3'`, but actions are `lb..` ids. The card says 4. The same id bug kills feelTax and cutClose.
4. **4.8 "step-out discount fixed"**: not here. The discount reads `post -1`, but a limb Step Out is `pre -1`. Silk's Step Out + Jab still costs 1.
5. **"Feint: no push"**: Read Tendencies beating a Guard still pushes him toward the ropes. The feintDef line (k=-1) gets past the filter.
6. **Feints have no range**: Twitch (Long/Mid) beats a Guard and a Pull Counter at Close.
7. **COMMIT "if the first does not land..."** is checked only when action 1 is an attack. Twitch (0 stamina) then a committed Cross = 7, and a rock.
8. **Stalling pays**: the neutral reset adds +1 to both. Guard + lean back = +3 an action; Breathe gives +4/+5. F8 removes only the Guard's own +1.
9. 4.2 leaves out: the Range Jab in every move list, Pocket Armor, +1 damage at 0 room, a step in wins room back, and two step-ins jump Long -> Close (the jabs miss, but the line still says "faster").
10. The target picture (B_10.png) still shows Off Rhythm/Pressing (dropped); its card numbers are wrong.
11. The mixed bot already reads your last 3 types (65%). Its read of you is never shown.

## F1-F8 and the read
- **F1**: the feint is not the bots' solved line. Its holes are 5-7. Simpler: Twitch/Read cost 1, and fix 5-7. Drop "wasted v Breathe".
- **F2** is needed (counter-only > 40%). Simpler: fix the id bug (max 8), then counters take ONE highest bonus, as speed does.
- **F3**: jab spam already loses. Make feelTax work again; stop there.
- **F4 is dangerous first**: lean forward is ALREADY the best simple line (57-58%). +1 speed at 3 feeds it. The 0.53 average is the bot's habit.
- **F5**, simpler: Lean Forward = +1 to any punch that lands on you; Lean Back = straights 1 less. "Longest range" = every straight at Mid here.
- **F6**: good, and it fixes 7.  **F7**: good, cheap.
- **F8**: the yo-yo already loses (3%; Guard + Step Out is illegal at Long). Replace with: no reset +1 in this mode.
- **The read**: habits are right. The Lead colour **gives the answer away**: blue = Counter/Guard, and a Feint beats both; red = Attack/Feint, and an Attack beats or races both. Pair them **Attack+Guard / Counter+Feint**: no one card answers either pair.

## 1-2. Scores
**BALANCE RISK 5/10.** My line to break it: lean forward on every action; Twitch, then a committed Cross. As a counter-puncher: Pull Counter at Mid on every man leaning in.
**FIGHT: depth 7, fun 6.5. WHOLE GAME: depth 7.5, fun 7**.

## 3. The fight screen
Missing: **what each slot does against each of his four types** (the triangle IS the game, and no screen shows it), **what he has read in you**, the speed breakdown on hover, stamina after the roll with regen. Useless: the counter's "he steps out" dot (it never meets him), and a separate tell banner once the Lead shows a colour every roll.

## 4. To 10/10, most important first
1. **One id rule**: compose keeps `base`; the engine checks `base || id`. Fixes: card text that lies, 9-damage counters.
2. **Close the feint holes**: reach check, no push, COMMIT only after a landed attack. Fixes: free feints open every line.
3. **Lean costs (F5 forward) before F4.** Bar: the lean-forward bot under 50%.
4. **Lead colour pairs Attack+Guard / Counter+Feint.** Fixes: the read is an answer key.
5. **No free stamina**: no reset +1; Guard +1 only when it blocks.
6. **The instrument in limb_sim** (`lines=` + matchups; my scratch lines.mjs/matrix.mjs): counter-only and lean forward under 40%.
7. **Counters take ONE bonus** in place of F2's cap.
8. **Slot outcome strip + "what he reads in you"** on the screen.
9. Rewrite 4.2 from the code and redraw the target picture.

## 5. My 10/10
ops/research/pccrit2/A_10.html -> A_10.png: what each slot does against his four types, the link between the slots, his first slot's two-colour pair, his habits with counts seen, what he has read in you. Nothing on or beside the fighters.

PCCRIT2-A DONE
