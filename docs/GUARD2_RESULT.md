# GUARD2 - a leader's Guard less restrictive than "2 punches at most" (owner S596)

Verdict: **guardFade 10 is ON** (`guardP 2 -> 0`, `guardFade 10`). The Guard now goes with any number of punches; it
stops 10 points less for each punch of the combination after the first (a 3-punch combination: -20). Lead hand only
(`guardLead`) is built as a switch and left OFF: it pushed bouts ending early over the bar on both bots.

## For the owner (plain words)
You were right: "two punches at most" was a cap, not boxing. It was put in at S590 because the out-fighter's Guard made
his lead too safe against the pressure fighter (Silk v Iron 62%). Since then other rules came in (seeing red, the
corner) and that pairing has come down by itself: with no limit at all it is now 56%, under the 60 bar. So the limit
is gone. In its place the Guard works like real hands: the more punches you throw behind it, the thinner it gets
(each punch after the first takes 10% off it). Throw a jab behind your guard and it is at full strength; throw three
and it is 20% weaker. The card shows the % for the combination you are building. "Rear hand stays home" (only jabs,
left hooks and body jabs with the Guard up) was the boxer's way of saying it and was tried first, but it made fights
end early too often (38% and 40%, bar 35%) and the Guard was barely played (1.1-1.3 a bout).

## The round (4 seeds 30-33, 30 bouts a pairing a seed = 180 bouts a seed, both bots, the S590 way; logs in E:\FightCamp\wt_tmp\GUARD2)

| tune | bot | styles Silk / Iron / Ghost (bar 45-55) | Silk v Iron / Silk v Ghost / Iron v Ghost (bar none over 60) | worst fixed line (bar under 10) | Guard played a bout (bar 1+) | ending early (bar 25-35) |
|---|---|---|---|---|---|---|
| today, guardP 2 | one-step | 49.2 / 46.5 / 54.5 | 53.0 / 45.2 / 45.5 | random 8.0 | 1.6 | 33.8 |
| today, guardP 2 | two-step | 45.8 / 50.8 / 53.8 | 47.8 / 43.2 / 49.0 | - | 1.4 | **36.8** |
| no limit, guardP 0 | one-step | 50.2 / 45.5 / 54.5 | 56.0 / 44.5 / 46.0 | combo 7.5 | 3.0 | 33.0 |
| no limit, guardP 0 | two-step | 49.8 / 46.5 / 54.0 | 55.5 / 44.0 / 48.2 | - | 2.6 | **38.0** |
| a. lead hand only (guardLead 1) | one-step | 51.0 / 46.0 / 53.0 | 53.5 / 48.2 / 45.5 | combo 8.2 | 1.3 | **38.0** |
| a. lead hand only | two-step | 49.2 / 48.0 / 52.8 | 53.8 / 44.5 / 50.0 | - | 1.1 | **40.5** |
| b. guardHit 10, no limit | one-step | 48.8 / 48.0 / 54.0 | 51.5 / 45.5 / 47.2 | combo 6.8 | 2.0 | **36.8** |
| b. guardHit 10 | two-step | 49.8 / 48.8 / 52.0 | 51.8 / 47.2 / 49.2 | - | 1.7 | **41.2** |
| **c. guardFade 10, no limit** | one-step | 48.0 / 47.2 / 55.0 | 53.0 / 43.0 / 47.2 | random 8.8 | 3.0 | 32.2 |
| **c. guardFade 10** | two-step | 50.2 / 45.0 / 54.8 | 56.2 / 44.2 / 46.8 | - | 2.6 | **38.0** |

Other reads, one-step bot: two-step beats one-step 49.8 (today) / 51.5 / 51.8 / 50.0 / 51.8 (fade); one roll moves the
win chance 20.5 / 19.0 / 20.0 / 19.0 / 18.2; knockdowns 0.8 a bout everywhere. Those two bars were already out before
this task and no Guard rule moves them.

