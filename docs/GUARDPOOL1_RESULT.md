# GUARDPOOL1 result: Guard as a pool that soaks several hits (Puncher's Chance fight, rules v14 -> v15g candidate) (S606)

Worker: GUARDPOOL1 console worker, branch `guardpool1` (worktree E:/FightCamp/wt/guardpool1), 7 Dec 2026. Engine: v14 (rules_v14.json +
content_v14.json, READCARD1's fighters, seeds, bots and instrument) plus flag-gated hooks in `proto/mmaduel/engine/v12/` that are off by
default, and the new `proto/mmaduel/engine/v15g/`. v14 did not move by one log line: `v14/run14.mjs trial --final` (three pairs, 682 lines)
matches `docs/readcard1/trial_FINAL14.txt`, and the v14 control re-run here at full scale gives READCARD1's FINAL14 numbers exactly
(premium 10.1, oracle 68.9, fighters 50.1 / 51.8 / 52.0 / 46.0).

RESULT: check_guard.mjs -> GUARDPOOL1 CHECK: 14/14
RESULT: best arm -> GUARD3 (A3+H1+GC2+BOXA5 = rules_v15g.json), gates 9/10, answer mix max Guard 46.9%

(9/10 release gates: the one that fails is "first activator 47-53", 53.2. v14 fails the same gate, at 53.8. The bar is 7/7.)

## The verdict for the owner

**The Guard to build: a Guard of 3 on the whole body. It takes 1 point off each hit and makes a takedown harder.**
When he attacks, you can answer with a specialist card, with Basic Cover, or now with **Guard**. Guard puts 3 points on your
whole body for his whole turn. Every hit that lands loses 1 point of damage, and the Guard loses 1 point, until it is empty. What is left
goes away when his turn ends. A takedown or a submission into your Guard is 2 harder to make, and that also uses a point.

**What it changes in a fight.** Today Basic Cover is 85 of every 100 answers. With the Guard, the answer depends on what is coming:
- **He shows two or three attacks (jab, jab, cross):** you put up your Guard. Each punch loses a point. This is the answer in 82 of 100 such
  turns.
- **He shows one big shot (a roundhouse, a spinning kick):** you use Basic Cover. A Guard only takes 1 point off a 5-point kick, but Basic
  Cover can block most of it. This is the answer in 91 of 100 such turns.
- **You Read him and hold the right card:** a specialist card still stops him for sure and hits back, as in v14.

Out of 100 answers: Guard 47, Basic Cover 40, a specialist card 13 (the bar: no answer above 60).

**Everything else stays inside the bars.** Fights end early 51% of the time (v14: 57%), and 74% of them reach round 3 (v14: 67%). The four
fighters are 47 / 52 / 52 / 49, and strikers v grapplers is 49. Reading matters more than before: a player who Reads beats one who
never Reads 65 to 35 (v14: 60 to 40). Seeing his whole hand is worth 71 to 29. No fixed plan wins more than 39%. "Always Guard" wins 39% at
best, "always Basic Cover" 35%, and "never answer" 18%.

**One number changed to make it fair: the Boxer's Accuracy 4 -> 5.** His game is many small punches, and that is exactly what the
Guard stops. Without the change he wins only 40 of 100 (39-43 across the capped Guards). With Accuracy 5 he is at 47, like the others.
Power 5 was too much (62).

**What I tried and threw out.** All five designers' Guards as they drew them were too strong. Any Guard that soaks whole hits (a pool
of 2 to 5, on the whole body or one zone) stops most of a turn. Early finishes fall from 57% to 12-38%, and the two grapplers climb to
54-71, because a Guard stops punches but not takedowns. Fable's passive Guard (2 every turn on what you did not answer) does not change
the answers at all (Basic Cover still 84) and makes the Boxer weak (32). Ziva's breath price keeps the fighters fair. But it makes Basic
Cover, the free answer, even more common (89; 80 with the Guard on top). Basic Cover turned into a small Guard (D) leaves no choice at all
(84-91 Basic Cover). The fix that works is my own rule: the Guard takes at most 1 point from any one hit. That is what makes "many small
hits" and "one big shot" two different problems.

## The final ruleset (`rules_v15g.json` + `content_v15g.json`, `loadV15g`)

| key / content | v14 | v15g | what it does |
|---|---|---|---|
| `guardPool` | (absent = 0) | 3 | the Guard answer (basic card `guard`, uses the reaction token, no contest): 3 points on the whole body for the attacker's whole turn; what is left is lost at turn end |
| `guardPerHit` | (absent = 0) | 1 | the Guard soaks at most 1 point of any one hit (many hits drain it, one big shot only dents it) |
| `guardCtrl` | (absent = 0) | 2 | a control attack (takedown, clinch entry, ground advance, submission) into a Guard with points left: 2 less control, one point used |
| `guardZonePool` | (absent = 0) | 0 | the zone Guards (guard_head / guard_body / guard_legs), tested, not kept |
| `coverGuard` | (absent = 0) | 0 | Basic Cover becomes a Guard of N (D), tested, not kept |
| `guardPassive` | (absent = 0) | 0 | a passive Guard of N on unanswered hits (B), tested, not kept |
| `rxBreathSpec` / `rxBreathGuard` / `rxBreathCover` | (absent = 0) | 0 / 0 / 0 | breath an answer costs (C), tested, not kept |
| content patch `BOXA5` | Boxer Accuracy 4 | 5 | the Boxer keeps his place (see above) |
| every other key, card and deck | - | unchanged | rules_v14.json, content_v14.json |

