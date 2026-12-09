# TASK RUNDESIGN4 - the run design, round 2: answer both critics (S604)

Status: DONE (S604, collected; S610 marked it so the visual-gate check stops listing a finished brief)

Kind: design (no code). Model: Opus 5.5, high. Seat: console worker (PC) - read `ops/research/WORKER_S566.md` first.
Discipline: Puncher's Chance design. Estimate: 2-3 hours.

## Why
His ask (Q-416 "proper design for each mechanism first", Q-417). Round 1 (RUNDESIGN3, the nine RUN_*_S604.md pages + overview)
scored, from two fresh critics: critic A (code-checked) whole run DEPTH 5 / BALANCE 4 - "rework the design, not the presentation";
critic B (player's eye) DEPTH 6 / BALANCE 5. Bar: 7+ DEPTH from both. Read both reviews WHOLE: docs/runcrit1/CRITIC_A.md and
CRITIC_B.md, and look at their drawn drafts (critic_a_draft.png, critic_b_draft.png - open with the file tool).
Also read ops/research/LEVERS_SCOPE_S604.md: the card fight's own levers are too small (one fixed plan wins 72%; no choice moves
a bout 5) - critic A's "the run's choices are mostly not the cause of the bout's result" is the same root. LOCK3 is fixing it.

## Do
1. Make a table: every item on both critics' "to reach 10/10" lists and every dead branch critic A's code check found -> your
   answer (done on page X / dropped because ... / waits on LEVERS because ...). No item silently skipped.
2. Revise the pages in place (ops/research/RUN_*_S604.md + RUN_OVERVIEW_S604.md), plain words. At least, decide and write:
   - the cost of a pick: the ring cap (8 v B's 6 from bell 1) - pick one and argue it with the code (no hand dealt, TUNE.cd 0);
   - +1 STAT as a timing choice (one an act, B's 5) and its value said on the card (critic A: +1 power is lumpy);
   - SKIP made real or removed; DOUBLE priced so always-DOUBLE is within +-4 of always-NORMAL (B's 6: the knock benches a card);
   - two numbers on every draft card (v the next man, v the act's boss) instead of one NEXT %;
   - bosses from a pool (3 an act), shown on the map from the start, each habit NOT beaten by the basics alone (critic A);
   - every sharpen fork re-checked against fight4_rules.mjs: a fork that copies today's rule or never fires is replaced (A's list:
     Stopping Jab, Hook into the Slip, Switch Hook, Under the Guard, Long Cross / Measuring Body Jab, Parry...);
   - the after-bout card report (per card landed / damage / branch and trait firings / never in range) as its own screen.
3. A short `## Depends on LEVERS` section in the overview: which pages only reach 7 once a single choice can move a bout by 5
   (what number each needs from LEVERS1).
4. Walk one run again by hand (the overview's one-rep trial) on the revised rules; count SKIP / DOUBLE / STAT picks.
5. `docs/RUNDESIGN4_RESULT.md`: the item table, what changed per page, the walk's counts, open taste questions for the owner (at
   most 3, one line each with the choices), `RUNDESIGN4 DONE`. Commit on branch `rundesign4`, push. Do not merge.

## Feedback loops
As round 1 (win -> better pick, gym meta -> easier runs, ghosts, removal/ring cap) plus: a boss pool shown from the start -> the
player drafts only against the boss -> the next-man fights get easy -> cap: v next and v boss both shown, the act's other fights
rise a rung. One-rep trial: the walk (step 4) before any number is quoted.

## Not allowed
No code, no probe run on the engine (LEVERS first). Nothing opens on his monitors. Never the real-time mix.

## Contract
- OWNS: ops/research/RUN_TRAINDRAFT_S604.md, ops/research/RUN_COACHES_S604.md, ops/research/RUN_SHARPEN_S604.md,
  ops/research/RUN_SCHOOLS_S604.md, ops/research/RUN_SIGNATURE_S604.md, ops/research/RUN_BELTS_S604.md,
  ops/research/RUN_WEEK_S604.md, ops/research/RUN_GHOSTS_S604.md, ops/research/RUN_GYM_META_S604.md,
  ops/research/RUN_OVERVIEW_S604.md, docs/RUNDESIGN4_RESULT.md
- RED_TEST: - (design: round 1 scored 5/4 and 6/5)
- REGRESSION: none (no game code)
- VISUAL: none (mock-ups after the critics pass)

## Prior research / What would a human do? / Prefab check
RUNDESIGN1/2/3, ROADCRIT1, both RUNCRIT1 reviews, LEVERS_SCOPE_S604, PROGRESSION_SCOPE_S597, ARTS_SCOPE_S601. A designer takes
both reviews line by line, kills what is dead, and keeps the skeleton both critics liked (school -> coach days -> boss prep ->
traits). No prefab (design).
