# TASK RUNCRIT1 - a FRESH critic of the roguelike run design (S604): critic A (code-checked) or critic B (player's eye)

Kind: design critique (no code). Model: Opus 5.5, high. Seat: console worker (PC), a NEW session per critic.
Discipline: Puncher's Chance design. Read `ops/research/WORKER_S566.md` first (worker rules). Estimate: 1-2 hours.

You are a fresh critic: you have not seen how this design was made, and you must not read RUNSCOPE_S604.md, TASK_RUNDESIGN3.md,
docs/RUNDESIGN3_RESULT.md, any other critic's review or any earlier score. Your prompt says whether you are critic A or B.

## Read, in this order
1. `ops/research/CRITIC_PACK.md` and `ops/research/CRITIC_ACCESS.md` - the game as it is.
2. Play one full bout of the card fight: http://127.0.0.1:8797/fight4.html (use the built-in browser pane; never open anything on
   the owner's monitors; if the pane cannot reach it, read proto/twohands/fight4.html and say so).
3. The nine pages ops/research/RUN_TRAINDRAFT_S604.md, RUN_COACHES, RUN_SHARPEN, RUN_SCHOOLS, RUN_SIGNATURE, RUN_BELTS, RUN_WEEK,
   RUN_GHOSTS, RUN_GYM_META (all _S604.md), then RUN_OVERVIEW_S604.md.
Critic A only: read proto/twohands/core/fight4_rules.mjs (CARDS, mkF, answers, newHab) and check every claim the pages make about
the code; you may run `node ops/research/roadcrit2/road2.mjs` (add a strategy to STRAT) - one node process, the watchdog
(`powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`) first.

## Answer, in this order (the brief at the end of RUN_OVERVIEW_S604.md)
1. After your first bout, which draft would you think about longest, which would you click without thinking? Name the dead offer.
2. For each mechanism (draft, coaches, sharpen, schools, traits, belts, week, ghosts, gym): does it show in the next bout, and
   could you tell in the bout that you chose well?
3. Which options are missing, which are useless, what does each change? Would two different players' Title decks differ?
4. Find a line that wins a run without reading anything (always Pads, always the first card, always one path). Critic A: try it
   in road2.mjs and report its belt % against random and against the reader.
5. The feedback loops: which runs away, where is the cap?
6. Score DEPTH and BALANCE out of 10 for each page and for the whole run (NO fun score: nothing is played yet - owner S596), each
   with the list of changes that would take it to 10/10, most important first, specific enough to build (S405).
7. Draw your 10/10 DRAFT screen as a 1920x1080 HTML page and render it: `python tools/render_mockup.py <html> <png>` (open the png
   with the file tool and check nothing is cut by the bottom of 1080). A scene of cards, at most four facts a card (owner S544).

## Write
`docs/runcrit1/CRITIC_<A|B>.md` (scores table first, then the answers) and `docs/runcrit1/critic_<a|b>_draft.html` + `.png`.
Commit on branch `runcrit1<a|b>` (`git add -- <your files>`), push, end with `RUNCRIT1<A|B> DONE`.

## Feedback loops
None of your own (a critique). You must name the design's loops in answer 5.

## Contract
- OWNS: docs/runcrit1/
- RED_TEST: - (critique)
- REGRESSION: none (no game code)
- VISUAL: the 10/10 draft png, opened by the critic and by the launching session

## Prior research / What would a human do? / Prefab check
A critic reads only the game and the pages (fresh by design). A human reviewer would play first, then read, then try to break it.
No prefab (critique).
