# MATCH31 critic A (fresh, design) - DEPTH and BALANCE, bar 7, no fun score

Read: ops/research/CRITIC_PACK.md, CRITIC_ACCESS.md, ops/research/MATCH31_MAP_S597.md, docs/MATCH31_RESULT.md, docs/match31/trial.log,
the stills lead_0/A/B/C.png, and the copy's rules (proto/twohands/tools/match31/fight4_rules.mjs: planLegal, advance, bust, mctx, finish).
No fun score: nobody has played these rules (owner S596). Note: the critic pack has no section on the card fight (fight4) yet; the map
and the code were the source for how a bout runs.

## Scores

| | DEPTH | BALANCE | stays (7+ on both)? |
|---|---|---|---|
| A - match the last card (Agonia) | **4** | **7** | no |
| B - bust at the line (31) | **6** | **7** | no - closest |
| C - both | **6** | **5** | no |

**A, DEPTH 4** - a filter, not a decision. With the whole hand in reach every turn a card that shares the area or the kind is nearly
always there (legal openers 8.8 -> 7.8, "you pass" 0.8%), and real choices a turn do not move (1.77 -> 1.73). Its specials mostly
re-label what today already does: the 9 (slip -> counter) is today's slip counter window (the code only adds a stat `sp9`), the 8 is
today's feint with a named area. The clean counter (+10% hit) fires about 10 times a bout - a bonus the bot collects without giving
anything up. The thinking premium gain (+3.5) has intervals that touch today's.
**A, BALANCE 7** - harmless: no card above 18%, the longest-chain bot is no better than today (47.6%), endings in band (24.7 v 26.1).
It loses a point because it is a free +10% on 10 punches a bout with no price, and because the lead kept falls further (39.5%).

**B, DEPTH 6** - the only real new lever: how long a combination to plan (2-punch leads 20% -> 33%, 3-punch 62% -> 48%), and the
thinking premium rises 6.7 points with intervals clear of today's. But the decision is taken ONCE, before any punch, and the plan
must already be under the line, so a bust only happens when an earlier punch is stopped. That is an expected-value sum the bot does
in advance - not 31's "one more card" taken with the cards in front of you. The real choices a turn stay at 1.74 (bar asks 70% of
turns with more than 2; all variants 17-18%). Much of the premium rise is on the ANSWER side: a good block now also feeds the
leader's strain toward a bust and a free counter - the answer was already the thinking part; B multiplies it rather than adding a
second decision.
**B, BALANCE 7** - every measured bar today passes still passes: endings 25.4 v 26.1, busts 7.3% (in 5-20), both degenerate bots lose
(longest chain 27.7%, sit at the line 24.6%). Watch points that keep it from 8: the body jab, the cheapest load (5), is the top lead
card at 29.6% and rising (today 21.6%); knockdowns fall 0.66 -> 0.48 a bout (-27%), which the endings bar hides; the bust is punished
three times at once (-3 stamina, a FREE counter, and the lead), which is why the longest-chain bot collapses to 28% - a sign the
penalty is steep, not tuned; and the line is the same 25 for every style, while the pressure fighter's identity is longer
combinations. Win rates per style (Silk / Iron / Ghost) under B are not in the result - unmeasured, not passed.

**C, DEPTH 6** - the highest premium (38.5) but nothing new over B: A's match adds a filter on top of B's sum, real choices 1.71.
**C, BALANCE 5** - fails measured bars: endings 20.8 v 26.1 (out of the +-5 band), the leader keeps the lead 36.3% (worst of all),
knockdowns 0.42 (-36%). Two brakes on the leader at once make the fight a points game.

## Verdict
None stays at 7 on both. **B is the one worth building on**, but not as probed: as probed it is a planning-time sum. The change that
makes it 31 is to move the go-on-or-stand decision to AFTER each punch lands or is stopped. **A should not ship as it stands**: it
cannot bind without a dealt hand, and its specials duplicate today's feint and slip counter. Keep from A only the clean counter, and
only if it is given a price (below).

