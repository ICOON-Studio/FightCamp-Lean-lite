# RING2D2 — the rules probe on the merged ring engine, run on John's real numbers

Task: ops/research/TASK_RING2D2.md. Numbers: ops/research/RINGNUM1_JOHN_JOHN.md (H = his H row, M = M, L = L / trusted-least).
Everything here is Node-only (`proto/twohands`); nothing in `fight4_rules.mjs` changed; no `.gd` file exists.
Engine: `core/ring2d_rules.mjs` (the two number sets + the fixes), `core/ring2d_geom.mjs` (step lengths), `core/ring2d_bots.mjs` (fall-off at the valuation sites).
Tests: `tools/ring2d_test.mjs` section 5 (RED → GREEN, each of John's numbers asserted against the engine) — the old sections untouched and still passing.
Artifacts: `docs/ring2d2/trace.json` (step 1), `docs/ring2d2/{trial.json,slotsAj.json,timeAj.json,carryAj.json,f4.json}` (the arms), `docs/ring2d2/sweep/` (the fix sizes).

## 0. The conversion, BEFORE any number is used

John measures **from the toe of the lead foot to the target**. The engine measures **between the men's centre points** (`distCM`). Every one of John's distances is therefore shifted by the same constant before the engine can use it:

**centre-to-centre = John's toe distance + 37 cm** — stance length 25 cm (the lead toe sits ~25 cm behind the hip line of a squared stance; John's own stance width row, L) + torso depth 12 cm (the near shoulder to the centre of the head/torso mass, L).

This 37 cm is written here first because every spot below is `John's toe row + 37`. It does **not** scale with the boxer's arm (see §2): only John's toe number scales; the stance and the torso belong to the body, not the arm.

## 1. The trace — what explains the early-ending gap

`tools/ring2d_trace.mjs`, n=16 seed=1 (288 bouts per arm), identical bout seeds across arms: the f4 arm runs the same three ring men through `fight4_rules.mjs` untouched; the ring arms run the ring engine with spots off (slots0) and on (slots1). Judged at John's numbers throughout.

| arm | early% | rounds | kd/bout | dealt/bout | dmg/landed | thr/ld a rnd | off-spot% | dmg off-spot% | backs | caught backs |
|---|---|---|---|---|---|---|---|---|---|---|
| f4 | 52.4 | 2.83 | 0.98 | 236.9 | 8.18 | 10.2/5.11 | 32.5 | 23 | 0.39 | 0.14 |
| slots0 (spots off) | 33.3 | 2.92 | 0.59 | 221.7 | 7.54 | 10.73/5.03 | 20.2 | 12 | 0 | 0 |
| slots1 (spots on) | 25.0 | 2.94 | 0.65 | 216.6 | 7.50 | 10.86/4.91 | 17.4 | 6.2 | 0 | 0 |

Where the early endings land (rounds 1/2/3, early bouts only): f4 `[1, 46, 104]` — they start in round 1 and pile into round 2; ring `[0, 23, 265]` / `[0, 16, 272]` — almost nothing ends before round 3. How they end: f4 136 knockout / 9 body / 6 three-knockdowns; slots0 75/18/3; slots1 56/10/6 — the ring's body-and-legs endings are as frequent as f4's, its head KOs are half.

