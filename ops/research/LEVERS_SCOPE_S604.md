# LEVERS_SCOPE_S604 - the card fight's core: one answer dominates and every choice is too small (S604, 6 Dec 2026)

METHOD (CLAUDE.md item 8): four studies in one day say the same thing about the FIGHT, not about the mechanic each tested.
Until this plan is approved and built, no session runs another READSTRIP / SYNERGY / PROGRESS / LOCK patch round on the card
fight; work in this area is this plan's phases or a measurement.

## The evidence (primary sources, read S604)
| Study | What it tested | What it found about the fight |
|---|---|---|
| PROGRESS7 (docs/PROGRESS7_RESULT.md) | do upgrades open an exploit? | No - but with NO upgrade one fixed plan wins 72.2% (lv1) / 76.5% (lv2), n=480, bar 60: lead body jab, body hook, rear hook, step in; answer EVERY lead by blocking the zone of his first punch. Same lead with no answer 14.6%. |
| LOCK2 (docs/LOCK2_RESULT.md, branch lock2) | the lead changes hands more, crit stack, tired defence, judges | The lead switches pass their own bars, but the plan above still wins 71.7% / 73.5% with them on. |
| SYNERGY2B (docs/SYNERGY2B_RESULT.md) | answers to three card effects | Cancelling an effect moves a bout by -4.1..+4.1 points; an answer wins the exchange (lead 54 -> 70%, net damage +1..+2.5) but one exchange is worth ~1-2 points. 25 head damage = +17.7 points: ~0.7 a damage point. |
| READSTRIP2 (docs/READSTRIP2_RESULT.md) | the ?-?-?-? strip | Seeing his WHOLE turn is worth only ~5 bouts in 100: the fight barely pays a correct read. |
| RUNDESIGN2 (docs/RUNDESIGN2_RESULT.md, finding 3) | the road between bouts | "The fight's levers are small": the road's choice premium is capped near +10 over random. |
Two faults, one root: (1) ONE ANSWER DOMINATES - the first punch is shown, and a Block of its zone stops every punch to that zone
at ~88%, so "block where his first punch goes" is nearly always right; (2) EVERY CHOICE IS SMALL - an exchange's best decision is
worth 1-2.5 damage, a bout is 30 exchanges, so no single read, effect, card or upgrade can move a bout by 5.

## Phase 1 - the zone answer (measure, then fix; task LOCK3)
1. Measure why it holds, on main + LOCK2's switches: per lead, how often his punches 2-4 go to the OTHER zone after the shown one;
   the block's stop per punch by position; whether the house bot ever punishes a man who always blocks the shown zone (G.hab has it).
2. Probe three fixes alone and paired (2 seeds each, then 4 on the passers), each a TUNE switch, both bot levels:
   - BLOCKFADE: a block's stop falls per punch (the lead Guard already has guardFade) - the 3rd punch meets a tired block;
   - ZONESWITCH: the leader's bot reads a habitual zone-blocker (hab.ans) and starts with the zone it will NOT block, then switches;
   - SHOWNOT: the shown first punch may be a feint of the other zone more often when the defender blocks the shown zone (the
     feint already exists: a bot that feints into a known blocker).
   Bar: the best fixed plan (PROGRESS7's grid search, its runner reused) <= 60% at both levels; styles 45-55; early endings +-3.
3. Port the passing switch to both homes (fight4_rules.mjs and scripts/rules/fight4), golden fingerprints refreshed.

## Phase 2 - bigger levers (task LEVERS1, after phase 1)
The size of one exchange against the bout. Candidates, probed against the SAME instrument SYNERGY2B used (25 head = +17.7):
- FEWER, BIGGER EXCHANGES: 10 -> 6 exchanges a round with damage scaled so a bout's total stays; one read then moves more.
- EFFECTS THAT BITE: SYNERGY2B's option (a) - Picked Apart = his blocks -N for the round, Dead Arm = the rear hand gone until
  answered, Cut Off = his punches +crit on the ropes; then each answer is worth winning back.
- A READ THAT PAYS A BEAT: a correct answer to a shown/seen punch gives a counter window that lands at a premium (DEFENCE7's job:
  "the fight has to pay a correct read").
Bars: a correct read (DEFENCE7's measure) +5 a bout or more; an effect's answer +5; the PROGRESS7 fixed plan still <= 60.

## Phase 3 - re-run what waited
READSTRIP (the ? strip, now a board on fight4_q.html), SYNERGY2B's answers, PROGRESS rows and RUNDESIGN3's card-level probes, each
on the fixed fight with its own runner (all exist). Only then do the synergy sets, the strip and the scale-up's upgrades go to
critics and the owner.

## Feedback loops
- A fix that makes blocking weaker -> more damage lands -> earlier stoppages -> shorter bouts -> fewer exchanges for reads to pay:
  cap = early endings within +-3 of today (bar), damage scale held.
- Bigger exchanges -> bigger swings -> more comebacks AND more blowouts: cap = the stoppage share and the lead-change rate inside
  LOCK2's bands.
- A bot that reads a habitual blocker -> the blocker mixes -> the bot's read weakens: self-limiting; the trial checks it converges.
One-rep trial first: one bout by hand log with each switch, read before any 480-bout row.

## What would a human do?
A card-battler designer who finds one dominant answer nerfs the answer (block fades, Slay the Spire's Block does not carry) and
makes the opponent's intent matter more - not add more effects on top. That is phase 1 then phase 2, in that order.
