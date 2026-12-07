# MMAART1 result (S607) - Puncher's Chance page with our real assets

Page v0.607.3, `proto/mmaduel/web/`, served at http://127.0.0.1:8797/mmaduel/web/mmaduel.html. Worker: MMAART1 console (Opus 5.5).

## What changed for the player
- THE STAGE: the rendered boxers (the old fight page's `img/anim` two-man pictures and `img/layers` one-man pictures) stand in the
  old page's ring box (`#ring`: 410 px, mirrored, the same slide rule as fight4.html, scaled to 640 px) in front of the old page's ring
  picture (`img/ring_bg_c.webp`; the arena fills the top of the screen behind the panels). Idle = the guard bob at the engine's range
  (LONG / MID / CLOSE -> `blue_guard_bob`, `_r2`, `_r1`); clinch = the clinch run, its last frame held; a knockdown = the punch's own
  knockout run (`<attacker>_<punch>_ko[_r<d>]`) and the get-up run when he stands; a knockdown with no knockout run (a kick) plays
  the old `<down>_knockdown` clip, slid so the man left standing stays on his spot. The boots' contact shadows come with the old
  page's layer code (`f4_shadows.js`).
- Each card the log resolves plays its clip at its SLOT event (`stage_art.mjs sceneFor`); the outcome is read from the events after
  it (DMG > 0 landed; DMG 0 or a FULL stop by a block: blocked; a FULL slip: slipped, rolled for hooks; MISS missed; KNOCKDOWN ko).
  A blocked or slipped straight punch plays as one scene from the bought answers pack through fight4_layers.js's own `answerPlan`
  (one man a picture); where that has no measured stop (body hooks, uppercuts) the two-man `_blocked` run plays. The page goes on at
  the clip's contact frame, so stamps and damage numbers land with the hit, and a question waits until the men are back in guard.
  SPEED 2x / 4x plays clips faster; Space skips them; `?fast` plays none. A step's range after it: the next event's snapshot, or
  the step's own rule when the log stops there for the player's answer (the first film showed a Close step played as Mid).
- THE GROUND: unchanged (the S607 mat from above and the camera tilt); the ring box tilts away with the side view.
- Click zones (his head / body / legs, yourself, the floor) sit on the rendered men (`clips.mjs FIG`: each man's box in the guard
  picture at each range and in the clinch, measured from the one-man layers). Nothing is written on or near the men.
- Fallback: if `img/anim/frames.json` does not load, the stick men stay; if one picture fails, the stick men show for that moment
  (`#stage.artfail`) and the console says which file (`MMAART1: picture missing ...`).
- CARDS: every card face (left panel rows, the strip, YOUR CARDS, the pick list, the gauntlet - all through `board.mjs cardFace`)
  shows its painting from `img/cards_b` (table below; the page's own light copy in `img/cards` under it as a fallback), with our holo
  small in the corner: the zone a strike hits lit red, the zone an answer covers lit blue (hidden on the small row icons).
- SOUND (`sound.mjs`, the old page's `snd/`): table below. A SOUND ON / OFF button beside SPEED; it shares the menu's Settings
  switch (`pc_sound` on / off, `pc_volume`), default ON; nothing plays before the player's first click or key. No voice lines.
- LOADING: the pick screen (and a bout started by link) warms the guard at the three ranges plus every strike / step / feint run of
  both decks, six pictures at a time (all at once ran the page server out of sockets: ERR_ADDRESS_IN_USE in the first film); a clip
  about to play loads its own pictures first. The first guard frame shows at once: never a blank stage.
- THE HUD LOOK: the old page's look C (black skewed plates with the fighter's colour on the edge, bold italic names, the hexagon
  round box, skewed buttons and ribbons) and OUR HOLO (`f4_holo.js holoFig`, loaded from the old page, its `img/holo/` path pointed
  at the site root): each plate carries the muscle figure, head / body / legs lit amber at the status mark (RATTLED 6, WINDED 10,
  LIMPING half) and red at a quarter left, a white flash on the part a fresh hit took. No glow. Every word, bar, chip, status and
  tip stays (check_web green); the nine EDIT HUD pieces keep their ids (`#mid` is 400 px wide now, the plates 720, so the holo fits).

## Clip table (card -> clip or HOLD; painting)
| card | clip | painting (img/cards_b) |
|---|---|---|
| jab | strike: jab (landed / blocked / missed / slipped / rolled, by range) | mma_jab |
| cross | strike: head cross, body body_cross (landed / blocked / missed / slipped / rolled, by range) | mma_cross |
| hook | strike: head lead_hook, body body_hook (landed / blocked / missed / slipped / rolled, by range) | mma_hook |
| body_jab | strike: body_jab (landed / blocked / missed / slipped / rolled, by range) | mma_bjab |
| teep | strike: teep (landed / blocked / missed / slipped / rolled, by range) | mma_teep |
| low_kick | strike: low_kick (landed / blocked / missed / slipped / rolled, by range) | mma_lowk |
| roundhouse | HOLD - no head or body kick is rendered | mma_headk |
| spinning_back_kick | HOLD - no spinning back kick is rendered | mma_bodyk |
| shoulder_feint | run: feint | feint |
| step_in | run: step_in | stepin |
| step_in_basic | run: step_in | stepin |
| close_distance | run: step_in | stepin |
| cage_cut | run: step_in | stepin |
| reset_distance | run: back_off | back |
| step_back | run: back_off | back |
| pivot_out | run: circle_out | circle |
| focus | HOLD - a set-up: nothing is thrown | (icon face) |
| recover_breath | HOLD - breath: nothing is thrown | (icon face) |
| study_him | HOLD - a set-up: nothing is thrown | (icon face) |
| second_wind | HOLD - a set-up | (icon face) |
| read_the_tape | HOLD - a set-up | (icon face) |
| perfect_window | HOLD - a set-up | (icon face) |
| pressure_wave | HOLD - a set-up | (icon face) |
| perfect_read | HOLD - a set-up | (icon face) |
| longline_trap | HOLD - a set-up | (icon face) |
| rib_tax | HOLD - a set-up | (icon face) |
| ride_clock | HOLD - a set-up | (icon face) |
| chain_lock | HOLD - a set-up | (icon face) |
| chop_down | HOLD - a set-up | (icon face) |
| switch_stance | HOLD - no stance switch is rendered | (icon face) |
| pressure_burst | HOLD - momentum: nothing is thrown | (icon face) |
| chain_drive | HOLD - momentum: nothing is thrown | (icon face) |
| high_guard | answer: blockhigh | blockhigh |
| chin_tuck | answer: blockhigh | (icon face) |
| parry | answer: blockhigh | (icon face) |
| basic_cover | answer: zone | guard |
| body_shell | answer: blocklow | blocklow |
| slip | answer: slip | slip |
| check_kick | answer: check | check |
| step_out | run: back_off | back |
| frame_and_circle | run: circle_out | circle |
| guard | answer: zone | guard |
| guard_head | answer: blockhigh | blockhigh |
| guard_body | answer: blocklow | blocklow |
| guard_legs | answer: check | check |
| intercept_teep | HOLD - no teep counter is rendered | kb_teep |
| sprawl | HOLD - no sprawl is rendered | (icon face) |
| underhook_frame | HOLD - no underhook frame is rendered | wr_tie |
| clinch_entry | run: clinch | mma_tie |
| single_leg | HOLD - no takedown shot is rendered | mma_shot |
| double_leg | HOLD - no takedown shot is rendered | wr_shot |
| bodylock_throw | HOLD - no throw is rendered | mma_lock |
| pull_guard | HOLD - no guard pull is rendered | mma_pull |
| stand_away | run: back_off | back |
| ground_pound | GROUND - ground punch (the mat from above) | mma_gpunch |
| ground_strike_basic | GROUND - ground punch (the mat from above) | mma_bpunch |
| guard_pass | GROUND - pass (the mat from above) | mma_gbody |
| half_guard_pass | GROUND - pass (the mat from above) | mma_gbody |
| side_control_advance | GROUND - advance (the mat from above) | mma_gbody |
| close_guard | GROUND - guard (the mat from above) | (icon face) |
| armbar | GROUND - submission (the mat from above) | mma_gsub |
| triangle_choke | GROUND - submission (the mat from above) | mma_tsub |
| rear_naked_choke | GROUND - submission (the mat from above) | mma_hhit |
| take_the_back | GROUND - back take (the mat from above) | mma_hhit |
| scissor_sweep | GROUND - sweep (the mat from above) | mma_tsub |
| hip_escape | GROUND - escape (the mat from above) | (icon face) |
| bridge_escape | GROUND - escape (the mat from above) | (icon face) |
| hip_escape_basic | GROUND - escape (the mat from above) | (icon face) |
| hip_escape_reaction | GROUND - escape (the mat from above) | (icon face) |
| technical_standup | GROUND - stand-up (the mat from above) | (icon face) |
| technical_standup_basic | GROUND - stand-up (the mat from above) | (icon face) |
| follow_down_basic | GROUND - follow down (the mat from above) | (icon face) |
| ground_cover | GROUND - cover (the mat from above) | (icon face) |
| arm_defence | GROUND - cover (the mat from above) | (icon face) |

Answer kinds: blockhigh / blocklow play the bought block answers (answerPlan) or the attacker's `_blocked` run; slip plays the slip
answer (a hook: the roll) or `_slipped` / `_rolled`; check plays the kick's `_blocked` run; 'zone' = by where the strike goes.

## Gaps (a later render job)
- head kick (roundhouse, both sides, three ranges)
- body kick (roundhouse to the body)
- spinning back kick
- knee and elbow (the kickboxing / MMA decks)
- takedown shots: single leg, double leg; the body lock throw; the sprawl
- guard pull
- teep counter (intercept teep)
- underhook frame
- stance switch
- the ground from the side (only the mat from above exists)
- a knockdown after a kick (the old knockdown clip stands in)
- the clinch's knees and short punches (a strike in the clinch plays the Close-range run, then the clinch picture returns)
- answer layers for hooks and uppercuts blocked (no measured stop in fight4_layers.js STOP: the two-man run plays)

## Sound table
| event | file (snd/) |
|---|---|
| a round starts | bell_round_start_1 |
| ROUND_END, OVER | bell_round_end_1 |
| a hit to the head, 1-2 damage | punch_jab_head_1 |
| a hit to the head, 3-4 | punch_power_head_2 / _3 |
| a hit to the body or legs | punch_body_1 |
| a crit or 5+ damage | punch_big_1 + crowd_club_oooh_1 |
| a block (FULL stop by a block, or 0 damage) | punch_block_1 / _2 |
| a miss, or a FULL stop by a slip / step out | punch_miss_whoosh_1 / _2 |
| KNOCKDOWN | knockdown_fall_4 + crowd_club_oooh_1 |
| a takedown | knockdown_fall_4 (softer) |
| the win (OVER) | crowd_club_cheer_1 |

## The online copy (v0.600.7 deploy) - what the page needs from the site root
Added `proto/mmaduel/web/online_assets.json` for `ops/Tools/publish_test_page.py` (shared: img/anim, img/layers, img/cards_b,
img/holo, img/ring_bg_c.webp, the 14 snd files above). Files the old deploy (5 Dec 10:52) may lack or hold older:
- `fight4_layers.js`, `f4_shadows.js` (5 Dec 20:13), `f4_feet_data.js` (6 Dec), `f4_holo.js` (5 Dec 12:00) - and the publisher copies
  no `.js` (its EXT list): Claude, add `.js` for these four or list them by name. Without them the page still plays (no holo, the
  answers as two-man runs, no boot shadows).
- `img/anim/frames.json` + pictures (6 Dec 20:33); `img/layers/frames.json`, `front.json` + pictures (6 Dec 16:45).
- `img/anim` is 127 MB with 4,792 `*_mask.png` the page never loads: skip `*_mask.png` when publishing.
- Older, likely present: img/ring_bg_c.webp, img/cards_b, img/holo, snd.

## Films and stills (docs/mmaart1/, every one opened by the worker)
- `compare_<n>.jpg`: before (v0.607.2, the HEAD copy) | after (v0.607.3), the same bout moment: 1 pick (after: the main menu another
  S607 session added), 2 your turn, 3 his turn with the ? strip, 4 a card painting in your strip, 5 a knockdown, 6 the end screen.
  `still_<n>.jpg`: the after stills full size.
- Films (headless Edge, the computer playing both seats: `film_art.py`, `film_demo.py`; 12-frame contact sheets cut at each clip's
  logged time): `film_step_in` (step in, then the low kick), `film_lowkick_blocked`, `film_jab_landed`, `film_body_hook`,
  `film_cross_knockdown` (cross landed -> knockout fall), `film_getup`, `film_back_off`, `film_teep_blocked_answer`, `film_clinch`
  (clinch held, then a hook breaks it), `film_ground_tilt_and_back` (pull guard: the tilt onto the mat, the referee's stand-up, back
  to the ring), `film_demo_jab_slipped`, `film_demo_cross_blocked_high`, `film_demo_body_jab_blocked_low`, `film_demo_hook_blocked`,
  `film_demo_jab_landed`, `film_demo_hook_rolled`. Checked: both men head to feet in frame, nothing cut by the stage edges, feet
  planted between clips (each clip starts and ends on the range's guard spot); the one visible jump: the get-up run ends a few cm
  off the guard spot. The webm films stay in the worker's scratch (not committed: size).

## Tests
- `node proto/mmaduel/web/check_web.mjs` -> MMAWEB CHECK: 4612/4612 (with the new clips check: MMAART CLIPS: 71 cards, 26 with a clip, 45 HOLD (20 of them ground cards, played on the mat from above))
- `WEB_RULES=v15 node proto/mmaduel/web/check_web.mjs` -> MMAWEB CHECK: 5015/5015 (rules v15)
- `node --check` on every web module: clean. The clips check is red on the parent commit (no clips.mjs).

## Notes
- Another S607 session committed the front end (menu.mjs, ed6f617a1) while this ran; its play.mjs hook lines (initMenu; HOW TO PLAY
  and EDIT HUD moved into the menus) ride with this commit, as its message says. The SOUND button and the menu's sound setting share one switch.
- No change under proto/mmaduel/engine, proto/twohands or ops.
