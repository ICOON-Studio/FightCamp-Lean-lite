# MATCH32 result - bust at the line, round 2: GO ON or STAND after every punch (S597)

Owner S597: "something like the other fun card like Αγωνια or 31", then "Yes, test both". Round 1 (MATCH31, docs/MATCH31_RESULT.md): no
rule stayed; both critics named the same fix - the leader must decide after EACH punch, not once before the first. This round builds that
on the MATCH31 copy of the rules (proto/twohands/tools/match31/, switch `goon`, variant **B2**); the live game is untouched. Variant 0 on
the copy is still today: `node proto/twohands/tools/match31/zero_diff.mjs n=12` -> diff=0. No fun score (not built into the game, not played).

## The rule as probed (B2)
- The leader plans up to 4 punches as today; the plan is only his first guess. **After each punch of his** he sees landed / stopped and his
  LOAD, then picks: **GO ON** (the planned next card, a SWAP for another legal card, or ONE MORE card past the plan up to the 4-card cap) or
  **STAND** (the combination ends).
- LOAD: jab / stiff 4, body jab 5, cross 7, hooks / uppercut / body cross 8, body hook / overhand 9. A punch that does not land adds
  **strain 5** on top. The **line is 24**. Over the line after a punch = **BUST**. A card whose own load already goes over is not thrown
  (a certain bust: "BUST 100%" on its card). The plan itself is never refused any more (MATCH31 refused a plan over the line).
