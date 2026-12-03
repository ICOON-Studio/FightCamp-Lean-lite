# NARRATE6 result (S597 worker)

Web fight page only (proto/twohands). Version **0.597.10**. I skipped 0.597.9 because CARDFACE4 also wrote 0.597.8 and may renumber to .9 when it lands. Look A (his pick) is kept: the booth sits on the side of the man who acts, slides in over 150 ms, and now has a 32 px margin on both edges.

## What changed, by the critic's four items

**Sofa (was 5).** The booth is 640 px wide (it was 600). Its sizes at 1080:

| Line | Size |
|---|---|
| Headline | 40 px |
| Punch list (chain) | 30 px |
| WHY | 30 px |
| NEXT | 26 px |
| LAST | 24 px |
| Round story | 30 px |
| Grey glosses and the grey % line | 22 to 24 px |
| Any line, at the smallest step | 22 px |

- Every block sits on a dark panel at 85% or more, IRON'S PICKS included. A pick ("SLIP 33%") never breaks across two lines.
- The strip: the result word is 26 px and every strip line is 22 px or more. The dice line ("rolled 95, needs <=90") and the "covers the head, not the body" line moved into the tile's hover. The tile's tag (LEADS / TRADE 2ND) sits on the foot of the picture, so the punch name keeps its own line. The strip picture is 58 px tall (it was 84), so the bigger text fits above the bottom of the screen.
- The corner screen's summary is 24 px. Its first line, in gold, is the round's one takeaway ("Keep going: your Check Hook landed 2 times").

**What (was 7).**
- One punch a line, each line with its man's chip (YOU / IRON). A wrapped line hangs under the words, never under the chip.
- The defence comes first and is labelled ("IRON defends: TRADE").
- A punch that never came gets a grey line ("Cross: not thrown (combo cut)" / "(stopped)").
- The jargon is glossed once a fight in grey, on the exchange where it first shows: Trade, Slip, Roll, Block, Clinch, Tie-up, Guard up, Counter, Press, Fires back, the feint ("fake"), CRIT and GUARD BROKEN.
- The headline ends on the biggest punch, with its number ("IRON'S OVERHAND lands flush! -26"). The WHY talks about that same punch. This includes the counter ("your Left Hook was a free counter") and a guard break that also landed ("YOUR OVERHAND breaks the guard - UPPERCUT lands! -12").

**Why (was 6).**
- Cause first, and the % moved to a grey line under it. "Iron chose to trade - he stood and punched back, and the Body Jab just missed." The grey line under it: "It lands 90% from Mid: a miss is about 1 in 10. Keep throwing it."
- The two lines the critic quoted are rewritten:
  - "Silk's Stiff Jab got past your high block - it stops 88% of head punches, this one was in the 12%."
  - "You picked roll - the right answer, it works 54% of the time; this time the Left Body Hook got through, and it crit."
- When Iron keeps to one defence (half or more of 4+ picks), the grey line says so and what beats it: "Iron has picked trade 6 of 10 - a feint or a body shot answers it." The same goes for slip (hooks and uppercuts), roll (straight punches and uppercuts), and block high / low (the other target).
- NEXT names the lead rule the rules applied: "NEXT: IRON ATTACKS - a crit takes the lead", with the deciding punch in grey under it ("Iron's Cross crit"). TIRED / N IN A ROW stays as the second reason.

