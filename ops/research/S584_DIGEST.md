# S584 digest (2026-11-30, Fable 5.2) - the out-fighter is the weak style on the stronger bot; the hands-busy rule

## Read-out first (IRON2BOT): the diagnosis changed
`node proto/twohands/core/core2_why.mjs [n=20] [seed=320] [N=200] [tune=...] [ids=...]` (new): per PAIRING and per fighter,
read from the bout log - wins by corner, how the bout ended, rounds, damage by zone, thrown / landed / blocked / short /
dodged, walked onto, guard breaks, the range after each exchange, stamina, shapes, cards, what landed.
Baseline, shape mode, one beat shown, coverLate ON (ops/research/s584_core2/why_*_base.txt):
| pairing | N=200 seed 320 | N=200 seed 321 | default bot seed 310 |
|---|---|---|---|
| Silk v Iron | Silk 31 | Silk 31 | Silk 37 |
| Silk v Ghost | Silk 30 | Silk 39 | Silk 50 |
| Iron v Ghost | Iron 51 | Iron 46 | Iron 38 |
- The S583 line "the pressure fighter is 56-64% on the stronger bot" was the wrong reading of a true number: Iron is even
  with Ghost; THE OUT-FIGHTER LOSES TO BOTH (31% v Iron on both seeds, 30-39% v Ghost).
- Why (Silk v Iron, N=200): 62-66% of Silk's punches hit a guard (Iron plays High Guard 14 times a bout, a guard ALONE in a
  beat is HELD to the end of the exchange - also while he steps in and throws his hooks); Iron lands 46% at 6.7 a punch,
  Silk 37% at 4.7; the men stand at Close after 43% of the exchanges; Silk is on the ropes 3.2 times a bout; the stop
  punch (walked onto) lands only 2.4 times a bout because Iron comes in covered.
- NOISE: 20 bouts a corner = 80 bouts a style = +-11 points (95%). The per-style line of core2_sim at n=20 cannot tell 50
  from 60; the same rules on other bout seeds read Silk 31-45, Iron 56-64, Ghost 48-60. Read PAIRINGS, 40+ bouts each, two
  seeds, before calling a style in or out of the band.

## Rule switches (core2_rules.mjs TUNE, all OFF until measured on both bots)
- `handsBusy`: the hand that punches guards nothing that beat - a held guard does not cover the side of the punching hand.
- `pivot`: Circle Out on the ropes turns him (the men swap places: he has the ropes behind him).
- `jabStop` 1 (S582) / 2 (new: also when the jab hits his guard): a jab on a man stepping in puts him back out.
Results: see the table at the bottom (filled as the sweeps land).

## The fight page (core2.html)
- DEFECT FOUND: every clip of an exchange was picked at the distance the exchange ENDED at (`scene(b, G.d)`), and the hold
  between exchanges always stood at Long. The rules now record the distance of each beat (`G.beatD`: at the start, at the
  punches, at the end), the page picks each punch at its beat's distance, a step by the range it ends at, the feint and the
  hold at the range the men stand at.

## Delegated
- ROLLPIC1 (Opus console worker, tab c1): the ring pictures the page lacks - Roll, Slip, Circle Out, body jab slipped,
  rear hook / body hook rolled at Close, the jab at Close. Brief ops/research/TASK_ROLLPIC1.md.
- OUTBOX1 (John, SQ353): what a real out-boxer has against pressure, with fights and numbers. Brief TASK_OUTBOX1.md.
- COREIDEAS1 still out: Kalli SQ351 sent, Dola SQ352 queued (her app is closed).
