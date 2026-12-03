# DEFENCE2 - Critic A (fresh eyes; a designer of tactical card fights)

Read: CRITIC_PACK.md, CRITIC_ACCESS.md, defence2/DEFENCE2_MAP.md, docs/DEFENCE2_RESULT.md, and to check the claims
defence2/scratch.patch plus proto/twohands/core/fight4_rules.mjs (blockP, odds(), punch(), feintBeat(), answers()) and
fight4_bots.mjs (plan list, guard faces). Not built, not played: DEPTH and BALANCE only, no play score.

## Scores
| | Score | Bar 7 |
|---|---|---|
| DEPTH | **6 / 10** | below |
| BALANCE | **6 / 10** | below |

Verdict: another round, not the board. Two parts are right and should be kept (COVER as an answer with a real price; the
feint biting a wrong BLOCK). One part is dead (the Guard card face). And the main goal of a defence vocabulary, that reading
pays more than guessing, did not move (thinking premium 55.0 -> 50.9 boxing, 52.3 -> 46.7 kick deck, inside the noise).

## DEPTH - 6
What adds depth:
- **rhythmBlock is the best idea here.** Before it, a block was a safe answer to a feint, so feints never paid (never-feint 52.5%).
  Now a block on the faked zone is bitten. "Block the first card's zone" falls from 44.2% to 22.5%: the lazy read is punished.
  That makes a second-order read: what is he showing me, and does he fake that? This is real depth.
- **HIGH / LOW / COVER is a clean 3-way risk ladder**: full stop on one zone, or a weaker stop on all. Same shape as
  "commit vs hedge" in good tactics games. One word set for every ruleset is good for learning.

What holds it back:
1. **Reading is not rewarded more than hedging.** The exact read (HIGH or LOW, right zone) gets about 10 points more stop than
   COVER and nothing else. COVER is never bitten, and a correct block
   opens no counter today (counter window only after a slip, or a back with backCounter). So the exact read has a small
   upside and a big downside (0% on the other zone, bitten by a feint). The safe choice wins by expected value. That is the likely reason the
   thinking premium does not rise. Fix: give the exact read its own payoff (see the 10/10 list, item 1).
2. **COVER is flat across combo length.** A 3-punch combo that mixes head and body is the time COVER should be right, a single
   power shot the time it should be wrong. Today -coverPen is the same on every punch, so combo length (which the player sees
   before he answers) does not change the choice. A cover that leaks per punch turns "how many cards did he show?" into a read.
3. **The Guard card face is a dead option.** The leader's guard meets only a trade or a fire-back, never the counter, so
   guardStop is 0-0.1 a bout and each face as a habit equals never guarding (47-51 v 50). An option that changes nothing is
   worse than no option: it costs a click and teaches the wrong thing. (Also: in the probe the bot gets its face from a
   round-robin counter, gzi, not from a choice - so "no face helps" is partly how the bot was given faces. A module-level counter
   also makes a seed replay depend on call history; tell critic B.)
4. **CHECK is near-empty.** Offered only when a leg kick is shown, used on 0.3% of answers, 17.5% as a habit. It is a correct
   answer to one visible card, not a decision. That is fine as a rule, but it adds no depth; do not count it.
5. **The feint bites every slip / roll whatever the line** (feintBeat: any slip or roll). With body-part defence, the natural
   rule is that only the answer that bought the fake is bitten: a roll is not fooled by a faked jab. Today slip and roll are
   one answer for the feint's purpose, which flattens the read the map is trying to build.

## BALANCE - 6
Passes: boxing styles 48.1 / 50.0 / 51.9 under D2 (bar 45-55); worst pairing 43.1-56.9; feint pays (never-feint 45.9) without
dominating (always-feint 41.6); kick deck K2 styles 46.9-53.3, worst pairing 57.5 (today 63.8). Stoppages kept (24.8% early v 27.9).
Fails or not proven:
- **Always-COVER 55.0% with 2.5% stoppages** at coverPen 10. 55 is inside 42-58 only by the letter: it is the best single
  habit and it takes the knockout out of the game for the man who uses it. The fix (coverPen 20) was measured on ONE seed,
  120 bouts: noise about +/-9 there. It is a guess, not a result.
- **Sample sizes**: 120 bouts a seed, 2 seeds for most rows. The result itself says +/-4.5. Several bars are decided inside that.
  Habit edges and the thinking premium need 4 seeds at least before a verdict.