Fixed in the engine (not keys): the Guard soaks landed strike damage after any block and before a knockdown is checked. It never adds a
contest. A Read + a fitting specialist stays a sure stop + hit back (readStakes 3, specCounter 1). Every pool is lost when the attacker's
turn ends. The log gives the page what it needs to draw the pool draining: `GUARD_SET {p, n, zone, by}` when a pool is set, `GUARD_SOAK {p, d,
left, zone, pool}` for every point it takes (zone `CONTROL` for a takedown), `RX_BREATH {p, card, sta}` when an answer costs breath. Every key is
described once in the file's `keys` block (64 keys). `content_v15g.json` = content_v14.json + the `guard` card + the BOXA5 patch, written by
`node v15g/write_rules15.mjs A3+H1+GC2+BOXA5`. `loadV15g()` (`v15g/content15.mjs`) works the way loadV14 does.

## The arms (screening; each = v14 + the arm's keys)

- A3 / A4 / A5: a Guard answer of 3 / 4 / 5 on the whole body (Arena, Ludo). AZ5 / AZ6: a Guard of 5 / 6 on one zone (Ludo). A2: 2.
- B1 / B2: a passive Guard of 1 / 2 every enemy turn, only on hits you did not answer (Fable).
- C: an answer costs breath: Guard 1, specialist 1, Basic Cover 0 (Ziva). CALL: every answer costs 1, Basic Cover too.
- D2 / D3 / D4: Basic Cover becomes a Guard of 2 / 3 / 4 (no contest).
- H1 / H2 (mine): the Guard takes at most 1 / 2 points of any one hit. GC1 / GC2 (mine): a control attack into a Guard is 1 / 2 harder and uses a
  point. CW1: Basic Cover contests 1 weaker (MMACORE4's coverMinus). BOXA5 / BOXP5: the Boxer's Accuracy / Power 4 -> 5.
- A5 and AZ6 were not screened. A4 and AZ5 already stopped early finishes (12%), so a bigger pool cannot pass. A4+H1 is A3+H1 bout for bout:
  no turn holds a fourth hit.

## The variant table (screening: pairs 16 x n=150, Read rows 3 x 16 x n=50, 24 plans x 4 decks x n=100 v LOOKAHEAD)

The bar (READCARD1's 7 + the release gates):

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| V14 | ok 10.1 | ok 68.9 | ok 43.0 | ok 50.7 / 50.6 / 52.5 / 46.2 | ok 51.3 | ok 0.2 | ok 56.3 | 7/7 | 9/10 | 76.6 | 67.9 | 9.5 | 2.0 | BODY/GUARD/rec4/READ Boxer 43.0 |
| C | X 5.9 | X 63.4 | ok 54.0 | X 56.5 / 52.6 / 46.5 / 44.3 | X 59.1 | ok 0.1 | ok 55.8 | 3/7 | 8/10 | 75.1 | 71.0 | 9.0 | 2.0 | BODY/COVER/rec4/READ Boxer 54.0 |
| B1 | X 6.4 | ok 65.3 | ok 41.0 | X 43.6 / 52.3 / 53.6 / 50.5 | X 45.9 | ok 0.2 | ok 49.2 | 4/7 | 7/10 | 79.2 | 76.0 | 13.0 | 2.0 | TD/COVER/rec4 Wrestler 41.0 |
| B2 | ok 8.9 | X 63.0 | ok 46.0 | X 32.3 / 54.5 / 58.9 / 54.3 | X 36.8 | ok 0.3 | X 43.6 | 3/7 | 5/10 | 78.5 | 80.2 | 14.5 | 2.0 | TD/COVER/rec4 Wrestler 46.0 |
| D2 | ok 9.4 | ok 65.4 | ok 48.5 | X 32.8 / 44.6 / 60.2 / 62.4 | X 27.4 | ok 0.4 | X 37.5 | 4/7 | 5/10 | 78.5 | 81.9 | 7.5 | 1.0 | SUB/GUARD/rec4 BJJ 48.5 |
| D3 | X 6.9 | X 58.8 | ok 59.5 | X 23.9 / 41.7 / 67.8 / 66.7 | X 15.6 | ok 0.6 | X 22.2 | 2/7 | 5/10 | 78.5 | 91.4 | 21.0 | 2.5 | SUB/GUARD/rec4 BJJ 59.5 |
| D4 | X 6.6 | X 57.0 | X 65.0 | X 19.8 / 39.1 / 70.9 / 70.2 | X 8.9 | ok 1.0 | X 16.8 | 1/7 | 4/10 | 79.0 | 93.1 | 29.0 | 4.0 | TD/GUARD/rec4 Wrestler 65.0 |
| A2 | ok 12.1 | X 63.2 | ok 46.5 | X 35.6 / 53.1 / 57.2 / 54.1 | X 38.7 | ok 0.2 | X 35.8 | 3/7 | 5/10 | 80.9 | 83.3 | 13.0 | 2.5 | TD/GUARD/rec4 Wrestler 46.5 |
| A3 | ok 10.6 | X 56.7 | ok 51.0 | X 27.8 / 46.8 / 64.4 / 61.1 | X 24.5 | ok 0.6 | X 20.6 | 3/7 | 5/10 | 82.3 | 93.0 | 13.5 | 2.5 | TD/GUARD/rec4 Wrestler 51.0 |
| A4 | ok 8.3 | X 58.9 | X 61.5 | X 22.1 / 43.5 / 69.9 / 64.5 | X 15.6 | ok 1.3 | X 12.0 | 2/7 | 4/10 | 85.4 | 95.6 | 13.0 | 2.5 | TD/GUARD/rec4 Wrestler 61.5 |
| AZ5 | ok 15.8 | ok 76.1 | ok 34.0 | X 30.1 / 54.5 / 61.0 / 54.5 | X 34.6 | ok 1.4 | X 12.7 | 4/7 | 5/10 | 84.3 | 93.5 | 12.0 | 2.5 | TD/COVER/rec4 Wrestler 34.0 |
| A3+H2 | ok 11.1 | X 61.4 | ok 45.5 | X 28.2 / 54.2 / 60.9 / 56.7 | X 32.4 | ok 0.2 | X 30.3 | 3/7 | 5/10 | 82.9 | 87.9 | 12.5 | 2.5 | TD/GUARD/rec4 Wrestler 45.5 |
| A4+H2 | ok 13.4 | X 60.5 | ok 47.5 | X 25.5 / 53.2 / 62.8 / 58.5 | X 28.7 | ok 0.4 | X 26.4 | 3/7 | 5/10 | 83.4 | 89.6 | 13.0 | 2.5 | TD/GUARD/rec4 Wrestler 47.5 |
| A3+H1 | ok 15.4 | ok 67.9 | ok 42.0 | X 40.2 / 53.4 / 56.0 / 50.5 | X 43.5 | ok 0.2 | ok 49.7 | 5/7 | 8/10 | 78.9 | 74.6 | 12.0 | 1.5 | TD/COVER/rec4 Wrestler 42.0 |
| D3+H1 | ok 14.7 | ok 72.8 | ok 44.0 | X 36.0 / 47.9 / 55.3 / 60.7 | X 34.0 | ok 0.1 | ok 55.4 | 5/7 | 8/10 | 77.3 | 72.0 | 4.5 | 1.0 | TD/GUARD/rec4 Wrestler 44.0 |
| A3+H1+CW1 | ok 15.6 | ok 67.3 | ok 39.0 | X 38.8 / 52.3 / 56.8 / 52.1 | X 41.1 | ok 0.2 | ok 51.6 | 5/7 | 8/10 | 78.4 | 72.9 | 7.5 | 1.0 | TD/GUARD/rec4 Wrestler 39.0 |
| A3+H1+GC1 | ok 16.0 | ok 67.6 | ok 41.0 | X 39.6 / 55.4 / 54.3 / 50.6 | X 45.0 | ok 0.3 | ok 48.6 | 5/7 | 8/10 | 78.2 | 75.1 | 14.0 | 1.5 | TD/GUARD/rec4 Wrestler 41.0 |
| A3+H1+GC2 | ok 14.4 | ok 70.4 | ok 38.0 | X 39.7 / 55.0 / 55.5 / 49.8 | X 44.8 | ok 0.2 | ok 48.2 | 5/7 | 8/10 | 77.4 | 75.9 | 11.5 | 1.5 | TD/COVER/rec4 Wrestler 38.0 |
| A3+H1+GC1+C | ok 12.8 | ok 66.3 | ok 47.5 | ok 53.5 / 50.7 / 49.0 / 46.8 | X 54.2 | ok 0.3 | ok 50.0 | 6/7 | 9/10 | 74.8 | 74.3 | 15.0 | 1.5 | BODY/COVER/rec4 Boxer 47.5 |
| A3+H1+GC1+CW1 | ok 14.6 | ok 68.4 | ok 39.0 | X 39.3 / 52.6 / 55.6 / 52.5 | X 41.9 | ok 0.3 | ok 50.7 | 5/7 | 8/10 | 77.6 | 74.1 | 9.5 | 1.0 | BODY/COVER/rec4/READ Kickboxer 39.0 |
| A2+H1+GC1 | ok 15.6 | ok 68.0 | ok 41.0 | X 43.3 / 53.4 / 54.0 / 49.4 | X 46.6 | ok 0.3 | ok 50.1 | 5/7 | 8/10 | 77.3 | 75.0 | 14.0 | 1.5 | TD/GUARD/rec4 Wrestler 41.0 |
| A2+H1+GC1+CW1 | ok 13.6 | ok 67.5 | ok 40.0 | X 41.4 / 51.9 / 55.3 / 51.4 | X 43.3 | ok 0.3 | ok 51.7 | 5/7 | 8/10 | 76.6 | 73.4 | 9.5 | 1.0 | BODY/COVER/rec4/READ Kickboxer 40.0 |
| A3+H1+GC2+CALL | ok 12.4 | ok 68.9 | ok 50.0 | X 51.0 / 56.1 / 48.6 / 44.3 | X 57.2 | ok 0.2 | X 60.1 | 4/7 | 7/10 | 72.9 | 67.4 | 13.5 | 1.5 | BODY/COVER/rec4/READ Kickboxer 50.0 |
| A3+H1+GC2+BOXA5 | ok 14.8 | ok 70.8 | ok 42.0 | ok 48.4 / 50.6 / 53.0 / 48.0 | ok 49.0 | ok 0.1 | ok 51.0 | 7/7 | 10/10 | 76.8 | 74.3 | 11.5 | 1.5 | BODY/GUARD/rec4/READ Boxer 42.0 |
| A3+H1+GC2+BOXP5 | ok 13.1 | ok 68.1 | X 61.0 | X 62.1 / 46.8 / 48.9 / 42.3 | X 58.8 | ok 0.0 | ok 57.9 | 4/7 | 7/10 | 76.2 | 65.2 | 10.5 | 1.5 | BODY/COVER/rec4 Boxer 61.0 |


The answer as a choice (LOOKAHEAD v LOOKAHEAD pairs; "most chosen / least damage" per turn type: a many-hits turn = 2+ strikes, a one-shot
turn = one strike, big = one strike of 5+ damage; least damage = damage taken minus hit back, among answers with 30+ turns):

| arm | answer mix (share of answers) | max kind <= 60 | many-hits turn: most chosen / least damage | one-shot turn (one strike; dmg 5+) : most chosen / least damage | answers differ | zone guessed wrong | Guard soaked a bout | passive soaked | breath on answers | always Guard (best deck) | always Basic Cover | always Read first |
|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| V14 | Basic Cover 84.8, specialist card 15.2 | X 84.8 | Basic Cover / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | no | - | 0.00 | 0.00 | 0.00 | 43.0 | 35.0 | 40.0 |
| C | Basic Cover 89.3, specialist card 10.7 | X 89.3 | Basic Cover / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | no | - | 0.00 | 0.00 | 1.17 | 53.0 | 54.0 | 42.0 |
| B1 | Basic Cover 84.0, specialist card 16.0 | X 84.0 | Basic Cover / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | no | - | 0.00 | 2.11 | 0.00 | 38.0 | 41.0 | 36.0 |
| B2 | Basic Cover 83.7, specialist card 16.3 | X 83.7 | Basic Cover / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | no | - | 0.00 | 3.08 | 0.00 | 41.0 | 46.0 | 34.0 |
| D2 | Basic Cover (a Guard) 84.1, specialist card 15.9 | X 84.1 | Basic Cover (a Guard) / specialist card | Basic Cover (a Guard) / specialist card (big: Basic Cover (a Guard) / specialist card) | no | - | 10.52 | 0.00 | 0.00 | 48.5 | 42.0 | 46.0 |
| D3 | Basic Cover (a Guard) 89.0, specialist card 11.0 | X 89.0 | Basic Cover (a Guard) / specialist card | Basic Cover (a Guard) / specialist card (big: Basic Cover (a Guard) / specialist card) | no | - | 16.24 | 0.00 | 0.00 | 59.5 | 51.0 | 44.0 |
| D4 | Basic Cover (a Guard) 90.8, specialist card 9.2 | X 90.8 | Basic Cover (a Guard) / Basic Cover (a Guard) | Basic Cover (a Guard) / specialist card (big: Basic Cover (a Guard) / specialist card) | no | - | 19.29 | 0.00 | 0.00 | 65.0 | 57.5 | 50.0 |
| A2 | Guard 58.4, Basic Cover 30.6, specialist card 11.0 | ok 58.4 | Guard / specialist card | Guard / specialist card (big: Guard / specialist card) | no | - | 11.06 | 0.00 | 0.00 | 46.5 | 34.5 | 36.0 |
| A3 | Guard 66.6, Basic Cover 25.2, specialist card 8.2 | X 66.6 | Guard / specialist card | Guard / specialist card (big: Guard / specialist card) | no | - | 17.67 | 0.00 | 0.00 | 51.0 | 35.0 | 35.0 |
| A4 | Guard 69.4, Basic Cover 23.8, specialist card 6.7 | X 69.4 | Guard / Guard | Guard / specialist card (big: Guard / specialist card) | no | - | 21.38 | 0.00 | 0.00 | 61.5 | 36.0 | 35.0 |
| AZ5 | zone Guard 67.7, Basic Cover 26.0, specialist card 6.3 | X 67.7 | zone Guard / specialist card | zone Guard / specialist card (big: zone Guard / specialist card) | no | 17.8% | 18.11 | 0.00 | 0.00 | 27.0 | 34.0 | 28.0 |
| A3+H2 | Guard 59.7, Basic Cover 29.8, specialist card 10.5 | ok 59.7 | Guard / specialist card | Guard / specialist card (big: Guard / specialist card) | no | - | 12.50 | 0.00 | 0.00 | 45.5 | 32.5 | 36.0 |
| A4+H2 | Guard 60.3, Basic Cover 29.1, specialist card 10.6 | X 60.3 | Guard / Guard | Guard / specialist card (big: Guard / specialist card) | no | - | 13.00 | 0.00 | 0.00 | 47.5 | 33.5 | 34.0 |
| A3+H1 | Basic Cover 60.3, Guard 25.3, specialist card 14.4 | X 60.3 | Guard / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | yes | - | 3.11 | 0.00 | 0.00 | 38.5 | 42.0 | 37.0 |
| D3+H1 | Basic Cover (a Guard) 78.9, specialist card 21.1 | X 78.9 | Basic Cover (a Guard) / specialist card | Basic Cover (a Guard) / specialist card (big: Basic Cover (a Guard) / specialist card) | no | - | 5.50 | 0.00 | 0.00 | 44.0 | 35.0 | 39.0 |
| A3+H1+CW1 | Basic Cover 48.7, Guard 36.3, specialist card 15.0 | ok 48.7 | Guard / specialist card | Guard / specialist card (big: Basic Cover / specialist card) | yes | - | 3.90 | 0.00 | 0.00 | 39.0 | 38.0 | 37.0 |
| A3+H1+GC1 | Basic Cover 58.3, Guard 27.5, specialist card 14.2 | ok 58.3 | Guard / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | yes | - | 4.20 | 0.00 | 0.00 | 41.0 | 36.0 | 34.0 |
| A3+H1+GC2 | Basic Cover 43.7, Guard 42.6, specialist card 13.8 | ok 43.7 | Guard / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | yes | - | 6.32 | 0.00 | 0.00 | 37.0 | 38.0 | 36.0 |
| A3+H1+GC1+C | Basic Cover 80.3, specialist card 11.6, Guard 8.2 | X 80.3 | Guard / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | yes | - | 1.56 | 0.00 | 2.33 | 33.0 | 47.5 | 38.5 |
| A3+H1+GC1+CW1 | Basic Cover 45.9, Guard 39.3, specialist card 14.8 | ok 45.9 | Guard / specialist card | Guard / specialist card (big: Basic Cover / specialist card) | yes | - | 5.12 | 0.00 | 0.00 | 35.0 | 39.0 | 30.0 |
| A2+H1+GC1 | Basic Cover 58.6, Guard 27.2, specialist card 14.3 | ok 58.6 | Guard / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | yes | - | 4.09 | 0.00 | 0.00 | 41.0 | 35.0 | 34.0 |
| A2+H1+GC1+CW1 | Basic Cover 46.1, Guard 39.2, specialist card 14.7 | ok 46.1 | Guard / specialist card | Guard / specialist card (big: Basic Cover / specialist card) | yes | - | 5.01 | 0.00 | 0.00 | 35.0 | 40.0 | 31.0 |
| A3+H1+GC2+CALL | Basic Cover 38.4, Guard 33.6, specialist card 28.0 | ok 38.4 | Guard / specialist card | specialist card / specialist card (big: Basic Cover / specialist card) | yes | - | 2.50 | 0.00 | 5.04 | 48.0 | 50.0 | 40.5 |
| A3+H1+GC2+BOXA5 | Guard 46.6, Basic Cover 40.5, specialist card 12.8 | ok 46.6 | Guard / specialist card | Guard / specialist card (big: Basic Cover / specialist card) | yes | - | 6.84 | 0.00 | 0.00 | 42.0 | 33.0 | 36.0 |
| A3+H1+GC2+BOXP5 | Basic Cover 45.6, Guard 40.5, specialist card 14.0 | ok 45.6 | Guard / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | yes | - | 5.55 | 0.00 | 0.00 | 59.0 | 61.0 | 52.0 |


- "Least damage" is the specialist card in every arm. It is only played when held and fitting, often after a Read, so it is not a choice
  the defender has every turn. The bar's "different answers" uses the most chosen one.
- The zone Guard (AZ5): the attacker hit a zone the Guard did not cover in 17.8% of the turns a zone Guard was up. It is not a dead guess
  (not near 100%), but the pool was too big to keep finishes (12.7%).

Loops (Reads, round 3, finishes, per bout = both fighters):

| arm | Reads earned a bout | Reads spent a bout | round 3 reached | finishes | Guard set a bout | answers a bout |
|---|---:|---:|---:|---:|---:|---:|
| V14 | 6.63 | 3.90 | 67.9 | 56.3 | 0.00 | 10.96 |
| C | 6.40 | 3.36 | 71.0 | 55.8 | 0.00 | 10.92 |
| B1 | 7.50 | 4.58 | 76.0 | 49.2 | 0.00 | 11.67 |
| B2 | 8.11 | 5.07 | 80.2 | 43.6 | 0.00 | 12.27 |
| D2 | 8.33 | 5.32 | 81.9 | 37.5 | 7.82 | 9.30 |
| D3 | 9.52 | 6.42 | 91.4 | 22.2 | 9.55 | 10.74 |
| D4 | 10.10 | 7.05 | 93.1 | 16.8 | 10.40 | 11.45 |
| A2 | 8.64 | 5.67 | 83.3 | 35.8 | 8.02 | 13.73 |
| A3 | 9.91 | 6.82 | 93.0 | 20.6 | 10.24 | 15.38 |
| A4 | 10.47 | 7.43 | 95.6 | 12.0 | 11.29 | 16.26 |
| AZ5 | 9.79 | 6.61 | 93.5 | 12.7 | 9.86 | 14.55 |
| A3+H2 | 9.21 | 6.16 | 87.9 | 30.3 | 8.63 | 14.46 |
| A4+H2 | 9.49 | 6.35 | 89.6 | 26.4 | 8.97 | 14.87 |
| A3+H1 | 7.76 | 4.84 | 74.6 | 49.7 | 3.24 | 12.82 |
| D3+H1 | 7.39 | 4.36 | 72.0 | 55.4 | 7.20 | 9.13 |
| A3+H1+CW1 | 7.73 | 4.87 | 72.9 | 51.6 | 4.50 | 12.39 |
| A3+H1+GC1 | 7.80 | 4.87 | 75.1 | 48.6 | 3.53 | 12.86 |
| A3+H1+GC2 | 7.90 | 4.93 | 75.9 | 48.2 | 5.57 | 13.09 |
| A3+H1+GC1+C | 7.19 | 3.97 | 74.3 | 50.0 | 0.96 | 11.80 |
| A3+H1+GC1+CW1 | 7.81 | 4.90 | 74.1 | 50.7 | 4.90 | 12.47 |
| A2+H1+GC1 | 7.70 | 4.77 | 75.0 | 50.1 | 3.45 | 12.69 |
| A2+H1+GC1+CW1 | 7.72 | 4.83 | 73.4 | 51.7 | 4.83 | 12.31 |
| A3+H1+GC2+CALL | 7.10 | 4.03 | 67.4 | 60.1 | 1.69 | 5.04 |
| A3+H1+GC2+BOXA5 | 7.72 | 4.74 | 74.3 | 51.0 | 6.02 | 12.91 |
| A3+H1+GC2+BOXP5 | 7.05 | 4.29 | 65.2 | 57.9 | 4.78 | 11.80 |


Every screened plan table and the release gates side by side for each arm: `docs/guardpool1/screening.md`.

## The best arm v v14, side by side (full instrument: pairs 16 x n=500, seven skill rows x n=50, the policies x n=50, the whole grid of 98 plans x n=100, the picked plans re-run on fresh seeds x n=400)

| gate | V14F | FINAL15 |
|---|---|---|
| Round 3 reached 60-80% | PASS 67.4 | PASS 74.3 |
| KO+TKO+SUB 45-60% | PASS 57.2 | PASS 50.9 |
| Decision 38-52% | PASS 42.6 | PASS 49.0 |
| Draws <= 2% | PASS 0.2 | PASS 0.1 |
| First-activator decisive share <= 53% | FAIL 53.8 | FAIL 53.2 |
| Striker-first v grappler-first 47-53% | PASS strikers 52.0 | PASS strikers 48.7 |
| No pairing side > 60% | PASS Wrestler v BJJ 56.1 | PASS Kickboxer v Boxer 55.2 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer BODY/COVER/rec4 43.3; Kickboxer BODY/GUARD/rec4/READ 34.8; Wrestler TD/GUARD/rec4 35.6; BJJ TD/COVER/rec4 22.8 | PASS Boxer BODY/GUARD/rec4/READ 38.5; Kickboxer BODY/COVER/rec4/READ 31.6; Wrestler TD/COVER/rec4 35.4; BJJ SUB/GUARD/rec4 28.4 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 60.1 (premium 10.1) | PASS 64.8 (premium 14.8) |
| LOOKAHEAD v GREEDY >= 65% | PASS 76.6 | PASS 76.8 |
| Each fighter 45-55% | PASS Boxer 50.1, Kickboxer 51.8, Wrestler 52.0, BJJ 46.0 | PASS Boxer 46.9, Kickboxer 51.8, Wrestler 51.9, BJJ 49.4 |
| No fighter beats all three | FAIL Kickboxer | FAIL Wrestler |
| Finish rate 25-60% | PASS 57.2 | PASS 50.9 |
| Most finishes in rounds 2-3 | PASS 86.1% of finishes | PASS 91.0% of finishes |
| First activator 47-53% (score) | FAIL 53.7 | FAIL 53.2 |
| oracle v NOREAD >= 65 | PASS 68.9 | PASS 70.8 |
| Read premium >= 8 | PASS 10.1 | PASS 14.8 |
| release gates passed | 9/10 | 9/10 |
| READCARD1 bar passed | 7/7 | 7/7 |

| arm | answer mix (share of answers) | max kind <= 60 | many-hits turn: most chosen / least damage | one-shot turn (one strike; dmg 5+) : most chosen / least damage | answers differ | zone guessed wrong | Guard soaked a bout | passive soaked | breath on answers | always Guard (best deck) | always Basic Cover | always Read first |
|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| V14F | Basic Cover 84.8, specialist card 15.2 | X 84.8 | Basic Cover / specialist card | Basic Cover / specialist card (big: Basic Cover / specialist card) | no | - | 0.00 | 0.00 | 0.00 | 37.0 | 43.3 | 39.1 |
| FINAL15 | Guard 46.9, Basic Cover 40.3, specialist card 12.8 | ok 46.9 | Guard / specialist card | Guard / specialist card (big: Basic Cover / specialist card) | yes | - | 6.87 | 0.00 | 0.00 | 38.5 | 35.4 | 31.8 |

| arm | Reads earned a bout | Reads spent a bout | round 3 reached | finishes | Guard set a bout | answers a bout |
|---|---:|---:|---:|---:|---:|---:|
| V14F | 6.61 | 3.87 | 67.4 | 57.2 | 0.00 | 10.89 |
| FINAL15 | 7.66 | 4.68 | 74.3 | 50.9 | 6.05 | 12.91 |

Fighters (row v column):

- V14F: Boxer [v Kickboxer 49.9, v Wrestler 45.7, v BJJ 54.9]; Kickboxer [v Boxer 50.1, v Wrestler 52.4, v BJJ 54.9]; Wrestler [v Boxer 54.3, v Kickboxer 47.6, v BJJ 56.1]; BJJ [v Boxer 45.1, v Kickboxer 45.1, v Wrestler 43.9]
- FINAL15: Boxer [v Kickboxer 44.8, v Wrestler 46.4, v BJJ 46.3]; Kickboxer [v Boxer 55.2, v Wrestler 49.8, v BJJ 52.3]; Wrestler [v Boxer 53.6, v Kickboxer 50.2, v BJJ 53.9]; BJJ [v Boxer 53.7, v Kickboxer 47.6, v Wrestler 46.1]

### Many hits v one big shot on the final (what the defender did, and what each answer cost him in that turn)

| turn type | answer | turns | damage taken a turn | hit back a turn |
|---|---|---:|---:|---:|
| many hits (2+ strikes) | Guard | 7747 | 3.32 | 0.00 |
| many hits (2+ strikes) | specialist card | 1622 | 2.45 | 2.99 |
| many hits (2+ strikes) | Basic Cover | 58 | 4.17 | 0.00 |
| one strike (dmg 2-4) | Guard | 24305 | 1.14 | 0.00 |
| one strike (dmg 2-4) | Basic Cover | 19951 | 0.81 | 0.00 |
| one strike (dmg 2-4) | specialist card | 9589 | 0.08 | 2.63 |
| one strike (dmg 2-4) | no answer | 978 | 2.05 | 0.00 |
| one big shot (dmg 5+) | Basic Cover | 8200 | 2.38 | 0.00 |
| one big shot (dmg 5+) | Guard | 442 | 3.48 | 0.00 |
| one big shot (dmg 5+) | specialist card | 301 | 0.08 | 2.88 |
| one big shot (dmg 5+) | no answer | 9 | 5.56 | 0.00 |

On v14 the same turns are all Basic Cover (many hits: 8,883 Basic Cover, 3,302 specialist; one big shot: 6,672 Basic Cover):
`docs/guardpool1/tables.md`.

### The policies (the final)

| policy | score v LOOKAHEAD | Reads earned | Reads spent | answers a bout | Basic Cover | Guard or specialist |
|---|---:|---:|---:|---:|---:|---:|
| HEAD/NEVER/rec4 | 10.7 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| GREEDY | 22.4 | 0.00 | 0.00 | 7.33 | 2.78 | 4.55 |
| REACTIVE | 29.9 | 0.00 | 0.00 | 6.52 | 2.42 | 4.10 |
| LOOKAHEAD | 49.8 | 3.85 | 2.34 | 6.47 | 2.66 | 3.81 |
| FARM/FIRST/READ | 4.6 | 8.04 | 7.61 | 8.02 | 6.95 | 1.07 |
| PASSIVE/FIRST/rec4/READ | 1.3 | 0.00 | 1.00 | 8.69 | 6.43 | 2.25 |
| BODY/GUARD/rec4/READ | 22.1 | 0.00 | 1.00 | 7.67 | 0.00 | 7.67 |
| MAX/COVER/rec4 | 18.6 | 0.00 | 0.00 | 7.22 | 7.22 | 0.00 |

The grid on the final (98 plans, the always-Guard and always-Basic-Cover plans included): the best fixed plan is BODY/GUARD/rec4/READ
39.0. The best "always Basic Cover" is 38.0, the best "always Read the first attack" 33.0, the best "never answer" 18.0. On fresh seeds
(n=400) the best is 38.5, 10 points or more under the thinking bot with the same deck. Skill rows, the full grid and the picked plans for
both: `docs/guardpool1/tables.md`.

## Feedback loops

- **The Guard soaks -> fewer finishes -> longer bouts -> more Study Him -> more Reads -> more sure stops.** The loop shows, and it stays
  under the caps. On the final, Reads earned a bout go from 6.61 to 7.66 and spent from 3.87 to 4.68. Round 3 is reached 74.3% (v14 67.4).
  Finishes fall from 57.2 to 50.9, still inside 45-60. readsMax 3 and Study Him's turn point are unchanged. In every arm whose pool soaks
  whole hits, finishes fell to 12-38% and round 3 rose to 82-96%. Those arms crossed the stop line and are out.
- **A pool on one zone -> he switches zones -> a guessing loop.** He hit a zone the Guard did not cover in 17.8% of the zone-Guard turns
  (AZ5). The zone choice is not dead, but the zone pools failed on finishes. The final has no zone Guard.
- **One-rep trials first.** Before any counted row I read one bout per variant with the full event log: A4, AZ5, B2, C, D2, A3+H1+GC1, and the final.
  The final's is `docs/guardpool1/trial_FINAL15.txt`. A Guard set on a jab drains 3 -> 2 -> 1 -> 0 over a jab, a cross and a cross (each
  lands 1 lighter). A roundhouse is met with Basic Cover. A specialist after a Read still blocks and hits back.

## Numbers the designer froze that I changed

- **The Guard's size and rule.** The designers drew a pool of 4 (Arena), 2 passive (Fable), a breath price (Ziva) and a pool on a target
  (Ludo). Every pool that soaks whole hits failed (table above). Kept: a pool of 3 on the whole body, plus two rules of my own: at most 1
  point off any one hit, and a takedown into a Guard is 2 harder.
- **The Boxer's Accuracy 4 -> 5** (fighter stats, section 11). Without it he wins 39-43 with any capped Guard. MMACORE4 made the same kind
  of change (the BJJ's Power 2 -> 3).
- Unchanged: Basic Cover and every specialist card, the Read stake (sure stop + 3), Study Him, readsMax, breath, momentum, the judges,
  every deck.

## Check and regression

- `node proto/mmaduel/engine/check_guard.mjs` -> GUARDPOOL1 CHECK: 14/14 (`docs/guardpool1/check_guard.txt`). It covers each variant's rule on
  hand-built states: a 4-pool soaks 2 + 2 then lets 3 through, the per-hit cap (2, 2, 5 -> 1, 1, 4), a takedown into a Guard, a zone
  Guard, B soaks only unanswered hits, C charges breath and hides an answer he cannot pay, D sets a pool with no contest. It also covers
  the pool lost at turn end, the log fields in a real bout, every v15g key off in v12 / v13 / v14, the v14 trial line for line, v14 through
  the v15g loader identical to loadV14 (16 bouts), and rules_v15g.json loading and regenerating its content.
- `check_v12.mjs` 33/33. `check_web.mjs` 4357/4357 (the base commit 583676164 gives the same 4357/4357, so the count is unchanged).
- `check_v13.mjs` 16/17 and `check_v14.mjs` 12/13 **because two row files were deleted from E:/FightCamp/wt_tmp during the day, not by this
  task**. MMACORE4's `top_FINAL.jsonl` (L12) and READCARD1's `top_FINAL14.jsonl` (K9) were there at 13:39, when both checks passed 17/17 and
  13/13 before any GUARDPOOL1 run. Both tests read rows only. K9 passes on this task's V14F plan rows (the v14 engine, the same seeds and
  plans): `MMA_ROWS=E:/FightCamp/wt_tmp/GUARDPOOL1/k9 node check_v14.mjs` -> 13/13. L12 needs MMACORE4's v13 final plan run again
  (`v13/run13.mjs top --final`); I did not re-run it. Everything else in check_v13 passes, including the v12 trial line for line.
  `docs/guardpool1/regress_check.txt`.
- **After merging origin/main (SIGNATURE1 landed, a03fcc163) into this branch:** the two files collided only on their import lines (both kept).
  On the merged tree: check_guard 14/14, check_signature 12/12, check_v12 33/33, check_v13 17/17 (main's L12 no longer needs the deleted
  file), check_v14 13/13 (k9 rows), check_web 4357/4357.

## Files

- `proto/mmaduel/engine/v12/` (flag-gated, off by default, each hook one line calling v15g): `resolve.mjs` (afterReact: breath + GUARD_SET,
  a Guard is no contest; soak in strike; ctrlSoak in control; filterOpts in reactOptions), `turn.mjs` (turnStart in startActivation),
  `bots.mjs` (botCost in cost, a Guard priced only by pickGuard, pickGuard in react, blindGuard in the tell defender, `harm` exported).
- `proto/mmaduel/engine/v15g/`: `guard.mjs` (every Guard rule and the bots' price of a Guard), `content15.mjs` (the Guard cards, fighter
  patches, loadV15g), `arms15.mjs`, `run15.mjs` (runner, READCARD1's seeds), `plans15.mjs` (always-Guard / always-Basic-Cover plans),
  `stats15.mjs` (answer mix, pools, zone guess, turn types), `tables15.mjs`, `write_rules15.mjs`, `pick_top15.mjs`, `screen15.sh`, `final15.sh`.
- `proto/mmaduel/engine/rules_v15g.json`, `content_v15g.json`, `check_guard.mjs`.
- `docs/guardpool1/`: `tables.md` (the full instrument, v14 v the final), `screening.md` (every arm), `trial_FINAL15.txt`, `check_guard.txt`,
  `regress_check.txt`.
- Run: `node v15g/run15.mjs pairs|premium|top|grid|policies|trial --arm A+B | --final`, then `node v15g/tables15.mjs A,B` or `--final`
  (from proto/mmaduel/engine, MMA_ROWS=E:/FightCamp/wt_tmp/GUARDPOOL1).

## Notes from the run

- Decided without asking: the arm values, the two rules of my own (the per-hit cap, the Guard against takedowns), and the Boxer's Accuracy.
  "Always Guard" in an arm with no Guard card falls back to Basic Cover. A Guard on a feint is still bitten (+1 momentum to him), and its
  pool stands for the rest of his turn. The thinking bot prices a Guard over all the attacks still to come in the turn, from its belief of
  each hidden card. The blind defender (inside its simulations, GREEDY) puts up a Guard when two or more attacks are still to come.
- The bot never answers a lone hit with a Guard when Basic Cover is better, and it never sees a hidden zone. A sharper bot would choose
  better, not worse, so the bar is measured on the conservative side.
- PC: the watchdog ran before every batch (89 readings: 63 GREEN, 26 AMBER, never RED; CPU 46-54 C). Every AMBER was E: free space under
  20 GB (18.2-19.7 GB). **The node cap was broken twice.** Once at 13:41, for about a minute: check_guard (and its child process) ran beside
  the two screening lanes, 4 of my node processes. Once briefly when a lane's queued next step started as I launched another. The first
  screening launch failed at once (a variable clash in the driver). The lanes were relaunched, and twice cut by PID to drop arms (A5, AZ6, a
  duplicate A4+H1 plan run, A2+H1+GC1+BOXP5) or to move the v14 plan re-run to the free lane. Other workers (SIGNATURE1, DECKPICK1)
  ran 2-4 node processes of their own beside mine all day.
- The rows take 1.4 GB on E: (E:/FightCamp/wt_tmp/GUARDPOOL1, outside the repo; safe to delete once read; E: is AMBER on free space).

GUARDPOOL1 DONE
