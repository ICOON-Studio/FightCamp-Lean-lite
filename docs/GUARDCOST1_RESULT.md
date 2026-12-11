The free Guard's balance is unresolved; the LIVE 1.9 G1 screen paid the 1-breath set fee 115 times, but the Boxer exceeded the 8% stuck-turn stop at 12.50%, so the full comparisons were halted.

# GUARDCOST1 result

## Outcome

The required 50-bout Boxer v Kickboxer screen was run on LIVE 1.9 G1 and its first bout log was inspected. The screen crossed the stop line, so no full pairs, premium, fixed-plan grid, selected-plan rerun, or TEST 2.1 measurement was started. This is not evidence that the free Guard is too strong or that G1 passes; it is a screening failure that prevents a safe full comparison under the task's stop rule.

The screen reported 115 Guard pools set and 115 breath paid across 50 bouts (2.30 Guard sets and fees per bout); 163 strike damage was soaked (3.26 per bout). The Boxer had 45 E+S stuck turns in 360 activations (12.50%). That exceeds the 8% stop threshold by itself. The separate zero-breath/no-attack diagnostic was 82/360 (22.78%) for the Boxer and 55/352 (15.63%) for the Kickboxer. See `docs/guardcost1/tables.md` for the complete exact-count table and the unrun-lane status.

## Bars and ten-gate comparison

| requirement | observed status |
|---|---|
| Guard used in 15–50% of turns, by fighter | Not measured: the screening summary did not retain per-fighter Guard-turn counts; full pairs were not run. |
| LOOKAHEAD's Guard-best share | Not measured: requires the full pair instrument. |
| Damage soaked per bout | Screening only: 3.26 strike damage per bout, 50 G1 LIVE bouts; no G0/G2 comparison. |
| Best fixed plan / always-Guard share | Not measured: fixed-plan grid was not started. |
| Fighter movement at most 3 percentage points | Not measured: no full pair lanes. |
| Stuck turns under 4% | Screen does not pass: Boxer E+S 12.50% (45/360); the stop line was 8%. |
| Thinking premium does not fall | Not measured: premium lanes were not run. |
| Finishes at or below 60% | Screening warning: 41/50 finished (82.0%); the ten-gate finish result was not computed. |
| Ten KD20 gates, both rulesets | Not computed; all full lanes were halted after the LIVE G1 screen. |

No PASS/FAIL value is invented for a full-run gate that was not measured. The 82.0% finish share and Guard-soak number above are explicitly the 50-bout screen, not ten-gate estimates.

## Arm semantics

| arm | behavior |
|---|---|
| G0 | Unchanged control object; C9 verified byte-identical logs against `runMatch` on all 16 fighter pairings in LIVE 1.9 and TEST 2.1 (32/32 logs). |
| G1 | Uses existing `rxBreathGuard = 1`; the existing hook charges one breath when the Guard is set. C4 verified a fee even when that attack misses and the pool soaks a later hit. |
| G2 | Uses owned key `gc1BreathGuardOnSoak = 1`; `rxBreathGuard` stays 0. The existing key charges at set time, so it cannot implement “only if the pool soaks”; the owned hook charges once on the first actual `GUARD_SOAK` for that pool, records an unfunded fee at zero stamina, and never overdraws. G2 was not measured in the screening run. |

## Log inspection

In the first LIVE G1 bout, the trace showed the sequence `REACT` (`guard`) → `RX_BREATH` (`sta:1`) → `GUARD_SET` (`n:3`) → `GUARD_SOAK` (`d:1`). Later the Kickboxer started an activation at 0 stamina and logged `AVAIL` class `no_attack`. The task's stop condition was therefore applied; no full lane was run afterward. The transient trace and scratch rows were removed after inspection and are not committed.

## Exact result lines

