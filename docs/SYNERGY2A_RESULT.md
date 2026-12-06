# SYNERGY2A — incomplete (Node only)

This branch is a **work in progress, not a balance recommendation**. No effect or stance size has passed a probe. All implemented stance switches default to zero. No Godot or .gd files were touched.

## Implemented so far

`stance`, `stOpen`, `stLiver` and `stSparred` are opt-in TUNE fields. With `stance` on, opposite stances change the named hit and crit parts; missing stance means orthodox. `f.stance = 'southpaw'` opts a fighter into southpaw, and `f.sparredSouthpaws` opts him into sparring. The body-liver rule uses the left hand: orthodox lead or southpaw rear, in an opposite-stance matchup. It does not apply to kicks. The size 10 used in checks is a **test input**, not a selected balance size. The branch does not assign a population of southpaws.

The existing SYNERGY1B zero-switch regression passed, and the new `stance_check.mjs` compares complete seeded log/result/stat fingerprints for 36 same-stance bouts, including two explicitly southpaw fighters. The core check includes red effect-earning scenarios through actual lead/answer resolution. Events are expected as `fx: 'picked' | 'deadArm' | 'cutOff', event: 'fire'`.

## Probe status — both bot levels, both syPay settings

None of these arms was measured. The 20-bout all-on trial, fixed-plan search, 120-bout rows, same-seed controls, second-seed confirmations, victim-answer comparisons, and combined passing arms have **not** been run. A dash is not a pass.

| Arm | Fixed plan <=60% lv1 / lv2 | Early movement within 5 points lv1 / lv2 | Fires in 10–40% of rounds lv1 / lv2 | Victim answer lv1 / lv2 | Verdict / size |
|---|---|---|---|---|---|
| Picked Apart | — / — | — / — | — / — | — / — | NOT IMPLEMENTED; no size |
| Dead Arm | — / — | — / — | — / — | — / — | NOT IMPLEMENTED; no size |
| Cut Off the Ring | — / — | — / — | — / — | — / — | NOT IMPLEMENTED; no size |
| Open stance | — / — | — / — | — / — | — / — | IMPLEMENTED, NOT PROBED; no size selected |
| Outside foot | — / — | — / — | — / — | — / — | NOT IMPLEMENTED; no size |
| Liver side | — / — | — / — | — / — | — / — | IMPLEMENTED, NOT PROBED; no size selected |
| Sparred it | — / — | — / — | — / — | — / — | IMPLEMENTED, NOT PROBED; no size selected |

The firing-rate and victim-answer bars for stance sub-arms need a documented interpretation before declaring a pass: they are continuous matchup rules rather than the three once-per-round triggered effects. Do not silently omit these bars.

## Next step

Implement the three effects, the ring track and outside-foot step with fighter-visible meters, caps and expiry. The new effect after-hook must run **before** `syAfter`'s `if (!x) return`, so that it works when SYNERGY1B is off. Add complete effect, cooldown/expiry, defender-answer, mirroring and bot-legality tests, without removing existing tests. Make the red core check green before running the prescribed one-rep trial, then the fixed-plan search and both levels of population probes, each with and without passing-size syPay, paired controls and confirmations. Do not merge this draft.

## RESULT lines

RESULT: node proto/twohands/tools/synergy2a/stance_check.mjs -> SYNERGY2A_STANCE_CHECK ok=37 bad=0
RESULT: node proto/twohands/tools/synergy1b_test.mjs -> SYNERGY1B_TEST PASS n=329
RESULT: node proto/twohands/core/fight4_kick_check.mjs -> KICK_CHECK ok=55 bad=0
RESULT: node proto/twohands/core/fight4_check.mjs -> FIGHT4_CHECK ok=161 bad=4
RESULT: SYNERGY2A balance probe -> NOT RUN

SYNERGY2A FAILED: three effects and outside foot are unimplemented; the core check is red and the required balance probes were not run
