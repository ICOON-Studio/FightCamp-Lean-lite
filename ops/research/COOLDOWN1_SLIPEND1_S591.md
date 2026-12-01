# COOLDOWN1 and SLIPEND1 - two rules the owner asked to try (S591, 2026-12-01)

His words: "replaced cards go to cooldown right ?" -> "Yes, try it"; "the differnt styles of each boxer can be based
simply oncooldowns if you design it right"; on a Slip that worked twice and failed on the third punch: "what kind of
rule is that ?" -> "Yes, try it" (a slip that works ends the combination).

Both are in `proto/twohands/core/fight4_rules.mjs`, OFF. With no tune the sim prints the same as before
(`fight4_sim.mjs n=10 seed=30 level=1 lines=0`, diff empty apart from the seconds); `fight4_check.mjs` = 102.
Every row: `sh ops/research/s589_fight4/round2.sh <name> "<tune>"` = 4 seeds x 30 bouts a pairing, the one-step and
the two-step house bot. Logs `ops/research/s589_fight4/round_<name>.log`. Bars: styles 42-58, pairings 40-60, fixed
lines under 10%, ending early 25-40%.

## The switches
- `cd 1`: a punch that was thrown sits out the next `cdL` / `cdM` / `cdH` exchanges (light / medium / heavy; 0 / 1 / 2).
  Counted at the end of the exchange; all cooldowns end with the round. A card on cooldown is not in `punchesAt`
  (leads, trades, counters, fire-backs, press) and not legal in a plan.
- `cdStyle 1`: the out-fighter's straight punches -1, the pressure fighter's hooks / uppercut / body punches -1, the
  counter-puncher's counter costs no cooldown. `cdStyle 2`: the same, but only the out-fighter's LIGHT straights -1.
- `cdAns N`: the same answer (Block high, Slip ...) cannot be picked for the next N exchanges.
- `slipEnd 1`: a Slip or Roll that works ends the combination; he may counter if a punch of his reaches (as today);
  the lead goes to him either way ("he made him miss").

## Numbers (styles Silk / Iron / Ghost; one-step bot | two-step bot)
| name | tune | styles L1 | styles L2 | worst pairing | early % | note |
|---|---|---|---|---|---|---|
| allon (S590) | - | 54.8 / 47.2 / 48.0 | 50.5 / 47.2 / 52.2 | Silk v Iron 57.8 | 27.8 / 30.5 | today |
| cdA | cd:1 | 52.2 / 51.0 / 47.0 | 55.8 / 45.5 / 49.2 | Silk v Iron 59.2 (L2) | 24.2 / 21.8 | in band; fewer early endings |
| cdB | cd:1,cdStyle:1 | 54.5 / 50.8 / 45.2 | 59.5 / 46.5 / 44.2 | Silk v Ghost 61.0 | 23.0 / 24.2 | OUT: the out-fighter |
| cdC | cd:1,cdL:1,cdM:2,cdH:3 | 47.0 / 50.2 / 52.8 | 49.8 / 44.8 / 55.2 | Iron v Ghost 44.0 | 15.0 / 17.2 | OUT: early endings |
| cdD | cdC + cdStyle:1 | 53.2 / 46.8 / 50.2 | 59.2 / 46.8 / 44.0 | Silk v Ghost 61.2 | 16.2 / 19.8 | OUT |
| cdE | cdB + cdAns:1 | 55.8 / 47.0 / 47.5 | 59.8 / 44.2 / 46.2 | Silk v Iron 62.5 | 23.2 / 27.0 | OUT; answers picked in the same shares |
| cdF | cd:1,cdStyle:2 | 49.2 / 51.8 / 49.2 | 57.2 / 46.5 / 46.0 | Silk v Iron 57.8 | 24.2 / 25.8 | the best cooldown row |
| cdG | cdC + cdStyle:2 | 54.0 / 45.8 / 50.5 | 58.2 / 45.8 / 46.0 | Silk v Iron 59.8 | 17.5 / 21.0 | OUT: early endings |
| slipA | slipEnd:1 | 56.2 / 44.8 / 49.2 | 54.8 / 45.5 / 50.2 | Silk v Iron 59.5 (L1) | 34.2 / 37.2 | in band; Slip 31 -> 36% of answers, Step back 3 -> 1% |
| slipB | slipEnd:1,cd:1 | 49.0 / 50.0 / 51.2 | 55.0 / 42.5 / 52.8 | Silk v Iron 61.8 (L2) | 25.2 / 25.5 | OUT on the two-step bot |
| spdA | slipSpd:3 | 61.0 / 42.0 / 48.0 | 62.5 / 42.0 / 45.5 | Silk v Iron 64.0 | 29.8 / 30.2 | OUT: his ask "should the rolls based onspeed ?" - the faster man (the out-fighter, Speed 8 v 5) is harder to slip and slips better |
| spdB | slipEnd:1,slipSpd:3 | 59.8 / 44.8 / 46.2 | 59.0 / 43.2 / 48.2 | Silk v Iron 63.8 | 38.2 / 35.0 | OUT |
| spdC | slipSpd:1 (slipEnd ON) | 56.0 / 46.0 / 48.2 | 56.8 / 43.5 / 50.2 | Silk v Iron 62.0 (L2) | 34.2 / 35.5 | OUT on one pairing |
| tireA | slipTire:1 (slipEnd ON) | 56.0 / 41.0 / 53.0 | 58.2 / 40.2 / 51.0 | Silk v Iron 64.0 | 23.5 / 27.2 | OUT: the pressure fighter (least stamina) pays most |
Fixed lines (one-step bot): under 10% in every row (highest: the same combination every time 7.8% under cdC).
Two-step v one-step: 48-56.5% in every row (bar 70-85: unchanged, still OUT).