```text
RESULT: pre-implementation red -> node proto/mmaduel/engine/check_guardcost1.mjs exited 1 (ERR_MODULE_NOT_FOUND: guardcost1/load_gc1.mjs)
RESULT: node proto/mmaduel/engine/check_guardcost1.mjs -> GUARDCOST1 CHECK: 9/9 passed
RESULT: node proto/mmaduel/engine/check_kd20.mjs -> RESULT: check_kd20 -> 19/19 passed
RESULT: node proto/mmaduel/engine/check_rulebook2.mjs -> RULEBOOK2 checks=48 fails=0
RESULT: LIVE19/G1 trial -> ONEREP LIVE19 G1: 50 Boxer v Kickboxer bouts (seats alternate), finishes 41/50, max activations 24, Guard sets 115, damage soaked 163 (3.26/bout), fees paid 115, unfunded fee 0; stuck turns: pressure_boxer E+S 45/360 (12.50%), 0-breath/no-attack 82/360 (22.78%); kickboxer E+S 14/352 (3.98%), 0-breath/no-attack 55/352 (15.63%)
RESULT: stop rule -> STOP_STUCK: at least one fighter exceeded 8%
RESULT: full G0/G1/G2 ten-gate comparison on LIVE 1.9 and TEST 2.1 -> NOT RUN (screen exceeded stop threshold)
```

The first trial output's trailing `DONE onerep` counter incorrectly said 0 bouts because the one-rep progress counter was not incremented. The 50-bout `ONEREP` summary above is the observed run; the counter was fixed afterward, and the trial was not repeated.

GUARDCOST1 DONE

## S616 (Claude, on the PC): the stop was a false trip - the control on the same screen

The brief's stop line (8% stuck turns) was meant against the free Guard's own number, which the screen above did not run.
The same 50-bout Boxer v Kickboxer screen, all three arms, both rule sets (`node guardcost1/run_gc1.mjs onerep --rules R --arm A --n 50`):

| rules / arm | Guard sets | soaked a bout | Boxer stuck (E+S) | Kickboxer stuck | finishes |
|---|---:|---:|---:|---:|---:|
| LIVE 1.9 G0 (free) | 313 | 5.88 | 12.63% (48/380) | 2.12% | 38/50 |
| LIVE 1.9 G1 (1 breath) | 115 | 3.26 | 12.50% (45/360) | 3.98% | 41/50 |
| LIVE 1.9 G2 (1 breath if it soaked) | 142 | 3.72 | 11.90% (45/378) | 3.23% | 39/50 |
| TEST 2.1 G0 | 330 | 6.52 | 0.00% | 0.00% | 49/50 |
| TEST 2.1 G1 | 132 | 3.74 | 0.00% | 0.00% | 49/50 |
| TEST 2.1 G2 | 133 | 3.74 | 0.00% | 0.00% | 49/50 |

The Boxer's 12.6% is LIVE 1.9's own (the free Guard), not the price: neither paid arm raises it. A paid Guard is set 57-63% less
and soaks about 40% less. The full instrument (pairs n=300 a pairing, both rule sets, all arms) runs on the PC lanes next.

## S616 full sample (4,800 bouts an arm), both rule sets
| rules | arm | gates | finishes | nobody beats all three | strikers v grapplers | BJJ |
|---|---|---|---|---|---|---|
| TEST 2.1 | G0 free | 7/9 | 59.5 | FAIL BJJ | 47.5 | 52.5 |
| TEST 2.1 | G1 1 breath | 5/9 | 62.1 (bar 60) | FAIL BJJ | 47.0 | 53.5 |
| TEST 2.1 | G2 1 if soaked | 5/9 | 62.0 | FAIL BJJ | 47.2 | 53.5 |
| LIVE 1.9 | G0 free | 7/9 | 52.0 | FAIL Wrestler | 48.4 | 49.0 |
| LIVE 1.9 | G1 1 breath | 6/9 | 55.4 | PASS | 52.1 | 46.4 |
| LIVE 1.9 | G2 1 if soaked | 6/9 | 55.4 | PASS | 51.7 | 46.8 |
For the owner: a Guard that costs 1 breath is a wash - on LIVE it evens strikers and grapplers and stops the Wrestler beating
everyone; on TEST 2.1 it pushes early finishes over the limit. Tables: docs/guardcost1/tables_*_full.md (kd20/tables_k20.mjs;
Arena's tables_gc1.mjs is broken). GUARDCOST1 DONE
