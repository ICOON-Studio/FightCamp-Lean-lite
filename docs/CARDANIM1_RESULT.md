# CARDANIM1 - animated art on the fight cards (S597, probe)

Owner S597: "would animated art be possible on the cards ? small scaled single fighter clips on loop?" **Yes, both ways work, and
they cost the page nothing.** Three cards (Jab, Cross, Guard) at their real size in look B (170x236, frame, cost gem, HIT box,
name strip), made two ways and set side by side with today's still paintings: `proto/twohands/cardanim.html`.
Board question **Q-S294-375** "Animated cards: which way?" (A our fighter frames | B the painting moves | Neither), with the
sheet and the film attached.

## The two ways
- **A - our fighter frames.** The blue man's own layer frames of the move (img/layers: `blue_jab_landed_blue` 11 frames,
  `blue_cross_landed_blue` 10, `blue_ans_blockhigh_blue` 16 for the Guard), cropped to the card over a blurred, dimmed piece of
  the ring background, then held on the guard: 16 frames, 1.33 s a loop. The still card is frame 0, the guard.
  *Style gap:* large. The men are flat cel-shaded 480 px renders; on the card they are blown up about 1.4x, soft, alone and with no
  opponent. Next to the painted cards they look like a different game. Upside: the card shows exactly the move the fight plays.
- **B - the painting moves.** Each card's painting animated by Ludo (`ludo sprite animate`, Hydra, `--image-type card-art`,
  3 s asked, 16 frames, kept with its background). Ludo's take starts on the painting itself (the punch landing) and settles back
  to guard, so a straight loop jumps from guard back to impact (Ludo's own loop scores 0.69 / 0.59 / 0.64, flagged `bad_loop`).
  The page plays it there and back instead: every second frame out to the guard, a 2-frame hold, then back to the hit, 17 frames,
  1.42 s. The still card is the painting, unchanged. *Style gap:* none, it is the painting. Faults seen at size: the faces drift a
  little between frames (the red man most); played backwards the hit reads as "the punch comes in again", which works for the Jab and
  Cross; the Guard has the red man's jab being blocked, which reads well.
- **Credits:** 27 Ludo credits (3 jobs x 9). The first attempt asked for True Size, Ludo refused it for a picture with a background,
  and charged and refunded nothing. Balance after: 288.01 credits.

## Which reads better
**B.** It keeps the painted look the owner picked (look B, Q-S294-371), keeps both men in the picture so the punch has a target,
and the still card stays the painting he already approved. A is honest to the fight's moves but breaks the card's style and shows
one small, soft man with nothing to hit. If B is picked, all 21 cards cost about 21 x 9 = 189 credits, so a top-up or the next
month's credits are needed (balance 288.01). Re-takes for bad loops come on top.

**Hover vs all looping:** loop only the card under the mouse and the picked cards. Six cards looping at once is busy: the
hand stops being readable, which is the reason Hearthstone / Snap / Runeterra keep the motion subtle and rare. The cost is not the
reason: both cost the same (below). The page has both: `?mode=all` or the "every card" button.

## Sizes and frame time (headless Edge, 1920x1080, 9 cards, `ops/previews/s597_cardanim1/numbers.json`)
| | |
|---|---|
| Strip per card (one .webp, 256x384 a frame) | A: 78 / 78 / 86 KB; B: 128 / 108 / 118 KB (all under 150 KB) |
| Page pictures | 9 (3 paintings + 6 strips), 672 KB; load event 73-121 ms, all strips decoded 113-235 ms (local server) |
| 6 cards all looping | 60.0 fps, frame mean 16.7 ms, p95 16.8 ms, worst 16.9 ms, 0 frames over 20 ms |
| Hover, 12 hovers across all 6 animated cards | 663 frames, p95 16.8 ms, 0 frames over 25 ms |
| Hover runs with Playwright clicks inside the measure | 2 frames of 217 ms / one of 565 ms right after load: Playwright's own input and the first paint, not the loop (the clean hover probe above has none) |

How it plays: one CSS `steps()` animation on the strip's background position, so no script runs per frame. A strip is decoded
once when the page loads. The game version would preload the 21 strips the same way the paintings are (fight4_hud.js `loadArt`).
One console error per run is a 404 for `favicon.ico`, from the Python page server.

## Files
- `proto/twohands/cardanim.html` - the demo (imports `pcard` / `boxes` from fight4_hud.js, unchanged; look-B CSS copied).
- `proto/twohands/img/cards_anim/` - `a_jab|cross|guard.webp`, `b_jab|cross|guard.webp`.
- `ops/previews/s597_cardanim1/` - `cardanim1_sheet.png` (rows: today / A / B, columns: still, 1/4, 1/2 of the loop),
  `cardanim1_film.mp4` (10 s: hover each card, pick two, then every card loops), `way_<s|a|b>_<frame0|mid|late>.png` (one still
  per way at 2x), `numbers.json`; the tools `build_a.py`, `build_b.py` (Ludo sheets in E:/FightCamp/wt_tmp/CARDANIM1/ludo),
  `cardanim_film.py`, `make_sheet.py`.
- `ops/previews/` is git-ignored, so the stills, film and tools there are on this PC only, not in git. The board copies of the sheet
  and film are in `ops/AgentComms/board_attach/`.
- Not touched: fight4.html, fight4_hud.js. No change to the fight page until he picks. Then a later task does all 21 cards in the
  picked way, web + .exe.
- The board question wrote `ops/AgentComms/questions.json` and `board_attach/Q-S294-375_*`. Those are not in this worker's
  files and are left for the main session's commit.

CARDANIM1 DONE
