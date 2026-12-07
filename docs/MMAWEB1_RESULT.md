# MMAWEB1 - MMA Duel on the web board, against the computer (S606)

Branch `mmaweb1` (worktree E:/FightCamp/wt/mmaweb1). Page version **v0.606.1**. The rules engine is unchanged.

RESULT: check_web.mjs -> MMAWEB CHECK: 3773/3773
RESULT: screenshots -> 7 in docs/mmaweb1, opened (plus x_hover_tip.png, the hover panel)
RESULT: check_v12.mjs -> MMACORE3 CHECK: 33/33 · check_v13.mjs -> MMACORE4 CHECK: 17/17 (engine untouched, so the MMAPORT fixtures need no re-dump)
RESULT: playtest.py 20 -> PLAYTEST: 20/20 bouts finished, 0 page errors (through the page's own buttons, on the 8797 route)

## How to open it
- **Ops board**: the first jump button, **MMA DUEL - PLAY IT** -> `http://<host>:8797/mmaduel/web/mmaduel.html`.
  The 8797 page server serves `proto/twohands`; this branch adds a `/mmaduel/` route to `proto/cardgame/serve.py`
  (same pattern as `/octagon/`). **After the merge, restart the 8797 server once** (it runs from the main checkout) or the button gives 404.
- **Without the board**: `python proto/mmaduel/web/serve.py` -> `http://127.0.0.1:8796/proto/mmaduel/web/mmaduel.html` (no-cache, repo root).
- URL: `?you=boxer|kickboxer|wrestler|bjj&him=...&seed=<n>&go=1` skips the pick screen; the same seed and the same choices
  play the same bout. `&auto=1` lets the computer play your seat too (watch), `&fast=1` plays out fast.

## The controls, in plain words
- **Pick**: your fighter (top row), his (bottom row), a bout number, FIGHT.
- **Your turn**: click him on the stage - his head, body or legs (on the ground: head = strikes and chokes, body = passes,
  sweeps, arm locks); click the floor to step; click yourself to set up, breathe or escape. The best card for that spot
  goes on your strip; the left panel lists the other cards that fit there with hit %, damage, crit % (and crit damage) or
  the chance a takedown / pass / submission works, and the stamina. Click one to swap it, TAKE IT OFF to remove it.
  HAND opens the whole hand (a grey card says why in two or three words: "needs MID or CLOSE", "on the feet only", "too tired").
  GO (or PASS with an empty strip; Space does the same). 3 points, 4 slots; a 2-point card takes 2 slots.
- **His turn**: his row shows ? with ATTACK / NO ATTACK only (never the speed). Click a ? to Read it (uses a Read). On an
  attack, pick an answer (each shows its numbers: on a Read card FULL % / PARTIAL % and what each does, a sure stop + 4
  back after a Read with a fitting specialist; blind, the share of what he may hold that it fits and the stop chance over
  that), or TAKE IT to keep your answer for a later attack. GO ON at a no-attack slot. Space speeds up the play-out.
- **End of your turn** with more than 7 cards: drop one.
- SPEED 1x / 2x / 4x; the version tag (bottom right) shows the changelog on hover.

## The seven stills (docs/mmaweb1, each opened)
1_pick · 2_his_turn_all_q (fresh turn, his strip all ?, Read offered) · 3_read_uncovers (a Read turned his slot 2 into
Single Leg with its 68%) · 4_answer_with_odds (his Single Leg uncovered; your answers: two specialists say WRONG ANSWER -
does not stop a takedown, Basic Cover 30% stop / 20% -12% to him; TAKE IT) · 5_ground (closed guard, he is on top, your arm
lock 1/3, Triangle Choke on your strip at 72%) · 6_knockdown (the KNOCKDOWN ribbon above the men, HIT 2 / CRIT 5 stamps) ·
7_end (HE WINS, TKO - BODY, round 1, the bout numbers, REMATCH / NEW BOUT / PICK FIGHTERS). The still tool
(`proto/mmaduel/web/shots.py`) checks every state for anything past the 1920x1080 edge, any panel over the men, and any
option row cut by its panel or covered by a button: all clean (`docs/mmaweb1/checks.json`).

## His rulings and where the page meets them
| Ruling | Where |
|---|---|
| Classic board, his 4 over your 4; ? shows attack or not only; a ? never leaks (classic_board_4v4_s604, tellHide) | `board.mjs`, `turnui.mjs cells`: his row from the engine's `publicStrip` view; a hidden card is drawn as ? + tell only, its hover says only the tell; your row holds only your answers on his turn |
| Click the body; suggested card; hand out of the way (click_body_flow_s601, final_format_s605) | `stage.mjs` click zones (his head / body / legs, yourself, the floor); `options.mjs forTarget` puts the best card (the bots' own quickEV less stamina) in; swap from the list; HAND is a button |
| Numbers on every option, from odds.mjs (reactions_and_odds_s586) | `options.mjs`: `oddsFor` on the engine's own projection, `contestOdds(reactionScore - attackForContest)` for answers, `belief` (the bots' public-info model) for blind answers. Proved by check_web (c) |
| A resource says what it does first, then how you get it (say_what_a_resource_does_s585) | `words.mjs RES` -> every HUD hover (READ, ANSWER, MOMENTUM, STAMINA, FATIGUE, HEAD/BODY/LEGS, POINTS, CAGE) |
| Every no-effect says why, with who (say_why_nothing_happened_s604) | slot stamps in `play.mjs apply`: YOU MISSED · 64%, STOPPED · HIS SPRAWL, BLOCKED · YOUR HIGH GUARD, FIZZLED · OUT OF RANGE / FIGHT MOVED / TOO TIRED, HIS FAILED · 45%, HE BIT · +1 MOMENTUM, YOU GUESSED WRONG; a grey hand card gives its reason |
| Effects, not sentences; nothing near the fighters; no glow (effects_not_text_s593, nothing_near_fighters_s562, no_glow_s597) | `fx.mjs`: ribbons above the men, each moment its own look (drop = knockdown, slam = takedown / position, lock = submission, bell = round / referee); strike lines + a small shake on a hit; damage numbers float off the panel bars. Position, range and cage words live in the stage's top-left badge; the range pills moved there after the first stills put them under the men's feet. No shadow / glow in the CSS |
| Our own hover panel, never the browser tooltip (tooltips_designed_s596) | `tip.mjs`: no `title` attribute anywhere; the panel sits beside what is hovered, clamped to the frame, pushed aside of the men |
| One 1920x1080 screen, nothing cut; ground as a picture | the frame scales to the window (fits 1920x945 too); ground positions are drawn as who-is-where silhouettes |
| Fighter art: ours | the four deck paintings (assets/decks) on the pick cards and panels; 18 of our MMA card paintings on the strip cards (light copies in `web/img`, 816 KB). No new generated art |
| Version + changelog (changelog_version_s565); jump button (jump_button_on_ops_board_s561) | `version.mjs` (v0.606.1, shown bottom right and on the pick screen); `ops/Tools/opsboard/roadmap.html` PAGES, first button |

## How it runs on the unchanged engine
- `loader.mjs` builds the content object from the two fetched JSON files (the engine reads them with node:fs); check_web
  proves it equals `loadV13()`.
- `duel.mjs` runs the engine's own loop (`playActivation` / `advance` - runMatch's loop). The engine asks its questions
  synchronously (commit -> read -> react -> discard); a page cannot wait inside them, so the driver **replays** the bout
  from the seed on every answer, answering from the recorded answers and stopping at the first human question it has no
  answer for. The bot answers once, in runMatch's order (its answers are recorded). The question order is the engine's,
  so MMAPORT3 can port the flow 1:1. Every log event is paired with a snapshot for the play-out.
