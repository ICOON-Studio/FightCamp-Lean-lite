# PROGRESS2_RESULT - phases 1-2 of the progression plan (S597)

The plan: ops/research/PROGRESSION_SCOPE_S597.md. Phases 1 (the scope + the walk) and 2 (the probe) as far as they ran.
Prior research followed: DESIGN_PROGRESSION1 (L1, L2, L3, L7), PROGP2/PROGP4's verdict (no cheaper/faster pair beyond the
overhand passes two seeds - so no such pairs are proposed).

## How it was run
- The walk: tools/career_harness.gd (sensible player, n=2, 60 weeks, pro=1, news=1) through godot_slot -> docs/progress2/walk_harness.txt;
  screens on the hidden desktop through tools/jump_snapshot.gd (training, fight, pro, proladder, staff) -> ops/previews/s597_progress2/.
- The probe: proto/twohands/tools/progress2_probe.mjs on the card fight's own rules (fight4_rules.mjs, no rule file edited: each man's
  dealt list is set after newGame). Population: silk / iron / ghost, every ordered pair incl. the mirror, corners swapped every bout,
  the house odds bot level 1 on both corners **at N=20 plans (the house uses 60)** - a bout took ~5 s at 60 on a busy PC (RAM 88-91%),
  so N=20 was taken to fit; one-rep trial first (probe=trial: one printed bout of each pairing). Rows: docs/progress2/probe.jsonl,
  summed by proto/twohands/tools/progress2_agg.mjs. 95% ranges are binomial on all bouts of the row.

## Numbers
| Probe | Bar | Result | Verdict |
|---|---|---|---|
| P1 10 cards v the 4 row-1 cards (same men, both corners) | 55-70% | **58.2% +/- 3.1** (n=960; seeds 59.6 / 63.8 / 51.9 / 57.5); 33% end early | **PASS** - learning helps, never decides alone |
| P2 the in-bout gain is capped | cap binds; Usable in 2-3 weeks of pads | throws a bout per card (3 rounds, 10-card man): 2.6-5.1 (P1 rows) - at +0.5 a landed throw a card earns ~1-2 a 3-round bout, so the +2 cap binds in long bouts; pads: uppercut Usable at d14 (M38), body hook d21 (M43), check hook d28-35 (M35) in the walk | **PASS on pace**; the 12-round throw count did not run (stopped, below) |
| P3 a boxer with check + teep (kicking 4) v a full kickboxer, kickboxing bout | 25-45% | **50.6% +/- 4.5** (n=480; seeds 50.8 / 50.4); 55% end early; the hybrid threw the teep 0.6 a bout | **FAIL** - the kick cards give the kickboxer no edge over a boxer with only the check and the teep |
| P4 Sharp: Overhand or Right Hook (Sharp Cross pick); +5 hit plain step v Usable; cheaper v +hit on the overhand | no pick by 80%+; step 52-58% | **not run** | stopped - see below |
| P3 control: pure boxer (kicking 3) v kickboxer; P1b 6 v 4 | - | **not run** | stopped |

## What stopped
The REPL's 2-hour limit ended the first probe queue after P1 and P3; the restarted background runner was then stopped by
Claude Code because the PC was critically low on memory. It was NOT restarted (the tool says: only on request). The remaining
rows are queued in E:/FightCamp/wt_tmp/PROGRESS2/queue.txt (run: `sh E:/FightCamp/wt_tmp/PROGRESS2/runner.sh`, ~1.5-2 h at 2 jobs).

## What the numbers say for the plan
- Track b (cards grow with training) holds on P1 and the pace: build-worthy once P4 has run.
- Track c (sports unlock) cannot reach its bar today: in the card fight's kickboxing deck a boxer who knows two kick moves does as well
  as a full kickboxer, so opening the kick branch would change nothing in the bout. This is KICKFIGHT1's own bar too (boxer-deck v
  kickboxer-deck 25-45%); its result is not committed yet. Track c waits until KICKFIGHT1's kicks pass that bar (then P3 again).
- So the critics (phase 3) were NOT launched and the board question was NOT posted: DEPTH_SCOPE_S534 says the probe first, and one
  bar failed and one did not run. Critic briefs are ready: docs/progress2/CRITIC_BRIEF_A.md / _B.md.

PROGRESS2 BLOCKED: P3 fails (hybrid 50.6% v bar 25-45%: the kick deck gives no edge - KICKFIGHT1's numbers first); P4 not run (stopped for low memory, rerun on request).

## Phase 2 completed (main session, S597 afternoon)
The remaining 22 rows ran (runner.sh from the main session; 7 rows lost to the low-memory stop re-ran one by one). docs/progress2/probe.jsonl
now holds all 28 rows; `node proto/twohands/tools/progress2_agg.mjs docs/progress2/probe.jsonl`.

| Probe | Bar | Result | Verdict |
|---|---|---|---|
| P4 Sharp pick: Overhand or Right Hook | no pick by 80%+ | 51.2% +/- 4.5 (n=480) | **PASS** - a real choice |
| P4 the Sharp step (+5 hit) v Usable | 52-58% | cross 50.0 +/- 4.5, overhand 47.1 +/- 4.5 (n=480 each) | **FAIL** - +5 hit is invisible |
| P4 cheaper overhand v the +hit overhand | neither dominant (45-55) | cheaper wins 58.1 +/- 4.4 (n=480) | **FAIL** - the cheaper upgrade is simply better |
| P3 control: pure boxer v kickboxer | - | 47.5 +/- 8.9 (n=120) | kicks give no edge either way (KICKFIGHT1's 45.5 on its own probe) |
| P1b 6 cards v the 4 row-1 | - | 62.9 +/- 6.1 (n=240) | the step from 4 to 6 cards is most of the 10-card gain |
| 12-round 10 v 10 mirror (control) | ~50 | 51.7 +/- 12.6 (n=60) | sound |

Verdict: track b (cards grow with training) holds on P1 and the pick, but its STEP SIZES fail: the Sharp step is too small and the cheaper
upgrade beats it. Track c waits on KICKFIGHT2 (kicks you can read, the legs count). -> TASK_PROGRESS3 (resize the steps, re-probe P3
after KICKFIGHT2, then the two critics). No critics now (DEPTH_SCOPE_S534: the probe first).
