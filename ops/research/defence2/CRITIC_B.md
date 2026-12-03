# DEFENCE2 - critic B (fresh eyes, code-checked)

I read CRITIC_PACK.md, CRITIC_ACCESS.md, DEFENCE2_MAP.md, docs/DEFENCE2_RESULT.md, scratch.patch, def2_probe.mjs, def2m_probe.mjs,
run_box*.sh / run_kick.sh, probe_rows.jsonl (I added up every row again myself), and the four rule/bot files in proto/twohands/core.
I ran one check of my own, reading the files without changing any: 6 kick-deck bouts with mergeCheck 0 on the untouched repo files
(scratchpad script, nothing written in the repo).
The mechanic is not built or played. Scores are **DEPTH** and **BALANCE** only (owner S596). The brief asks for those two, so the
pack's SPEED / FIRST FIVE MINUTES scores are not given here.

| | Score | Bar 7 |
|---|---|---|
| **DEPTH** | **5 / 10** | below |
| **BALANCE** | **6 / 10** | below |

## In plain words
- COVER as an answer is real, but it is a hedge. It makes reading the shown punch matter less. The probe shows that too: the
  two-step (thinking) bot fell from 55.0 to 50.9 against the one-step bot. A defence change that lowers the thinking premium takes
  depth away; it does not add it.
- The feint "pays" in D2, but the probe does not show that off rhythm is the reason. The bitten-block event fires **0.33 times a bout**
  (probe_rows, D2 base). In the same runs, the **counter punishment of a feint (feintPunish) fell from 1.21 to 0.22 a bout**. The bots
  moved from Block to COVER (21% of answers), and COVER never earns that counter (fight4_rules.mjs:254 needs `a.t === 'block'`). D1
  (COVER without off rhythm) was never run with the feint habits, so the result cannot tell the two causes apart. The likelier
  reading: COVER made the feint safe, not off rhythm.
- The Guard card face is dead, as the result says (stops 0.01-0.12 punches a bout). I agree: do not build it as it is.
- On the kick deck, CHECK is almost fully replaced by COVER. COVER against a leg kick is resolved as **'checked'**
  (fight4m_rules.mjs:98), so it also hurts the kicker's shin (fight4m_rules.mjs:237, checkBack). CHECK's only edge over COVER is
  +10 stop on the legs. That is why the bots use it 0.3% of the time, not the reason the result gives (see the claims table).
- Every "today" number in boxing is not today's game. The scratch copy has **genTie 0**, and the repo has **genTie 1** (ON since
  CARDS2, fight4_rules.mjs:92). The patch's only non-DEFENCE2 hunk is exactly this line. A tiebreak on generalship and effective
  aggression is the very place where COVER should pay a price, so the main baseline has to be run again.

## Claims checked against the code
Line numbers are in the repo files (proto/twohands/core) unless "patch" is named.

