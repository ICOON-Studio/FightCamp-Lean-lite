# MATCH31 critic B - fresh eyes, code read (S597)

Read at commit 4aabf6ff5 (main). Files read: ops/research/MATCH31_MAP_S597.md, docs/MATCH31_RESULT.md, ops/research/CRITIC_PACK.md,
ops/research/CRITIC_ACCESS.md, proto/twohands/tools/match31/fight4_rules.mjs (lines 117-138, 175-260, 267-416), fight4_bots.mjs
(lines 1-30, 130-241), probe.mjs, summarize.mjs, zero_diff.mjs, trial.mjs, run_final.sh. I did not open critic A's review.
Scored on DEPTH and BALANCE only, bar 7. No fun score: nothing here is built or played.

Runs (on a scratch copy outside the repo, C:/Users/user/AppData/Local/Temp/claude/.../scratchpad/m31):
- `node proto/twohands/tools/match31/zero_diff.mjs n=10` -> `MATCH31_ZERODIFF bouts=10 same=10 diff=0` (exit 0).
- `node proto/twohands/tools/match31/trial.mjs v=A` -> one bout, Silk v Iron, Iron wins by knockout in round 3; 27 combinations,
  0 busts, 5 clean counters, the 7 once, the 8 (fakes) 8 times, the 9 9 times, the named-zone bonus 2 times.
- The full probe was not run (brief). The PC watchdog read RED on memory (93%, other apps) at the time, so I ran nothing else.

## 1. Does the code do what the map and the result say?

