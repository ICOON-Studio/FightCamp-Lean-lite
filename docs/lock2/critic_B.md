<!-- LOCK2 critic B, claude-opus-5-5, fresh, 2026-12-06T17:53:02.389Z, usage {"input_tokens":48581,"cache_creation_input_tokens":0,"cache_read_input_tokens":0,"cache_creation":{"ephemeral_5m_input_tokens":0,"ephemeral_1h_input_tokens":0},"output_tokens":12669,"output_tokens_details":{"thinking_tokens":3556},"service_tier":"standard","inference_geo":"global","speed":"standard"} -->
BALANCE 6/10  DEPTH 5/10

# LOCK2 critic B: the card fight's new lead rules (S603)

I scored only BALANCE and DEPTH, as the brief asks. There is no PLAY score: I have not played the build. I also did not score the critic pack's SPEED and FIRST FIVE MINUTES, because this brief limits me to two axes. Everything below comes from `fight4_rules.mjs` (TUNE and `finish()`) and the measurements in `docs/LOCK2_RESULT.md`. Nothing was run.

---

## 1. The hand trace: Body Jab + Left Hook met by Block high (jab lands, hook blocked)

**Setup.** The leader is k and the answerer is o. The range is Close, because the Left Hook only reaches Close. The Body Jab goes to the body, so Block high does not cover it, and it lands. The Left Hook goes to the head, and Block high stops it (`res = 'blocked'`). There is no knockdown, no slip, no clinch and no trade.

Assumed card weights:
- Body Jab is light (w1).
- Left Hook is heavier (w2).
- The combination therefore has mixed weights.

The scorecard is the same under both rule sets: the jab scores 1 point for the leader (2 if it crits), and the answerer scores 0.

### Old rules (main before LOCK2: leadMore 0, no critKeep, heavyStop 0, leadCap 0)

`finish()` checks its branches in order:

1. `cur.kd`: no.
2. `cur.lastCrit`: no, assuming no crit. If the jab crits, the leader keeps the lead here ("the critical hit").
3. `countered`: no. `slipEnded`: no. `ended === 'clinch'`: no.
4. `tradeLead`, `breakLead` and `shortLead`: all OFF.
5. `jabLead`: the answerer threw no jab, so no.
6. `heavyMiss`: the hook was blocked, not missed, so no.
7. `heavyStop`: OFF. `leadMore`: 0, so skipped.
8. `cur.landed[k] > 0`: true.

**Result: the leader keeps the lead ("a clean punch landed").** The answerer guessed the head correctly, took the heavy punch on the gloves, and is still punished with another exchange to defend. This is the "sticky lead" the cup named.

### New rules (LOCK2: leadMore 2, heavyStop 1, critKeep 0, leadCap 3 / leadCapK 1)

1. `cur.kd`: no.
2. `lastCrit`: even if the jab crits, `critKeep 0` skips the leader's own crit, so the chain carries on.
3. `countered`, `slipEnded`, clinch, trade, break, short, `jabLead`, `heavyMiss`: all no.
4. **`heavyStop`:** `landed[k] = 1 > 0`. The leader threw 2 punches with weights {1, 2}, so the maximum (2) is above the minimum (1). Every punch of weight 2 is in STOPPED ('blocked'), so the check is true.
   - `nl = o`, **"his heaviest punch was stopped".**
5. If heavyStop were off, `leadMore 2` would give the same answer: landed 1 against stopped 1 plus answerer landed 0 is level, so "it changes hands".
6. `leadCap` does not apply, because nl is not k.

**Result: the lead passes to the answerer.** It passes even if the jab crits (a knockdown would still keep it for the leader).

### What the trace reveals about the rules

For a **2-punch combination**, heavyStop is **redundant** with leadMore 2. Under leadMore 2, any 1-landed / 1-stopped split is level and passes the lead. That holds whichever of the two punches is stopped.

So **Block high and Block low produce the same lead outcome** against this combination whenever exactly one punch is stopped:
- Block high stops the hook.
- Block low stops the jab and eats the hook.

The block zone changes only damage and points, not the lead. heavyStop does its own work only on **3-punch combinations** where two light punches land and the heavy one is stopped: leadMore alone would let the leader keep it 2 v 1, and heavyStop takes it away.

That is the core of my DEPTH score below.

---

## 2. BALANCE: 6/10

### What holds

- **Styles inside 45-55 on both bots:**
  - One-step bot: 47.5 / 52.5 / 50.0.
  - Two-step bot: 48.6 / 50.9 / 50.5.
  - This is a real gain: today's two-step bot failed the bar (44.2 / 55.9).