- The page stops on his turn at the first card (to Read ahead) and at each attack; at a later no-attack slot, or once your
  answer is spent, it goes on by itself (a Read there could not be used).

## Decided (worker rules: decided, not asked)
- Worked in the worktree / branch the brief named (it overrides WORKER_S566's "main checkout" line).
- `proto/cardgame/serve.py` (outside OWNS) got the 3-line `/mmaduel/` route: without it the board button cannot reach the
  page (the 8797 server roots at proto/twohands, which the brief forbids editing). Flagged for the merger.
- Silhouettes, not the boxing pose layers: the repo has no MMA ground or clinch figures, and mixing painted standing boxers
  with drawn ground figures would jump between styles.

## What I could not do / limits
- The figures are clean silhouettes, not our painted poses (no such art exists for the clinch and the six ground positions).
- The damage number is the card's base (damage + power, + its combo bonus); set-up bonuses that add damage (Pressure Wave)
  show in the hit % (oddsFor) but not in that one number.
- No sound. No undo after GO (a turn can be rebuilt freely before GO).
- The 20 playtest bouts use random clicks: the random player lost all 20 to the LOOKAHEAD bot - a crash / layout test, not a
  skill measure. Both seats on LOOKAHEAD through the page's loop give the engine's exact logs (check_web a).

## Files
`proto/mmaduel/web/`: mmaduel.html, mmaduel.css, play.mjs (controller), duel.mjs (driver), loader.mjs, options.mjs
(legal lists + numbers), turnui.mjs (cells, panels, hovers), board.mjs, hud.mjs, stage.mjs, screens.mjs, words.mjs, fx.mjs,
tip.mjs, version.mjs, check_web.mjs, shots.py, playtest.py, serve.py, fonts/ (Bebas Neue, Barlow, OFL), img/.
Line counts (500-line rule):
```
37 board.mjs
132 check_web.mjs
81 duel.mjs
29 fx.mjs
54 hud.mjs
23 loader.mjs
156 options.mjs
336 play.mjs
32 screens.mjs
153 stage.mjs
32 tip.mjs
177 turnui.mjs
5 version.mjs
84 words.mjs
66 playtest.py
26 serve.py
64 shots.py
193 mmaduel.css
26 mmaduel.html
Σ 1706
```

MMAWEB1 DONE
