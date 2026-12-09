# TASK NWCOMPARE1 - the four New World-style designs side by side, for the owner's pick (S609)

Kind: design comparison (read + write, no code). Model: Opus 5.5. Seat: console worker, main checkout (commit by pathspec).

## Why
The owner (S609): "can you follow new worlds combat scaling and design with skill trees abilities and everything . also pass the
idea to the other agents so they can coome up with their design ideas". Four seats answered blind, from the same brief
(ops/research/TASK_NWBUILD1_DESIGN.md): ops/research/NWBUILD1_FABLE.md (depth 7.5 self), NWBUILD1_OPUS.md (7), NWBUILD1_ANTIGRAVITY.md
(8.0, written with file tools only - its New World facts are [memory]), NWBUILD1_ARENA.md (7.5, 1,512 lines).

## Do
1. Read all four whole. Check their New World facts against each other; where they disagree, open a source and say which is right.
2. One comparison page `docs/NWBUILD1_COMPARE.md`, for the owner (plain words, no jargon, little text, tables):
   - Where all four agree (that is the backbone).
   - Each real FORK as a decision for him: e.g. can points buy Reads (Fable yes / Opus no), build kept across runs or reset each run
     (Opus resets), how many arts at once, attribute names, armour weight as weigh-in / Fight Load, map size and stops. For each fork:
     the options, which seats chose what, what each costs in balance (our gates: fixed-plan grid, Read premium >= 8, fighters
     45-55), and Claude's recommendation with the reason.
   - The best single idea from each seat that the others lack.
   - A recommended combined design in one page (attributes, scaling, trees, signatures, map), every number marked [proposal].
   - The risks the four agree on, and what to measure first on the bot instrument (the greybox order).
3. One picture `docs/nwcompare1/compare.png`: a 1920x1080 HTML page (CSS only, no images, no glow) rendered with
   `python tools/render_mockup.py docs/nwcompare1/compare.html` - the forks as cards he can read at a glance. Open the PNG with the
   file read tool and check nothing is cut.
4. Board questions: at most the 3 forks that need HIS taste, each with `python ops/Tools/agent_comms.py ask "<<=20 words>" --options
   "a|b" --attach E:/FightCamp/Lean/docs/nwcompare1/compare.png` (each option <= 5 words).

## Feedback loops
None: a comparison; nothing is built or measured.

## Not allowed
No code, no rules or content change, no build. Never git add -A, reset --hard, checkout ., clean or a bare stash. Commit only your
own files by pathspec, git pull --rebase, push.

## Contract
- OWNS: docs/NWBUILD1_COMPARE.md, docs/nwcompare1/, ops/AgentComms/questions.json (the board asks)
- RED_TEST: none (a document)
- REGRESSION: none
- VISUAL: docs/nwcompare1/compare.png (opened)

Last line `NWCOMPARE1 DONE`.

## Prior research
docs/ARTS_SCOPE_S601.md, docs/DEADTURN2_RESULT.md, memory: a pass needs a grid SEARCH for the best fixed plan; fun is rated only
after play.

## What would a human do?
A lead designer reads four pitches, lays the shared spine on the table, turns each disagreement into a clear either / or with its
cost, recommends one combined plan, and asks the producer only the taste calls.

## Prefab check
None.
