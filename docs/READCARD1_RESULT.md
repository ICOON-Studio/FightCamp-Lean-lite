# READCARD1 result: Reads earned by play (the Read card), the dominated-card audit, slots 3 v 4 (S606)

Worker: READCARD1 console worker, branch `readcard1` (worktree E:/FightCamp/wt/readcard1), 7 Dec 2026. Engine: v13 (rules_v13.json +
content_v13.json, the four fighters, MMACORE4's bots and seeds) plus flag-gated branches in `proto/mmaduel/engine/v12/` that are off by
default, and the new `proto/mmaduel/engine/v14/`. v13 did not move by one log line: `v13/run13.mjs trial --final` (three pairs, 570
lines) matches `docs/mmacore4/trial_FINAL.txt`, and the v13 control re-run here gives MMACORE4's LOOKAHEAD rows exactly (policies:
LOOKAHEAD 49.7, 1.48 Reads a bout; pairs: Boxer 47.8 / Kickboxer 53.4 / Wrestler 53.4 / BJJ 45.5).

RESULT: check_v14.mjs -> READCARD1 CHECK: 13/13
RESULT: final release gates -> 9/10
RESULT: Read premium -> 10.1, oracle -> 68.9, Reads earned a bout -> 6.61 (both fighters; 3.3 each), spent 3.87

## The verdict for the owner

**Reads now come from a card.** Every fighter holds a basic card, **Study Him**: it costs 1 point of your 3, no breath, it is not an
attack (the ? strip shows NO ATTACK), and it gives you one Read. You still start with one Read; nothing is handed out at the round
breaks any more (it was 2 at the start and +2 every break). You can hold 3 at most, as before. A Read spent on his attack and answered
with the right card is still a sure block, and now hits back 3 (was 4).

**Is it better than the free grant? Yes, on every bar.** Reading still matters as much: a player who Reads beats the same player who
never Reads 60 to 40 (the free grant: 61 to 39; the bar is 58), and seeing his whole hand is worth 69 to 31 (bar 65). The four fighters
are closer than before (46 to 52, was 45.5 to 53.4), fights end early 57% of the time (was 60.2%, over the 60 limit), and 9 of 10
release gates pass (the free grant: 8). The best fixed plan wins 39% at most (was 49.5%).

**Farming Reads does not work.** A plan that only plays Study Him and answers wins 3 fights in 100 against the thinking player. Its Reads
are worth nothing if you never hit back. The thinking player plays Study Him about 3 times a fight and spends about 2 Reads.

**What I tried and threw out:** Reads earned by a landed jab, an ignored feint, a blocked attack, or a round won. None of these, alone,
gives enough Reads. With the free grant gone, the Read is worth 5 points at most (bar 8), and the Boxer climbs to 56-63%, because
nobody can read his hands. A Read for a won round goes mostly to the fighter already ahead (1.35 v 0.35 a fight). Put on top of the card,
a block or a jab adds Reads but pushes early finishes over 60%. A Study Him that also costs a breath is too dear: nobody plays it, and
the Read stops mattering (premium 1.8).

**Step In and Close Distance:** the two basics are not the same card. Step In (basic) moves you from long range to mid range for free.
Close Distance moves you from mid range to close range for 1 breath. The deck card Step In does both, for free, and that is fine: it
is the card you drew. Close Distance is played 1.2 times a fight, so it earns its place. I kept its 1 breath. On the final arm, making it free moves the
strikers to 52.3 (the bar is 53; 51.3 with the breath) and adds 1 point of early finishes. A free 0-point deck Step In tilted it more (53.8). Your call if you
want them free anyway: `CD_FREE` is one patch.

**3 places or 4 on the strip (your question Q-S294-434):** the same game. Every bar and gate is within a point (table below). With 3
places, no fighter beats all three others (with 4, the Kickboxer does, 50.1 v the Boxer). I did not make 3 the default.

## The final ruleset (`rules_v14.json` + `content_v14.json`, loadV14)