## Read
- Cooldown suits the out-fighter on the smarter bot in EVERY row (55.8-59.8 against 50.5 today): his jabs never sit
  out and the other two styles live on medium and heavy punches. A style clock has to give the other two more than
  it gives him; `cdStyle 2` does on the one-step bot (49 / 52 / 49) and not yet on the two-step bot (57).
- Heavier clocks (1 / 2 / 3) take the early endings out of the band in every row: fewer heavy punches, fewer stoppages.
- `slipEnd` alone is inside every bar on both bots and the bouts end early more often (34-37%, top of the band). It
  costs the pressure fighter 2 points (Silk v Iron 59.5 on the one-step bot: the pairing to watch) and Step back is
  down to 1% of answers (bar 8, already OUT at 3-4%).
- THE BOT DOES NOT PLAN A COOLDOWN (`value()` has no price for a card that will sit out): by the S590 method line
  these rows show the rule does not break balance, not that it adds thinking. A bot that prices a card's
  availability is the instrument still owed before `cd` is judged for depth.

- `slipSpd 3` (S587: "nothing") is no longer nothing on today's rules: +6 to +12 points for the out-fighter on both
  bots. Speed already buys hit %, the lead and the step back; a slip that reads Speed too needs the slower styles paid
  elsewhere first (a smaller size, or Power / Chin given a job in the same roll).

## Not done
- No row is ON. `cdF` + `slipEnd:1` together not measured. The habits tool (`fight4_habits.mjs`) not run on either.
- The page shows a cooldown on the hand cards with the switch on (`?tune=cd:1,cdStyle:2`): "then sits out N
  exchanges", a grey card with "COOLDOWN: back in N". The slip rule needs no page change (a gold line under the punch).

## After slipEnd went ON (v0.591.10): the habits (`ops/research/s591_fight4/`, n=80 seed=30, 480 bouts a habit)
| habit | old rule L1 | slipEnd L1 | slipEnd L2 |
|---|---|---|---|
| readLine (slip / roll by the punch shown) | 42 | 53 (Silk 58, Iron 43, Ghost 58) | 53 |
| saver | 56 | 54 | 55 |
| plainOnly | 48 | 52 | 51 |
| bodyFirst | 53 | 51 | 52 |
| blockFirst / backAway / trader | - | 23 / 14 / 11 | 34 / 16 / 13 |
readLine is the cost of slipEnd (+11). Against it: `slipTire:1` 46 (Silk 50, Iron 36, Ghost 53), `slipTire:2` 47 (Silk 60,
Iron 27) - but the full round of slipTire:1 is OUT (above). `slipDull` (the same count paid in slip chance, not stamina)
is the next try: `round_dullA.log` (8), `round_dullB.log` (12), `habits_dull_readLine_L1.txt`.

`slipDull` results: 8 -> readLine 40 (Silk 51, Iron 23, Ghost 46); round 56.5 / 45.2 / 48.2 and 59.5 / 43.8 / 47.5, Silk v
Iron 58.2 / 61.5, early 32.5 / 33.2. 12 -> readLine 35; round 57.2 / 48.5 / 45.0 and 57.5 / 41.0 / 51.5, Silk v Iron 59.5 /
63.0. Both OUT on the two-step bot (the out-fighter over, or the pressure fighter under). Open: the always-slip habit at 53%.
