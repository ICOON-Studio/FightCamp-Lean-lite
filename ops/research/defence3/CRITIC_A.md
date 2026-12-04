# DEFENCE3 - Critic A (fresh eyes; a designer of tactical card fights)

Read: CRITIC_PACK.md, CRITIC_ACCESS.md, defence3/DEFENCE3_MAP.md, docs/DEFENCE3_RESULT.md, defence2/CRITIC_A.md and CRITIC_B.md;
to check claims: defence3/scratch.patch (block stop, CATCH, coverGen, feintLine lines), agg.txt and probe_rows.jsonl (the bots'
answer shares per config). Not built, not played: DEPTH and BALANCE only, no play score. Bar 7.

## Scores
| | Score | Bar 7 | Round 2 (me) |
|---|---|---|---|
| DEPTH | **6 / 10** | below | 6 |
| BALANCE | **7 / 10** | at the bar | 6 |

Verdict: keep SETc15 as the base, one more round for depth. Balance has moved to the bar (best numbers of any round). Depth has
not: the exact read now pays when you read, but a man who never reads loses almost nothing to a man who does.

## The two plain questions
**Is the exact read (HIGH / LOW with CATCH) now worth more than the hedge (COVER with its leak and its price)?**
To a READER, yes. To the game as a whole, not yet.
- Yes: the house bots, which read the shown card, changed their own choice. Answer shares (probe_rows, base rows): D2 (cover, no
  catch, no leak, no price) block 15% / cover 21%; SET block 30% / cover 10.5%. The reader now prefers the exact read 3 to 1.
  That is the right direction and it came from CATCH + leak + price together, not from any one switch.
- Not yet: the always-COVER habit wins 47.9% (+/-4.5) against that same reader. So the reader's edge over the hedge habit is
  about 52 / 48, inside the noise. The exact read is better per answer, but the hedge is almost as good per bout. In a card fight
  that is the measure that counts: a player who finds "COVER every time" loses about one fight in fifty more than a thinker.
- Also: CATCH opens 4.0 windows a bout (SETc15) and adds ~1.5 counters a bout over today. That is a small payoff. The catch
  needs `!more || w >= 3` (last punch or heavy) and no off rhythm; in a 3-card lead the last card is hidden, so the player
  mostly catches by guessing the last zone, which is the guess the owner does not want (S585).

**Is reading-v-guessing the right instrument for "thinking, not guessing", where two-step-v-one-step is not?**
Half right. Two-step v one-step is the wrong row for defence (agreed: it measures the lead's look-ahead; both bots read the
defence the same way, and it stayed 52.5-55.6 in every config). Reading v guessing points the right way, but its baseline is
wrong: a RANDOM defender is the weakest possible opponent, so 69-76% says only that reading beats nonsense. The owner's
question is whether thinking beats the best thing a non-thinker can do. That baseline is the best fixed habit, and today it is
always-COVER. The instrument should be: **thinking premium = the reader v the best no-read habit** (min over always-COVER /
always-HIGH / block-the-shown-zone / the random guesser). On SETc15 that number is 52.1 - the honest thinking premium for
defence, and it fails a 58 bar. Note also: reading v guessing FELL from 75.6 to 69.0 as the hedge got better. A defence row
whose skill range shrinks each round is going the wrong way on depth even while balance improves.

## DEPTH - 6
What adds depth (keep):
- **The three-way price of COVER is now right in shape.** It leaks by slot (a 1-card and a 3-card lead now have different
  answers), it is never fooled, and it pays the leader ring control. "Generalship, not stop %" is the best finding of the
  round: the same bouts rescored take always-COVER 59.8 -> 48.1. A price inside the scoring is a real decision, not a tax.
- **feintLine gives every answer one clear way to be wrong.** SLIP is beaten by a faked straight, ROLL by a faked hook, a
  block by a faked punch on its zone. That is a clean, learnable table.
