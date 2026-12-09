# TASK COMBO1 - deeper combos on the strip we already have: count trigger, strip-position buff, feint broadcaster (S606)

Status: DONE (S606, collected; S610 marked it so the visual-gate check stops listing a finished brief)

Kind: rules probe (JavaScript engine + bots + measurement; the page is not changed). Model: Opus 5.5, high.
Discipline: card-battler combo design (triggers, engines), balance. Seat: console worker (PC). Read `ops/research/WORKER_S566.md`
first. Work in the NEW worktree `E:/FightCamp/wt/combo1` on branch `combo1` cut from origin/main. Node only, at most 2 node
processes. The watchdog before EVERY batch (`powershell -NoProfile -ExecutionPolicy Bypass -File E:\FightCamp\Lean\ops\Tools\pc_watchdog.ps1 -Once`;
RED = wait 5 min). Two other workers edit the engine beside you: GUARDPOOL1 and SIGNATURE1.

## Why
The owner: "do same analysis on lonestar installed on e to learn deaper combos and synergies". The Lonestar read
(docs/deckref/lonestar/REPORT.md, combos.csv, synergy_graph.csv) found how its combos go deep: effects fire on EVENTS other
effects produce; broadcasters fire their neighbours; count triggers and value triggers; the grid is the wiring. Its "10 combo
rules we could use" names three that need NO new resource - only the strip we have. Today few of our cards feed others (lesson 6,
docs/deckref/LESSONS.md); all five designers want engines (DESIGNREV1). Name in everything he reads: Puncher's Chance.

## Do
Base = v14 (`loadV14()`), MMACORE4 / READCARD1's fighters, seeds, bots and instrument. Each rule a NEW flag, default off; each alone,
then the best pair, then all three.
1. COUNT (Lonestar Tripower): every 3rd landed strike in a round fires a bonus on the next strike (+2 damage, or a status you pick);
   the count shows on screen (log COUNT p n). Reset at the bell; once per activation.
2. LINK (strip position): a card buffs the card AFTER it on the strip when both are played - a set-up / level change then the
   follow-up (e.g. a body shot then a head shot +1 hit or +1 damage; a teep then a low kick that cannot be checked). Define the
   pairs as DATA (a small `links` table on cards: family A then family B -> effect), 6-12 links across the four decks; the page
   will draw them as an arrow between slots.
3. BROADCAST (Overclock Driver): the feint, if it is in the strip, fires the "if it lands" effects of the cards on both sides of it
   even if they are blocked - once a round.
Bars (full instrument): release gates >= 9 of 10; Read premium >= 8; oracle >= 65; best fixed plan <= 60 (grid includes "always
the linked pair", "jab-jab-jab for the count"); each fighter 45-55; strikers v grapplers 47-53; finishes 45-60; draws <= 2%.
NEW bars: each rule is USED (fires in 30%+ of bouts by the thinking bot) and CHANGES PLANS (the thinking bot's strips differ from
v14's in 20%+ of turns), and the thinking bot beats GREEDY by more than on v14 (combos reward planning).

## Feedback loops
- Count: landed strikes -> bonus -> more damage -> he is rattled -> more strikes land -> more counts. Cap: once per activation,
  reset at the bell; report damage per round by round.
- Link: a pair that always lands becomes the one plan. Cap: the fixed-plan grid includes every pair; links fire only when BOTH land.
- Broadcast: a feint makes blocked cards pay -> answering is worth less -> the Read premium falls. Cap: once a round; report the
  Read premium per arm and stop if it drops under 8.
- One-rep trial first: one bout per rule with the full event log read by you before any counted row.

## Not allowed
v14 must not change by one log line. Edit proto/mmaduel/engine/v12/*.mjs ONLY with flag-gated branches that default off; keep new
code in `proto/mmaduel/engine/v15c/`; keep the hooks small, in their own functions (GUARDPOOL1 / SIGNATURE1 edit the same files).
No edit to proto/mmaduel/web/, scripts/, tests/, assets/. No Godot, no browser. Raw rows in E:/FightCamp/wt_tmp/COMBO1/ (delete
them at the end once the tables are written - the disk is tight). Never `git add -A`. No questions in the tab.

## Contract
- OWNS: proto/mmaduel/engine/v15c/, proto/mmaduel/engine/check_combo.mjs, flag-gated hooks in proto/mmaduel/engine/v12/*.mjs,
  docs/COMBO1_RESULT.md, docs/combo1/
- RED_TEST: proto/mmaduel/engine/check_combo.mjs (new): each rule on hand-built states, the caps, flags default off, v14 unchanged.
  Prints `COMBO1 CHECK: <x>/<y>`.
- REGRESSION: check_v12 33/33, check_v13 17/17, check_v14 13/13, node proto/mmaduel/web/check_web.mjs (unchanged)
- VISUAL: none

## Result
`docs/COMBO1_RESULT.md`: per rule (every bar, used %, plans changed %, thinking v GREEDY), the best combination v v14, the links table,
the rules as DATA (`rules_v15c.json` + loadV15c), and ONE plain verdict for the owner with an example turn in our fight per rule kept.
RESULT lines:
- `RESULT: check_combo.mjs -> COMBO1 CHECK: <x>/<y>`
- `RESULT: kept -> <rules>, gates <p>/<t>, thinking v GREEDY <n> (v14 76.5)`
Commit by explicit paths on `combo1`, push, last line `COMBO1 DONE`.

## Prior research
docs/deckref/lonestar/REPORT.md ("How Lonestar makes combos deep", "10 combo rules"), combos.csv, synergy_graph.csv;
docs/deckref/LESSONS.md 25-29; ops/research/DESIGNREV1_COMPARE.md; docs/MMACORE4_RESULT.md; docs/READCARD1_RESULT.md.

## What would a human do?
Add the smallest rules that make cards talk to each other on the strip, measure whether players now plan sequences instead of
single cards, and drop any rule that turns into one fixed plan.

## Prefab check
None: our engine.