| key / content | v13 | v14 | what it does |
|---|---|---|---|
| `study_him` (basic card, effect `STUDY`, amount 1) | - | in every hand | 1 point, 0 breath, NO ATTACK on the strip: +1 Read (never above readsMax) |
| `reads0` | 2 | 1 | Reads at the start |
| `readsPerRound` | 2 | 0 | free Reads at each round break |
| `readsMax` | 3 | 3 | Reads held at most (kept, the brief's cap) |
| `readStakes` | 4 | 3 | a Read + a fitting specialist answer: sure FULL and this much head damage back |
| `readEarnLand` | (absent = 0) | 0 | a landed strike earns a Read: 1 a FAST strike, 2 any (tested, not kept) |
| `readEarnFeint` | (absent = 0) | 0 | an ignored feint earns a Read (tested, not kept) |
| `readEarnStop` | (absent = 0) | 0 | a FULL stop earns the defender a Read: 1 specialist, 2 any, 3 specialist even when a Read made it sure (tested, not kept) |
| `readEarnRound` | (absent = 0) | 0 | the round's winner on the balanced card earns this many Reads at the bell (tested, not kept) |
| every other key | - | unchanged | slots 4, the rest as rules_v13.json |

Fixed in the engine for every source (not keys): at most one Read per source per activation, never above readsMax; a Read earned at the
cap is logged (`READ_EARN`, got 0). Every key is described once in the file's `keys` block (55 keys). `content_v14.json` = content_v13.json
+ patch `STUDY` (deck set `v14`, the v13 decks unchanged), written by `node v14/write_rules14.mjs STUDY+START1+STAKE3`.
`loadV14()` (`v14/content14.mjs`) works the way loadV13 does. MMAPORT and the web page read the same names.

## The lever table (one row per lever; each = v13 + ONE Read source + the free grant cut to 0 / 0)

Screening: pairs 16 x n=150, Read rows 3 x 16 x n=50, 13 plans (the best always-Read-first plans, the farm plan, the answer-only plan,
LOOKAHEAD, GREEDY) x 4 decks x n=100, all on MMACORE4's ALL3_SPEC seeds. V13 = the v13 final re-measured with the same bots.
(The bar: Read premium >= 8, oracle >= 65, fixed plan <= 60, each fighter 45-55, strikers v grapplers 47-53, draws <= 2, finishes 45-60.)

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| V13 | ok 11.3 | ok 71.6 | ok 47.0 | ok 48.1 / 53.2 / 51.3 / 47.5 | ok 51.2 | ok 0.1 | ok 59.3 | 7/7 | 10/10 | 76.5 | 64.6 | 11.0 | 3.5 | FEINT/FIRST/rec4/READ Kickboxer 47.0 |
| STUDY | ok 9.8 | ok 68.6 | ok 43.0 | ok 51.4 / 49.3 / 53.0 / 46.3 | ok 50.7 | ok 0.2 | ok 59.1 | 7/7 | 9/10 | 74.3 | 65.1 | 9.5 | 2.0 | BODY/FIRST/rec4 Boxer 43.0 |
| STUDY1 | X 1.8 | X 61.3 | ok 53.0 | X 56.9 / 50.5 / 48.9 / 43.8 | X 57.4 | ok 0.2 | ok 55.4 | 3/7 | 6/10 | 68.3 | 70.2 | 12.0 | 2.0 | BODY/FIRST/rec4 Boxer 53.0 |
| LANDF | X 3.0 | X 64.1 | ok 51.0 | X 58.6 / 47.6 / 51.0 / 42.7 | X 56.3 | ok 0.1 | ok 57.3 | 3/7 | 7/10 | 71.1 | 68.5 | 3.5 | 3.5 | BODY/FIRST/rec4/READ Boxer 51.0 |
| LANDA | X 4.9 | X 64.9 | ok 44.0 | X 56.3 / 50.7 / 50.8 / 42.3 | X 56.9 | ok 0.1 | ok 59.0 | 3/7 | 6/10 | 73.8 | 65.6 | 3.5 | 3.5 | BODY/FIRST/rec4/READ Boxer 44.0 |
| FEINT | X -2.9 | X 59.1 | X 63.0 | X 63.2 / 47.4 / 46.3 / 43.0 | X 60.7 | ok 0.1 | ok 53.8 | 2/7 | 5/10 | 66.7 | 72.5 | 3.5 | 3.5 | BODY/FIRST/rec4/READ Boxer 63.0 |
| STOPS | X -1.9 | X 59.9 | ok 60.0 | X 62.6 / 48.1 / 47.6 / 41.8 | X 60.7 | ok 0.1 | ok 53.7 | 3/7 | 6/10 | 67.6 | 72.5 | 3.5 | 3.5 | BODY/FIRST/rec4/READ Boxer 60.0 |
| STOPA | X 1.6 | X 63.9 | ok 56.0 | X 61.3 / 46.6 / 49.3 / 42.9 | X 57.8 | ok 0.3 | ok 54.8 | 3/7 | 6/10 | 70.0 | 70.1 | 5.5 | 3.0 | BODY/FIRST/rec4 Boxer 56.0 |
| ROUND | X -1.5 | X 60.6 | ok 56.0 | X 60.8 / 48.2 / 48.5 / 42.6 | X 58.9 | ok 0.1 | ok 55.2 | 3/7 | 6/10 | 67.6 | 70.8 | 3.5 | 3.5 | BODY/FIRST/rec4/READ Boxer 56.0 |

Reads by source, the same arms:

| arm | Reads earned a bout | spent a bout | earned at the cap (lost) | from study | from land | from feint | from stop | from round | a fighter never held a Read | leader / trailer earned (after 2 rounds) | winner / loser earned |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| V13 | 0.00 | 2.96 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.0% | 0.00 / 0.00 | 0.00 / 0.00 |
| STUDY | 7.44 | 2.92 | 0.00 | 7.44 | 0.00 | 0.00 | 0.00 | 0.00 | 2.2% | 4.01 / 3.89 | 3.68 / 3.76 |
| STUDY1 | 5.85 | 2.03 | 0.00 | 5.85 | 0.00 | 0.00 | 0.00 | 0.00 | 6.0% | 3.10 / 3.05 | 2.93 / 2.91 |
| LANDF | 2.88 | 1.00 | 0.17 | 0.00 | 2.88 | 0.00 | 0.00 | 0.00 | 26.6% | 1.67 / 1.32 | 1.78 / 1.10 |
| LANDA | 4.12 | 1.55 | 0.54 | 0.00 | 4.12 | 0.00 | 0.00 | 0.00 | 17.8% | 2.38 / 1.89 | 2.51 / 1.62 |
| FEINT | 0.59 | 0.26 | 0.00 | 0.00 | 0.00 | 0.59 | 0.00 | 0.00 | 76.2% | 0.29 / 0.32 | 0.38 / 0.22 |
| STOPS | 0.39 | 0.14 | 0.00 | 0.00 | 0.00 | 0.00 | 0.39 | 0.00 | 81.6% | 0.22 / 0.19 | 0.22 / 0.17 |
| STOPA | 3.33 | 1.01 | 0.27 | 0.00 | 0.00 | 0.00 | 3.33 | 0.00 | 22.8% | 1.91 / 1.60 | 1.74 / 1.59 |
| ROUND | 1.58 | 0.56 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1.58 | 37.6% | 1.35 / 0.35 | 1.15 / 0.44 |

- STUDY: the Read card (basic, 1 point, 0 breath). STUDY1: the same at 1 breath. LANDF: a landed FAST strike. LANDA: any landed strike.
  FEINT: a feint he does not bite on. STOPS: a FULL by a specialist card. STOPA: any FULL, Basic Cover too. ROUND: the round won.
  (A FULL that a Read already made sure never earns under STOPS / STOPA: the Read paid readStakes.)
- Every source that is not a card gives 0.4 to 4.1 Reads a fight with the grant gone. Then about one fighter in four never holds a Read
  in a whole fight (17.8-81.6%), the Read premium falls to -2.9 to 4.9, and the Boxer rises to 56-63: Reads are what the others use against
  his hands. The card gives 7.4 a fight and only 2.2% of fighters never hold one.

## How the final was reached (combinations, same screening size)

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| STUDY+STOPS | ok 9.8 | ok 69.6 | ok 44.0 | ok 51.5 / 49.2 / 52.4 / 46.9 | ok 50.7 | ok 0.2 | ok 58.5 | 7/7 | 9/10 | 75.0 | 64.9 | 9.5 | 2.0 | BODY/FIRST/rec4 Boxer 44.0 |
| STUDY+STOPA | ok 10.9 | ok 71.4 | ok 40.0 | ok 51.8 / 48.7 / 52.9 / 46.6 | ok 50.5 | ok 0.2 | X 60.6 | 6/7 | 8/10 | 76.0 | 63.6 | 9.5 | 2.0 | BODY/FIRST/rec4 Boxer 40.0 |
| STUDY+LANDF | ok 9.5 | ok 69.3 | ok 37.0 | ok 51.6 / 51.0 / 50.5 / 46.9 | ok 52.6 | ok 0.3 | ok 59.2 | 7/7 | 9/10 | 77.3 | 63.4 | 9.0 | 2.0 | SETUP/FIRST/rec4/READ Boxer 37.0 |
| STUDY+LANDF+STOPA | ok 11.1 | ok 72.7 | ok 35.0 | ok 50.8 / 50.6 / 51.6 / 47.0 | ok 51.4 | ok 0.3 | X 61.3 | 6/7 | 8/10 | 77.6 | 62.1 | 10.0 | 2.5 | SETUP/FIRST/rec4/READ Boxer 35.0 |
| STUDY1+STOPA | X 4.3 | X 63.7 | ok 51.0 | X 55.8 / 48.9 / 51.5 / 43.8 | X 54.8 | ok 0.0 | ok 56.6 | 3/7 | 6/10 | 71.4 | 68.3 | 10.0 | 3.5 | BODY/FIRST/rec4/READ Boxer 51.0 |
| STUDY+START1 | ok 11.9 | ok 70.3 | ok 37.0 | ok 49.1 / 51.2 / 52.3 / 47.3 | ok 50.3 | ok 0.2 | ok 59.5 | 7/7 | 9/10 | 77.8 | 63.6 | 9.5 | 2.0 | BODY/FIRST/rec4/READ Boxer 37.0 |
| STUDY+STAKE3 | X 7.8 | ok 66.8 | ok 43.0 | X 54.4 / 49.2 / 51.5 / 45.0 | X 53.6 | ok 0.2 | ok 56.3 | 4/7 | 8/10 | 73.5 | 68.6 | 9.0 | 2.0 | BODY/FIRST/rec4/READ Boxer 43.0 |
| STUDY+START1+STAKE3 | ok 10.1 | ok 68.9 | ok 40.0 | ok 50.7 / 50.6 / 52.5 / 46.2 | ok 51.3 | ok 0.2 | ok 56.3 | 7/7 | 9/10 | 76.6 | 67.9 | 9.5 | 2.0 | BODY/FIRST/rec4/READ Boxer 40.0 |
| STUDY+MOVE | ok 8.6 | ok 69.8 | ok 43.0 | ok 53.2 / 50.6 / 50.9 / 45.3 | X 53.8 | ok 0.0 | ok 59.8 | 6/7 | 8/10 | 75.9 | 63.8 | 9.5 | 2.0 | BODY/FIRST/rec4 Boxer 43.0 |
| STUDY+STOPS+MOVE | ok 8.4 | ok 70.1 | ok 43.0 | ok 53.3 / 50.4 / 50.3 / 46.0 | X 53.7 | ok 0.0 | X 60.1 | 5/7 | 7/10 | 75.9 | 63.9 | 9.5 | 2.0 | BODY/FIRST/rec4 Boxer 43.0 |
| STUDY+START1+MOVE | ok 11.6 | ok 71.4 | ok 39.0 | ok 50.5 / 53.3 / 49.4 / 46.8 | X 53.8 | ok 0.1 | X 61.3 | 5/7 | 7/10 | 77.5 | 61.9 | 12.5 | 2.0 | BODY/FIRST/rec4 Boxer 39.0 |
| STUDY+MOVE+STAKE3 | X 7.4 | ok 68.3 | ok 45.0 | X 54.6 / 50.1 / 50.7 / 44.5 | X 54.8 | ok 0.1 | ok 56.7 | 4/7 | 7/10 | 74.9 | 67.5 | 7.5 | 2.0 | BODY/FIRST/rec4 Boxer 45.0 |
| STUDY+START1+MOVE+STAKE3 | ok 9.3 | ok 69.4 | ok 41.0 | ok 52.1 / 52.5 / 49.1 / 46.3 | X 54.6 | ok 0.1 | ok 58.0 | 6/7 | 8/10 | 76.0 | 66.6 | 11.5 | 2.0 | BODY/FIRST/rec4/READ Boxer 41.0 |
| STUDY+START1+CDFREE | ok 12.0 | ok 70.9 | ok 36.0 | ok 50.4 / 49.8 / 52.4 / 47.4 | ok 50.2 | ok 0.1 | X 60.5 | 6/7 | 8/10 | 79.3 | 64.2 | 11.5 | 2.0 | BODY/FIRST/rec4 Boxer 36.0 |
| STUDY+START1+STAKE3+CDFREE | ok 10.1 | ok 69.5 | ok 38.0 | ok 52.3 / 50.0 / 51.8 / 46.0 | ok 52.3 | ok 0.2 | ok 57.3 | 7/7 | 9/10 | 77.4 | 68.2 | 11.5 | 2.0 | BODY/FIRST/rec4/READ Boxer 38.0 |

| arm | Reads earned a bout | spent a bout | earned at the cap (lost) | from study | from land | from feint | from stop | from round | a fighter never held a Read | leader / trailer earned (after 2 rounds) | winner / loser earned |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| STUDY+STOPS | 7.51 | 2.95 | 0.06 | 7.29 | 0.00 | 0.00 | 0.21 | 0.00 | 2.2% | 4.07 / 3.90 | 3.73 / 3.78 |
| STUDY+STOPA | 8.14 | 3.34 | 1.49 | 6.10 | 0.00 | 0.00 | 2.04 | 0.00 | 1.5% | 4.45 / 4.18 | 4.08 / 4.06 |
| STUDY+LANDF | 8.00 | 3.24 | 1.21 | 6.32 | 1.68 | 0.00 | 0.00 | 0.00 | 1.1% | 4.36 / 4.10 | 4.04 / 3.95 |
| STUDY+LANDF+STOPA | 8.52 | 3.57 | 2.87 | 5.10 | 1.44 | 0.00 | 1.98 | 0.00 | 0.8% | 4.64 / 4.32 | 4.30 / 4.22 |
| STUDY1+STOPA | 6.98 | 2.61 | 1.27 | 4.82 | 0.00 | 0.00 | 2.17 | 0.00 | 3.3% | 3.76 / 3.60 | 3.53 / 3.45 |
| STUDY+START1 | 6.31 | 3.66 | 0.00 | 6.31 | 0.00 | 0.00 | 0.00 | 0.00 | 0.0% | 3.51 / 3.26 | 3.15 / 3.16 |
| STUDY+STAKE3 | 7.72 | 3.11 | 0.00 | 7.72 | 0.00 | 0.00 | 0.00 | 0.00 | 2.0% | 4.12 / 3.99 | 3.78 / 3.93 |
| STUDY+START1+STAKE3 | 6.63 | 3.90 | 0.00 | 6.63 | 0.00 | 0.00 | 0.00 | 0.00 | 0.0% | 3.64 / 3.37 | 3.29 / 3.33 |
| STUDY+MOVE | 7.43 | 2.97 | 0.00 | 7.43 | 0.00 | 0.00 | 0.00 | 0.00 | 2.3% | 4.03 / 3.86 | 3.68 / 3.75 |
| STUDY+STOPS+MOVE | 7.50 | 3.01 | 0.06 | 7.27 | 0.00 | 0.00 | 0.23 | 0.00 | 2.4% | 4.09 / 3.89 | 3.72 / 3.79 |
| STUDY+START1+MOVE | 6.27 | 3.69 | 0.00 | 6.27 | 0.00 | 0.00 | 0.00 | 0.00 | 0.0% | 3.50 / 3.25 | 3.11 / 3.16 |
| STUDY+MOVE+STAKE3 | 7.69 | 3.15 | 0.00 | 7.69 | 0.00 | 0.00 | 0.00 | 0.00 | 2.0% | 4.14 / 3.95 | 3.77 / 3.92 |
| STUDY+START1+MOVE+STAKE3 | 6.61 | 3.94 | 0.00 | 6.61 | 0.00 | 0.00 | 0.00 | 0.00 | 0.0% | 3.65 / 3.35 | 3.26 / 3.35 |
| STUDY+START1+CDFREE | 6.29 | 3.71 | 0.00 | 6.29 | 0.00 | 0.00 | 0.00 | 0.00 | 0.0% | 3.52 / 3.24 | 3.15 / 3.14 |
| STUDY+START1+STAKE3+CDFREE | 6.60 | 3.94 | 0.00 | 6.60 | 0.00 | 0.00 | 0.00 | 0.00 | 0.0% | 3.65 / 3.34 | 3.27 / 3.32 |

- STUDY alone passes the bar 7/7, but by small margins (premium 9.8, finishes 59.1). One free Read at the start (START1) raises the
  premium to 11.9. STAKE3 (the payoff 3 instead of 4) takes finishes from 59.5 to 56.3 and costs 1.8 of premium. Together:
  STUDY+START1+STAKE3 = the final.
- Adding a second source (STOPA / LANDF) on top of the card pushes early finishes over 60: more Reads, more sure blocks that hit back.
- MOVE (one free basic Step In for LONG and MID, a 0-point deck Step In) tilts strikers to 53.8 in every combination. CDFREE (only
  Close Distance free) does not tilt (50.2) but adds 1 point of finishes. So the 0-point deck Step In makes the tilt. Neither is in the final.

## The final v v13, side by side (the full instrument)

v13 = V13F: the v13 final at the same scale with the same bots. Pairs 16 x n=500 (8,000 bouts each), seven Read / skill rows 16 x n=50,
the whole 87-plan fixed grid n=100 a deck (34,800, v14 only), the 14 best + the best always-Read-first + the farm and answer-only plans +
LOOKAHEAD + GREEDY re-run on fresh seeds (v14 n=400 a deck, v13 and slots 3 n=200), the six policies 16 x n=50. FINAL14_S3 = the final with
`slots: 3` (pairs n=500, Read rows n=50, plans n=200). About 380,000 bouts in all (screening ~240,000; the final, slots 3 and the control ~143,000), rows in `E:/FightCamp/wt_tmp/READCARD1/` (727 MB).

| gate | V13F | FINAL14 | FINAL14_S3 |
|---|---|---|---|
| Round 3 reached 60-80% | PASS 64.5 | PASS 67.4 | PASS 67.4 |
| KO+TKO+SUB 45-60% | FAIL 60.2 | PASS 57.2 | PASS 57.3 |
| Decision 38-52% | PASS 39.6 | PASS 42.6 | PASS 42.5 |
| Draws <= 2% | PASS 0.1 | PASS 0.2 | PASS 0.2 |
| First-activator decisive share <= 53% | FAIL 53.5 | FAIL 53.8 | FAIL 53.8 |
| Striker-first v grappler-first 47-53% | PASS strikers 51.1 | PASS strikers 52.0 | PASS strikers 52.0 |
| No pairing side > 60% | PASS Wrestler v Boxer 58.1 | PASS Wrestler v BJJ 56.1 | PASS Wrestler v BJJ 56.0 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer FEINT/FIRST/rec4/READ 44.0; Kickboxer FEINT/FIRST/rec4/READ 49.5; Wrestler SUB/FIRST/rec4/READ 45.8; BJJ SUB/FIRST/rec4/READ 29.0 | PASS Boxer BODY/FIRST/rec4/READ 39.1; Kickboxer FEINT/FIRST/rec4/READ 27.8; Wrestler SUB/FIRST/rec4/READ 29.6; BJJ SUB/FIRST/rec4/READ 24.3 | PASS Boxer BODY/FIRST/rec4/READ 39.3; Kickboxer BODY/FIRST/rec4 27.5; Wrestler SUB/FIRST/rec4/READ 32.5; BJJ SUB/FIRST/rec4/READ 28.0 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 61.3 (premium 11.3) | PASS 60.1 (premium 10.1) | PASS 59.9 (premium 9.9) |
| LOOKAHEAD v GREEDY >= 65% | PASS 76.5 | PASS 76.6 | PASS 76.8 |
| Each fighter 45-55% | PASS Boxer 47.8, Kickboxer 53.4, Wrestler 53.4, BJJ 45.5 | PASS Boxer 50.1, Kickboxer 51.8, Wrestler 52.0, BJJ 46.0 | PASS Boxer 50.5, Kickboxer 51.4, Wrestler 52.0, BJJ 46.0 |
| No fighter beats all three | FAIL Kickboxer | FAIL Kickboxer | PASS none |
| Finish rate 25-60% | FAIL 60.2 | PASS 57.2 | PASS 57.3 |
| Most finishes in rounds 2-3 | PASS 84.4% of finishes | PASS 86.1% of finishes | PASS 86.1% of finishes |
| First activator 47-53% (score) | FAIL 53.5 | FAIL 53.7 | FAIL 53.8 |
| oracle v NOREAD >= 65 | PASS 71.6 | PASS 68.9 | PASS 68.6 |
| Read premium >= 8 | PASS 11.3 | PASS 10.1 | PASS 9.9 |
| release gates passed | 8/10 | 9/10 | 9/10 |
| READCARD1 bar passed | 6/7 | 7/7 | 7/7 |

Fighters (row v column):

- V13F: Boxer [v Kickboxer 44.0, v Wrestler 41.9, v BJJ 55.1]; Kickboxer [v Boxer 56.0, v Wrestler 51.0, v BJJ 56.6]; Wrestler [v Boxer 58.1, v Kickboxer 49.0, v BJJ 56.5]; BJJ [v Boxer 44.9, v Kickboxer 43.4, v Wrestler 43.5]
- FINAL14: Boxer [v Kickboxer 49.9, v Wrestler 45.7, v BJJ 54.9]; Kickboxer [v Boxer 50.1, v Wrestler 52.4, v BJJ 54.9]; Wrestler [v Boxer 54.3, v Kickboxer 47.6, v BJJ 56.1]; BJJ [v Boxer 45.1, v Kickboxer 45.1, v Wrestler 43.9]
- FINAL14_S3: Boxer [v Kickboxer 50.9, v Wrestler 46.3, v BJJ 54.9]; Kickboxer [v Boxer 49.1, v Wrestler 51.7, v BJJ 55.0]; Wrestler [v Boxer 53.7, v Kickboxer 48.3, v BJJ 56.0]; BJJ [v Boxer 45.1, v Kickboxer 45.0, v Wrestler 44.0]

### Reads by source on the final (LOOKAHEAD v LOOKAHEAD, per bout = both fighters)

| arm | Reads earned a bout | spent a bout | earned at the cap (lost) | from study | from land | from feint | from stop | from round | a fighter never held a Read | leader / trailer earned (after 2 rounds) | winner / loser earned |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| V13F | 0.00 | 2.96 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.0% | 0.00 / 0.00 | 0.00 / 0.00 |
| FINAL14 | 6.61 | 3.87 | 0.00 | 6.61 | 0.00 | 0.00 | 0.00 | 0.00 | 0.0% | 3.61 / 3.35 | 3.29 / 3.32 |
| FINAL14_S3 | 6.61 | 3.86 | 0.00 | 6.61 | 0.00 | 0.00 | 0.00 | 0.00 | 0.0% | 3.61 / 3.34 | 3.29 / 3.32 |

On v14 every Read but the first comes from Study Him. No fighter is ever without a Read (0.0%). 6.61 earned + 2 free a bout, 3.87 spent.

### Fixed plans on the final

The whole grid (87 plans, n=100 a deck): the best plan is BODY/FIRST/rec4/READ, 38.0 (Boxer). Over the grid, plans that Read average 11.9 against
10.4 for plans that never Read. Re-run on fresh seeds (n=400 a deck): the best is BODY/FIRST/rec4/READ with the Boxer, 39.1, which is 10.0 below
LOOKAHEAD with the same deck. The farm plans: FARM/FIRST/READ 8.4 at best (Wrestler), FARM/BLOCK/READ 1.4. The answer-only plan PASSIVE/FIRST/rec4/READ: 2.5.
Every table is in `docs/readcard1/tables.md`.

## Policies on FINAL14 (each v LOOKAHEAD, seats swapped, 16 pairings x n=50; numbers for the policy's seat)

| policy | score v LOOKAHEAD | Reads earned a bout | Reads spent a bout | Read-answered a bout | reactions (Basic Cover) | specialist answers |
|---|---:|---:|---:|---:|---|---:|
| HEAD/NEVER/rec4 | 10.0 | 0.00 | 0.00 | 0.00 | 0.00 (0.00) | 0.00 |
| GREEDY | 20.1 | 0.00 | 0.00 | 0.00 | 6.58 (3.50) | 3.08 |
| REACTIVE | 24.6 | 0.00 | 0.00 | 0.00 | 5.26 (4.80) | 0.46 |
| LOOKAHEAD | 49.9 | 3.30 | 1.95 | 1.35 | 5.43 (4.58) | 0.84 |
| FARM/FIRST/READ | 3.2 | 7.84 | 7.18 | 6.64 | 7.25 (6.33) | 0.93 |
| PASSIVE/FIRST/rec4/READ | 1.3 | 0.00 | 1.00 | 0.96 | 8.04 (5.92) | 2.12 |

## Skill rows (seats swapped, 16 pairings x n=50)

| row (first bot's score) | V13F | FINAL14 | FINAL14_S3 |
|---|---:|---:|---:|
| LOOKAHEAD v LOOKAHEAD_NOREAD | 61.3 | 60.1 | 59.9 |
| LOOKAHEAD_ORACLE v LOOKAHEAD_NOREAD | 71.6 | 68.9 | 68.6 |
| LOOKAHEAD v GREEDY | 76.5 | 76.6 | 76.8 |
| LOOKAHEAD_ORACLE v LOOKAHEAD | 62.3 | 60.8 | - |
| LOOKAHEAD v LOOKAHEAD_NOREACT | 79.5 | 75.3 | - |
| GREEDY v RANDOM | 69.1 | 71.9 | - |
| LOOKAHEAD v RANDOM | 89.9 | 91.6 | - |

## Feedback loops (the brief's three)

- **A landed strike -> a Read -> a sure stop -> you lead -> more landed strikes.** Not in the final: no strike earns a Read. On the arms where one
  did, the leader after two rounds earned more than the trailer (LANDF 1.67 v 1.32, LANDA 2.38 v 1.89), and the winner more than the loser
  (LANDA 2.51 v 1.62). That is the snowball the brief feared; it is one more reason it is not kept. On the final the leader earns 3.61 and the
  trailer 3.35 (Study Him is open to both); the winner 3.29 and the loser 3.32.
- **A FULL stop -> a Read -> the next sure stop (the defensive loop).** Not in the final. Capped at one a turn and never paid for a stop a Read made
  sure. The answer-only policy (PASSIVE/FIRST/rec4/READ: never attacks, Reads and answers every first attack) wins 1.3% on the final (v13: 2.7%).
  The farm policy (Study Him + answers) wins 3.2%.
- **A Read card costs a point -> fewer attacks -> fewer finishes -> more rounds -> more Reads.** Seen, and bounded: round 3 is reached in 67.4%
  (v13 64.5%), finishes 57.2% (60.2%), decisions 42.6% (39.6%). The thinking bot plays Study Him about 3.3 times a fight. Reads held are capped at
  3, so a fighter cannot bank more for a later round. The point the card costs is the brake. At 1 breath as well, the card is not played (STUDY1).
- One-rep trials first: one bout per lever (LOOKAHEAD v LOOKAHEAD, ORACLE v NOREAD, FARM v LOOKAHEAD) with the full event log, read before
  any counted row: `E:/FightCamp/wt_tmp/READCARD1/trials/`. The final's is `docs/readcard1/trial_FINAL14.txt`. In it, Study Him is played and
  `READ_EARN study` follows, the Reads held show in each turn's START line, and Reads are spent on a Cross and a Low Kick. Both are answered
  with Basic Cover, which is an ordinary contest: Basic Cover never gets the payoff. The payoff (a fitting specialist after a Read: a sure
  FULL, 3 back) is the v13 rule, tested in check_v13.mjs (unchanged here); v14 only sets it to 3.

## The dominated-card audit

`node v14/audit14.mjs content_v14.json v14`. It checks every pair of cards one fighter can hold (deck + basics). A card is dominated
when another card has the same kind, tell, timing and effect; the same or wider ranges, positions and zones; numbers not lower; and costs
not lower. On v13 and on v14 the audit finds two dominated pairs. Both are basics under a deck card. No deck card is dominated, so no
deck place is wasted.

| never better than | the dominated card | fighters | why | decision |
|---|---|---|---|---|
| Step In (deck) | Step In (basic) | all four | wider ranges (LONG/MID v LONG), same cost | **kept**: the deck card is the drawn upgrade (it moves twice a turn with the basic); the basic is the floor everyone holds |
| Step In (deck) | Close Distance (basic) | all four | wider ranges (LONG/MID v MID), 0 breath v 1 | **kept, measured**: Close Distance is played 1.24 times a fight (v13 rows), so it is worth holding. Its breath is the price of stepping into punching / clinch range without the card. Free (CD_FREE), screened on the final arm: strikers 51.3 -> 52.3, finishes 56.3 -> 57.3 (on STUDY+START1: 50.3 -> 50.2, finishes 59.5 -> 60.5). Merged into one free basic + a 0-point deck Step In (MOVE): strikers 53.8, a fail. |

Close Distance v Step In (basic): not a dominated pair. They cover different ranges (MID -> CLOSE v LONG -> MID); the old page text was wrong.

Cards no pair rule catches, but almost never played (played a fight by the fighter who holds them, final-arm rows, under 0.1):

| fighter | deck card | copies | played a fight |
|---|---|---:|---:|
| Wrestler | side_control_advance | 1 | 0.002 |
| Wrestler | chain_drive | 1 | 0.007 |
| BJJ | hip_escape | 1 | 0.013 |
| BJJ | rear_naked_choke | 1 | 0.039 |
| Wrestler | half_guard_pass | 1 | 0.064 |

None is dominated: each has a place no basic has, or a bigger effect for a bigger cost. For example, hip_escape is 2 points and 2 breath
for control 2, where the basic is 1 and 1 for control 1. They are dead in play, not dominated: a deck-content question for the next
round, outside this brief.

## Slots 3 v 4 (data only, board Q-S294-434)

| gate | slots 4 (final) | slots 3 |
|---|---|---|
| Read premium (bar 8) | 10.1 | 9.9 |
| oracle v NOREAD (bar 65) | 68.9 | 68.6 |
| best fixed plan (bar 60) | 39.1 | 39.3 |
| fighters | 50.1 / 51.8 / 52.0 / 46.0 | 50.5 / 51.4 / 52.0 / 46.0 |
| strikers v grapplers | 52.0 | 52.0 |
| finishes / round 3 / decisions / draws | 57.2 / 67.4 / 42.6 / 0.2 | 57.3 / 67.4 / 42.5 / 0.2 |
| first activator (decisive) | 53.8 (FAIL) | 53.8 (FAIL) |
| no fighter beats all three | FAIL (Kickboxer) | PASS |
| LOOKAHEAD v GREEDY | 76.6 | 76.8 |
| release gates / READCARD1 bar | 9/10, 7/7 | 9/10, 7/7 |

The two differ by noise. A fourth place is used almost never (MMACORE4: 4 times in 1,724 turns): a plan has 3 points, and only 0-point cards
fill a fourth place. `slots` stays 4 in rules_v14.json.

## Numbers the designer froze that I changed

- **Read token counts** (frozen: "Read / reaction token counts", already changed by MMACORE4 to 2 / 2 / 3): Reads at the start 2 -> 1, at
  each break 2 -> 0, held 3 (kept). This is the brief's ask: the Reads come from the card.
- **The Read payoff** `readStakes` 4 -> 3 (an MMACORE4 number, not frozen by the designer). It keeps early finishes inside 45-60 with the
  card on (59.5 -> 56.3 on the screen).
- **A new basic card**, Study Him (1 point, 0 breath, NO ATTACK, +1 Read). The basics list grows from 9 to 10. No deck changed.
- Unchanged: points and activations a round, the order, stamina, momentum, the judges, the hit-back of 1, every deck, every other card.

## Check and regression

- `node proto/mmaduel/engine/check_v14.mjs` -> READCARD1 CHECK: 13/13 (`docs/readcard1/check_v14.txt`). It holds one test for each source's rule,
  flag on v flag off (Study Him, landed strike, ignored feint, FULL stop, round won). It checks the cap (40 bouts with every source on: never
  above readsMax, never twice a turn from one source), that v14 loads from rules_v14.json, and that content_v14.json = its patches on v13. It
  replays the Read ledger with the free grant off (every Read held = earned - spent, 0 mismatches) and on the final (1 + earned - spent). It
  checks that the farm and answer-only plans stay below thinking on the final rows, that the bots price the card (the never-Read bot never
  plays it), that the audit is clean, and that v13's trial is unchanged by one line.
- Unchanged: `check_v12.mjs` 33/33, `check_v13.mjs` 17/17, `node proto/mmaduel/web/check_web.mjs` 3773/3773 (`docs/readcard1/regress_check.txt`).

## Files

- `proto/mmaduel/engine/v12/` (flag-gated, off by default): `resolve.mjs` (`earnRead`, the four sources, the STUDY effect), `turn.mjs` (the round-won
  source), `sim.mjs` / `bots.mjs` (an optional per-bot Read weight `readW`, default 0.9 as before; GREEDY prices the Read card at 0).
- `proto/mmaduel/engine/v14/`: `content14.mjs` (loadV14), `make_content14.mjs` (patches STUDY, STUDY1, MOVE_ONE, STEP_QUICK, CD_FREE), `arms14.mjs`,
  `run14.mjs` (runner), `plans14.mjs` (the farm plans), `stats14.mjs` (Reads by source), `tables14.mjs`, `audit14.mjs` (the audit + usage),
  `write_rules14.mjs`, `pick_top14.mjs`, `screen14.sh`, `final14.sh`, `control14.sh`.
- `proto/mmaduel/engine/rules_v14.json`, `content_v14.json`, `check_v14.mjs`.
- `docs/readcard1/`: `tables.md` (the final instrument), `screening.md` (every screened arm with its plan tables), `audit.md`, `check_v14.txt`,
  `regress_check.txt`, `trial_FINAL14.txt`.
- Run: `node v14/run14.mjs pairs|premium|top|grid|policies|trial --arm A+B | --final [--extra '{"slots":3}']`, then `node v14/tables14.mjs --final`.

## Notes from the run

- Decided without asking: a single lever = one source with the free grant cut to 0 / 0. That way each row shows whether the source alone can
  carry the Reads; the grant came back only in combinations (START1 = 1 at the start). The values are mine. The Read card is a basic (in
  every hand) rather than a deck card, so no deck had to lose a card.
- **The never-Read bot changed for v14 rows.** LOOKAHEAD_NOREAD now values a held Read at 0 (`readW: 0`). Otherwise it pays a point for
  Study Him and then never spends the Read, and that would inflate the premium. The v13 control was re-measured with the same bot (premium
  11.3, oracle 71.6; MMACORE4 had 11.7 / 71.3 with the old one). GREEDY never Reads, so it prices Study Him at 0.
- The bot over-Studies a little. It earns 3.3 Reads a fight and spends about 2. A held Read is valued the same at the bell as in round 1.
  The premium is measured with that bot, so a sharper bot would only widen it.
- PC: the watchdog ran before every batch (36 readings: 34 GREEN, 2 AMBER - one with a 242 ms disk write, the other's reason not in its one-line reading - never RED; CPU 42-48 C).
  **Once, three of my node processes ran for about 1 minute** (11:04-11:05): a wait timed out before its batch had ended, and the next
  batch started. I stopped the extra one and its shell by PID, then re-ran that arm whole (the stopped files were rewritten). At all
  other times at most two ran.
- The rows take 727 MB on E: (`E:/FightCamp/wt_tmp/READCARD1`, outside the repo; safe to delete once read).

READCARD1 DONE