- **Cutting the Guard face** removed a dead button (round 2's main depth hole).

What holds it back:
1. **No thinking premium over the hedge** (above): 52 / 48. The structure rewards a read; the numbers do not yet.
2. **The read has nothing to read.** The player sees card 1 and the weights of the rest. HIGH / LOW must name a zone for hidden
   cards with no information about them, so a read on punches 2-3 is a guess. The read panel (his feint rate by slot, his
   head:body split after each opener, this fight only) was again "not built this round". It is the one item that turns the
   hidden cards from a coin into a read; without it, depth is capped near 6 whatever the switches do.
3. **The feint is neutral** (48.0-52.9 at 480 bouts in every config). A lever that never changes who wins is a click, not a
   choice. The defence vocabulary leans on the feint to bite the exact read; if the feint itself does not pay, the bite on HIGH /
   LOW is a cost with no matching skill on the other side.
4. **CHECK is dead on the kick deck** (1.1-2.2% of answers, even always offered, checkBack 5). Do not count it.
5. **COVER takes the knockout out**: its bouts end early 8.5% (bar 15%+). A hedge that also removes the stoppage removes the
   reason to read the heavy last card.

## BALANCE - 7
Passes (SETc15): styles 50.0 / 47.5 / 52.5, worst pairing silk v iron 57.5, early endings 32.5 (today 36.3), always-HIGH 25.6,
always-LOW 4.2, block-the-shown-zone 25.8 (today 41.7: the lazy zone read is punished), always-COVER 47.9 (+/-4.5, nearly in
45-52), loop trials held (CATCH loop capped by light punches + once an exchange; always-HIGH with CATCH 19.2). Seeds 4,
ranges reported - round 2's sample complaint is answered.
Holds it at 7, not 8:
- Styles and the worst pairing are point passes at 240 bouts (+/-7.7, +/-10.8); proving 45-55 needs about 1,500 bouts a row.
- always-COVER stoppage 8.5% v bar 15%+: the shell habit is balanced on the cards but unbalanced on the chin.
- always-LOW 4.2% with 83.5% early: one answer that loses almost every bout inside the distance. Not exploitable, but it shows
  the body zone is far more dangerous to leave open than the head (always-HIGH 25.6). Check that a reader is not forced to
  defend the body by default (bots' habit memory aims at the open zone; body shots may be priced too low for the leader).
- Kick deck: worst pairing hands v blade 62.5 (+/-15); CHECK fails; K2real (70.0) is worse than round 2's patched K2.
- FIGHT4FIX1 (tiredDef 5) landed after the snapshot; every row should be re-run on it before a build.

## The answer row: missing, useless, what each changes
Row on SETc15: HIGH, LOW, COVER, SLIP, ROLL, STEP BACK, TRADE x N, CLINCH, NONE (kick deck: CHECK).
- **Missing - the read panel** (his feint rate by slot, head:body after each opener, heavy-last-card rate, this fight only).
  Changes: HIGH / LOW on hidden cards become a read of the man instead of a coin. The single biggest depth item.
- **Missing - the shell break** (designer's own item 2): the third COVER in a row does not stop the exchange's last punch.
  Changes: COVER becomes a resource you spend, the stoppage comes back for the shell habit, and "how long have I covered" is a
  visible state to manage (draw it as 3 pips).
- **Missing - per-slot numbers on HIGH / LOW for hidden cards**: show "82 / ? / ?" with the habit % under the ? (e.g. 62% head).
  Changes: the player prices the guess before making it.
- **Useless - NONE** as a button (keep it as the timeout default). Never right with stamina above 0; it was 2-4% of bot answers.
- **Useless as built - CHECK** (kick deck). Take the designer's item 4: LOW also checks a leg kick and alone hurts the shin;
  COVER never does. One fewer button, the shin reward sits on a read.
- **Overlap - STEP BACK and COVER** both give the leader ring control now (implicitly / by coverGen). Make sure STEP BACK's
  generalship cost and COVER's are the same +1, so the two hedges are priced in one currency.
- Kept and right: SLIP / ROLL with feintLine; COVER with leak + price; HIGH / LOW with the counter badge (not the word "catch",
  which the kick deck already uses).

## To reach 10/10 - DEPTH (most important first)
1. **Build and probe the read panel** before any other switch: G.hab[k].fs<i> (feint by slot), head:body after each opener,
   heavy-last-card rate, this fight only, on the holo and in the bot's observation. Probe: a reader bot that uses it v one that
   uses only card 1 - target 58%+ at 4 seeds x 480.
2. **Change the thinking instrument**: premium = reader v the BEST no-read habit (min of always-COVER, always-HIGH,
   block-shown-zone, random). Bar 58+ outside the noise. Report it beside reading v random (keep that as a sanity row).
3. **Make CATCH a read, not a guess**: let it fire on a block of ANY heavy card (w >= 3) or of the last card, and raise its
   payoff for blocking a HIDDEN card's zone (counter window with counterMinW 2) - the hidden card is where the read happens.
4. **Shell break**: the third COVER in a row (per exchange chain, reset by any other answer) does not stop the last punch.
   Target: always-COVER early 15%+.
5. **Give the feint a lever** so it is not neutral: a feint that is HELD (he did not bite) costs the feinter the initiative
   (next exchange he answers), a feint that bites keeps off rhythm one card longer. Target: a feint habit and a never-feint
   habit both under 50, a reader who feints by the panel 55+.
6. Kick deck: mergeCheck 1 + checkOwn (LOW checks; only a block-check hurts the shin); drop the CHECK button.

## To reach 10/10 - BALANCE (most important first)
1. Re-run SETc15 on main after FIGHT4FIX1 (tiredDef 5), styles and the worst pairing at ~1,500 bouts a row, so 45-55 / 58
   are proven by range, not by point.
2. always-COVER 45-52 wholly inside the range, and its early-ending rate 15%+ (shell break, item 4 above).
3. Look at the body zone: always-LOW 4.2% / 83.5% early v always-HIGH 25.6%. Either body shots are cheap for the leader or
   the bots' habit memory over-aims the open body. Target: the two one-zone habits within 10 points of each other, both under 42.
4. Kick deck worst pairing 58 or less after the CHECK change; re-run K2real with the bot fix merged into the real files.
5. Every new switch (panel, shell break, feint lever) first as a one-rep loop trial, with its cap named, as this round did.

## My 10/10, drawn
ops/research/defence3/CRITIC_A_10.html -> ops/research/defence3/CRITIC_A_10.png (1920x1080, tools/render_mockup.py).
The answer row on a 3-card lead (card 1 shown, the rest by weight): each button with its stop % per card ("? " for a hidden
card), the counter badge on HIGH / LOW / SLIP / ROLL, COVER's "+1 ring to him" and leak 67 / 57 / 47, the way each button is
wrong on its bottom line (the feint by line). On the right: HIS HABITS this fight (feint rate, head:body after a jab, heavy
last card), YOUR SHELL (three pips, the third breaks), RING CONTROL with the share his covers gave him, YOUR READS (exact
reads, catches, covers, wrong guesses). No NONE button; on the kick deck LOW also checks.