- **K2 has a crashing bot** (illegal answer block legs in the look-ahead clone, 4 of 6 bouts on the unmodified files). Its numbers
  come from a patched scratch copy. The kick-deck verdict waits for the fix in the real files.
- **Guard face**: not a balance risk, a depth hole; but it means the guard cost (1 stamina) buys nothing when guardZ is on.

## The answer row and the Guard card: missing, useless, what each changes
Answer row (HIGH, LOW, COVER, SLIP, ROLL, STEP BACK, TRADE x N, CLINCH, NONE; CHECK on the kick deck):
- **Missing - CATCH on the exact block.** A HIGH / LOW that stops his LAST punch (or a heavy one) opens a light counter, like a
  slip does. Changes: the exact read now pays twice (more stop + a counter), COVER stays the safe low-reward hedge, the feint
  bite matters more (it takes the catch away). This is the lever for the thinking premium.
- **Missing - stop % per punch slot**, not only for the shown first card. The player sees the length and weights of the combo;
  each button should show what it does to each slot (COVER 70 / 60 / 50 if it leaks). Changes: the length read becomes visible.
- **Missing - his feint habit, shown.** The bots already keep hab (feints, fs<i>). Show "fakes his first punch 34%" on the
  holo. Changes: the feint becomes a read of the man, not a coin flip; matches the owner's "thinking, not guessing" (S585).
- **Useless - NONE** as a visible button (keep it as the timeout default). It is never right when stamina is above 0.
- **Overlap - COVER in the answer row and COVER in the hurt window.** Fine if it is the same word with the same numbers; check
  the hurt-window cover uses the same coverPen so one word means one thing.
- **CHECK**: keep, but always offer it on the kick deck (not only when a leg kick is shown); otherwise it is a reflex, not a read.
Guard card:
- **Useless - the HIGH / LOW / COVER face** as built (measured: no effect). Do not build it.
- **What would make a face worth a choice:** the face sets which zone his COUNTER cannot crit (the counter still lands, crit 0
  on the guarded zone). That touches the counter without stopping it, so slip-counter play is not killed. Probe it before
  building; if it also measures as nothing, keep the Guard card as today's single cover and drop the idea.

## To reach 10/10 - DEPTH (most important first)
1. Add CATCH: a correct HIGH / LOW that stops his last punch (or any heavy one) opens a light-punch counter window
   (counterMinW 1, reuse openWindow). COVER and a wrong-zone block never open it. Probe: the thinking premium must rise
   outside the noise (two-step v one-step 58%+ at 4 seeds x 240).
2. Make COVER leak by length: coverPen on punch 1, +10 for each punch after (same shape as guardFade). The answer to a
   1-card lead and to a 3-card lead must differ.
3. Make the feint bite only the answer it fooled: a faked straight bites SLIP and a HIGH/LOW on its zone; a faked hook bites
   ROLL and the block on its zone. A roll v a faked jab is not bitten.
4. Show the read: his feint rate by slot and his head:body split after each opener, on the holo, from this fight only.
5. Cut the Guard face, or re-probe it as "no counter crit on the guarded zone"; build it only if a face habit moves 3+ points.
6. CHECK always offered on the kick deck, with its own stop % on the button.

## To reach 10/10 - BALANCE (most important first)
1. Re-run D2 + coverPen 20 and 25 (and the leaking cover) at 4 seeds x 240 bouts: always-COVER 45-52%, stoppages for the
   COVER habit 15%+ (not 2.5).
2. Fix the K2 bot crash in fight4m_rules (the legs block must survive the look-ahead clone), then re-run K2 on the real files.
3. Pick the bot's Guard face by its look-ahead, not round-robin (gzi), and make it seed-pure, before any face verdict.
4. With CATCH on: styles 45-55, worst pairing 58 or less, always-HIGH / always-LOW still under 42 (the catch must not make a
   one-zone habit pay), always-feint and never-feint both under 50.
5. Report every bar with its +/- next to it; a bar is passed only when the whole interval sits inside it.

## My 10/10, drawn
ops/research/defence2/CRITIC_A_10.html -> ops/research/defence2/CRITIC_A_10.png (1920x1080, tools/render_mockup.py).
One answer row; each button shows its stop % per zone and, for COVER, per punch slot (70 / 60 / 50); CATCH badges on HIGH and
LOW; what a feint would do to each button on its bottom line; the holo shows his combination (first card known, the rest as
weight only), the target, and his feint and head:body habits from this fight. No Guard face on the lead card.
