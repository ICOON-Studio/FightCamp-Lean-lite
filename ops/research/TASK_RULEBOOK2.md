# TASK RULEBOOK2 - our rulebook says exactly what the game does, and a check keeps it true (S615)

Kind: documentation from the code + a check (no rule change, no card change). Model: Opus 5.5, high. Discipline: the MMA duel's
rules as LIVE plays them (proto/mmaduel: engine + the arms and rulings LIVE 1.9 loads; the GDScript port scripts/rules/mmaduel
must agree - mmaduel_rules_match_test), node only, no Godot.

## Why
The owner sent an outside audit of our rulebook (docs/PROPOSAL1_REVIEW_S615.md; his workbook's sheets "Audit and Priorities"
and "Rulebook Revision", 20 sections). Its finding is fair: the rulebook page (docs/allcards/rulebooks/ours.md, written by
docs/allcards/rulebook_ours.py, a tab of his ALL_CARDS Google Sheet) summarises the game and leaves the exact order and the
edge cases unsaid, so a reader cannot tell what is decided. The game HAS decided them - in code. This task writes them down
from the code, and adds a check so the page cannot drift from the game again.

## Do
1. For each point below, find what LIVE 1.9 really does (the rules file + rulings.json + every arm LIVE loads - not the bare
   v1 engine, which differs: e.g. it draws 1 card a turn and limps at legs 8), prove it with a tiny scripted bout or state
   (the check_*.mjs pattern: `bare()`, `give()`, `playCard()`), and write ONE plain line for the rulebook:
   a. THE TURN, numbered: start-of-turn effects, breath back (fatigue, Winded, Gassed), the draw (how many, the hand of 7,
      which card drops), building the strip, when breath and points are paid (at GO or card by card), left to right, his
      turn and the answer windows, what ends with the turn (Focus, Opening, Combo, Off Balance, the Guard pool, Chopped).
   b. BREATH AT 0: can a card be played with less breath than it costs; fatigue once a turn or once a card; when.
   c. A FIZZLE: what makes a card fizzle, and whether its points and breath come back.
   d. ANSWERS: one answer a turn against several attacks; TAKE IT; what a feint does to the answer; an answer against a
      NO ATTACK slot; the order "which attack -> the answer -> full or partial stop -> the Guard -> damage -> knockdown".
   e. READ: what it shows, the sure stop (which answers count as fitting), the second answer, a revealed card that no
      answer fits, whether unspent Reads carry over the bell.
   f. THRESHOLDS (Rattled, Winded, Limping): the exact numbers, at once or next turn, whether they can clear, whether they stack.
   g. RANGE: the off-range strike - which cards, which neighbour range, the price; what the clinch counts as.
   h. THE GROUND: the position ladder as a list (who may play what from where), what counts as "progress" for the referee,
      whether a failed try resets his count, what the stand-up returns to (range, cage).
   i. SUBMISSION: when the 0-3 track goes up, what takes it down, whether it survives the bell, a position change, a stand-up.
   j. KNOCKDOWN: exactly what happens after one (who chooses, what it costs) under LIVE, and separately under TEST 2.1.
   k. MOMENTUM and CAGE PRESSURE: every gain and loss, the caps, whose track the cage is, what clears it.
   l. THE BELL: everything that changes at the round break, and everything that does not (position, the hand, Reads, statuses).
   m. THE JUDGES: the round's points formula in words, each judge's leaning, when a round is 10-8, level rounds, the bout's tie-break.
2. Put those lines into docs/allcards/rulebook_ours.py in the ten sections it has (keep its shape: build_rulebooks.py and the
   Sheet tab read it), with the numbers READ from the rules files, never typed. Mark anything TEST-only as TEST.
3. proto/mmaduel/engine/check_rulebook2.mjs: one check per line of step 1, named by its letter (RB-a1 ...). Each must FAIL if
   the rule changes (prove three of them on a mutant: change the rule in a copy, the check goes red).
4. Where the code does something the rulebook's plain words CANNOT honestly say in one line, or two files disagree (the
   page engine v the GDScript port), list it in the result as an OPEN POINT for Claude - do not fix a rule here.
5. Regenerate: `python docs/allcards/build_rulebooks.py` (ours.md, RULEBOOKS.xlsx). Do not upload anything (Claude uploads).

## Feedback loops
None: a description and a check of what exists; it feeds no rule.

## Not allowed
No rule, number or card change. No Godot. Never `git add -A`, `reset --hard`, `checkout .`, `clean`, a bare stash. at most 2 node lanes while the watchdog reads GREEN or AMBER and FREE physical RAM is 3 GB or more - pause them under 3 GB free, resume at 4 GB (S615: the PC rests at 78-90% RAM with no game running, so the old 80% line never cleared and stalled RULEIDEAS1). Nothing opens on the owner's screens. Plain words in every rulebook line:
no code names, no key names, "breath" not stamina, "the gym" / "Puncher's Chance" as the game says them.

## Work
Worktree: the sparse node worktree Claude names in the launch prompt, branch rulebook2 from origin/main. Commit by explicit
paths (`git add --sparse` if git refuses a path), push the branch, never merge.

## Contract
- OWNS: docs/allcards/rulebook_ours.py, docs/allcards/rulebooks/ours.md, docs/allcards/RULEBOOKS.xlsx,
  proto/mmaduel/engine/check_rulebook2.mjs, docs/RULEBOOK2_RESULT.md
- RED_TEST: `node proto/mmaduel/engine/check_rulebook2.mjs` -> `RULEBOOK2 checks=<n> fails=0` (new; red on the three mutants)
- REGRESSION: `node proto/mmaduel/engine/check_rulecheck1.mjs`, `node proto/mmaduel/engine/check_kd20.mjs`,
  `node proto/mmaduel/web/check_web.mjs` (or the web check's current path) - unchanged pass lines
- VISUAL: no

## Result
docs/RULEBOOK2_RESULT.md: ONE plain line for the owner first; then the table (point, what the game does, the check's name,
the file and line it was read from), the OPEN POINTS, the test lines as `RESULT: <command> -> <exact pass line>`. Last line
`RULEBOOK2 DONE`.

## Prior research
docs/PROPOSAL1_REVIEW_S615.md (the audit, what is already known: fatigue once a turn at the end of the turn; the judges'
formula in engine/judges.mjs), docs/allcards/rulebook_ours.py (the sources it reads), ops/research/S608_RECONCILIATION_AND_NEXT_WORK.md
and check_rulecheck1.mjs (RULECHECK1: the designers' rule checks), docs/RULEIDEAS1_OWNER_LIST.md. `python
ops/Tools/prior_research.py rulebook rules turn order answers` first.

## What would a human do?
A rules editor sits with the programmer, asks "and what happens if..." for every line of the audit, writes the answer in one
sentence a player understands, and keeps a test beside each sentence.

## Prefab check
None needed.
