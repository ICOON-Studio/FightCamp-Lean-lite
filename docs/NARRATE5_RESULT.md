# NARRATE5 result (S597 worker)

Web fight page only (proto/twohands). Version 0.597.8. Look A (his pick) kept: the booth sits on the side of the man who acts.

## Do list, item by item
1. **The chain shows every defence.** The chain (narrate4.js `unitsOf`) now holds each man's answer where it came in the exchange: Slip, Roll, Block high / low, Clinch, Trade, No defence. It also holds the defences that are not answers: the leader's Guard up, "Step back - caught", "Tie-up failed" and "Cover up". They are in light blue italics, so a defence reads apart from a punch. The WHY is read from the same lines. Three WHY lines that could name a defence the chain did not show were fixed:
   - "X picked no defence" said of the man who was attacking. It is now "You were punching - nothing covered the Left Body Hook".
   - A read ("you picked slip 4 times") was given when he had not picked it this exchange.
   - A beaten guard-up was called a block.
2. **One subject a headline.** The "IRON WINS IT 16-6 - ..." prefix is gone. A trade reads "IRON'S JAB lands first in the trade!". Under the chain, the damage line reads "Damage: you took 16 - Iron took 6" (it replaces "TOTAL You −16 · Iron −6").
3. **NEXT says what decided it.** The reason comes from the rules' own `why`, and it names the punch that decided it:
   - "Iron's Left Hook crit"
   - "you slipped Iron's Body Jab and countered"
   - "only your Check Hook landed"
   - "Iron still landed the Jab", when your trade punch landed first
   - "Iron missed the heavy Uppercut"

   On the round's last exchange it reads **NEXT: THE BELL**.
4. **No lag.** A new hook, `NAR.begin(e)`, is called from fight4.html playNew the moment an exchange starts, before its first picture. The booth clears to a one-line LAST and "IRON attacks". The chain then grows with every line (steps and answers too). The round story leaves when round 2's first exchange starts.
5. **Sides: his pick A kept.** A side change slides the whole booth in from its own edge in 150 ms. Before, it popped every exchange. The booth's edge is in the colour of the man who acts (blue / red bar on the slab and the chain, the WHY card's border).
6. **24 px floor.** Every line in the booth is 24 px or more: LAST, the chain and its YOU / IRON chips, the damage line, the WHY and NEXT, the labels, and IRON'S PICKS (in look A). When the booth is long, it steps the headline and the WHY down, never under 24. At its last step it drops LAST and the status tag. LAST wraps instead of ending in an ellipsis. The booth may now run to y 800 (it was 744): the strip label starts at y 817 on the left, and the right side is free to the button at about y 930.

## Checks
- `node ops/previews/s597_narrate3/narrate4_check.mjs` (91 bouts, 1,852 exchanges, today's rules after the CARDS2 rebase): **NARRATE5 CHECK PASS**.
  - New bars: **WHY names an unseen defence 0** and **NEXT contradicts the result 0**.
  - Before the fixes, the same bars read 214 and 125, so they can read worse.
  - The old bars are all 0 (chain missing an event, NEXT without a reason, WHY names a punch not in the chain, repeats, ...).
- Page runs (headless Edge, look A, fast, after the last edit):

  | Size | Bouts | Console errors | Smallest text | Samples with cut text | Lowest booth bottom |
  |---|---|---|---|---|---|
  | 1920x945 | 20 | 0 | 24 px | 0 of 565 | y 798 |
  | 1920x1080 | 15 | 0 | 24 px | 0 of 526 | y 798 |

  An earlier 1080 run of 15 bouts also had 0 errors. Its 16 cut samples (an overflowing chain, the LAST ellipsis) led to the height and wrap fix above.
- Real-speed film: ops/previews/s597_narrate5/narrate5_film_a.mp4 (173 s, 25 fps, with the voice, round 1 into round 2). It is git-ignored, so it is local on the PC. I opened the frames at 0:45, 1:30, 2:05 and 2:40:
  - The cleared booth shows LAST and who attacks, with the answer already in the chain.
  - The full result shows the chain, the damage line and the WHY.
  - The NEXT reason names the punch.
  - Nothing is cut.
- Critic: not run by this worker (the brief hands it to the main session). The command is below.

## Files
- proto/twohands/narrate4.js (498 lines): the chain units, WHY fixes, `leadReason` / `nextOf`, the headline and damage line, `booth.begin`, and the booth CSS (slide, edge colours, 24 px floor, his picks at 24 px in look A).
- proto/twohands/fight4.html: one line in playNew, `if (st && NAR.begin) NAR.begin(e);`.
- proto/twohands/version.js: 0.597.8.
- Local and git-ignored: ops/previews/s597_narrate3/narrate4_check.mjs (the two new bars), and ops/previews/s597_narrate5/ (narr_play.py with a height argument and the booth's cut / smallest-text measure, narr_film.py, the film).
- Not touched: cardface.js, f4_strip.js, fx.js, fight4_hud.js, core/*.mjs, the .exe. No rules change.

## For the main session
- Run the one fresh critic: `python tools/video_critic_frames.py ops/previews/s597_narrate5/narrate5_film_a.mp4 --brief ops/previews/s597_narrate3/critic_brief_a.md --fps 2 --model claude-opus-5-5 --out ops/previews/s597_narrate5/narrate5_film_a.critic.md`. The bar is 7+ on all four; no fun score.
- Push the public test site from a clean `git archive`, so his brother sees 0.597.8.

NARRATE5 DONE
