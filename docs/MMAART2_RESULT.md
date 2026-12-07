# MMAART2 result (S607) - the bout as a show (page v0.607.5)

Page `proto/mmaduel/web/`, served at http://127.0.0.1:8797/mmaduel/web/mmaduel.html. Worker: MMAART2 console (Opus 5.5).
Owner rule kept: no Ludo, no image generator, nothing bought or ripped. Every new graphic is drawn by us in code
(`make_art.mjs`, `arena.mjs` canvas, CSS) or cut from our own ring painting (`make_arena.py`). No glow anywhere: flat fills,
dark outlines (text-stroke), a flat white impact frame. Nothing new sits on or near the men except the 0.2-0.3 s impact sprite and
sweat drops at the contact point; every word (round card, crit number, finish) is over the board or in the stage's corners.
The rules are untouched (no file under engine/, twohands/, ops/, scripts/; menu.mjs / menubg.mjs / menu.css untouched).

## What each graphic is, its trigger, its files, and what the Godot screen needs
| graphic | trigger (engine event / state) | files | how it was made | Godot |
|---|---|---|---|---|
| 1. Tale of the tape | the bout's first START (before round 1) | show.mjs `opening`, show.css `.tape`; the style paintings img/<style>.webp | CSS: paintings slide from their corners (0.55 s), names, style, 8 stat rows (the bout's own `st.f[p].s`, out of 5) racing bars + count-up, the rules line (set, rounds, places, points); 3.4 s then fades | a TapeCard CanvasLayer scene, AnimationPlayer with these timings |
| ROUND n slam + bell | each START after a round break (U.bell) | show.mjs `roundSlam`, img/fx/bell.svg | skewed black bar, gold edges, the word slammed from 2.2x; bellStart sound | the same bar as a Panel + Tween |
| 2. Round card | ROUND_END | show.mjs `roundCard`, img/fx/judge_card.svg | over the board (y 640-1080, men stay visible): END OF ROUND n, the three judges' (STRIKER / GRAPPLER / BALANCED, the engine's roundEdge + tenEightMargin) round scores flip in one by one (0.42 s apart), YOUR / HIS / EVEN ROUND, each man's damage TAKEN this round per zone on our holo (amber 1-3, red 4+) with the numbers; 3.6 s | RoundCard scene; the judge cards as 3D-flipped TextureRects (scale.x flip) |
| 3. Hits | the clip's contact frame for the slot's first damage (hitfx.slotHit looks ahead in the log), else the DMG event; counters at their DMG | hitfx.mjs, img/fx/impact_jab / impact_power / impact_crit / sweat_drop.svg | sprite by size at the contact point (stage.contact: the rendered man's head / body / legs from clips.mjs FIG, the stick joints on the mat): jab (d 1-2) 90 px 0.22 s, power (3+) 140 px, crit 190 px; sweat: 14 drops away from the thrower on power / crit head shots; white flat frame over the stage 55 ms (power .42, crit .62); stage shake 2 + 1.6 x d (+4 crit, max 14 px, 0.3 s) on the ring painting, the arena and the men (not the panels); crit: a big CRIT -n in the hurt man's corner (x 90 or 1490), 1 s | Sprite2D pool at the contact bone, a ColorRect frame, camera offset noise |
| knockdown | the slot's damage followed by KNOCKDOWN (or the KNOCKDOWN event) | hitfx.mjs `knockdownMoment` | the clip at 0.3x for 0.6 s, a push-in to 1.14x on the contact (0.26 s in, held 1.5 s), 10 crowd flashes | Engine.time_scale 0.3 for 0.6 s, Camera2D zoom |
| 4. Cards in play | every board render (diff with the last) | cardfx.mjs, show.css; board.mjs adds data-s / data-kind / data-card / data-stamp | your new card flies from your panel to its place; his cards are dealt from his side (staggered 90 ms); a ? that becomes a card turns over (3D flip, 0.46 s) - on a Read and on resolve; the resolving card lunges (lift 16 px, scale 1.07) and its painting grows to 125% for a beat | the same diff on the strip's slot nodes, Tweens |
| ink stamps | DMG (LANDED / CRIT / BLOCKED), CONTEST FULL (SLIPPED for slip / step out / frame, else BLOCKED), MISS (MISSED) | img/fx/stamp_frame.svg (double border inked by an SVG noise filter), play.mjs stamp.w, show.css `.ink` | rubber stamp rotated -9 deg over the painting, pressed from 2.3x; colours: LANDED red, CRIT gold, BLOCKED blue, SLIPPED teal, MISSED grey; the detail bar under it stays | a TextureRect (the frame, modulated) + Label |
| 5. Status icons | every status chip in the panels (and the Guard pool), and their tips | img/status/*.svg (13), showdata.mjs STATUS, hud.mjs, tip.mjs | one style (64 px, white 5 px round strokes), recoloured by CSS mask; a status that starts pops (white flash, 1.9x -> 1), one that ends fades, a short-lived one that ends is drawn once more fading up (0.7 s, kept across re-renders); the tip title carries the icon | SVG textures, modulate; the same pop / fade Tweens |
| 6. The arena | always (under the men); flashes on knockdowns, crits, takedowns, finishes | arena.mjs, img/arena/truss.svg, banner.svg, crowd_people.svg, ropes.webp | a lighting truss with six lamp cans (flat faces, no beams) across the top; three rows of crowd silhouettes (canvas, ~15 fps sine sway, dimmer behind the men) laid behind the ropes, which are cut from our ring painting and put back over them; cage-side banners at the sides only; camera flashes (4-point white stars, 0.26 s) never in the men's band (x 700-1260); hidden on the mat | a Node2D: silhouette sprites with a sway shader, a flash pool |
| 7. The finish | OVER (after the last clip) | show.mjs `finish`, showdata.mjs FINISH, img/fx/ko_burst / tko_wave / sub_tap / judge_card.svg | slow push to 1.09x on the men (2.6 s); the loser greyed (his own box when standing, his half on a knockdown, none on the mat); over the board: the winner's painting slides in from his side, the method slammed in (KO gold + white frame + shake + burst; TKO red + the referee's arms waving; SUBMISSION violet + the tapping hand, arm lock / choke; DECISION: the three judges' totals flip in, then UNANIMOUS / MAJORITY / SPLIT DECISION or DRAW), the line (how · round), YOU WIN / HE WINS, the numbers counting up (strikes landed, damage done, knockdowns, takedowns); 4.6 s (decision 5.9 s); then the end screen | FinishCard scene per look |
| 8. version.mjs | - | 0.607.5 line | plain words | - |

Click on a show sheet or Space cuts it short; SPEED 2x / 4x scales every timing; `?fast` (speed 40) skips the show (the old ribbons stay).

## Our assets (29 files, 45 KB; each under 300 KB)
- img/status/ (13 SVG): rattled, winded, limping, gassed, cage, focus, opening, combo, offbal, chopped, ribs, surecrit, guard.
- img/fx/ (12 SVG): impact_jab, impact_power, impact_crit, sweat_drop, impact_frame, stamp_frame, camera_flash, ko_burst, tko_wave, sub_tap, judge_card, bell.
- img/arena/ (3 SVG + 1 webp): truss, banner, crowd_people, ropes.webp (31.6 KB).
- How each was made: img/status/sources.md, img/fx/sources.md, img/arena/sources.md. `node proto/mmaduel/web/make_art.mjs` rebuilds every SVG
  byte for byte; `python proto/mmaduel/web/make_arena.py proto/twohands/img/ring_bg_c.webp proto/mmaduel/web/img/arena/ropes.webp` the ropes.

## Code
New: show.mjs (133 lines), hitfx.mjs (88), arena.mjs (61), cardfx.mjs (34), showdata.mjs (pure tables), show.css, make_art.mjs,
make_arena.py, film_show.py. Changed: play.mjs (the show hooks in the play loop, fireHit, stamp words, window.MMA.show / answerGhost
for the film tool; 414 lines), hud.mjs (icons + pop / fade), board.mjs (data attributes, the ink stamp), tip.mjs (icon in the title),
stage.mjs (contact(), manBox()), mmaduel.html (show.css), check_web.mjs (the new checks), version.mjs. All under 500 lines.

## Tests
- `node proto/mmaduel/web/check_web.mjs` -> MMAWEB CHECK: 4738/4738 (MMAART2 SHOW: 13 status icons, 6 finish methods (KO TKO_BODY TKO_LEGS SUBMISSION DRAW DECISION))
- `WEB_RULES=v15 node proto/mmaduel/web/check_web.mjs` -> MMAWEB CHECK: 5141/5141 (rules v15)
- The new checks (RED_TEST): every fighter field the engine's snapshots carry is a known resource or a status with an icon; every
  status key has its SVG; every chip the panel can show has an icon; every method the engine's sources can end a bout with
  (`stop(st, w, 'X')`, decideBout13's DECISION / DRAW) has a FINISH entry, its icon file and a played look; every stamp word has
  its ink colour; the sprites and arena files exist and stay under 300 KB. Proved red by mutants: ribs.svg removed, SUBMISSION
  dropped from FINISH, offBal dropped from STATUS_FIELDS -> 3 FAIL lines, 4728/4731. Red on the parent commit (no showdata.mjs).
- `node --check` on every web module: clean.

## Films and stills (docs/mmaart2/, every one opened by the worker)
Headless Edge 1920x1080 (`python proto/mmaduel/web/film_show.py docs/mmaart2 [names]`), real bouts found by the engine (seeds below,
the page's own LOOKAHEAD answering for you), cut to light 960x540 mp4 + a 12-frame contact sheet each (`<name>_sheet.jpg`):
- opening (boxer v kickboxer 606): tale of the tape, ROUND 1, the first turn.
- round_change (bjj v boxer 573): end of round 1 card, judges 10-9 x3 flipping, YOUR ROUND, ROUND 2 slam on the mat.
- knockdown (kickboxer v bjj 100): cross blocked, roundhouse LANDED (ink), knockdown fall with the slow-down and push.
- hits_jab_power_crit: the three impact sizes by name, the white frame, the CRIT -5 in his corner.
- read_flip: a ? Read and turned over (STUDY HIM).
- status_on_off (+ status_pop.jpg, status_on.jpg, status_tip.jpg, status_icons.jpg): COMBO 1 popping on, the RATTLED tip with its icon, all 13 icons on / off / green.
- finish_ko (kickboxer v boxer 455), finish_tko_body (bjj v boxer 303), finish_tko_legs (wrestler v kickboxer 320),
  finish_submission (bjj v boxer 633, arm lock 3/3 on the mat), finish_decision (bjj v boxer 573, round 3 card then UNANIMOUS DECISION 30-27 29-28 30-27).
- range_long / range_mid / range_close.jpg: the arena behind the men at each range - banners and flashes stay at the sides, the men read clearly.
Checked: no glow; nothing written on or near the men; the loser grey hugs the loser (first take greyed half the ring and caught the
winner at close range - fixed to his own box, none on the mat); judge names fit after a font fix; no slide added (the clips are MMAART1's).

## Notes / for Claude
- Not published to the online test page (publish_test_page.py): that is Claude's, after checking.
- The opening plays on every bout start, the gauntlet's too (3.4 s, click / Space skips). If he finds it long in the gauntlet, the
  switch is one line in play.mjs start() (U.opening).
- Sounds reuse MMAART1's set (bell, oooh); no new sound files.