| # | Claim (map / result) | Verdict | Where |
|---|---|---|---|
| 1 | HIGH / LOW stop at full block % = 70 + 3 x defence | TRUE | fight4_rules.mjs:28 block0 70, blockD 3; :115 blockP |
| 2 | HIGH stops nothing else; 1 stamina | TRUE | patch odds(): stop only if a.zone === c.zone; answers() cost 1 |
| 3 | COVER = block % - coverPen, coverPen 10 today | TRUE | fight4_rules.mjs:28; fight4m_data.mjs:69 |
| 4 | COVER "wears the guard meter on every touch" as its price | FALSE as a price unique to COVER | :223 every res 'blocked' (any block, or the leader's guard) takes CHIP off gm; a hit wears nothing. COVER only wears more because it stops more often |
| 5 | Shown numbers "COVER all 62%" | FALSE at today's coverPen | 82 - 10 = 72. 62 is the coverPen 20 suggestion, while the same table says 10 today |
| 6 | Shown "HIGH head 82%", "CHECK legs 63%" | TRUE for defence 4 / kick 3 | blockP; fight4m_rules.mjs:35 checkP, data :81 check0 48, checkD 5 |
| 7 | CHECK = leg kicks only, kick rulesets only | TRUE | fight4m_rules.mjs:189 |
| 8 | CHECK folded into LOW when mergeCheck 1 (today) | TRUE | fight4m_data.mjs:82; fight4m_rules.mjs:97 |
| 9 | The leader's Guard meets only a trade or fire-back, never the counter | TRUE | fight4_rules.mjs:216 (`!ctx.counter`); fight4m_rules.mjs:228 |
| 10 | The Guard "still fades 10 a punch of his own combo" | TRUE in boxing, FALSE on the kick deck | boxing :154 guardFade x (combo length - 1). This is a flat penalty set by the PLANNED length for the whole exchange, not "a punch" as each is thrown. fight4m odds :98 has no guardFade term at all; there the guard is only allowed on combos of 1-2 cards (data :73 guardP 2) |
| 11 | A feint already bites "a slip / roll that guessed it" | FALSE | :251 bites ANY slip or roll, whatever the faked punch's line. A block is bitten only on the faked zone (patch). The two rules are not the same shape, and the buttons must show that |
| 12 | Off rhythm: block and slips -feintPen for the rest of the exchange | TRUE | patch odds(): offR for a block (rhythmBlock), :155 for slip / roll |
| 13 | Off rhythm: "no counter window" | TRUE, but half the story | patch feintBeat: the bitten branch skips feintPunish. The map leaves out that a block on the OTHER zone goes to the else branch and **earns the feintPunish counter** (:253-254, feintPunish 1 at :79), while COVER never does. That is the real "read the feint" reward, and it is not on any button |
| 14 | One feint per exchange (feintCap 1) | FALSE | :74 / :172: feintCap is feints a ROUND per man (f.feintR) |
| 15 | The feint "costs stamina (feintAny)" | FALSE label | the price is feintCost / feintPrice; feintAny lets him fake a later card |
| 16 | Off rhythm in "every ruleset" | FALSE | fight4m_rules.mjs has no feintPen, no rhythmBlock and no feint beat (its fake is a shot fake). The kick probe never tests off rhythm |
| 17 | Guard habit -> hab.see -> bots aim at the open zone | TRUE for answers, FALSE for Guard faces | fight4_bots.mjs:157 habitAnswer reads ansKey ('cover' is included). No memory records a leader's Guard face; the defender sees it in the state |
| 18 | Kick bug: mergeCheck 0 crashes the bot ("illegal answer block legs"), 4 of 6 bouts on the unmodified files | TRUE, reproduced | my run: blade v anvil, vine v hands, hands v blade, anvil v vine crash; mergeCheck 1: 6 of 6 fine. The scratch fix (`|| G.sim` in the gate) is a workaround: it shows the look-ahead clone a legs block the real defender may not have. The real fix belongs in the bot: filter the clone's predicted answer through answers(real G) |
| 19 | CHECK seldom used "because it is offered only when a leg kick is shown" | FALSE | fight4m_rules.mjs:189 also offers it whenever the combo is hidden (more than one card). The ansCheck habit got CHECK as 21.9% of answers. The cause is that COVER does CHECK's job (point above) |
| 20 | Boxing styles D2 48.1 / 50.0 / 51.9, worst silk v ghost 43.1; today 53.0 / 46.6 / 50.5, silk v iron 59.4 | TRUE (my sums) | probe_rows.jsonl |
| 21 | always-COVER 55.0, early 2.5%; never-feint 52.5 -> 45.9; always-feint 34.6 -> 41.6; guard faces 51.3 / 46.7 / 49.1; never guard 50.0 | TRUE (my sums) | probe_rows.jsonl |
| 22 | Kick K1 / K2 styles and pairings, habits HIGH 21.1, LOW 12.3, COVER 50.6, CHECK 17.5 | TRUE (my sums) | probe_rows.jsonl |
| 23 | "n = 120 bouts a seed" | FALSE for the boxing habit and think runs | run_box.sh uses n=10 there: 6 x 10 = 60 a seed, 120 in all. The whole verdict on habits (the 42-58 bar) stands on 120 bouts. One standard error is about 4.6, so a 95% range is about +/-9. "always COVER 55.0" cannot be told apart from 62 |
| 24 | "Noise about +/-4.5" | half TRUE | that is ONE standard error at 120 bouts, not the range in which a difference becomes real |
| 25 | coverPen 20 "looks right" | UNCLEAR | one seed. Its early-ending rate went UP to 37.5% (from 27.9 today), which the result does not mention |
| 26 | "today" = today's game | FALSE for boxing | scratch genTie 0, repo genTie 1 (:92). Re-run every boxing row |
| 27 | Holo / answer / guard files in the menu table exist | TRUE | all 20 files named exist; Fight4Answer.gd:91-96 already has Block high / Block low sub-buttons and :174 handles {t:'cover'} in the hurt window |

## Probe habits that do not do what their names say
1. **Kick `guardHigh/Low/Legs/Cover`** (def2m_probe.mjs `face`): it skips any plan where the bot already chose a guard (`p.guard` -> return p).
   Those keep the bot's own face, so "Guard face HIGH" is partly the other faces. In boxing, `face` overwrites the face, but it also puts a
   guard on EVERY combo. That makes it "always guard, face X", which should be compared with today's always-guard (38.4), not with never guard.
2. **The bot's face choice is a module-wide counter** (patch fight4_bots.mjs:138 / fight4m_bots.mjs:146, `gzi++`). The bot never chooses
   a face. It gets the next one in turn, the counter carries over between bouts and runs, and a bout's result depends on what ran before it
   in the same process, so no seed can be replayed. "The face does nothing" was measured with a bot that cannot pick one.
3. **`noFeint`** (boxing): when the cut-down plan is illegal it calls `one.lead(G, r)` again, which can return a feint plan, so "never feint" sometimes feints.
4. **`corner0`** in every row is the habit's (or two-step bot's) win %. In the base rows it is the win % of an alternating corner, which
   means nothing. The base "win" numbers (54.3 / 45.6) must not be read.