- **The lead loosens.** Lead changes per round rose from 5.59 to 7.45, and the longest run fell from 3.12 to 2.19. Removing the crit-keeps-lead rule cut crit-decided bouts from 48.3 to 46.5. It also stops "my crit gives me another free swing", which was a runaway loop.
- **The judges still track damage.** The man who dealt more damage wins 83.9% of rounds (78.2% on the two-step bot).
- **Clinch spam stays dead.** The budgeted clinch scores 29.6 and the clinch share of answers is 2.3%.
- **Port checks are clean.** The ported code reproduced the E2 row to the decimal, and the match tests show 0 diffs.

### What does not hold, or holds only on paper

- **A fixed loop still beats the house bot.** Always leading Body Jab + Left Hook wins **55.2%**. It is under the 60 bar, but a player who never reads anything beats the opponent more often than not. Its own counter-move (Block high) now wins the lead off it, yet the bot does not exploit that often enough.
- **Silk v Ghost is lopsided.** Silk wins only 42.5% (one-step) and 41.6% (two-step). That is a 58/42 counter-style matchup, within the pairing bar but the worst pairing, and it is the same on both bots. It looks structural, not noise.
- **Iron v Ghost early endings rose from 40.0 to 48.1.** Overall early endings look flat (29.6) only because other pairings offset this one. Half of Iron v Ghost bouts not going the distance is a pairing problem the average hides.
- **The lead bar was met at 7.451 against 7.453.** The set was chosen because it sat at the bar, and most single rows ran on 2 seeds (240 bouts, sd about 3.2). With that many rows tried, E2 is partly the lucky row of the search. It needs a fresh-seed confirmation (seeds 5-8) before the bar counts.
- **The thinking premium fell from 56.0 to 54.2.** The text calls this inside one sd, which is true. But the rule set was meant to make answering matter more, and the measure of reading did not rise. It is a BALANCE warning, and a DEPTH one too.
- **Block low is dead as a habit (8.3) next to Block high (35.0).** Body defence as a habit is almost worthless because heads carry the damage and the lead logic. That asymmetry is not wrong by itself, but it means the body zone rarely forces a choice.

### Summary

The numbers are fair across Silk / Iron / Ghost on average and the bars hold. Still, one no-read loop wins 55, one pairing is 58/42, and one pairing ends early half the time. Those keep it at 6.

---

## 3. DEPTH: 5/10

### Does the answerer now have real choices that change who leads?

Yes, more than before. Under the old rules almost every partial defence left the lead with the leader. Now nearly every active answer that stops anything takes it:

| Answer | Lead outcome under the new rules |
|---|---|
| Slip / Roll that works | Takes the lead (slipEnd) |
| A block that stops any punch of a 2-card combination | Takes the lead |
| Step back where everything falls short | "He hit air": level, the lead changes |
| A landed trade | Counts in b, so it is likely to take the lead |
| Take it | Leaves the lead with the leader |

This is good for agency: the answerer is no longer a punching bag for three exchanges.

### Why only 5: the lead decision is now mostly a filter, not a choice

**1. One question replaces the block-zone choice.** For 1- and 2-card leads, "who leads next" reduces to "did I stop at least one punch?" The answerer's best lead answer is whichever has the highest chance of stopping *anything*. That is a probability lookup, not a read. Block high and Block low give the same lead result when one punch is stopped (see the trace), so the zone choice does not branch on the lead.

**2. Reading the leader pays in damage, not in lead.** Reading a 2-card lead correctly or half-correctly both win the lead. A full read (Slip ends the combination) and a half read (block the wrong zone, stop one) give the same lead, so the premium for a full read is small. The thinking premium did not rise (54.2), which is consistent with this.

**3. leadCap is a pure filter.** No player choice interacts with it: it just fires. With the average longest run now 2.19, it rarely fires. It is not harmful, but it adds no decision.