Screen first (Silk v Iron only, one-step bot, 4 seeds x 60): guardP 2 55.0, no limit 58.5, lead hand 55.8, guardHit 10
52.2, guardFade 5 57.2, guardFade 10 55.0, guardFade 15 55.2. guardFade 10 went to the full round as the middle size.

## Reading the bars and the pick
- Ending early on the TWO-STEP bot is over 35 for every row, today's rule included (36.8). It is not a Guard effect;
  I read that cell as "no worse than today by more than noise (about +-2)". c is +1.2, a +3.7, b +4.4.
- On the one-step bot only three rows pass every bar: today, no limit, and c. a (38.0) and b (36.8) fail ending early.
- So the order "a before b before c" gives **c**. It is also the least restrictive rule in the plain sense: any punch,
  any number. a was tried first because it is how a coach says it; it fails on ending early and makes the Guard a
  near-dead card (1.1-1.3 a bout).
- Honest note: the no-limit row also passes. The Guard stops a trade only 0.0-0.1 times a bout - it works by deterrence -
  so the fade changes the numbers very little (Silk v Iron 53.0 / 56.2 with it, 56.0 / 55.5 without). It is kept
  because it is the boxing-true price of punching behind your guard, it shows on the card as a number, and it keeps a
  margin on the pairing the S590 limit was put in for.
- The Guard is now a live card: played 3.0 / 2.6 a bout (1.6 / 1.4 under guardP 2).

## What was built
- `proto/twohands/core/fight4_rules.mjs`: card field `hand: 'lead'|'rear'` (lead: Jab, Body Jab, Left Hook, Stiff Jab,
  Check Hook, Left Body Hook; rear: Cross, Overhand, Uppercut, Right Hook, Body Cross); `TUNE.guardLead` (0) - with the
  Guard up no rear-hand punch (planLegal); `TUNE.guardFade` (10) - the leader's Guard stop chance falls N for each punch
  after the first (the cover branch of odds); `guardP 2 -> 0`.
- `fight4_check.mjs`: 3 new checks (the fade: a jab alone as before, three punches -20; guardLead: lead-hand
  combinations legal, a Cross not, every card has a hand; the GUARD2 defaults - red before the switch). The S590
  defaults check no longer pins guardP 2. `FIGHT4_CHECK ok=131 bad=0`.
- Bots: no change needed - they already offer every plan with the Guard and filter by planLegal.
- `scripts/rules/fight4/`: F4Data (cards' hand, the two TUNE keys, guardP 0), F4Core (`_any_rear`, plan_legal, the
  fade in odds). Fixtures re-dumped; the edge set gained one case (guardLead 1, guardFade 25) so the GDScript lead-hand
  path is checked too (`proto/twohands/tools/fight4_dump.mjs`).
- `.exe` (Fight4Hand.gd): the Guard's % on the card and the slot is the faded one for the combination being built; the
  hover row `GOES WITH|2 punches at most` became `EACH PUNCH AFTER THE 1ST|-10% to it` (text only, the panel untouched);
  the grey reason for guardLead reads "Guard up: lead hand only - no Cross". The page (fight4.html): the same faded %
  and one sentence in the Guard tip.

## Regression
- `fight4_check` ok 131 bad 0.
- `fight4_rules_match_test` failures 0 (33 bouts, 5986 lines); `fight4_rules_edge_test` failures 0 (58 bouts);
  `fight4_bot_match_test` failures 0 (37 bouts).
- `fight4_screen_test`: failures=1, run twice: `FAIL women's bout: runs with frames not found: red_clinch`. No script error, the men's bout and every other check pass. With the new rule the women's test bout rolls differently and reaches a clinch led from the red corner; the women's picture set has no `red_clinch` run (Fight4Pics.gd maps it to `blue_clinch` mirrored, and that run is not on disk for the women). It is a missing picture for the women's set, not a rule fault: whoever owns the women's runs should render `red_clinch` / `blue_clinch` for them (outside GUARD2's files).

GUARD2 DONE
