# fight4 - Claude's own full bout and rating (S587, 2026-12-01)

Owner: "have you played it ?" then "play a full bout and rate it". One whole bout played by hand in the browser pane
(real clicks, real decisions, `fight4.html?seed=21&a=silk&b=iron`, the one-step house bot). 30 exchanges.
Result: LOST. Round 1 Silk 10-9 (clean punches 13 v 2), round 2 Iron 10-9 (5 v 6), round 3 level 10-10 (6 v 6);
cards 29-29, Iron on the tie-break (damage done 97 v 73). Clean punches over the bout: Silk 24, Iron 14.

## Rating (one bout, one pairing, one side - a reading, not a measurement)
| | score | why |
|---|---|---|
| Balance | 5 / 10 | the defender's economy, the clinch and the slip-and-counter (below) |
| Fun | 6.5 / 10 | a reason behind every pick, three plans that visibly paid, a real finish; but long stretches of the same exchange |
| Clarity | 6 / 10 before this session's fixes, 7 after | the strip did not tell the exchange; failed defence rolls were hidden |
| Build | 6 / 10 | |

## What worked (keep)
- A decision with a reason every exchange. Plans that paid and could be SEEN paying: the body jab first to open the
  head; the hook shown and the straights hidden (he rolled, both straights landed "+2, he moved into it"); stepping
  back from a three-punch heavy combination (all three fell short, he lost 6 stamina and the lead); a stiff jab in a
  trade (stopped his combination, pushed him to Long, took the lead).
- The finish: head hurt, the clinch failed on an 87 (80 needed), three punches landed for 28; in the last exchange a
  slip and a counter hook crit levelled the round - and the bout went on the tie-break. That is a fight.

## What is wrong (most important first) - each with the change to try, as a switch, measured with round.sh
1. THE DEFENDER'S ECONOMY. Leading cost me 4-6 stamina an exchange plus 1 for every punch he blocked; answering cost
   him 1 and he got it back. Iron stood at 20-22 of 22 for two rounds while I fell from 31 to 9. By round 3 I could pay
   for two punches. TRY: no extra stamina for a blocked punch (`blockTax 0`); a block costs the BLOCKER a second point
   when it stops a medium or heavy punch; +2 stamina an exchange for the man who landed more clean punches in it.
2. THE CLINCH AT CLOSE IS AUTOMATIC FOR THE FASTER MAN: 80%, costs 2 and gives 2 back, smothers all three punches,
   and hands him the lead. I clinched every time Iron reached Close (4 times, 3 held): the pressure fighter threw a
   punch at Close ONCE in the bout. TRY: after a clinch the lead stays with the man who was leading; the clincher gets
   no stamina back; a second clinch in the same round holds at 60%.
3. SLIP AND COUNTER decides the damage: three counters (13 crit, 17 crit, 7) were 37 of the 92 head damage I took,
   each for 1 stamina, each ending my combination and taking the lead. At Mid and Close he SEES my first punch, so he
   always picks the right one of slip / roll: 54% to wipe the exchange whatever I show first. TRY: the counter window
   only on a slipped medium or heavy punch was measured alone and failed (`counterMinW 2`); try instead a slip that
   works on the FIRST punch at -15 (he has had no time to read it), or a counter that does not take the lead.
4. THE TREADMILL: I pay 1 to step back to Long; he blocks any one punch and walks back in for nothing. Five times.
   TRY: he walks through only when he blocks EVERY punch of the combination (`walkThrough 2`).
5. THE LEAD DID NOT MOVE in round 1: I led 9 of 10 exchanges because one clean punch keeps it, and a mixed head / body
   combination nearly always lands one. For the man without it the round is "pick a defence" ten times. TRY: the lead
   goes to the man who landed MORE clean punches in the exchange, level = it changes hands.
6. BLOCK HIGH covers five of the out-fighter's six punches (only the Body Jab goes under). TRY: give him back a second
   body punch (Body Cross) beside the Check Hook - a 7-card list.
7. THE GUARD BAR NEVER MATTERED: his stood at 5-6 of 6 all bout (+2 back each exchange). TRY: `regen 1`.
8. THE HURT WINDOW opens on the wrong moments: it opened on a 3-damage body-jab crit, and did NOT open when I was
   already hurt and taking three punches after the failed clinch - the one place I wanted a choice. TRY: it opens when
   a medium or heavy punch lands on a man whose head or body is already HURT (or takes him under the mark), with more
   coming; never on a light punch.
9. SCORING: a 13-2 round and a 6-5 round are both 10-9, and the tie-break is damage - I landed 24 clean punches to
   14 and lost. TRY: a round won by 6 or more clean punches is 10-8; the tie-break is clean punches over the bout.

## Fixed in this session from the bout (v0.587.3)
A defence that fails shows its roll ("your block 88%: rolled 93, it comes through"); the last exchange stays in the
strip until the first punch of the new one; the note tiles' broken bracket; the last round keeps its numbers under
the result. Left: at real speed in the hidden browser pane the pictures crawl (the pane throttles timers) - the bout
was played with `?fast=1`; the pictures were read at real speed only in the Edge film.
