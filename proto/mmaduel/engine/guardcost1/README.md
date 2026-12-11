# GUARDCOST1 instrument

This directory keeps the probe isolated from the shipped LIVE and TEST rules files.

- `G0`: unchanged ruleset control.
- `G1`: `rules.rxBreathGuard = 1`, using the existing Guard answer cost hook.
- `G2`: `rules.gc1BreathGuardOnSoak = 1`, charged once on the first actual Guard-pool soak. This is a probe-only key because `rxBreathGuard` charges on set, not on soak.
- `load_gc1.mjs` loads the current LIVE 1.9 or TEST 2.1 content. `sim_gc1.mjs` adds the conditional G2 cost after the slot in which the pool soaks. An unfunded G2 fee at zero stamina is logged and does not overdraw.
- `run_gc1.mjs` produces KD20-compatible rows under ignored `.cache/guardcost1/rows` (or `MMA_ROWS`). `tables_gc1.mjs` writes summaries to `docs/guardcost1/tables.md`; raw rows are not committed.

For G2, the resolver applies the fee only on a real soak. The existing LOOKAHEAD valuation accepts a fixed Guard breath price; its decision call temporarily sees a potential 1-breath price, restored before resolution. This avoids treating G2 as free in bot choice while keeping the rule's actual trigger conditional.

## Current measurement status

The required 50-bout LIVE 1.9 G1 Boxer v Kickboxer screen crossed the 8% stop threshold: the Boxer had 12.50% E+S stuck turns and the separate zero-breath/no-attack rates were 22.78% Boxer / 15.63% Kickboxer. Per the task, do not run `measure_gc1.mjs --full` from this state. Full pairs, premium, grid, selected plans, and TEST 2.1 lanes were not run; the screening result is in `docs/GUARDCOST1_RESULT.md` and `docs/guardcost1/tables.md`.