## THE LIST TO 10/10 (most important first; each measurable with the bots)
1. **Decide punch by punch (B).** The leader plans an opener and up to 3 follow-ups as today, but after each punch resolves he sees the
   load and chooses GO ON (throw the next card, or swap it for another legal card) or STAND (end the combination). Remove the
   "plan over the line is not allowed" check; the bust can then come from a choice, not only from a stopped punch. Measure: real
   choices at each go-on/stand point (bar: 70% of those points have 2+ options within 2 value points); thinking premium >= today + 8.
2. **Make standing near the line worth something (the "31").** A GREEN BAND two under the line or closer: stand there = keep the lead
   and carry +12% damage onto the next opener (replacing the flat +20% x load/line during the combination). Below the band no
   carry. Now standing at 15 and pushing to 23 are two near-equal options. Measure: share of stands inside the band 30-60%; no
   fixed stopping number wins over 50% for a "always stop at N" bot, for every N.
3. **Show the odds on the card (RPG numbers rule).** Each next-card choice shows its hit %, its load if it lands, and its BUST CHANCE
   from his current answer ("Blocked: 27 = BUST · 42%"). The leader decides on numbers, not on adding up. Measure: the page test
   finds a bust % on every go-on card; the bot uses the same number the page shows.
4. **One price for a bust, not three.** Bust = he gets the lead and a counter window (paid as normal), OR the free counter without the
   lead - pick one by the probe, keep -3 stamina only if busts drop under 8%. Target busts 8-15%, the longest-chain bot 35-45%
   (punished, not erased), knockdowns within 10% of today's.
5. **A line per style.** The line from the fighter (e.g. 20 + Stamina/Composure step): out-fighter 23, pressure fighter 28, counter
   puncher 25. Lighter straights for the out-fighter keep his jab game. Measure: every style pairing 45-55% in mirrored corners;
   the pressure fighter's 3-4 punch leads stay his most common.
6. **Let the answerer see the load.** The answer hand shows "HIS LOAD 15 / 23": a block near his line can make him bust, a slip earns a
   counter - two real answers with different prices, read from a visible number. Measure: answer choices with 2+ near-equal
   options rise; blind-answerer premium stays >= item 1's.
7. **Cap the cheap opener.** Body jab load 5 -> 6 (or jab and body jab both 5). Measure: top lead card under 25% in every variant.
8. **A: give the clean counter a price or cut A.** Keep only the clean counter (match his last card by both area and kind -> +10% hit),
   and make it cost: the matched opener is the card he expects (his answer gets +10% to stop it when he chose to guard that area).
   Drop the 7/8/9 labels (they are today's feint and slip counter). If Agonia's pressure is wanted at all, it needs a DEALT hand
   (5 cards an exchange, draw 1 when you pass) - a separate, much larger probe, not a switch.
9. **Bring the lead-kept bar back into 45-60** for whichever variant ships (today fails it too): with items 2 and 4 the stander keeps
   the lead; measure it, do not assume it.
10. **Add the missing bots and numbers to the result table:** "always stand at N" for N = 8..line, "always go on", per-style win rates,
    knockdowns a bout as a bar (today +-15%), and real choices counted at go-on/stand points separately from openers.

## My 10/10, drawn
docs/match31/critic_a_10.html -> docs/match31/critic_a_10.png (1920x1080). The lead hand mid-combination: Jab landed (load 4), Cross
blocked (+4 strain, load 15 of Silk's line 23), and three cards: GO ON with the Left Hook (lands -> 23, in the green band; blocked ->
27 BUST, 42%), GO ON with a swapped Body Jab (bust 19%), or STAND at 15 (keep the lead 61%, +1 stamina, no carry). The answer side
shows his load. Each style's line is in its header. No glow, numbers first, nothing near the fighters.