**4. The leader has no answer to the new rules.** The leader can now lose the lead three new ways (heavyStop, the leader's own crit no longer keeping it, the cap). None of them gives him a choice back. For example, he cannot trade stamina to hold the lead, or shape the combination so the heavy punch comes when it is safest. Shaping by feint already exists, but its effect on the lead is not shown.

**5. The odds of the lead are not shown on the answer.** The cards show hit %, crit % and damage, not "takes the lead X%". A decision with several real answers each needs its odds, and the lead odds, which are the thing this change moved, are invisible. The Block tip ("Stop more of them than land and you lead") is a rule sentence, not a number.

### What does count for DEPTH

- 3-card leads now carry a real structure question for the leader: put the heavy punch where it is least likely to be stopped.
- Answering a 3-card lead now has a real split. Stopping the heavy punch takes the lead even if two light punches land, so blocking where the heavy punch goes beats blocking where most punches go. That is a genuine read.

---

## 4. Options: still missing, useless, and what each changes

### Missing

| Option | What it changes |
|---|---|
| **"Takes the lead X%" on every answer card** (computed from the same dice the card already shows) | Turns the new lead rules into an informed decision instead of a hidden filter. |
| **Weighted lead count:** the leader keeps it only if the weight of landed punches beats the weight stopped plus the answerer's landed weight. This replaces leadMore 2's punch count and makes heavyStop unnecessary. | In the trace, Block high (stops the w2 hook) takes the lead, while Block low (stops the w1 jab, eats the hook) does not: 2 > 1, so the leader keeps it. The block zone now changes the lead, which adds a real branch to every 2-card lead. |
| **A leader's "Press" card** (1 stamina, shown to the answerer): if the lead would pass by a level count, he keeps it. It cannot beat heavyStop or a slip. | Gives the leader a priced reply to losing the lead; it costs fuel that tired fighters cannot spare. |
| **An answerer's "Reset"** (step out and let the lead pass back, regaining 1 stamina) | Makes declining the lead a real option when tired, because leading costs card stamina. |
| **A ledRun pip strip in the lead banner** ("led 2 in a row, cap 3") | Makes the cap something both men can plan around instead of a surprise reason in the log. |
| **The repeated opener read (the READSTRIP2 "?" strip) shipped with this set** | The Body Jab + hook loop at 55.2 needs a counter that pays for noticing it. |

### Useless, or near-useless as they stand

| Option | Problem |
|---|---|
| **heavyStop on 2-card leads** | Fully shadowed by leadMore 2. It is only live on 3-card leads. Keep it only if the weighted count does not land; otherwise remove it. |
| **leadCap 3** | With an average longest run of 2.19, it rarely decides anything. It is a seatbelt, not an option. Fine to keep, but count it as zero depth. |
| **Take it** (6.3 as a habit) | Only rational when the incoming punches are all light and stamina is gone. The new rules make it strictly worse, since it hands the leader the lead every time. It needs a reason to exist, such as +1 stamina back for taking a light-only lead. |
| **Block low as a lead answer** | Against the common Body Jab + hook it stops the light punch, and under the current count that ties and passes the lead, the same as Block high. Under the weighted count it becomes a damage-only choice, which is honest and readable. |

---

## 5. To reach 10/10

### BALANCE 10/10, most important first

1. **Confirm E2 on fresh seeds 5-8, with 480 bouts per row on both bots.** Ship only if lead changes are 7.45 or more on both. If they fall short, add `leadCap 3` with `leadCapK 1` on both bots and re-run, rather than tuning to the third decimal.
2. **Kill the no-read loop.** Make a repeated opener cost something: the same first card for the 3rd lead in a round is shown in advance and hits -10 (READSTRIP2's strip with a bite). Bar: best fixed line 50 or below against the one-step bot.
3. **Bring Silk v Ghost to 45-55.** Cut the counter-puncher's counter-crit trait bonus (`cCounterTrait` 5 → 2), or give the out-fighter's Stiff Jab +5 hit against a Waiting-to-counter lead. Measure both bots.
4. **Bring Iron v Ghost early endings from 48.1 to 38 or below.** Cap situational crits for that pairing's main source: try `critCap 25` with body work outside, measured only on I-G first. Set a per-pairing early-ending bar of 40, not just the average.
5. **Make the thinking premium rise, not hold.** Bar: two-step against one-step at 58 or more on 4 seeds. If the weighted lead count (DEPTH 2) does not raise it, the lead set is not finished.
6. **Make Block low worth a habit of at least 20.** Body punches that land through a high block drain +1 stamina, `bdAll 1` for body crits only. That gives the body guard a reason to exist.

### DEPTH 10/10, most important first

1. **Show "takes the lead X%" and "keeps him leading Y%" on every answer card**, from the same dice, in both homes. It costs nothing and turns the change into a visible decision.
2. **Replace leadMore 2's count with a weighted count:** the leader keeps it only if the weight landed beats the weight stopped plus the answerer's landed weight; level means it changes hands. Drop heavyStop. This makes the block zone change the lead on every 2-card lead.
3. **Add the Press card for the leader:** 1 stamina, shown to the answerer, keeps the lead on a level count, never against a slip or a stopped heavy punch.
4. **Add Reset for the answerer:** pass the lead back and gain +1 stamina. Leading becomes a resource you can decline.
5. **Show ledRun pips and the cap in the lead banner.**
6. **Pass the decision-spread test:** a logged, measured bar that in 60% or more of exchanges at least 2 answers are within 5 points of each other in expected value (points plus the lead's worth). Report it beside the thinking premium, so "several real answers" is a measured number and not a claim.

---

## 6. My 10/10 lead moment

The page below shows the answer card as it would look at 10/10:
- Each answer carries its stop, crit, damage and **lead** odds under the weighted count.
- The heavy punch is marked.
- The ledRun pips sit in the banner.
- A Press warning appears on the leader's lead, and Reset is offered.
- The log line explains the lead in plain words.

Names appear only in the header.

(the 10/10 page: docs/lock2/critic_B_10.html, picture critic_B_10.png)
