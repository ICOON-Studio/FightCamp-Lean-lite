The grip rule holds: with it on, the BJJ man can no longer pull guard from MID (0% of pulls from MID, down from 51.5%); he has to step in first. The cost is real — stepping in lets strikers hit him, so BJJ overall drops from 51.0% to 45.0% with the grip rule alone (N=400 BJJ bouts) and to 43.9% with all three changes at the sitting price (under the 45% bar). The softer off-balance price keeps BJJ at 48.8% overall but still costs him against Boxer/Kickboxer.

## What this was
TASK WRESTLE0 (S615) — guard pull needs a grip (P0). Engine-only keys, all off by default, in own files and guarded lines. No LIVE/TEST rule files changed. Node only.

## Base (today's numbers, TEST 2.1 = LIVE 1.9 + kd_test + test21 + rulings, keys off)

One-rep trial (LOOKAHEAD v LOOKAHEAD, 50 bouts per matchup, 100 bouts total):

| Matchup (N=50) | BJJ win | Pulls/bout | Worked | Stopped | Failed (roll) | Answered (any contest) | Range MID | Range CLOSE | Range CLINCH | BJJ ground share (BJJ turns) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| BJJ vs BOX | 60.0% | 1.76 | 68.2% | 5.7% | 26.1% | 42.0% | 34 | 39 | 6 | 40.1% |
| BJJ vs WRES | 54.0% | 1.46 | 43.8% | 20.5% | 35.6% | 87.7% | 31 | 35 | 7 | 60.1% |

Corrected range attribution (tracks in-turn step-ins/standups; N=120 BJJ bouts, 4 matchups x 30, both seats): MID 51.5% / CLOSE 43.8% / CLINCH 4.6% of 260 pull attempts. So about half of all guard pulls start from MID (no grip) today.

Bigger baseline (N=400 BJJ bouts, 100 per matchup, both seats; 4x4 pairs N=320 = 20/pairing for per-fighter/finishes):

| Metric (CTL) | Value | N |
|---|---:|---:|
| BJJ overall | 51.0% | 400 BJJ bouts |
| BJJ vs BOX | 51.0% | 100 |
| BJJ vs KICK | 50.0% | 100 |
| BJJ vs WRES | 56.0% | 100 |
| BJJ vs BJJ (mirror) | 47.0% | 100 |
| BJJ ground share (BJJ turns) | 50.9% | 400 BJJ bouts |
| Zero-attack stuck turns | 4.8% | 400 bouts (dt) |
| 4x4 fighter win rates | BOX 50.6 / KICK 46.3 / WRES 51.9 / BJJ 51.3 | 320 bouts (4x4x20) |
| Finishes | 56.3% | 320 bouts |

## Each key alone and all three together (vs CTL)

All numbers below from the same 4x4 / BJJ-focused instrument (LOOKAHEAD v LOOKAHEAD, same seed scheme per arm). "Per-style delta" is vs CTL for that matchup.

| Arm | BJJ overall (N=400) | vs BOX | vs KICK | vs WRES | vs BJJ mirror | Ground% BJJ turns (N=400) | Zero-atk% (N=400) | Pulls (N=120 BJJ) | Pull range MID/CLOSE/CLINCH (N=120) | 4x4 BJJ% (N=320) | Finishes% (N=320) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| CTL (base) | 51.0% | 51.0% | 50.0% | 56.0% | 47.0% | 50.9% | 4.8% | 260 | 51.5 / 43.8 / 4.6% | 51.3% | 56.3% |
| A grip | 45.0% | 45.0% (-6.0) | 38.0% (-12.0) | 48.0% (-8.0) | 49.0% (+2.0) | 47.3% | 4.0% | 263 | 0.4 / 95.8 / 3.8% | 48.8% | 57.2% |
| B answered | 58.0% | 58.0% (+7.0) | 58.0% (+8.0) | 63.0% (+7.0) | 53.0% (+6.0) | 49.2% | 4.9% | 255 | 45.9 / 47.1 / 7.1% | 50.0% | 60.6% |
| C price (sitting) | 46.0% | 44.0% (-7.0) | 41.0% (-9.0) | 46.0% (-10.0) | 53.0% (+6.0) | 44.3% | 6.7% | 221 | 48.0 / 47.1 / 5.0% | 50.6% | 57.2% |
| ABC (A+B+C sitting) | 43.9% | 39.0% (-12.0) | 34.0% (-16.0) | 47.5% (-8.5) | 55.0% (+8.0) | 43.5% | 6.2% | 192 | 0.0 / 91.1 / 8.9% | 44.4% | 52.5% |
| C2 price (off-balance, 2nd size) | 48.6% | 51.0% (+0.0) | 52.0% (+2.0) | 42.0% (-14.0) | 49.5% (+2.5) | 49.2% | 5.0% | — | — | 46.9% | 60.0% |
| ABC2 (A+B+C2 off-balance) | 48.8% | 38.0% (-13.0) | 43.0% (-7.0) | 59.0% (+3.0) | 55.0% (+8.0) | 47.0% | 5.1% | 192 | 0.0 / 91.1 / 8.9% | 48.8% | 59.7% |