- **The band (the "31")**: STAND with the whole load at 20-24 = keep the lead (even when nothing landed) **and +12% damage on your next
  opener** (one opener; it ends with the round). Below 20: you keep the lead only if a punch landed (today's rule).
- **The damage bonus reads the PLANNED load only** (critic B #3): the strain counts toward the line, never toward damage. +20% x load / line.
- **Bust price (critic A #4, one price)**: B2 as run = a FREE counter for him and no forced lead change (bust price 2). The other price,
  the lead to him + a counter he pays for (bust price 1), is the second row below.
- **The odds on the card**: every GO ON card prints its bust chance - "BUST 42% · blocked 27" - the chance it does not land against the
  answer he showed; 0 when even a stopped punch stays under the line; 100 when the card alone goes over. `bustOdds()` in the rules; the
  bot's quick look-ahead rule (BOT.goQ 35) reads the same function.

## The instruments, fixed first (critic B #4, #5, #8)
- **Depth meter** (arm M): every 4th lead, every candidate plan screened with 64 look-aheads, the best 8 openings re-valued with 1,200
  (the same seeds for every option), no decision noise; a choice is keyed by **opener + length** (+ a fake mark). "Real choices" = openings
  within 2 points of the best. The standard error printed is that of the **difference** to the best plan (paired), **0.40** for B2 and
  0.45 for today - under the 0.5 asked. Every GO ON / STAND window of a reader is valued the same way (error 0.26).
- **Control arms**: **F** = today + a flat +15% damage on the leader's combination punches; **T** = today + MATCH31 A's trade filter alone.
  The premium is reported as the gain over F (the stakes) and over T.
- **Bot fixes**: the fake's load is not counted where the bot sums a plan; the bot's guesses of his hidden punches no longer apply the
  line under GO ON (a plan is never refused). The fake's NAMED zone in the guesses is moot here: B2 has no matching (A is dropped).
  Not fixed (out of this round's scope): the reaction look-ahead still reads the real `cur.fi` / `cur.mv` (critic B, leak, pre-existing).

## The table (4 seeds x 120 bouts a habit row = 480, every pairing of Silk / Iron / Ghost, corners alternating; 95% ranges)
| bar (item 7) | target | today (0) | control F (+15% dmg) | control T (trade filter) | **B2 (price 2)** | **B2, price 1, no bonus** |
|---|---|---|---|---|---|---|
| THINKING PREMIUM (50 - blind answerer's win %) | +8 over the control | 31.5 (blind answerer 18.5 [15-22]) | 33.8 (blind answerer 16.3 [13-20]) | 31.5 (blind answerer 18.5 [15-22]) | **32.8 (blind answerer 17.2 [14-21])** | 34.9 (blind answerer 15.1 [12-19]) |
| premium over control F / over T | +8 | - | - | - | **-0.9 / 1.4** - FAILS | 1.1 / 3.4 |
| styles Silk / Iron / Ghost (each v both) | 44-56 | 51.6 [46-57] / 50.0 [45-55] / 48.4 [43-54] | 50.0 [45-55] / 47.2 [42-53] / 52.8 [47-58] | 49.2 [44-55] / 45.9 [41-51] / 54.8 [49-60] | 48.4 [43-54] / 53.4 [48-59] / 48.1 [43-54] | 44.7 [39-50] / 47.5 [42-53] / 57.8 [52-63] |
| every pairing (Iron v Silk / Ghost v Silk / Ghost v Iron) | 44-56 each | 48.1 [41-56] / 48.8 [41-56] / 48.1 [41-56] | 46.9 [39-55] / 53.1 [45-61] / 52.5 [45-60] | 43.8 [36-51] / 57.8 [50-65] / 51.9 [44-59] | 45.0 [37-53] / 58.1 [50-65] / 38.1 [31-46] - FAILS (2 of 3) | 43.8 [36-51] / 66.9 [59-74] / 48.8 [41-56] |
| worst pairing | inside 44-56 | iron v silk 48.1 | iron v silk 46.9 | ghost v silk 57.8 | ghost v iron 38.1 | ghost v silk 66.9 |
| bouts ending early | today +-10% | 29.2 [25-33] | 35.6 [31-40] | 25.2 [22-29] | **49.8 [45-54]** - FAILS | 31.7 [28-36] |
| knockdowns a bout | within 10% of today | 0.66 | 0.60 | 0.60 | 0.61 (-8%) | 0.59 |
| BUSTS (of combinations) | 8-15% | - | - | - | **9.7 [9-10]** | 5.1 [5-5] |
| stands at slot 1 / 2 / 3 / 4 (of combinations; share of stands) | each 15%+ | - | - | - | s1 4.8 [4-5] (17% of stands) | s2 19.5 [19-20] (69% of stands) | s3 4.0 [4-4] (14% of stands) - FAILS (of combinations; of stands slot 3 is 14%) | s1 5.2 [5-6] (15% of stands) | s2 24.2 [23-25] (71% of stands) | s3 4.4 [4-5] (13% of stands) |
| stands in the band (of combinations; of stands) | - | - | - | - | 15.6 [15-16] (55% of stands) | 15.4 [15-16] (45% of stands) |
| GO ON v STAND within 2 points (meter, 1,200 look-aheads) | 40%+ of windows | - | - | - | **8.5 [7-11]** of 644 windows; 8.6 [6-12] of the 292 with a real bust risk - FAILS | - |
| ... the bot's own values (6 look-aheads) | - | - | - | - | 11.2 [11-12] of 12162 windows (bot values, 6 look-aheads) | 9.8 [9-10] of 13045 windows (bot values, 6 look-aheads) |
| DEPTH: real choices a lead (meter) / more than 2 / 2 or more | (MATCH31 bar 70% for more than 2) | 2.63 / 39.9 [32-48] / 75.0 [67-81] | - | - | **3.74 / 65.8 [58-73] / 82.6 [76-88]** | - |
| meter standard error (paired; worst turn) | under 0.5 | 0.45 (1.67) | - | - | 0.40 (2.01) | - |
| longest-chain bot (plans the longest, the bot still stops) | 35-45% | - | - | - | **50.4 [44-57] (240 bouts)** - FAILS | not run |
| ALWAYS GO ON (never stands) | punished | - | - | - | 32.5 [27-39] (240 bouts) | not run |
| always stop at N (stands once the load is N+) | none over 50% | - | - | - | N=8 41.7 [36-48] (240 bouts); N=12 50.4 [44-57] (240 bouts); N=16 54.6 [48-61] (240 bouts); N=20 47.5 [41-54] (240 bouts) - FAILS (N=16 54.6, N=12 50.4) | not run |
| leader keeps the lead (an exchange) | (A #9: 45-60) | 42.1 [41-43] | 42.9 [42-44] | 42.4 [42-43] | 57.5 [57-58] | 55.3 [54-56] |
| most-used lead card | under 25% | bjab 20.8 [20-22] | bjab 19.9 [19-21] | bjab 21.7 [21-22] | bjab 21.1 [20-22] | bjab 21.2 [20-22] |
| GO ON choices: the planned card / a swap / one more | - | - | - | - | 3887 / 4569 / 157 | 3747 / 4721 / 127 |

Degenerate arms: 4 seeds x 60 = 240 bouts each. Meter: 4 seeds x 6 bouts (161 measured leads for B2, 148 for today, 644 windows).
Logs: E:/FightCamp/wt_tmp/MATCH32/ (ctl_*, fin_*, fp1_*); table: `node proto/twohands/tools/match32/summarize.mjs E:/FightCamp/wt_tmp/MATCH32 ctl_,fin_,fp1_`.

## What passed, what failed (plain words)
- **Passed**: busts 9.7% (8-15); knockdowns within 10% (0.61 v 0.66); the depth meter now sees the stop decisions and they are real -
  **3.74 real choices a lead v today's 2.63, more than 2 in 66% of leads v 40%** (MATCH31's meter, keyed on the opener only, said 18% for
  every variant); the meter's error is under 0.5; the leader keeps the lead 57.5% (today 42, critic A's 45-60 band); no lead card over 22%;
  the never-stop bot is punished (32.5%); the card shows the same bust % the bot reads.
- **Failed**: (1) **the thinking premium over the flat-damage control is -0.9** - B2's premium rise over today (+1.4) is no more than a
  flat +15% damage gives (+2.3): on this measure the go-on / stand decision does not reward thinking beyond the stakes. (2) **Endings: 49.8%
  of bouts end early v 29.2%** - the free counter on a bust plus the longer leads (the band keeps the lead) let damage pile up. (3) Two
  pairings out (Ghost v Iron 38, Ghost v Silk 58). (4) GO ON v STAND is within 2 points in only 8.5% of windows: most stop points are an
  easy call (a safe next card is nearly always worth throwing; a card past the line is never). (5) Fixed stopping rules are not punished
  enough: stop at 16 wins 54.6%, stop at 12 50.4%, the longest-chain bot 50.4%. (6) Stands by slot: slot 2 carries 69% of all stands.
- **The bust-price pick (item 4)**: price 1 (the lead + a paid counter) with no in-combination bonus, at full size: the endings come back (31.7% v today 29.2), the premium over F is +1.1 (still far under +8), but busts fall to 5.1% (under 8), Ghost v Silk goes to 66.9 and knockdowns to 0.59 (-11%). Neither price passes every bar. **Pick for the next round: price 1** - it fixes the biggest failure (the endings) and its busts can be raised with the strain; B2 on the page stays price 2 because every degenerate arm and the meter were run on it (`?tune=bustPrice:1,bustBonus:0` shows price 1). The premium over the flat-damage control does not move with the price: that is the failure to fix first (see the critics' briefs).

## Tuning rounds (16 bouts each, `node proto/twohands/tools/match32/trial.mjs n=16 tune=...`)
1. Line 25, strain 4, price 1 (the lead + a paid counter), band on the PLANNED load: busts 3.6-5.8%, stands in the band 0.3-0.6% - the
   band was out of reach (one stopped punch's strain went past the line). Certain busts were chosen when they were cheap -> a card that
   alone crosses the line is no longer thrown.
2. Line 18-22, price 1 or 2, carry by damage or stamina: line 20 + price 1 gave busts 9%, but stands at slot 3 fell to 1-3%; price 2 put
   busts at 12-17%. The band moved to the WHOLE load (strain included): band stands 11-21%.
3. Lines 22-24, band 2-4, strain 4-5, price 1 or 2: **line 24, band 4, strain 5, price 2** = busts 10.7%, stands 19 / 66 / 15% of stands
   at slots 1 / 2 / 3 -> the final B2. Choice noted: the band reads the whole load (the line is the 31), while the damage bonus reads the
   planned load only, so a miss can move a man into the band (it also moves him toward a bust) but never raises his damage.
4. After the final: a 48-bout screen of the bonus and the price (the endings failed): no in-combination bonus alone 45.8% early, + a 20%
   carry 47.9%, **price 1 29.2%** -> the full-size row of price 1 above.

## The one-rep trial
`node proto/twohands/tools/match32/trial.mjs n=6` (E:/FightCamp/wt_tmp/MATCH32/trial0.log, first bout printed): each GO ON / STAND window
with every card's bust %, the pick, every stand ("Silk STANDS at 24 / 25"), every bust ("Iron BUSTS: 25 + 4 strain = 29, over 25"). The
loads and busts moved as the change says (busts appear only after stopped punches; stands cluster at 2 punches).

## Feedback loops (as briefed, and what the probe read)
GO ON raises the load -> a stand in the band -> the lead kept + 12% on the next opener -> more leads kept -> more combinations to push. Cap:
the carry is one opener and only from the band; the load resets each combination; a bust hands over a counter. Read: the leader keeps the
lead 57.5% (today 42) - the loop runs and is capped, but with price 2 the counter on a bust is free and endings rise; with price 1 the bust
is dearer and the endings return to today's.

## The page
`python proto/twohands/tools/match32/page_test.py docs/match32 8832` -> MATCH32_PAGE PASS (2 B2 bouts: 12 GO ON / STAND windows, every risky card with its bust %, STAND on every window, nothing past 1920 x 1080; ?v=B still runs). Stills: docs/match32/goon_B2.png, lead_B2.png. After the rebase onto main (HOLOFIX1 landed in between) the page module still parses (node --check); the page test was not re-run then - the watchdog read RED (disk writes 509 ms).

## Decisions taken without asking (worker rule)
- The plan stays (up to 4 cards) as a first guess; GO ON may swap the next card or add one past the plan (the brief: "the next planned card,
  or swap it for another legal card").
- A card whose own load crosses the line is not thrown (it busts at once) - round 1 showed certain busts chosen when cheap.
- The band reads the whole load; the damage reads the planned load (above).
- The watchdog read RED once mid-run (the owner playing, RAM 96%): the four jobs I had started were stopped and the last run went one
  job at a time.

MATCH32 DONE
