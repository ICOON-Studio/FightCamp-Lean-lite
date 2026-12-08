# TASK RULECHECK1 - machine checks on Rules 1.6: reachability, producer / consumer, hidden information, the second answer, every refusal says why (S609)

Kind: checks only (node engine), no rule or content change. Model: any strong coder. Discipline: test engineering, card-game rules.
Seat: console worker on the PC, in the main checkout E:/FightCamp/Lean (it only ADDS its own files; commit them by pathspec:
`git commit -- <your files>`, other sessions work in the same checkout). (Was Arena; moved S609 - no browser seats.)

## Why
The owner's designer sent a reconciliation of the fight rules (docs/S608_RECONCILIATION_AND_NEXT_WORK.md, section 4 "What to keep",
section 6 "Read / hidden information", section 8 "every refusal ... must explain why"). These are the engineering checks it asks
for, run on the CURRENT rules (Rules 1.6 LIVE), not on any older rules package. They find defects; they change nothing.

## Read first
- `proto/mmaduel/engine/rules_v16.json`, `content_v16.json`, `proto/mmaduel/web/rulings.json` (the authority), the engine that
  plays them (`proto/mmaduel/engine/` - the match runner the page uses, its bots, view.mjs = what a player / bot may see).
- `proto/mmaduel/engine/check_tourney1.mjs` and `proto/mmaduel/web/check_web.mjs` as examples of how a check script is written.
- docs/S608_RECONCILIATION_AND_NEXT_WORK.md sections 4, 6, 8.

## Do (one script, `proto/mmaduel/engine/check_rulecheck1.mjs`, helpers in `proto/mmaduel/engine/rulecheck1/`)
1. GRAPH: every position / range a card needs and puts you in, as a directed graph from the content data. Report: cards whose
   source state is never reachable (dead cards), finish cards that cannot be reached, states with no legal action for one side
   (forced idle), states with no way out. Each finding names the card / state ids.
2. PRODUCER / CONSUMER: every status, tag and resource the content or rules declare: who produces it, who reads it. Report any
   declared but never produced, produced but never read.
3. HIDDEN INFORMATION: prove the bots and the fight log shown to the player cannot see the opponent's hidden cards, hand or draw
   order: run bouts where the hidden data is shuffled / replaced after the view is built (a mutation) and show the bot's choices
   and the player log are unchanged; a Read reveals only the one chosen card.
4. THE SECOND ANSWER: across N bouts (>= 500, fixed seeds), a second answer is granted only after a successful Read, at most once
   per opponent turn, never chained; a Read against a feint resolves the same way every time (same seed -> same result) and is
   logged.
5. EVERY REFUSAL SAYS WHY: every illegal play, fizzle, stopped attack and empty result in those bouts carries a reason string the
   page shows (list any without one, by card and case).
6. Determinism: the same seed replays the same bout, log equal.
Output: `RULECHECK1: <n>/<n>` plus a findings table (finding, ids, how found, how many bouts). A finding is NOT fixed here - it is
reported in docs/RULECHECK1_RESULT.md with its evidence. The script must be able to go red: show each check failing on a planted
mutation (a fake dead card, a leaked hand, a double second answer, a refusal with no reason) - mutants listed in the result.

## Feedback loops
None: checks only, nothing they report feeds back into the rules in this task.

## Not allowed
No change to rules_v*.json, content_v*.json, rulings.json, the engine or the page - read only, except the OWNS files. Never delete
or weaken an existing check or test. Commit on main by pathspec and push; never git add -A, never a bare stash / reset --hard / checkout . / clean.

## Contract
- OWNS: proto/mmaduel/engine/check_rulecheck1.mjs, proto/mmaduel/engine/rulecheck1/, docs/RULECHECK1_RESULT.md
- RED_TEST: proto/mmaduel/engine/check_rulecheck1.mjs (red on its planted mutants)
- REGRESSION: node proto/mmaduel/web/check_web.mjs, node proto/mmaduel/engine/check_tourney1.mjs (unchanged, still green)
- VISUAL: none (no screen change)

Every result line: `RESULT: <check> -> <exact pass line>`. Last line `RULECHECK1 DONE`.

## Prior research
docs/S608_RECONCILIATION_AND_NEXT_WORK.md; TOURNEY1 / ANSWER3 (check scripts, the second answer); FIVEFIX1 (refusal reasons).

## What would a human do?
A rules QA engineer writes property checks over the data and the match runner, plants a bug for each to prove it can fail, and hands
the findings list to the designer.

## Prefab check
None needed: plain node scripts on our own engine, no library.
