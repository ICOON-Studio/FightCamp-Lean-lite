# TASK MMAART1 - Puncher's Chance page with our real assets: rendered fighters, card paintings, sounds, the old HUD look + our holo (S607)

Status: DONE (S607, collected; S610 marked it so the visual-gate check stops listing a finished brief)

Kind: page art (web, ES modules) + films. Model: Opus 5.5, high.
Discipline: web front end, sprite / frame playback, game feel. Seat: console worker (PC).
Read first: `ops/research/WORKER_S566.md`, `docs/MMAWEB1_RESULT.md` (the page), `proto/twohands/fight4_layers.js` +
`proto/twohands/layers_ui.js` (how the old card-fight page plays the rendered men), memory notes named below.

Work on `main` in `E:/FightCamp/Lean` (no worktree: page files only), commit by explicit paths (`git commit -- <files>`); another
session works beside you (it owns ops/ and does not touch the page while you run). The page: `proto/mmaduel/web/`, served at
http://127.0.0.1:8797/mmaduel/web/mmaduel.html (the 8797 server's root is proto/twohands, so `/img/...` and `/snd/...` there are
the old page's assets). Nothing opens on the owner's monitors: headless browser only (shots.py pattern), open stills and films
with the file tool. At most 2 node processes.

## Why (the owner, S607, verbatim)
On the page (http://127.0.0.1:8797/mmaduel/web/mmaduel.html?you=boxer&him=bjj&seed=478084&go=1): "will you add normal assets we
have on this ?" Today the stage shows flat stick men, the cards show a few pictures, and there is no sound. We already own:
- `proto/twohands/img/layers/` (+ `frames.json`): rendered men, blue and red, frame by frame, for jab, cross, lead / rear hook,
  lead / rear uppercut, overhand, body jab / cross / hook, low kick, teep, check, push, clinch, feint, step in, slip in, back off,
  each landed / blocked / missed / short; answers block high / block low / slip / roll; guard and guard_bob idles at three
  distances (`_r1`, `_r2`); knockdowns. `fight4_layers.js` (tradePlan, answerPlan, layerRow, warmLayers) plays them.
- `proto/twohands/img/cards_b/` 66 card paintings (mma_*, kb_*, wr_*, bjj_*, mt_* and the boxing ones).
- `proto/twohands/snd/`: bell start / end, punch jab head, power head, body, big, block, miss whoosh, knockdown fall, crowd
  oooh / cheer, and voice/.

## Do
1. THE STAGE, standing and clinch: the rendered men replace the stick men. The idle is guard_bob at the engine's range (LONG /
   MID / CLOSE -> the distance rows), clinch is the clinch run. Each event the page already plays out (play.mjs events: a strike
   landed / blocked / missed / short, an answer, a feint, a step, a knockdown) plays its clip through fight4_layers.js's own
   planners. Map every card of content_v14.json / content_v15.json (by id) to a clip run in one table file
   (`proto/mmaduel/web/clips.mjs`); a card with no honest clip (head kick, body kick, knee, elbow, spinning, takedown shots,
   sprawl) gets the nearest clip that reads right, or holds the guard with the page's effect icons - never a clip that shows a
   different technique. List every gap in the result (a later render job). Click zones (his head / body / legs, yourself, the
   floor) keep working on the rendered men: place them from the frame's figure (frames.json carries positions; or measure).
   Nothing written on or near the men (memory: nothing near the fighters).
2. THE GROUND: we have no rendered ground men. Keep the S607 top-down mat view (stage_mat.mjs, the camera tilt) as it is.
   Knockdown: the rendered knockdown clips.