**In the way (was 7).**
- The booth now ends at least 24 px above whatever sits under it (the range buttons, the hand, the strip, the button). It reads those boxes on the page every time the hand or the stage changes.
- To fit, it steps its sizes down (t1 to t5, never under 22 px) before anything is cut. With the hand up, the WHY keeps 3 lines.
- The CRIT! slab keeps 64 px off the edge. The moment words (FEINT!, HURT, WARNING, and the feint's echo copy) keep 112 px off the edge, which holds 48 px even inside the 1.04 punch zoom.
- The booth is screen UI, outside the zoomed arena.
- The bell: a corner line no longer opens round 2's booth. That was the bug: the AI's corner pick drew "IRON attacks" over the round story after 4.5 s. Now the round story stays until he clicks on, through the corner screen, and no new play-by-play draws while the corner screen is up.
- In look A, IRON'S PICKS steps out while the HITS count is on that edge (it drew over his picks). It is back for the choosing.

## Checks

`node ops/previews/s597_narrate3/narrate4_check.mjs` (91 bouts, 1,852 exchanges): **NARRATE6 CHECK PASS**. All the NARRATE2-5 bars are 0. The four new bars are also 0:

| New bar | Now | Before the fixes |
|---|---|---|
| Chain line without a chip | 0 | not measured |
| NEXT without its rule | 0 | not measured |
| WHY off the headline punch | 0 | 108 |
| WHY opens with the dice | 0 | 31 |

Page runs (headless Edge, look A, `ops/previews/s597_narrate6/narr_play.py`, final code):

| Run | Bouts | Errors | Smallest booth text | Smallest strip text | Cut / ellipsis | Gap < 24 px | Words < 48 px from an edge |
|---|---|---|---|---|---|---|---|
| 1920x1080 fast | 21 | 0 | 22 px | 22 px | 0 of 725 | 0 | 0 |
| 1920x945 fast | 20 | 0 | 22 px | 22 px | 0 of 720 | 0 | 0 |
| 1920x1080 real speed (the film) | 1 + round 2 | 0 | 22 px | 22 px | 0 of 605 | 0 | 0 |

The bars can read worse. During the session they caught each of these, and each was fixed:
- The booth over a hand card on the right.
- A 1-frame gap of -6 px as the hand came up.
- Moment words at x 13 to 40.
- The strip at 12 px with ellipsis.
- Tiles cut at the bottom of the screen at 945.

One caveat: I added the tile-edge clip check after I had seen and fixed the clipped "IRON Block high STO..." in a screenshot, so it has not been shown red against the old code.

**Measured px of each line kind** at real speed (min-max over the samples):

| Line kind | Px |
|---|---|
| Headline | 28-40 |
| Chain | 22-30 |
| Chip | 22-24 |
| WHY | 22-30 |
| Grey % line | 24 |
| NEXT | 22-26 |
| NEXT punch | 22 |
| LAST | 24 |
| Gloss | 22 |
| Round story | 30 |

The booth was at full size (t0) in 488 of 605 samples. The rest were t1 6, t2 5, t3 81, t4 25 (a long chain with the WHY).

**Film:** `ops/previews/s597_narrate6/narrate6_film_a.mp4`. It is 1920x1080, 25 fps, 178 s, with the voice. It plays round 1 into round 2 through the corner screen. It is git-ignored, and I copied it to the main checkout at that path. I opened frames at 0:40, 1:35, 1:55, 2:04, 2:11 and 2:18:
- the booth with each punch on its own line;
- the WHY;
- NEXT: THE BELL;
- the round story staying over the corner screen, with the gold takeaway in the corner summary;
- round 2 opening cleanly.

## Files
- proto/twohands/narrate4.js (495 lines): glosses, one-unit lines, the defence first, the headline hero with its number, the cause-first WHY with `sub` and the read, `ruleOf`, `fit()` (tray-aware, t1-t5), a corner line never opening the booth, `takeaway()`.
- proto/twohands/narrate_css.js (new, 83 lines): the booth CSS, moved out of narrate4.js (500-line rule), with NARRATE6's sizes after it.
- proto/twohands/fight4.html: the corner summary line (24 px + takeaway), and one CSS block for the strip text, the slab margin and the moment-word margin.
- proto/twohands/f4_strip.js: the strip's dice / cover line goes into the tile's hover.
- proto/twohands/version.js: 0.597.10.
- Local and git-ignored, copied to the main checkout:
  - ops/previews/s597_narrate3/narrate4_check.mjs (the 4 new bars). It imports `ruleOf`, so it needs this commit pulled.
  - ops/previews/s597_narrate6/ (narr_play.py with the 22 px / gap / edge / strip / tile bars, narr_film.py on port 8799, dbg_fit.py, the film).
- Not touched: cardface.js, fx.js, fight4_hud.js, core/*.mjs, the .exe. No rules change.

## For the main session
- Run the fresh critic. It is not run by this worker:
  `python tools/video_critic_frames.py ops/previews/s597_narrate6/narrate6_film_a.mp4 --brief ops/previews/s597_narrate3/critic_brief_a.md --fps 2 --model claude-opus-5-5 --out ops/previews/s597_narrate6/narrate6_film_a.critic.md`
  The bar is 7+ on all four. No fun score.
- I have not pushed the public site; that is your call.

NARRATE6 DONE
