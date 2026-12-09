# TASK DECKPICK1 - the deck grows between bouts: pick 1 of 3 after a bout, paid removal, a gauntlet run on the page (S606)

Status: DONE (S606, collected; S610 marked it so the visual-gate check stops listing a finished brief)

Kind: design + probe + screen (JavaScript engine module, bots, measurement, and the web page's new run mode). Model: Opus 5.5, high.
Discipline: roguelike deckbuilder progression (rewards, deck thinning, pity), card-battler UI. Seat: console worker (PC). Read
`ops/research/WORKER_S566.md` first. Work in the NEW worktree `E:/FightCamp/wt/deckpick1` on branch `deckpick1` cut from
origin/main. Node + headless Edge for stills only (playwright with channel='msedge'), at most 2 node / browser processes; nothing
opens on the owner's monitors. The watchdog before EVERY batch (`powershell -NoProfile -ExecutionPolicy Bypass -File E:\FightCamp\Lean\ops\Tools\pc_watchdog.ps1 -Once`).
Two other workers run beside you (GUARDPOOL1, SIGNATURE1: engine rules).

## Why
All five designers the owner asked (ops/research/DESIGNREV1_COMPARE.md) agree: after a bout the player picks 1 of 3 cards, and
can pay to remove one - today the four decks are fixed. The owner, on Q-S294-435: "Yes, build them". Name in everything he reads:
Puncher's Chance (never "MMA Duel").

## Do
1. `proto/mmaduel/engine/run/` (new): a RUN of bouts for one fighter. After each bout: a reward screen - pick 1 of 3 cards (or
   skip for money); every 3rd offer includes a rare (pity); the offers come from the cards that fighter's style can use (the 69-card
   pool + the style's own cards; a card the fighter could never play is never offered). Paid removal (money from purses; the price
   rises each time, like the reference games: start and step are yours to set). Deck size 15-26 (the designers' range). Optional,
   if it fits: a loss offers 1 of 2, one of which answers what beat you (Fable). Rules as DATA (`run_rules.json`), keys named once.
2. Measure with bots on v14 (`loadV14()`): a run of 8 bouts against a ladder of opponents that get shown boosters (+health, +breath,
   +1 Read; the designers' honest difficulty). Pickers: GREEDY (the bots' own value), RANDOM, NEVER (skip every pick), and a
   THIN picker (removes its worst cards). Bars: picking well beats never picking by 8-20 points of run wins (it must matter, but not
   decide alone); a good picker's win rate does not climb out of control along the run (bout 8 within 15 points of bout 1 against
   the boosted ladder - the reward loop is capped); no single card is taken in more than 40% of offers that show it; the four
   fighters' run results within 10 points of each other.
3. The page (`proto/mmaduel/web/`): a GAUNTLET mode beside the single bout. Pick screen: choose your fighter, then 8 bouts against
   the ladder (his name, his boosters shown as plain chips). After each bout a reward SCENE - three cards as real card faces, each
   with its numbers and costs (the page's card face with the cost gems), hover for details; "skip: +$" as a fourth small choice;
   a "remove a card" button with its price. Then the next bout with the new deck. The deck is visible from a "YOUR DECK" button.
   His rules (binding): a decision screen is a scene with cards, never rows of numbers (S544); after a click, show what changed
   (the new card glows NEW in the deck view, S545 - no pop-up over the page); no glow effects anywhere (S597: "NEW" is a plain tag);
   our own hover panel, never the browser's title tooltip; plain words; one 1920x1080 screen, nothing cut by the bottom edge.
   Version number + a changelog line (proto/mmaduel/web/version.mjs). The single bout must not change (MMAWEB CHECK unchanged).

## Feedback loops
- Win -> a card -> a stronger deck -> more wins. Cap: one pick per bout, deck max 26, removal costs rising money, the ladder's
  boosters rise per bout. Report the GREEDY picker's win rate by bout index 1-8.
- Removal -> a thinner deck -> the best cards drawn more often -> more wins -> more money -> more removal. Cap: deck min 15, price
  step; report the THIN picker's run.
- One-rep trial first: one run per picker with the full log read by you before any counted row.

## Not allowed
No edit to the engine's rules (proto/mmaduel/engine/v12, v13, v14 files) - the run reads loadV14 and runs bouts as they are.
No edit to scripts/, tests/, assets/. Never `git add -A`. No questions in the tab. The GUARDPOOL1 / SIGNATURE1 workers own the rules.

## Contract
- OWNS: proto/mmaduel/engine/run/, proto/mmaduel/engine/check_run.mjs, proto/mmaduel/web/ (the gauntlet mode files + small
  hooks in play.mjs / screens.mjs / version.mjs), docs/DECKPICK1_RESULT.md, docs/deckpick1/
- RED_TEST: proto/mmaduel/engine/check_run.mjs (new): offers only playable cards, pity every 3rd, removal price steps, deck
  bounds, a run is reproducible from its seed. Prints `DECKPICK1 CHECK: <x>/<y>`.
- REGRESSION: node proto/mmaduel/web/check_web.mjs (the single bout unchanged), check_v14.mjs 13/13
- VISUAL: headless stills in docs/deckpick1/: the gauntlet pick screen, a reward scene, the deck view after a pick (NEW tag), the
  removal, the run's end. OPEN each with the file tool before DONE; nothing cut, nothing on the fighters.

## Result
`docs/DECKPICK1_RESULT.md`: the run rules, the picker table (run wins, win rate by bout index, card pick shares), the stills,
and ONE plain verdict for the owner: does picking matter, and can it run away. RESULT lines:
- `RESULT: check_run.mjs -> DECKPICK1 CHECK: <x>/<y>`
- `RESULT: GREEDY v NEVER -> +<n> points of run wins; bout 8 - bout 1 -> <n> points`
- `RESULT: stills -> <n> in docs/deckpick1, opened`
Commit by explicit paths on `deckpick1`, push, last line `DECKPICK1 DONE`.

## Prior research
ops/research/DESIGNREV1_COMPARE.md + DESIGNREV1_<SEAT>.md (their deck growth), docs/deckref/sts2/progression.csv + REPORT.md
(card rewards, removal price, rare pity), docs/deckref/breachway/REPORT.md (draft into slots), docs/deckref/mmaarena/REPORT.md
(rank = copies), docs/deckref/LESSONS.md lessons 13-14, 24.

## What would a human do?
Make the reward screen the moment the player looks forward to after a bout: three real choices, each readable at a glance, then
check with bots that picking well matters without snowballing.

## Prefab check
None for the engine; the page uses its own card faces.
