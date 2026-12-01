# TASK FIGHT4PIC - the trade in one picture: both men punching at once (S588)

Kind: build (page pictures; no Godot, no render, no GPU). Model: claude-opus-5-5. Discipline: boxing (Puncher's Chance).
Seat: console worker. Estimate: 2-3 hours.

## Why
`proto/twohands/fight4.html` (v0.587.3, http://127.0.0.1:8797/fight4.html) is the new fight the owner approved: one man
leads and shows his attack, the other answers. One answer is TRADE: he takes the punch with no defence and throws his
own. On the page it plays as two punches in a row (the leader's run, then the trader's run, each with the other man
standing in his guard) - nothing on the screen says "they both threw". The owner's rule since S551: "we need to work on
the visuals of the fight so the player can understand the actions by seeing every card being executed by the fighters".

NO NEW RENDER IS NEEDED. Since LAYERS1 (S572, `docs/LAYERS1_RESULT.md`, `docs/LAYERS0_RESULT.md`) every man of every
run exists as his own picture: `proto/twohands/img/layers/frames.json` has 666 one-man runs named `<run>_red` and
`<run>_blue` (e.g. `blue_cross_landed_r2_blue` = blue throwing the cross at Mid, `blue_cross_landed_r2_red` = red taking
it), each with `files`, `root` (his feet, picture metres, a number a frame), `offs` (seconds from the contact),
`contact`, `of` (the two-man run it was cut from). `proto/twohands/layers_ui.js` (73 lines, used by the older pages)
shows how two one-man pictures are placed on the stage from `root` and the camera numbers; fight4.html does not use
layers today (it plays the two-man pictures with its own `show()`, `slideM()`, `playScene()`, lines 70-86).

## Do
1. In `fight4.html`: when the log holds a TRADE - a punch line (`e.p`) of the leader followed by the trader's punch line
   (`G.cur.ans.t === 'trade'`; in the log: two `p` lines in a row with different `k` inside one exchange, the second
   thrown by the man who answered "Trade") - play the two punches as ONE scene built from the one-man layers:
   - each man is drawn from HIS OWN attack run (`<his colour>_<family>_<outcome>[_r<d>]_<his colour>`), the two runs
     lined up on their contact times (`offs` = 0), so both gloves travel at once;
   - after his opponent's contact frame, a man who was HIT shows his reaction instead: the frames after the contact of
     the other man's landed run (`<other>_<family>_landed[_r<d>]_<his colour>`); a man who was missed keeps his own
     attack frames to the end;
   - the men stand on the spots the page already gives that range (the same placement rule as `layers_ui.js`: the
     guard spots from `blue_both_high_high_*`, the range's metres in, `root[k] - root[0]` added as his own movement);
     no jump over 8 px between the last frame before the scene, the scene, and the first frame after it;
   - a pair with no layers for one side (check frames.json, list them in the result) falls back to today's two runs.
   The knockdown / knockout pictures (`koRuns`, double-wide) are not part of this: a trade punch that ends the bout or
   scores a knockdown plays as it does today.
2. The caption line (`#acap`) and the result tiles already say who threw what: keep them; the scene must not put any
   text, arrow, tube or circle on or near the fighters (owner S559, S562).
3. `?fast=1` still records the runs played in `window.f4Played` (push both run names) so the page tests keep reading it.
4. Version: one line at the top of `proto/twohands/version.js`, `v0.588.<n>` (read the file's rule; no apostrophes
   inside the single-quoted strings; `node --check proto/twohands/version.js`).
5. Check, in this order:
   - extract the page's module script to a temp file and `node --check` it;
   - `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 400 <seed>` and `... 1360 633 300 <seed>`: 0
     errors, no scrolling (the tool prints both);
   - a film of trades at real speed: extend `proto/twohands/tools/fight4_page_film.py` with an option that answers
     "Trade" whenever it is offered (or drive `window.f4.G()` to a trade), a shot every 80 ms through the scene, and
     OPEN the shots yourself: both gloves out in the same pictures, the hit man reacts, nobody slides or doubles, no
     man cut by the picture's edge. Do it for at least six pairs: jab v jab at Long, cross v jab at Mid, hook v cross
     at Close, body jab v cross, overhand v jab, and one where the trade punch misses.
6. RESULT `docs/FIGHT4PIC_RESULT.md`: what plays now (the rule in three lines), the six filmed pairs with one contact
   sheet each (cropped to the men, saved under `ops/previews/s588_fight4pic/`), the pairs that fall back and why, the
   test lines, what looked wrong and was left. Last line `FIGHT4PIC DONE` or `FIGHT4PIC BLOCKED: <why>`.

## Feedback loops
None: pictures of a rule that is already measured; no rule and no number of the fight changes.

## Not allowed
- No edit under `proto/twohands/core/` (the launching session is running balance rounds on those files) and no rule
  change. No edit to the older pages or to `layers_ui.js` (copy what you need into fight4.html or a new
  `proto/twohands/fight4_layers.js`).
- No Godot, no render, no `tools/hidden_desktop.py`: the owner's game is open. Headless Edge through Playwright only
  (`channel='msedge', headless=True`, as the page tools do); nothing opens on his monitors; pictures are read with the
  file tool only. `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once` before a film
  run; RED = wait.
- The page server is already up on 8797 (if not: `python proto/cardgame/serve.py 8797 twohands` in a terminal tab).
- Commit only your paths (`git commit -m ... -- <paths>`), never `git add -A`, do not push. No session start
  (`agent_comms.py start`), no roadmap or handover edits: you are a worker, the launching session collects you.

## Contract
- OWNS: proto/twohands/fight4.html, proto/twohands/fight4_layers.js, proto/twohands/version.js,
  proto/twohands/tools/fight4_page_film.py, docs/FIGHT4PIC_RESULT.md (plus the sheets under ops/previews/s588_fight4pic/)
- RED_TEST: - (page: today `window.f4Played` after a trade holds two runs played one after the other, each with the
  other man in his guard; the film shows it)
- REGRESSION: `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 400 <seed>` and `... 1360 633 300 <seed>`
  (0 errors, no scrolling); `node proto/twohands/core/fight4_check.mjs` (55 ok, untouched)
- VISUAL: the six contact sheets, opened by the worker; the owner closes it by playing

## VISUAL GATE
Both men head to feet in frame in every shot of the scene; the two gloves are out in the same shots; the man who was
hit shows a reaction; no jump over 8 px at the scene's two edges; nothing drawn on or near the fighters. A scene is
judged on its shots, never from numbers alone.

## Prior research
`python ops/Tools/prior_research.py layers one man per picture` first. Known: `docs/LAYERS0_RESULT.md`,
`docs/LAYERS1_RESULT.md` (anchors: the middle of the span his feet cover; layers must be preloaded or a man keeps his
last pose; the page's spots are read once when a run starts), `docs/GLIDE2_RESULT.md` (ranges, the edge table),
`docs/KDPIC2_RESULT.md` (the knockdown runs fight4 plays). This task follows those verdicts: our own pictures, one man
per picture placed by the page, the contact is the render's.

## What would a human do?
A fight animator shows a trade as one beat: both men commit, both hands go, one head snaps. He would never play it as
"your turn, my turn".

## Prefab check
Our own layers and page code; nothing to buy or download.