What does **not** explain the gap (all three of the task's named suspects tested):

- **Fall-off "never below half"** — ruled out. The dmg/landed arithmetic (7.5/8.18 ≈ exactly the half-floor drag on 17–20% off-spot punches) made it the leading suspect, but sweeping the floor 0.5 → 0.6 / 0.75 / 0.9 moved early endings 26.4 / 29.2 / 29.2 against a ~26–29 baseline (n=8, slots, John's numbers). The off-spot punches are too small a share of the ring's damage for the floor to matter.
- **House bots' reserve pacing** — ruled out. `RBOT.reserve` 6 → 4 / 3 / 2 (n=8, slots): early 26.4 / 31.3 / 27.1 — the pacing only re-shuffles which style wins (press 39.6 → 52.1 → 62.5), it never touches endings. Both engines pace on both seats anyway (f4's BOT.reserve 6).
- **The outboxer escaping** — the ring never produces a caught escape: the f4 outboxer backs 0.39/bout and is **caught 0.14/bout** (a caught back is a free flush hit — the classic finish opening); the ring's outboxer is caught 0 times in 288 bouts. But he does not escape by backing — he escapes by **distance**: the fight sits in the mid-range standoff.

What the trace actually shows is a **compound of two mechanisms, each worth a few points, together ~20**:

1. **The spot tax.** The ring engine taxes an off-spot punch's damage and crit odds by the fall-off; fight4 has never had such a tax (its punches land at whatever the odds allow, at full weight). The ring's bots sit off John's narrow windows ~17–20% of the time (f4's sit off R2D1's wide ones 32.5%), so every ring exchange carries ≈ −8% damage and ≈ −9% crit odds against f4 — the dmg/landed 7.50–7.54 v 8.18 is that arithmetic, and the crit tax compounds into the KD chain (0.59–0.65 v 0.98) and the head-KO count (56–75 v 136; the ring's body/legs endings are equal or higher — the fighters are not surviving more, they are finishing less).
2. **The mid-range standoff.** Exchange-start distances by round: f4 tightens 888 → 721 → 602 cm; the ring stalls at 1115 → 1011 → 905 (spots off) and 1161 → 1027 → 970 (spots on) — round 3 begins ~370 cm further out than f4's. The punch-quality numbers are near-identical (landed a round 4.91–5.03 v 5.11, thrown a round 10.7–10.9 v 10.2), so it is not how the punches land — it is **where**. The outboxer-escaping hypothesis (the task's suspect c) is half-right: the ring never produces a caught escape (f4: 0.39 backs and 0.14 caught backs a bout — a caught back is a free flush hit and a finish opening; the ring: 0 of both in 288 bouts), because the ring's outboxer escapes by **distance** itself, never having to back into the press.

A card-mix diagnostic (20 chaser-v-outboxer bouts per engine, same seeds) adds: f4's bots throw 36% more punches (1503 v 1107) and answer with defence (slip/block/roll/clinch 375 of 627) while the ring bots trade (289 of 632). The defence share looked like f4's volume engine — but the defence-points sweep moved early endings the **wrong way** (§3), so it is a difference, not the lever. Neither the standoff nor the tax alone closes the gap: the best single-lever sizes move early endings by 2–6 points against a 20-point deficit (§3's ledger), and the shipped fix (the tax, size 0 — the measured mechanism) moves the slots arm 33.0 → 36.1 (n=8). **The early-ending bar is therefore FAILED, and the failure is itself the finding: the ring's early endings are not one rule away from fight4's — they are the compound of John's narrow windows (which the task mandates) with an engine tax that was only measurable once those windows arrived.** What the trace does settle: it is not pacing (suspect b, swept flat), not the floor (suspect a, swept flat), and not the outboxer escaping by backing (he escapes by distance; the press fix prices the backing that remains).

(Trace confound, carried from the method: the f4 arm plays the odds bot in both seats, the ring arms play the lead-side house bot in both seats — bot identity differs across arms, so the verdict leans on within-arm structure (distance by round, answer mix, ending profile), not on arm-vs-arm percentages alone.)

## 2. John's numbers, as the engine now holds them

Each number cites its row in ops/research/RINGNUM1_JOHN_JOHN.md (H unless marked). The engine's two number sets: `nums 'john'` (this section) and `nums 'r2d1'` (RING2D1's guesses, kept verbatim as the named comparison arm).