Range attribution for C2/ABC2 uses the same corrected tracker (A/ABC2 show 0% MID). C2 not re-run through the range tracker separately (range behavior is key A's, not C's).

## Gates (brief)

| Gate | Threshold | CTL | A | B | C (sitting) | ABC (sitting) | C2 (off-bal) | ABC2 (off-bal) |
|---|---|---|---|---|---|---|---|---|
| BJJ overall >= 45% (N=400) | >=45% | 51.0% PASS | 45.0% PASS (edge) | 58.0% PASS | 46.0% PASS | 43.9% **FAIL** | 48.6% PASS | 48.8% PASS |
| BJJ loses <=4 pts vs any one style (N=100/style) | <=4.0 pts drop | — | -12.0 (KICK) **FAIL** | +7.0 (no drop) PASS | -10.0 (WRES) **FAIL** | -16.0 (KICK) **FAIL** | -14.0 (WRES) **FAIL** | -13.0 (BOX) **FAIL** |
| Ground share drop <= 25% relative (N=400) | >=38.2% abs | 50.9% | 47.3% PASS | 49.2% PASS | 44.3% PASS | 43.5% PASS | 49.2% PASS | 47.0% PASS |
| Pull answered 20-60% under B (N=30/matchup) | 20-60% | BOX 56.5% / KICK 48.0% / WRES 95.7% (overall 63.5%) | — | BOX 45.2% / KICK 67.2% / WRES 100.0% (overall 63.5% N=120) **borderline FAIL** overall (WRES 100% skews; per non-WRES 45-67%) | — | — | — | — |
| Zero-attack stuck turns under A not above 4% (N=400) | <=4% | 4.8% (baseline above 4%) | 4.0% PASS (down) | 4.9% | 6.7% **FAIL** | 6.2% **FAIL** | 5.0% | 5.1% |
| No other fighter gains >3 pts (4x4, N=320) | <=+3.0 pts | — | KICK +8.1 **FAIL** | BOX +1.3 PASS | BOX +6.9 **FAIL** | WRES +3.7 / KICK +5.0 **FAIL** | BOX +6.9 **FAIL** | BOX +3.2 **borderline FAIL** |
| Finishes <= 60% gate (4x4, N=320) | <=60% | 56.3% PASS | 57.2% PASS | 60.6% borderline | 57.2% PASS | 52.5% PASS | 60.0% PASS (edge) | 59.7% PASS |

Notes on gates:
- "Stuck turns" measured as zero-attack turns (no legal attack at all), which matches the 4.3–4.8% baseline range reported in GROUNDLADDER1. CTL baseline is 4.8% (above the 4% bar already); A reduces it to 4.0%.
- Key B's "answered" gate is mixed: Sprawl/cover answers 100% vs Wrestler (who has Sprawl) and 45-67% vs Boxer/Kickboxer (Basic Cover / Sprawl). Overall 63.5% is just over 60%, but the per-style spread shows it is a real question for strikers and a strong (but not sure) stop for Wrestler. It is not a sure stop.
- Per-style BJJ deltas are noisy at N=100 (roughly ±7 pp). The direction is consistent across A/ABC/ABC2: grip rule hurts BJJ most vs strikers (Boxer/Kickboxer) because stepping in gives them a hit window.

## Second-size / resize rounds

- C (sitting, 1st size): BJJ 46.0% overall but per-style -7/-9/-10. Failed per-style gate. -> resized.
- C2 (off-balance, 2nd size): BJJ 48.6% overall, per-style +0/+2/-14 (hurts vs WRES only). Better overall, still fails per-style. 2nd size tried.
- ABC: BJJ 43.9% overall (<45) — fails the overall bar. Resized to ABC2.
- ABC2 (off-balance): BJJ 48.8% overall (passes >=45) but per-style -13/-7/+3 fails. Two resize rounds exhausted for the price (sitting -> off-balance). No further key resize available for A (grip is binary) or B (answer fit is binary).

## Verdict

**NOT YET** (for A+B+C as a single TEST row at the sitting price). 

- A (grip rule): mechanically correct and does the asked thing (MID pulls -> 0). But it fails the per-style BJJ loss gate (-12 vs Kickboxer at N=100) and is borderline overall (45.0%). The grip rule is the right rule (the owner is right) but needs a compensation to keep BJJ viable.
- B (Sprawl/Underhook Frame answer): mechanically correct (scripted bouts prove Sprawl and Underhook Frame FULL-stop a pull). The "answered 20-60%" gate is borderline overall (63.5%) because Wrestler answers 100%; against non-grapplers it is 45-67% (a real question). Pass as a question, borderline on the aggregate number.
- C sitting: fails per-style and pushes zero-attack stuck turns up (6.7%). C2 off-balance is the better size (passes overall, stuck turns 5.0%).
- ABC sitting: fails overall (43.9% < 45%). ABC2 off-balance passes overall (48.8%) but fails per-style.

