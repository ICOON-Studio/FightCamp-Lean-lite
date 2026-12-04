# MATCH32 critic A - B2: GO ON or STAND after every punch (bust at the line, 31)

Fresh critic (design). Read: CRITIC_PACK.md (the card fight section, S597), CRITIC_ACCESS.md, MATCH32_MAP_S597.md, docs/MATCH32_RESULT.md,
the MATCH32 lines in proto/twohands/tools/match31/fight4_rules.mjs, and the two stills (goon_B2.png, lead_B2.png), opened with the file tool.
I did not play the page, so there is no fun score (owner rule). I did not read any other review of this round.

## Scores (bar to stay: 7 on both)

| | score | why, in one line |
|---|---|---|
| DEPTH | **4 / 10** | The window comes up after every punch, but it is almost always an easy call: GO ON v STAND is close in only 8.5% of windows, and the thinking premium over a flat +15% damage bonus is -0.9 - the new choice rewards a careful player no more than simply raising the stakes does. |
| BALANCE | **4 / 10** | Early endings jump from 29% to 50%, two of three pairings fall out of 44-56 (Ghost v Iron 38, Ghost v Silk 58), and simple habits farm it: "stop at 16" wins 54.6%, "always plan the longest" 50.4%. |

Verdict: **does not stay as built.** The bust rule is the right family (it gives the leader a reason to stop, and the meter now counts
more real choices per lead: 3.74 v 2.63), but the stop decision itself is not yet a decision.

## Why GO ON v STAND is not a decision yet (the core problem)

1. **The risk is already known.** The leader decides after he has seen the answer ("IRON'S PICKS - SLIP 100%" in the still). The bust %
   on each card is then just "will this card be stopped by the answer I can see": the still shows Left Hook BUST 91%, Body Jab "safe".
   That is a sum, not a gamble. In 31 / blackjack the stop is hard because the next card is unknown; here the next card is chosen and its
   answer is visible.
2. **Busts only come from stopped punches, and a card that alone crosses the line is never thrown.** So the only way to bust is to throw
   a card into an answer you can see stopping it. A careful player never does; a careless one is caught by the bot's rule (goQ 35). The
   decision collapses to "throw the safe card, skip the 90% card" - one threshold.
3. **The stand reward is flat.** Stand anywhere in 20-24 and you get the same thing (the lead + 12%). There is no reason to push from 20
   to 24, so there is no tension near the line - and the line is where 31 lives.
4. **The loads make 2 punches the natural stop.** Most cards are 7-9, so two punches put you at 14-18 and a third almost always reaches
   the band. 69% of all stands are at slot 2: the arithmetic decides, not the player.
5. **The free counter on a bust (price 2) pays the wrong side.** The answerer does nothing to earn it, so a bust is a damage gift, and
   with the band keeping the lead more often, bouts end early (50%).

## Balance notes

- Endings 49.8% v 29.2%: the free counter plus leads kept 57.5% of the time. Price 1 brings endings back (31.7%) but drops busts to 5% and
  breaks Ghost v Silk (66.9). Neither price is right because the price is the same for a bust by 1 and a bust by 10.
- Ghost v Iron 38: Iron's heavy cards (8-9) reach the band in two punches and keep the lead; Ghost's slip answers make strain that Iron
  never has to pay because he stops before it matters. The line treats every style the same, so the heavy-card style gets the band cheapest.
- Stop at 16 (54.6%) beating the look-ahead reader tells the same story as the depth meter: a fixed number is as good as thinking.
- Good: knockdowns hold (0.61 v 0.66), busts land in 8-15% (9.7), the never-stop bot is punished (32.5%), no lead card over 22%.

## THE LIST TO 10/10 (most important first; each built and measured with the bots)

1. **Make the stand reward grow toward the line - the 31 jackpot.** Stand at 18-19: keep the lead only if a punch landed (today). 20-21:
   the lead. 22-23: the lead + 10% on the next opener. **Exactly 24: the lead + 20% + his first answer card shown before you plan.**
   Pushing from 20 to 24 must be worth a real bust risk. *Measure:* stands spread over load 18-24 (no single load over 35% of stands);
   stop-at-N bots for every N from 8 to 22 all at or under 48%; the meter's GO ON v STAND within 2 points rises toward 40%.
2. **Put real unknown into the next punch, from reading, not from dice alone.** His answer covers only the cards he SAW. A SWAP or ONE MORE
   card is unseen: he meets it with his habit, and the card shows the chance as a range from his last three answers ("BUST 20-65% - he
   slipped, slipped, blocked"). A player who tracks his habits narrows the range; a careless one gambles. (Not a hidden simultaneous pick:
   the habit strip is on screen.) *Measure:* GO ON v STAND within 2 points in 40%+ of windows; the thinking premium over control F +8 or more.
3. **Price the bust by how far over.** Over by 1-3: he takes the lead (no counter). Over by 4+: the lead + a counter he must land (a
   normal hit roll, not free). *Measure:* early endings 29% +-3; busts 8-15%; knockdowns within 10% of today.
4. **Let the line move with the man, so no fixed stop number works.** Line = 24 at full stamina, 22 when tired (stamina 3 or under),
   26 when his opponent is hurt. Show the line on the meter. *Measure:* the best stop-at-N bot under 48% in every pairing; the
   "bust % threshold" bot (stand when the next card's bust is over X, best X) at least 6 points under the look-ahead reader.
5. **Break the slot-2 cluster with lighter openers.** Jab / stiff jab / body jab load 3; crosses 6; hooks 8; overhand 10. A three- and
   four-punch push to the band becomes common, and two heavy cards no longer park you at 18. *Measure:* stands at slots 1 / 2 / 3 / 4
   each 15%+ of stands.
6. **Give the answerer a say in the bust.** The answerer sees "HIS LOAD 15 / 24" on his hand; a STEP BACK or SLIP that makes a punch miss
   adds strain 5, a BLOCK adds 3. Defending well pushes him toward the line, so the answer side reads the load too. *Measure:* the
   answerer's reading premium (blind answerer v reader) grows by 3+ points over today; Ghost (the slipper) back inside 44-56 v both.
7. **Per-style balance after 1-6, not before.** If a pairing is still out, tune only the strain of that style's answers (one number per
   style), never the line. *Measure:* every pairing 44-56 with the 95% range inside 40-60, 480 bouts a row.
8. **Prove it is thinking, not stakes.** Keep control F (+15% damage) and T, and add a "same stakes" arm: today's rules with the band
   reward paid at random at the same rate. B2's premium must beat all three by 8. *Measure:* the table row "premium over F / T / random".
9. **Fix the instrument first.** The reaction look-ahead still reads the real hidden cards (cur.fi / cur.mv). Close the leak before the
   next premium is trusted, and re-run today's row with the fix as the baseline.
10. **Keep it one click and fast.** GO ON on the planned card is the default (Space); STAND is one key (S); a swap opens only on a click.
    The window must not add more than 2 seconds a punch. *Measure:* the page test counts clicks per exchange; no more than one extra
    click per punch thrown.

## My 10/10 drawn

docs/match32/critic_a_10.html (rendered: docs/match32/critic_a_10.png). The GO ON / STAND moment as I would have it: a load track 0-24 at
the bottom with the reward steps marked along it (20 lead, 22 +10%, exactly 24 the jackpot), the line moved by stamina, his last three
answers as a strip, GO ON cards with a bust RANGE where the card is unseen, a STAND card that names the step you stop on, and his load on
the answer side. Nothing near the fighters, no glow.