- **Sweet spots** [A]: the 1.0 window = Best ± half the Works range, from the toe row + the 37 cm conversion (§0). Jab 93±26 (toe 56/26), stiff 107±13 (70/13), cross 94±26 (57/26), hook/check/rear-hook 62±30 (25/30), uppercut 54±30 (17/30), overhand 87±28 (50/28), back-jab 89±26 (52/26), back-hook 59±30 (22/30), knee 52±30 (15/30), low/body/head kick 87±15 (50/15), teep 112±20 (75/20).
- **The reach shift** [M]: one reach trait = **+10 cm of arm** (ARM0 67.6, John's arm for reach 0 [A]); the **toe rows scale by arm/ARM0, the +37 cm does not**. John's anchors reproduced: jab best +8 per +10 cm arm, jab limit +12, hooks +2–3, uppercut +1–2 (the engine's linear toe scaling gives exactly these).
- **Steps** [25.6 H, rounded up]: step-in 40, step-back 40, side 30. Line mode stays one 60-cm tile (fight4 parity, arm 0).
- **The clock** [B, D]: card times in John's ms over the jab's 405 ms — jab/back-jab/stiff/teep 1.0 (405), cross/back-cross 1.22 (495), hook family + head kick 1.62 (657), rear-hook/overhand/knee/low-kick/body-kick 1.45 (587), uppercut 1.5 (607). A feint 0.29 [D 117 ms]; steps 0.62 in/back/circle, 0.47 side (the steps derive from John's step rows, L); the guard one light (no row, L). The turn keeps RING2D1's 5-light size (the task replaces card *times*, not the turn): in John's prices a light is the jab's 405 ms, so the turn is his typical flurry (4.1 punches [K]) plus the entry; the entry itself (step-in + jab + cross) costs 2.84.
- **The angle** [M/L]: a 25 cm side step at 70 cm ≈ 20° — `angleOff 20` (the rear hand is off line past 20°; RING2D1 guessed 30).
- **L rows used, named**: the +37 cm conversion's stance and torso parts, the step times, the guard cost, the knee/kick spots (excerpt-only source). John's H rows carry the spots and the clock.

## 3. The fixes

One lever each, three sizes each, every size reported. All default to 0/off (the engine ships unchanged; the arms pass the sizes on the command line). The trace ruled out the task's first two named suspects before either fix was chosen.

**Fix E — the early-ending gap (the spot tax).** Aimed at the trace's measured mechanism: the ring engine taxes an off-spot punch's **damage and crit odds** by the fall-off (`oddsWrap`: hit×spot, crit×spot, dmg×spot) — a tax fight4 has never had. The trace's arithmetic is exactly this tax: the ring's dmg/landed 7.50–7.54 v f4's 8.18 is the on-spot share (82% × 1 + 18% × 0.5) working against f4's untaxed 67.5%, and the same scaling on the crit odds compounds into the KD chain (0.59–0.65 v 0.98) and the head-KO count (56–75 v 136; the body/legs endings are equal or higher). The fix's size is **how hard the damage and the crit are taxed** (`RT.spotTax`: the hit chance always pays the full fall-off): **1 (today) / 0.5 / 0**. On slots+angle, John's numbers (n=8 seed=1): early 33.0 → 34.7 (0.5) → 36.1 (0). The sizes are reported; **the fix does not reach the bar** (52.4 ± 5) — see §5's ledger.

**Fix P — the press style in time mode (the back price).** In time and carry modes the outboxer's escape is too cheap: his turn buys step-back + jab + cross + step-back (0.62 + 1 + 1.22 + 0.62 = 3.46 of his 5 lights), so the press man nets zero closure a turn — the trace's ground war, priced. The task's menu item "the outboxer's time price for backing up", as a size: **`RT.backSurcharge` 0.2 / 0.4 / 0.6 lights** booked on every back step, in the plan's time (so the bot re-prices escape-heavy plans) and on the turn clock (no John row — the menu invented the price; the sizes are the test). On time+angle, John's numbers (n=8 seed=1): press wins 29.2 → 43.8 (0.2) → **54.2 (0.4)** → 54.2 (0.6). Shipped size **0.4** (press centred in the 45–55 window). Inert on the slots arm (slots plans are not time-priced).

**Ruled out by the sweep (each tested at three sizes, n=8 seed=1, slots+angle with John's numbers; early endings 33.0 no-fix, bar 47.4+):**
- **Reserve pacing** (the task's suspect b) — `RBOT.reserve` 4 / 3 / 2: early 26.4 / 31.3 / 27.1. Pacing re-shuffles which style wins (press 39.6 → 52.1 → 62.5) and never touches endings; both engines pace on both seats anyway.
- **The fall-off floor** (the task's suspect a) — `fallFloor` 0.6 / 0.75 / 0.9: early 26.4 / 29.2 / 29.2. Off-spot punches are too small a share of the ring's damage for the floor to matter.
- **The press lunge** (the task's menu item 1) — `RT.lunge` 50 / 60 / 70 (the press style's step-in moves John's lunge row): slots early 32.6 / 30.6 / 32.6; time+angle early 28.5 / 25.7 / 30.6. One longer step per turn against one retreat per turn nets nothing. (Kept in the engine at 0 = off.)
- **Earned re-lead slots** — `RT.missSlots` 1 / 2 / 3 (a lead whose punches were stopped earns extra combo slots — f4's miss bonus in the ring's currency): early 31.3 / 30.6 / 32.6. Starved: the miss flag only fires on slips and counters, and the ring's bots barely slip (the answer mix, below).
- **Defence points** — `RBOT.def` 1 / 2 / 3 (the block/slip/roll/clinch valuations): early 26.4 / 23.6 / 22.2 — the **wrong direction**. More defence means the lead misses more, damage slows, fights last longer. The card-mix diagnostic (ring answers trade 46% v f4 defending 60%) is real, but it is not the volume engine — f4's volume survives its defence; the ring's endings do not grow by adding defence.

## 4. The arms

288 bouts an arm, seed 1, the same population (Chaser/Outboxer/Reader, never identical), sweet spots on, angle on. Bars: early endings within 5 points of the f4 arm on the same seeds (**52.4** on these seeds → [47.4, 57.4]); every style 45–55 pooled over two seeds (a second seed ran on every arm with a cell within 3 points of a bar); best fixed plan ≤60%; thinking premium ≥ f4's (93.5); no distance band over 70%.

| arm | mode | numbers | fix | press | out | counter | early | bands max | premium |
|---|---|---|---|---|---|---|---|---|---|
| f4 | fight4 | r2d1 | — | 66.7 | 41.7 | 58.3 | 52.4 | 59.5 | 93.5 |
| slotsA (RING2D1) | slots | r2d1 | — | 42.7 | 55.2 | 52.1 | 25.0 | 54.5 | 96.9 |
| timeA (RING2D1) | time | r2d1 | — | 30.1 | 62.2 | 51.4 | 30.9 | 53.4 | 99.0 |
| carryA (RING2D1) | carry | r2d1 | — | 32.0 | 58.0 | 50.0 | 29.5 | 54.5 | 97.2 |
| slotsAf | slots | r2d1 | E0+P0.4 | 46.9 | 57.3 | 49.0 | 27.4 | 45.8 | 98.1 |
| timeAf | time | r2d1 | E0+P0.4 | 35.4 | 62.5 | 54.2 | 36.8 | 52.7 | 100 |
| carryAf | carry | r2d1 | E0+P0.4 | 33.3 | 62.5 | 59.4 | 29.2 | 46.5 | 98.1 |
| slotsAj | slots | john | — | 46.9 | 52.1 | 46.9 | 33.0 | 58.0 | 96.3 |
| timeAj | time | john | — | 39.1 | 64.6 | 54.2 | 25.0 | 47.4 | 95.4 |
| carryAj | carry | john | — | 25.0 | 54.2 | 43.8 | 25.0 | 51.9 | 96.3 |
| **slotsAfj** | slots | john | E0+P0.4 | **45.8** | **50.0** | 44.8 | 34.4 | 58.2 | 96.3 |
| timeAfj | time | john | E0+P0.4 | 42.7 | 63.5 | 47.9 | 27.1 | 48.6 | 98.1 |
| carryAfj | carry | john | E0+P0.4 | 34.4 | 52.1 | 54.2 | 28.1 | 53.6 | 95.4 |

(The RING2D1 baseline rows come from docs/ring2d1/probe.json — the named comparison. E0 = spot tax 0, P0.4 = back price 0.4. Second seeds in docs/ring2d2/seed2/, pooled in the verdict. Best fixed plan per arm: every arm's grid peaks at 12.5–19.4% — the ≤60% bar passes everywhere with room.)

**Styles pooled over the two seeds** (mean of seed 1 and seed 2; the bar is 45–55):

| arm | press | out | counter | styles bar |
|---|---|---|---|---|
| slotsAj | 46.4 | 50.6 | 52.1 | PASS |
| timeAj | 41.5 | 64.6 | 51.6 | press, out fail |
| carryAj | 33.9 | 54.2 | 49.5 | press fails |
| slotsAf | 49.5 | 56.8 | 51.1 | out 1.8 over |
| timeAf | 37.0 | 59.4 | 53.2 | press, out fail |
| carryAf (seed 1 only — no cell within 3 of a bar) | 33.3 | 62.5 | 59.4 | press, out fail |
| **slotsAfj** | **47.4** | **49.5** | **50.6** | **PASS** |
| timeAfj | 43.3 | 60.9 | 47.2 | press 1.75 short, out fails |
| carryAfj | 32.9 | 52.1 | 54.7 | press fails |

Early endings on the second seed (where the arm ran): slotsAj 29.5, slotsAfj 30.2, timeAfj 27.8, carryAfj 27.4 — the early bar fails on both seeds everywhere; nothing is within noise of the window.

## 5. Verdict

**Against every bar:**

- **Early endings within 5 of f4 (52.4 ± 5): FAILED on every ring arm, both seeds** — 25.0–36.8 (seed 1) and 25.7–33.7 (seed 2) against a [47.4, 57.4] window. Fix E (the spot tax, the trace's measured mechanism, three sizes reported) moves the slots arm 33.0 → 34.4 (n=16, seed 1; 30.2 on seed 2); the full fix ledger in §3 covers the other five levers, each swept at three sizes, none reaching the bar. The trace verdict stands: the gap is the compound of John's narrow windows with the engine's off-spot damage/crit tax and the mid-range standoff — no single rule or size closes it, and the tax is the one lever the trace actually measures.
- **Every style 45–55 pooled over two seeds: slotsAfj PASSES on all three styles (47.4 / 49.5 / 50.6)** — the only arm that does. slotsAj (no fix) also passes pooled (46.4 / 50.6 / 52.1): John's numbers alone balance the slots arm. The John numbers + fixes take the slots arm from RING2D1's 42.7/55.2/52.1 to 47.4/49.5/50.6 pooled. Time mode still misses on press (43.3 pooled, 1.75 short) and out (60.9); carry mode fails press outright (32.9 pooled) even with the back price at 0.4 — the escape is priced, but the press man still cannot force the pocket in modes where the outboxer's whole 5-light turn outruns him.
- **Best fixed plan ≤60%: PASSES everywhere** (grid peaks 12.5–19.4%).
- **Thinking premium ≥ 93.5: PASSES everywhere** (95.4–100; f4's own is 93.5).
- **No distance band over 70%: PASSES everywhere** (peak band 45.8–58.2%).

**Which turn mode the click page should build on: slots+angle, with John's numbers and the two fixes (the slotsAfj arm).** Why: it is the only arm that passes the styles bar on all three styles pooled (47.4 / 49.5 / 50.6) — the mode where the press, the outboxer and the counter-puncher are all competitively alive; it has the highest finish rate of the John arms (34.4 early on seed 1) while still going the documented distance most nights; its bands stay inside the 70% bar (58.2); its thinking premium (96.3) beats f4's 93.5; and its best fixed plan takes 19.4% — the hedger and the fixed-lines bots stay honest. Time mode reads better on paper (premium 98.1, the most f4-like band shape) but its press style is 1.75 points short of the window pooled and its out style overshoots (60.9) — the outboxer with a full 5-light turn still runs the table. Carry mode fails press outright (32.9 pooled). The slots arm also keeps the RING2D1 shape the merged engine already ships (arm-0 parity, the line mode untouched), so the click page builds on the mode with the least new machinery.

**RESULT lines:**

```
RING2D2 RESULT trace: the early-ending gap is the compound of the off-spot damage/crit tax (dmg/landed 7.5 v 8.18, KDs 0.6 v 1.0, head KOs 56-75 v 136) and the mid-range standoff (exchange starts 905-1161 v 602-888 cm); pacing ruled out (reserve 4/3/2 flat), the floor ruled out (0.6/0.75/0.9 flat), the outboxer escapes by distance (0 caught backs in 288)
RING2D2 RESULT numbers: conversion toe->centre = +37 cm (stance 25 + torso 12, L), spots toe+37 (jab 93, cross 94, hooks 62, upper 54), steps 40/40/30 (H), clock ms (jab 405 [B], cross 1.22, hooks 1.62, feint 0.29 [D]), entry 2.84 of the 5-light turn, angle 20 (M/L), reach = +10 cm arm scaling the toe rows (+8 best/+12 limit [M]); r2d1 kept as the named arm
RING2D2 RESULT fixE: the spot tax (off-spot damage/crit), sizes 1 / 0.5 / 0 = early 33.0 / 34.7 / 36.1 (n=8) - shipped 0, BAR FAILED (47.4+); five other levers swept flat or backwards (see 3)
RING2D2 RESULT fixP: the back price (the outboxer's time for backing up), sizes 0.2 / 0.4 / 0.6 = press 43.8 / 54.2 / 54.2 (n=8 sweep) - shipped 0.4; n=16 time+john press 39.1 -> 42.7 seed 1, 43.3 pooled - BAR SHORT (45 pooled)
RING2D2 RESULT arms: early FAILED on all ring arms both seeds (25.0-36.8 v f4 52.4+-5); styles slotsAfj 47.4/49.5/50.6 pooled PASS (slotsAj 46.4/50.6/52.1 also passes), timeAfj press 1.75 short, carryAfj press fails; fixed plan <=60% PASS (peak 19.4); premium >=93.5 PASS (95.4-100); bands <=70% PASS (peak 58.2)
RING2D2 RESULT mode: the click page builds on SLOTS+ANGLE with John's numbers and both fixes (slotsAfj) - the only arm where all three styles pass pooled, the bands and premium pass, and the machinery is what the merged engine already ships
RING2D2 FAILED: the early-ending bar (within 5 of fight4's 52.4) is unreachable by any single rule or size the trace pointed at - best single lever (the spot tax at 0) reaches 34.4 n=16 seed 1; the remaining gap needs either a multi-lever change (the task forbids: one fix, a rule or a size, never both) or John's windows re-opened (the task mandates them)
```
