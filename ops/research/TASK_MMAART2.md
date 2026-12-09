# TASK MMAART2 - a lot more fight graphics: the moments of a bout as a show (test page first, then the game) (S607)

Status: DONE (S607, collected; S610 marked it so the visual-gate check stops listing a finished brief)

Kind: page art + effects (web, ES modules) + our own new 2D assets + films. Model: Opus 5.5, high.
Discipline: game VFX / UI motion design, 2D asset direction. Seat: console worker (PC). Starts only after MMAART1 has landed
(one worker films / edits the fight screen at a time - memory feedback_one_filmer_per_screen_s596).
Read first: `ops/research/WORKER_S566.md`, `docs/MMAART1_RESULT.md` (what the page has after the art pass), `docs/MMAWEB1_RESULT.md`,
the `frontend-design` skill for the motion pass.

OWNER RULE (S607): "do not use ludo for art, i want you to make your own". No Ludo, no image generator, no bought or ripped art.
Every new graphic is MADE BY US: drawn in code (SVG / canvas / CSS: shapes, gradients, particles, procedural textures), or
rendered from our own MetaHuman fighters and scenes (the existing render tools in tools/ and proto/twohands/tools/, on the
hidden desktop, one windowed render at a time), or built from our existing paintings and renders (crops, masks, recolours).

## Why (the owner, S607, verbatim)
"the fight will need allot more grpahics , can you add more also on the html". Also: "the web page is just for me and friends to
test you should be focus on building a AAA ufc6-like quality fight" - so every graphic here is made so the Godot screen can take it
the same way (MMAPORT3's successor ports it), and UFC 6's broadcast presentation is the bar (prior research: J49, the UFC studies).

## Do (each one a real asset or effect, wired to the engine's events in play.mjs, nothing invented in the rules)
1. FIGHT OPENING: a tale-of-the-tape card before round 1 - both fighters' paintings slide in from their corners, name, style,
   the stats side by side with bars racing to their values, the rules set; then the ROUND 1 card slam and the bell.
2. ROUND CARDS: between rounds a ROUND n card that slams in, the last round's three judges' scores flip in one by one, the
   damage done this round per zone as a small holo per fighter.
3. HITS: impact sprites by size (jab / power / crit) at the contact point, sweat spray on big head shots, a short white impact
   frame (not a glow), screen shake scaled by damage, a big crit number; a knockdown gets 0.6 s of slow motion + a push-in.
4. CARDS IN PLAY: a card flies from the hand to its strip place; a ? turns over with a 3D flip when Read or when it resolves; the
   card that resolves lunges forward and its painting enlarges for a beat; stamps (LANDED / BLOCKED / SLIPPED / MISSED) as
   ink-stamp graphics, not text boxes.
5. STATUS ICONS: our own vector icons (SVG, one consistent stroke / fill style) for rattled, winded, limping, gassed, cage, focus, opening, combo, off balance, chopped,
   ribs, sure crit, guard - with an entrance pop when a status starts and a fade when it ends; the same icons in the tooltips.
6. THE ARENA: crowd behind the cage drawn by us (silhouette rows in canvas / SVG, or a render of our scene) with slow movement and camera flashes on big moments; lighting rig and the
   cage-side banner; nothing behind the men that fights them for attention (check a still at each range).
7. THE FINISH: KO / TKO / submission / decision each get their end sequence - slow push, desaturate the loser, the method title
   slammed in, the winner's painting, the fight's numbers counting up; then the end screen.
8. version.mjs: one line in plain words.
Our own assets in one style (match the paintings and the holo; no glow); save under proto/mmaduel/web/img/fx/, img/status/,
img/arena/ with a sources.md naming how each file was made (the code or the render command). Keep files light (webp, under 300 KB each).

## Films and stills (VISUAL gate)
Headless 1920x1080 films of: the opening, a round change, a jab / a power shot / a crit / a knockdown, a ? Read flip, a status
starting and ending, each of the four finishes. Open every one; no glow, nothing on or near the men that hides them, no slide.
Save to docs/mmaart2/.

## Feedback loops
None: presentation only.

## Tests
`node proto/mmaduel/web/check_web.mjs` (v14 and `WEB_RULES=v15`) pass; `node --check` every web module; add checks that every
status the engine can set has an icon file and every finish method has its sequence.

## Not allowed
No change under proto/mmaduel/engine/, proto/twohands/, ops/, scripts/. No new rule. No glow (owner S597). The menus
(menu.mjs, menubg.mjs, menu.css) are Claude's: do not edit them. Never `git add -A`. Ask nothing: decide, write it in the result.

## Contract
- OWNS: proto/mmaduel/web/ (except menu.mjs, menubg.mjs, menu.css), docs/MMAART2_RESULT.md, docs/mmaart2/
- RED_TEST: the new icon / finish checks in check_web.mjs
- REGRESSION: check_web passes on v14 and v15; node --check
- VISUAL: docs/mmaart2/ films, opened by the worker, then Claude; his play closes it

## Result
`docs/MMAART2_RESULT.md`: each graphic, its files, its trigger event, how each asset was made, what the Godot screen needs to
copy it. RESULT lines: `RESULT: check_web.mjs -> <exact line>` (v14, v15), `RESULT: assets -> <n> new files, <KB> total`.
Commit by explicit paths, push, last line `MMAART2 DONE`.

## Prior research
MMAWEB1, MMAART1, J49 (how the industry joins mechanics, animation and UI), the UFC 6 studies, fx.js / fx.mjs effect rules
(memory: fight moments are deckbuilder effects + icons, never sentences), HUDC1-6 (look C).

## What would a human do?
Make every moment of a bout read like a broadcast: an opening, round cards, hits you feel, cards that move, a finish worth
watching - all from the events the engine already logs.

## Prefab check
None bought or generated (owner S607): our own code and our own renders only.