3. THE RING behind them: the old page's ring background (find what fight4.html draws behind the layers) instead of the flat cage.
4. CARDS: every card face on the page (left panel rows, the strip, YOUR HAND, the pick list, the gauntlet) shows its painting from
   img/cards_b (mma_* first, then the style's own, then the boxing one); a card with none keeps today's face. One map in clips.mjs.
5. SOUND: our snd/ files on the events (bell at round start / end, a hit sound by kind and size, block, miss whoosh, knockdown,
   crowd oooh on a big shot or knockdown, cheer at the win). A SOUND ON / OFF button beside SPEED (remembered; default ON), no
   sound before the player's first click (browser rule). No voice lines in this task.
6. Loading: warm the frames a bout needs (warmLayers) during the pick screen; never a blank stage. The page must still play if a
   picture is missing (fall back to the stick men for that moment, and log it to the console).
7. The online copy serves `/img` and `/snd` from the old deploy (v0.600.7): write in the result which files the page needs that
   the online copy may lack (a list for Claude to push); do not push anything yourself.
8. version.mjs: one line 0.607.3 in plain words.

9. THE HUD LOOK (the owner, while this brief was written: "adjust previous hud but use the holo and make it look as good as
   possible"). The page's panels take the old fight page's look (fight4.html "look C" - HUDC1..HUDC6, owner pick Q-S294-373
   "C bold arcade": the ring picture fills the screen, black skewed panels, bold type; f4_hudc6.js; fight4_hud.js) and OUR HOLO
   (`proto/twohands/f4_holo.js` holoFig + img/holo/: the bought ecorche muscle figure, a lit part tinted through its mask - never
   a figure drawn from circles or tubes; memory feedback_holo_is_his_s597, feedback_no_glow_s597). Each fighter's panel gets the
   holo badge: HEAD / BODY / LEGS (and arms where the engine has them) lit by damage (amber at the status threshold, red near
   the end), a white flash on a fresh hit, his numbers beside it, nothing written on the figure. Cards: the holo small on the
   card where the old page put it (the zone the card hits). Damage red, breath green, momentum purple; no "costs" word; no glow.
   Every word, number, bar, status and tooltip the page has today stays (check_web counts them). The nine pieces keep their ids
   and stay movable by EDIT HUD (hudedit.mjs PIECES); the layout file still applies. Use the `frontend-design` skill for the
   polish pass; before / after stills side by side in docs/mmaart1/ (the same bout moment).

## Films and stills (VISUAL gate; memory: film anything that moves before he sees it; one filmer per screen)
Headless, 1920x1080: film three bouts' worth of exchanges (a jab landed, a hook blocked, a low kick, a slip, a clinch, a
knockdown, the ground tilt and back) as short webm or contact sheets of frames, plus stills of: pick, your turn, his turn with
the ? strip, a card painting in the strip, the end screen. Open every one yourself; check the men do not slide (memory: no
sliding; the feet stay planted between clips), both men head to feet in frame, nothing cut by the stage edges. Save to
`docs/mmaart1/`.

## Feedback loops
None: art and sound on top of unchanged rules.

## Tests
`node proto/mmaduel/web/check_web.mjs` and `WEB_RULES=v15 node proto/mmaduel/web/check_web.mjs` still pass (the page adds no
rule); `for f in proto/mmaduel/web/*.mjs; do node --check $f; done`. Add a check in check_web.mjs: every card id of
content_v14 / v15 has an entry in clips.mjs (a clip or an explicit HOLD) and every clip run named exists in frames.json.

## Not allowed
No change under proto/mmaduel/engine/, proto/twohands/ (read only: use its files where they are), ops/. No new rule. No glow
(owner S597). No Godot work (MMAPORT3 runs beside you). Never `git add -A`. Ask nothing: decide and write it in the result.

## Contract
- OWNS: proto/mmaduel/web/ (new clips.mjs, stage_art.mjs, sound.mjs, holo / look files; edits to stage.mjs, play.mjs, turnui.mjs, board.mjs,
  gauntlet.mjs, mmaduel.css, version.mjs, check_web.mjs, shots.py), docs/MMAART1_RESULT.md, docs/mmaart1/
- RED_TEST: the new clips check in proto/mmaduel/web/check_web.mjs (fails on main: no clips.mjs)
- REGRESSION: check_web 4418/4418-class pass on v14 and v15; node --check on every web module
- VISUAL: docs/mmaart1/ films + stills, opened by the worker, then by Claude; his play closes it

## Result
`docs/MMAART1_RESULT.md`: the clip table (card -> clip or HOLD), the gaps list, the sound table, the files the online copy needs,
what each still / film shows. RESULT lines:
- `RESULT: check_web.mjs -> <exact MMAWEB CHECK line>` (v14 and v15)
- `RESULT: clips -> <n> cards, <n> with a clip, <n> HOLD`
Commit by explicit paths, push, last line `MMAART1 DONE`.

## Prior research
MMAWEB1 (the page), the fight4 page's layer player (fight4_layers.js, layers_ui.js), RERENDER1 / REFHIT1 (hit sizes), memory:
motion not from stills, no sliding, nothing near the fighters, no glow, card art from our poses, the sound button on the old pages.

## What would a human do?
Put the men, the paintings and the sounds we already paid for onto the page he likes, and list honestly which moves still need a
render.

## Prefab check
Our own assets only (rendered from our MetaHuman fighters; sounds already in the repo with their sources in assets/audio).