5. **Same habit, two answers**: always-guard (cover face) is 38.4 today and 49.1 in D2, the same lead. Either D2 changes the guard's worth a lot
   (fewer counters to eat) or 120 bouts are too few. It needs a run of 480 before any face verdict.
6. **Kick `ansHigh/Low/Check`** fall back to the bot whenever the man is not standing. That is the right call, but the name hides that
   about half the answers on the kick deck are not standing (grd / esc / stack ...).

## What the answer row and the Guard card are missing, what is useless, what each changes
Missing:
- **A price for COVER other than stop %.** Real covering gives away the round. genTie is ON, so: each COVER adds +1 ring generalship (or
  effective aggression) to the leader for the genTie tiebreak. It changes close rounds, not knockouts, so the early rate does not jump the
  way coverPen 20 made it (37.5%).
- **"Feint read" made visible**: the off-zone block's counter window (feintPunish) shown on the LOW / HIGH button that is not the shown zone.
  It turns the feint into a read with a reward, which is what lifts the thinking premium.
- **CHECK's own reward**: only a CHECK hurts the kicker's shin. COVER against a leg kick should be resolved as 'blocked' (no checkBack). On
  the kick deck this is the difference between a dead button and a real read.
- **A COVER streak cost**: from the 3rd COVER in a row, -10 more (or the guard meter wears double), so always-COVER cannot sit at 55.
- **The shown odds include off rhythm and the guard fade**, stated as numbers on the buttons (map already plans it; keep it).
Useless as built:
- **The Guard card face** (HIGH / LOW / COVER / legs): it stops 0.01-0.12 punches a bout. It changes nothing.
- **rhythmAll / feintPen 20**: no change you can measure.
- **CHECK under K2** with today's COVER (point above).
What each changes:
- HIGH / LOW: the read of the shown zone. A full stop on the right zone, nothing on the wrong one; bitten by a feint on that zone.
- COVER: a hedge on every zone at -coverPen; no counter, no feint reward.
- CHECK: legs at checkP, hurts the shin. Today COVER does the same.
- Slip / roll, step back, trade, clinch: as today. Slip / roll are bitten by any feint.

## To reach 10/10 - DEPTH (5 now)
1. Give COVER a price inside the scoring, not only in stop %: +1 generalship to the leader per COVER under genTie. Then re-measure the
   thinking premium. Target: the two-step bot at 55 or more against the one-step bot over 480 bouts.
2. Make the feint a read with a reward on each side: show the off-zone block's counter window on the button, and keep the bite on the
   shown zone. Measure feint_punish and feint_bitB per bout, and ask whether the read is worth more than COVER.
3. Make slip / roll bite only when the faked punch's line matches (the map's own words, "a slip that guessed it"), the same shape as the
   block rule. Every answer then has one clear way to be wrong.
4. Give CHECK its own reward (only a CHECK hurts the shin; COVER against a leg kick = 'blocked'). On the kick deck, port off rhythm to the
   fake as well, so the vocabulary really is the same in every ruleset.
5. Cut the Guard face. Or let the guard meet the counter at -guardFade a punch, re-probe it, and keep it only if one face as a habit
   is 5 or more from never guarding.
6. Let the bot CHOOSE a face (all faces offered, valued in its look-ahead), not take the next one in turn.

## To reach 10/10 - BALANCE (6 now)
1. Re-run the boxing base on today's rules (genTie 1). Every "today" row is stale.
2. Habit and think runs at 480 bouts (4 seeds x n=20), not 120. The 42-58 bar needs a 95% range of about +/-4.5.
3. Finish round 2 (coverPen 20 / 25) on 4 seeds, and report the early-ending rate next to it. One seed of coverPen 20 moved early
   endings 27.9 -> 37.5.
4. Run D1 (COVER, no off rhythm) with feinter / noFeint, to find out which switch makes the feint pay.
5. Fix the kick-deck crash in the bot (filter the look-ahead answer through the real answers), not with `|| G.sim` in the rules gate.
   Then re-run K2. Its 47-53 is the best balance measured, but it came from a patched gate.
6. Make the face counter part of the game state (or remove it), so a seed replays the same bout.
7. Fix the probe habits in "Probe habits" above (kick `face` overriding, noFeint fallback) before the next round.

## My 10/10, drawn
The answer row at 10/10: every answer card shows its stop % on each zone for THIS punch, its price, what it gives back, and what a feint
does to it. The holo lights the zone on hover. COVER's generalship price and CHECK's shin reward are shown. No Guard face.
Picture: ops/research/defence2/critic_b_10.png (HTML: critic_b_10.html, rendered with tools/render_mockup.py).