| claim | code | verdict |
|---|---|---|
| A: every punch matches the card before it by area or kind; the opener matches HIS last punch; first punch of a bout free | planLegal line 227, matchWhy line 138, openRef line 136 (G.lastBy, never reset between rounds) | TRUE |
| A: clean counter = opener matches his last by both, +10% to hit | mctx line 315 (j === 0, no fake at 0), odds line 185 | TRUE, and MORE: a TRADE that matches the leader's first punch by both also gets +10% (tradePunch line 302). Not in the map. |
| A: the 8 (fake) matches anything and names the area of the next punch; +10% if his answer is not a Block of that area | planLegal skips the fake and forces the next card to the fake's ZONE (kind does not count); mctx `open` | TRUE. Note: when the fake opens, the defender SEES the faked card when he answers, so the "named" area is open information - he can block it. |
| A: the 7 - 2+ punches of one combination land in a row with him pinned (ropes or Close), -2 stamina next exchange | advance line 330 (ropesRun), finish line 379 | TRUE (the -2 is taken at the end of the exchange, after the stamina regen - same effect). |
| A: the 9 - a slip or roll that makes him miss gives the counter, and it need not match | counters are never filtered by matchWhy (line 332) | TRUE, but it is NOT A NEW RULE: counters never had to match anything. "The 9 on 28% of exchanges" counts every paid counter (react line 342: slip, jam, step-back-short and the held-fake counter). The 8 stat (line 238) is every fake thrown under A, i.e. today's feint rate. Only the +10% named-zone hit (open8) and the clean counter are new. |
| A: a trade, a fire-back and a press must match too | answers line 249 (trade v the leader's FIRST punch), hurt window line 335 and press line 337 (v G.lastP, the last punch thrown by ANYONE) | TRUE, with an edge: after a landed trade, G.lastP is the other man's punch, so a press then must match his punch, not your own last one. |
| A: nothing matches -> you pass | the empty plan is always legal | TRUE |
| B: loads jab/stiff 4, body jab 5, cross 7, body cross/hooks/uppercut 8, body hook/overhand 9, kicks 9-11 | LOAD line 127 | TRUE |
| B: a punch that does not land adds +4 strain | line 329 | TRUE |
| B: damage +20% x (load / line) | odds line 199, ctx.load = load INCLUDING the strain so far | TRUE, but the strain also RAISES the next punch's bonus: a miss makes the next punch hit harder. Not in the map, and backwards for the idea. Press, trade and counter punches get no bonus. |
| B: the punch that would cross the line is not thrown: bust, -3 stamina, a FREE counter, the lead to him | bust() line 317, finish line 378 | TRUE (the lead goes over even when the leader landed a crit earlier in the same combination; a knockdown keeps it). |
| B: a plan over the line before a punch is thrown is not allowed | planLegal line 228 (the fake's load excluded) | TRUE - so EVERY bust comes from strain. |
| B: replaces the 3-punch limit, up to 4 punches | setVariant line 135: comboMax = seqMax 4 (+1 free fake) | TRUE |
| B: "how far to push is a bet, as in 31" | there is NO stop/go decision during the combination: the whole plan is fixed before the first punch; advance() just runs it | PARTLY FALSE. It is one bet chosen in advance (a risk slider), not push-your-luck. In 31 you decide card by card after seeing the last one. Here you never see a result before the next choice. |
| Result: "Depth moves for no variant - B moves the choice to how far to go" | probe.mjs `key(p)` groups plans by OPENING CARD only (+ fake mark) | The depth instrument CANNOT SEE B's choice: two plans with the same opener and different lengths are one "choice". "Depth fails for B" is partly the meter, not the rule. |
| Result: "today" = the live rules | zero_diff puts tiredDef back to 0 on the live side | TRUE as stated, but every number in the table is on the rules before FIGHT4FIX1 (tired defence ON). The table is about a base the game no longer has. |
| Result: premium = the bot's thinking premium | probe arm B: the blind answerer picks UNIFORMLY among legal answers | Two confounds, see 3. |

## 2. Leaks and rules the bot ignores

Leaks (the bot sees what a player could not):
- PRE-EXISTING, worth a check: the defender's look-ahead clones the real `cur` (cloneG line 19) and only replaces `combo` (and `feint`/`fi` at the
  first answer). In a REACTION window (chooseReact line 219) the clone keeps the leader's real `cur.feint` / `cur.fi` - a fake at a LATER slot not yet
  shown is known to the defender's reaction look-ahead. Under A that fake also carries the +10% named-zone bonus, so this matters more under A and C.
  The clone also keeps the real `cur.mv` (the leader's hidden steps between punches) at every decision; if the page hides mid-combination steps from the
  defender, that is a leak too. Not new in MATCH31, but A/C numbers ride on it.
- No leak found in the new MATCH31 code itself: stats are off in look-aheads (stat() checks G.sim), openRef, the load line and the trade filter use only
  what the page shows.

Rules the bot ignores or mis-models (so some numbers are the bot's, not the game's):
- guessCombo (line 170) and likelyCombos (line 203) guess his hidden punches with `matchWhy(id, prev)` but never pass the fake's NAMED zone - they
  allow a type-only match after a fake, which the rules forbid. The defender mis-guesses every fake combination under A/C, which flatters the 8's
  named-zone bonus (open8) and the premium.
- The same guesses and the plan generator (line 135) use `loadOf([...combo, id])` without the fake index, counting the fake's load that the rules do
  not count: near-the-line fake plans are under-generated, and guessed loads are off.
- The plan generator only puts a mid-combination fake into chains that are ALREADY legal (line 141). The fake as a wild card that bridges two cards
  that do not match (the classic 8 use) is never tried, so A's "8" is under-used by the bot compared with a player.
- The depth meter adds the decision noise (BOT.noise 0.1 = +-1 point) to the plan value BEFORE `LAST.vals` records it (line 195), and values are
  means of only K = 6 look-aheads; with a 2-point margin, much of ">2 real choices" is sampling noise.

## 3. What the numbers can and cannot carry

- PREMIUM and the damage scale: B adds up to +20% damage and C +30% to the leader's punches. A blind defender loses more simply because every punch
  he fails to stop hurts more. The premium rise (B +6.7, C +9.1) is very likely the stakes, not the thinking. No control arm (today + a flat +15%
  damage) separates the two.
- PREMIUM and the answer set: under A and C the trade answers are filtered by match, so the blind answerer's random pick changes distribution
  (fewer trades). The baseline moves between arms; A's and C's premium are not like-for-like with today's.
- STYLE BALANCE is not reported at all: the table pools every pairing. The load table taxes hooks and body hooks (8-9) and favours jabs (4-5): the
  pressure fighter's game costs the most load, the out-fighter's the least. The top lead card goes to the body jab 29.6% under B (load 5). Iron v Silk
  under B may well sit outside 44-56; nothing in the probe shows it.
- The table's "today" fails the lead-kept bar too, and A/B/C each move it further down (42.4 -> 39.5 / 39.6 / 36.3).

## 4. Scores (as the CODE makes them)

| | DEPTH | BALANCE |
|---|---|---|
| A match (Agonia) | **4** - the match almost never binds (7.8 legal openers a turn, pass 0.8%); of the four specials only the clean counter and the named-zone +10% are new; the 7 is a small stamina tax. | **6** - every bar today passes still passes, but the blind baseline moved (trade filter), the bot mis-guesses fakes, style balance unmeasured. |
| B bust (31) | **5** - there IS a real risk decision (how much load to plan against the chance of misses), but it is made once, blind, before the first punch; strain wrongly raises the next punch's damage; the meter cannot see the decision. | **6** - busts 7%, degenerate bots lose, endings in band; but the premium gain is confounded with +20% damage, style balance unmeasured and the load table leans against the pressure style; numbers are on the pre-FIX1 base. |
| C both | **5** - adds B's bet to A's loose constraint; the two do not feed each other (matching does not change load or the other way round). | **4** - endings fall out of band (20.8 v 26.1), lead kept lowest (36.3), +30% damage confounds the premium, every A and B caveat at once. |

None reaches 7. B is the one worth building on, but not as coded.

## 5. THE LIST TO 10/10 (most important first; each buildable and measurable)

1. **Make B a real push-your-luck: decide punch by punch.** After each punch resolves, the leader sees hit / stopped and the new load, then picks
   GO ON (throw the next planned card) or STAND (end the combination now, keep the lead if one landed, and cash the load: +1 stamina back for every
   5 load carried, or the load bonus applied to the round score). Plan up to 4 cards as now; the stop points are the decision. Measure: share of
   combinations stood at slot 1 / 2 / 3 (each 15%+), value gap between GO ON and STAND under 2 points in 40%+ of those windows, busts 8-15%.
2. **Show the bust odds on the next card.** The page shows "BUST 0% / 31% / 64%" on each remaining card from the strain it could take (his likely
   answer). The player then makes the same bet the bot simulates. Measure: a reader-v-blind-GO-ON arm (always go on) - premium on the stop decision 8+.
3. **The bonus comes from the PLANNED load, not the strain.** `odds`: `ctx.load` = load of the cards thrown, strain counts only toward the line.
   A miss must never raise the next punch's damage.
4. **Fix the depth meter before judging depth again.** Key a choice by opener + length + stop points (and step/guard), record values WITHOUT the
   noise, K raised until the value standard error is under 0.5; print the standard error beside "real choices". Re-run today with the same meter.
5. **Control arm for the premium.** Today with a flat +15% damage on leader punches (the average B bonus) and today with the trade filter of A;
   report B's and C's premium as the gain over THAT, not over today.
6. **Style balance in the table.** Win % for every pairing of Silk / Iron / Ghost per variant, 44-56 each. Price LOAD so each style's best
   3-card lead carries the same expected damage per load point (a per-style load table if needed: the pressure fighter's body hook 7, not 9).
7. **Rebase on the live rules** (tiredDef 5, FIGHT4FIX1) and make zero_diff compare against live with nothing put back; re-run the final table.
8. **Bot fixes so the numbers are the game's:** the fake's named zone in guessCombo / likelyCombos; `loadOf(c, fi)` everywhere the bot sums load;
   generate fake-as-bridge plans (any card at slot fi, the next card on its zone, regardless of the card before); stop the reaction look-ahead
   reading the real `cur.fi` / `cur.mv` of cards not shown yet (replace them with guesses as chooseAnswer does).
9. **A only with a dealt hand, or drop A.** If the match stays: deal 5 of the man's cards each round, draw 2 an exchange, so matching binds -
   target legal openers 3-4 a turn and "you pass" 5-12%. If not: keep only the clean counter (+10% for answering his card by both) as a reward for
   reading, and drop the 7/8/9 labels.
10. **Count only what is new.** The 9 stat: counters that would NOT have matched; the 8 stat: named-zone hits (open8), not every fake. Report the
    clean counter per pairing.
11. **One cause line per bust / stand / pin**, written by the rules where the roll is made (METHOD NARRATE7) - "STANDS at 19 / 25: +3 stamina",
    "BUSTS: 23 + Hook 8 over 25 (his block put 4 on)".

## 6. My 10/10, drawn

docs/match31/critic_b_10.html -> docs/match31/critic_b_10.png (1920x1080, tools/render_mockup.py): the fight screen mid-combination after the
second punch was blocked: the load bar 15 / 25 (11 thrown + 4 strain, the strain in its own colour), the GO ON / STAND choice as two
cards with plain numbers (GO ON: Left Hook 8 -> 23 / 25, lands 58%, damage +18%, if it is stopped the last card busts - 42%; STAND: keep the lead,
+3 stamina back), the bust odds printed on each remaining card, and a small strip of the three style pairings with their win %.