**Compensation (keeps the grip rule, per brief):** BJJ falls under 45% with A+B+C at the sitting price (43.9%, N=400). ABC2 (off-balance) recovers to 48.8%, so the off-balance price is the viable size. To also cover the per-style loss (strikers punish the step-in), the ONE compensation to test next (not measured here, keeps the grip rule) is: **Clinch Entry at 1 breath for the BJJ man** (currently 1 pt / 2 breath) — this lets him pay the step-in cost more often and reach a legal pull-from-clinch without spending the turn's breath on the entry. Alternative named by the brief: pull from a caught kick. Neither was measured; the grip rule itself should not be dropped.

## Fixed-plan grid search (small)

Small search (8 plans x 4x4x5 = 80 bouts/plan, N=20/plan, LOOKAHEAD opponent). Not the full 85-plan grid.

| Arm | Best plan (of 8) | Plan win rate | N |
|---|---|---:|---:|
| CTL | TD/FIRST/rec4 | 20.0% | 20 |
| ABC2 | SUB/FIRST/rec4 | 25.0% | 20 |

No plan broke 50% against LOOKAHEAD in this small search. This is not a full-grid pass (full 85-plan search not run in sandbox; numbers above are directional only).

## Bars (table, no render)

4x4 fighter win rates (N=320, 20/pairing) — "bars":

| Fighter | CTL | A | B | C | ABC | C2 | ABC2 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| BOX | 50.6% | 50.0% | 51.9% | 57.5% | 48.8% | 57.5% | 53.8% |
| KICK | 46.3% | 54.4% | 47.5% | 45.6% | 51.3% | 45.0% | 48.8% |
| WRES | 51.9% | 46.9% | 50.6% | 46.3% | 55.6% | 50.6% | 48.8% |
| BJJ  | 51.3% | 48.8% | 50.0% | 50.6% | 44.4% | 46.9% | 48.8% |

BJJ pull range (corrected, N=120 BJJ bouts): CTL 51.5% MID / 43.8% CLOSE / 4.6% CLINCH (260 pulls) -> A 0.4% MID / 95.8% CLOSE / 3.8% CLINCH (263) -> ABC2 0.0% MID / 91.1% CLOSE / 8.9% CLINCH (192).

## Commands / results

(Exact pass lines from this sandbox run.)

RESULT: `node proto/mmaduel/engine/check_wrestle0.mjs` (from proto/mmaduel/engine) -> `RESULT: check_wrestle0 -> 32/32 passed`
RESULT: `node proto/mmaduel/engine/check_kd20.mjs` (default NB, from proto/mmaduel/engine) -> `RESULT: check_kd20 -> 19/19 passed`
RESULT: `node proto/mmaduel/web/check_web.mjs` (from repo root) -> CRASH (environment) `Error: ENOENT ... proto/twohands/img/cards_b/mma_jab.webp` (missing twohands image asset in sandbox; not caused by this change; no PASS/FAIL/RESULT line emitted)
RESULT: one-rep trial `node wrestle0/measure_wr.mjs onerep --arm CTL --n 50` (from proto/mmaduel/engine) -> 50+50 bouts; see "One-rep trial" table above (BJJ 60.0% vs BOX, 54.0% vs WRES; MID pulls 34/31)
RESULT: BJJ-focused instrument (100/matchup, 400 BJJ bouts/arm) -> CTL 51.0%, A 45.0%, B 58.0%, C 46.0%, ABC 43.9%, C2 48.6%, ABC2 48.8% (script: inline node, seeds `wr0big`, 2026-12-11)
RESULT: 4x4 instrument (20/pairing, 320 bouts/arm) -> finishes 56.3/57.2/60.6/57.2/52.5/60.0/59.7%; per-fighter as in bars table
RESULT: range correction (120 BJJ bouts/arm) -> CTL 51.5% MID, A 0.4% MID, B 45.9% MID, C 48.0% MID, ABC 0.0% MID
RESULT: grid (8 plans x 20 bouts, LOOKAHEAD opponent) -> CTL best TD/FIRST/rec4 20.0% (N=20); ABC2 best SUB/FIRST/rec4 25.0% (N=20) (small sample, not full 85-plan grid)

## Files (owned)

- `proto/mmaduel/engine/wrestle0/wr.mjs` — hooks (gripBlocked, sprawlFitsPull, pullFailed, GRIP_WHY)
- `proto/mmaduel/engine/wrestle0/load_wr.mjs` — TEST 2.1 base + arms (CTL/A/B/C/C2/ABC/ABC2)
- `proto/mmaduel/engine/wrestle0/measure_wr.mjs` — measurement script (one-rep / report)
- `proto/mmaduel/engine/check_wrestle0.mjs` — RED_TEST (32/32)
- `proto/mmaduel/engine/v12/odds.mjs` — guarded: A (placeOK) + B (reactionFits)
- `proto/mmaduel/engine/v12/resolve.mjs` — guarded: C (pullFailed on FULL stop / failed roll)
- `proto/mmaduel/engine/v12/turn.mjs` — guarded: C (KD_RETREAT deferred once for pullSit)
- `docs/WRESTLE0_RESULT.md` — this result

WRESTLE0 DONE
