# TASK FEINT1 - the Feint card in the new fight: the punch shown is not the punch thrown (S593)

Kind: design probe + small build (node only, no Godot, no browser). Model: Opus console worker. Discipline: boxing
(Puncher's Chance). Estimate: 2-3 hours.

## Why
The owner (S593, 2 Dec): "where is the feint card ?". The old fight (core3) had one (`core3_rules.mjs` line 35 and
line 153: a Feint uses up his Slip or Roll). The new fight (`fight4`, the open exchange) never got one.

And the new fight needs it. Measured in S592 (`ops/research/S592_DIGEST.md`, "The man who reads the first punch"):
a man who ALWAYS answers the first punch the textbook way (slip a straight, roll a hook, block the rest; habit
`readLine` in `fight4_habits.mjs`) wins 53% (as Silk 61, worst pairing Silk v Iron 64). A bot that knows the habit
does not beat it (50-51, and it costs the pressure fighter 4-7 points). Since `slipEnd`, every first punch except the
Uppercut has one right answer that works 54-62% of the time, ends the exchange, gives the lead and opens the counter.
The leader shows his first punch, so the reader always knows what to answer. The fix the digest names: a card that
makes the shown first punch a lie.

## The design to probe (all behind OFF switches in `TUNE`; 0 = today's rules, byte-identical)
`feint: 0` - 1 = every fighter has a FEINT card (cost `feintCost` stamina, default 1). Rules:
1. The Feint is played as the FIRST card of a combination, and at least one real punch follows it (it counts against
   `seqMax`). The leader names the punch it imitates: any punch in his list that would reach from where he stands.
2. The other man SEES the imitated punch, exactly as a real first punch is shown (the page will show it as that
   punch; the log records it as a feint).
3. His answer to it:
   - Slip, Roll or Step back BITES: it goes on empty air. It does not end the combination (`slipEnd` does not fire),
     gives no lead and no counter. The next real punch meets him with his defence spent - variant A
     (`feintOpen: 1`): no defence at all; variant B (`feintOpen: 2`): his answer to the next punch is picked again but
     at `-feintPen` points (default 15).
   - A Block or Guard HOLDS: hands that stay home are not fooled; the next punch meets the block as usual (same zone).
   - Trade (fire back): he punches into a man who is not punching - his punch is rolled as a counter against no
     defence; the feint gave the leader nothing.
   - Take it / no answer: nothing happens; the feint cost the leader stamina and a slot.
4. `feintCap N`: at most N feints a round for each man (0 = any). The other man's habit memory (`hab`) counts feints,
   so a man who feints every time gets read: the house bot's answer to a first punch should weigh how often THIS man's
   first punch was a feint this bout.
Design question for you: is variant A or B the right size, and does a feint need its own tell (e.g. a feint shows as
"medium" weight whatever it imitates)? Probe, then say.

## Do
1. BASELINE on main: `node proto/twohands/core/fight4_habits.mjs n=80 seed=30 only=readLine` and seed 31; the style
   table and fixed lines (`fight4_sim.mjs n=30 seed=<30|31> level=<1|2> lines=1`). Quote main's numbers.
2. BUILD the switches in `fight4_rules.mjs` (OFF), the bot's use of the Feint in `fight4_bots.mjs` (lead: when a feint
   pays - against a man who has bitten before, or whose read is textbook; answer: weigh the feint rate), and a habit
   `feinter` (always opens with a feint) and `readLine` unchanged in `fight4_habits.mjs`. With no `tune=` the sim's
   output is byte-identical before and after (`fight4_sim.mjs n=10 seed=30 level=1 lines=0` to a file, `diff`).
3. ONE-REP TRIAL first: `n=4 seed=30 log=1 tune=feint:1,feintOpen:1` on Silk v Iron; read the bout by hand; check a
   feint that bit, one that was blocked, one that was traded into, before any table.
4. MEASURE variant A, variant B, each with `feintCap` 0 / 1 / 2, seeds 30-31 (then 32-33 for the best), both bots:
   - THE BAR: `readLine` habit at 48 or under (the S591 page asked 45) with no pairing over 58; styles 42-58;
     pairings 40-60; every fixed line under 10%; a `feinter` habit (always feint) inside 42-58 (a feint that always
     wins is the new hole); bouts ending early 25-40%;
   - feints a bout (each style) and how often a feint bit / was blocked / was traded into;
   - under no tune: nothing moves (byte-identical).
5. RESULT `docs/FEINT1_RESULT.md`: the tables, the variant you would turn ON and the numbers that decide it, the card
   text for the page (action + numbers + "Costs N stamina", plain words, no flavour - owner S582), what the answer
   cards show against it, and what you would NOT do. Last line `FEINT1 DONE` or `FEINT1 BLOCKED: <why>`.

## Feedback loops
- A feint makes the textbook read worse -> readers answer less often with Slip / Roll -> more blocks -> the feint pays
  less (blocks hold) -> leaders throw real punches again. That loop is the point; its cap is the block, which a feint
  never beats. Report the share of Slip / Roll / Block answers to a first punch beside every table.
- Feints win -> the bot feints more -> the answerer's habit memory reads it -> feints bite less. Cap: `feintCap` and the
  stamina cost. Report the feint rate per bout by round; if it climbs every round of a bout, say so.
- A feint that bites opens the next punch -> more damage -> more early endings. Cap: the bar 25-40% early.
- One-rep trial (step 3) before every full table.

## Not allowed
- No change to any DEFAULT in `fight4_rules.mjs` / `fight4_bots.mjs` (new switches OFF); no edit to `fight4_sim.mjs`,
  `fight4_check.mjs`, `fight4.html` (ANSWERPICS1 owns the page). Do not delete, skip or loosen `fight4_check.mjs`.
- No new dependency; plain node, ES modules. At most 2 node jobs at a time. Outputs under `ops/research/s593_feint/`.
- Nothing opens on the owner's monitors. Commit by path (`git commit -- <files>`), never `git add -A`.

## Contract
- OWNS: proto/twohands/core/fight4_rules.mjs (new OFF switches + the Feint card only), proto/twohands/core/fight4_bots.mjs,
  proto/twohands/core/fight4_habits.mjs, docs/FEINT1_RESULT.md (plus output files under ops/research/s593_feint/)
- RED_TEST: - (node only: the bar it reads, `readLine` at 53, stands red on main)
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` -> `FIGHT4_CHECK ok=<n> bad=0`, the same n as main
- VISUAL: none

## VISUAL GATE
None: rules, bots and text files. No picture, page or animation changes in this task.

## Prior research
`ops/research/S592_DIGEST.md` (the read-the-first-punch table: a bot setting does not close it),
`proto/twohands/core/core3_rules.mjs` (the old Feint: lines 35, 52 feintStep, 91, 153), `ops/research/FIGHT4_S590.md`,
`docs/superpowers/specs/2026-12-01-fight4-open-exchange-design.md` (the open exchange). Follows the S592 verdict: a
rule or a card, not a bot setting.

## What would a human do?
A boxer who keeps slipping your jab gets a jab feint: you dip the shoulder, he slips, and the real right hand meets him
while he is still leaning. A boxer who holds his guard tight does not bite - feinting him only costs you breath. A man who
feints every time gets countered as he dips. So a feint beats the mover, not the blocker, and only while it is rare.

## Prefab check
Our own rules; nothing to buy. Feints in card duel games (BattleCON's "pairs", Yomi's throws vs blocks) beat a specific
answer and lose to another - the same triangle (the feint beats slip / roll, loses to block and to the trade).
