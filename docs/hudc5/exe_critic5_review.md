# HUDC5 - critic 5 (fresh eyes): the .exe fight screen against look C "bold arcade"

Read: docs/hudc5/critic5_brief.md, ops/research/CRITIC_PACK.md, CRITIC_ACCESS.md, the C mocks (a, a_945, b, c), the owner's
marks 2026-12-03-01/02/03/06 (marked.png + README), all nine compare sheets, exe_corner / exe_crit / exe_leadhe, both lead
clips, web_lead945, and these full-size stills from ops/previews/s597_hudc5/exe: a_lead, b_answer, c_react, d_end,
e_knockdown_count, f_feint, f_leadme, f_warn, n_after, o_busy_tiles, p_crit_slab, t_block, t_walk, and exe945/a_lead.
No earlier review was opened. No fun score (owner rule).

My 10/10 drawing: **docs/hudc5/critic5_10of10.png** (source critic5_10of10.html, rendered with tools/render_mockup.py).

## Scores

| | Score | Why, in one line |
|---|---|---|
| 1. MATCH to the C mocks | **7 / 10** | The frame is look C (score hexagon, one-word lead pill, skewed range pills, yellow THROW, numbered combo slots, card row, CRIT slab), and the men stand in the ring as he asked. But two big zones are not in the mock: the play-by-play panel takes about 580 x 420 px of the ring and moves side to side, and the hand turns into a two-row grid of small cards whenever there are 5 head punches. |
| 2. READABILITY and HIERARCHY | **6 / 10** | WHO LEADS reads in one glance (the blue or red pill, "NEXT: IRON LEADS"). WHAT CAN I DO NOW is clear on the lead and defence frames. WHAT JUST HAPPENED is told four times, in four places, at four sizes: the booth, the big call-out ("IRON HITS YOU WITH THE CROSS FOR 7 TO THE HEAD"), the tile strip and the verdict line. On a crit the CRIT slab lands on top of the booth's fading text (c_react): the two collide. |

## 3. His marks

| Mark | Verdict | Why |
|---|---|---|
| 01 - "move the pointer and line next to the body not inside" | **ANSWERED** | The top bars have no pointer lines any more: head and body numbers sit in two rings beside the figure. |
| 02 - "same here not in his face" | **ANSWERED** | Same reason: nothing points into the figure's face. |
| 03 - "some better gauges here maybe instead of text" | **ANSWERED** (just) | Stamina is a yellow segment bar, guard a green segment bar, both under the big number. The words STAMINA / GUARD and "/ 31" are still there too, so the bar sits under three lines of text; "OUT-FIGHTER - YOU" touches the STAMINA label (y 85 and y 101). |
| 06 - "arrow colour matches fighters ? ... replaced with like a punch thrown to the direction ? it looks cheap effects" | **PARTLY** | The chevrons are gone, and the colour now matches the man (blue / red). But the "punch thrown" is a 2-3 px streak, 0.3 s, at shoulder height (lead_clip_you frames 2 and 5-8). At 1080 it reads as a stray line on the ropes, not a punch: it is the same colour and size as the blue rope behind it. The 6 px rim around the leader is stair-stepped and ragged at the legs and boots (f_leadme, a_lead), a sticker outline that looks like the "cheap effect" he named. |
| 3 Dec - the men IN the ring, smaller, feet on the canvas | **ANSWERED** | About 480 px tall, feet on the canvas, shadows under the boots. |
| 3 Dec - Step in / Step back easy to notice | **ANSWERED** | Two green skewed buttons with arrows, right above the main button. |
| 3 Dec - range pills LONG - MID - CLOSE left to right | **ANSWERED** | His order. |
| 3 Dec evening - THE EXCHANGE tiles: "action reaction from both fighters" | **ANSWERED, with faults** | One tile a beat, both men in the picture, one line a man under it (YOU JAB SLIPPED / IRON SLIP WORKS). Faults: the result word is the same size as the verb, so -7 HEAD does not jump out the way "-12 HEAD" does in the mock. Some tiles cut Iron in half at the tile's right edge (t_walk tile 1, o_busy tile 1). Tile 5's line is cut short: "LEFT HO..." (t_walk). |
| 4 Dec - no glow anywhere | **PARTLY** | The card frames, pills and slabs are flat: good. Still soft or halo-like: (1) the holo body figures in both top bars are lit-from-inside blue figures with a soft light; (2) the leader's rim is a soft, ragged colour edge round his body; (3) the hurt frame (c_react) washes the whole screen edge in a soft red haze; (4) the lead streak fades out softly. |

## What else I saw (faults, most important first)

1. **The booth has no fixed home and is too big.** In a_lead, b_answer and c_react it fills x 1308-1888, y 268-710 (right half of the ring, beside Iron). In n_after and o_busy it jumps to the LEFT side (x 32-612). In t_walk and t_block it sits on the right AND a big call-out fills the left, so the men are boxed in by text on both sides. It also runs to 6 lines of 22 px text plus a WHY block. (The booth's words are NARREXE1's; this is about its place and size.)
2. **The CRIT slab lands on the booth** (c_react): the yellow slab sits over the booth's half-faded lines ("IRON'S UPPERCUT la...", "-26 head"). Two big things in one spot at the most important moment.
3. **The hand changes shape.** With 6 punches + 2 defence cards (f_leadme) it is one row of 8 at 148 x 225: good, close to the mock. With 7 punches (a_lead) it becomes a 2 x 3 grid of 148 x 110 half-cards plus two full-height defence cards, and leaves x 1450-1920 empty. Same screen, two different hands.
4. **The defence strip says one thing and shows another** (b_answer): the line says "You see his first punch and that 2 more follow", but all three tiles name the punch, hit chance and damage (UPPERCUT / LEFT BODY HOOK / CROSS). In c_react the same strip shows 1 + 3 HIDDEN, which is right.
5. **The call-out is a sentence, not a number.** "IRON HITS YOU WITH THE CROSS / FOR 7 TO THE HEAD" in three lines of 40-90 px italics. The mock's "2 HITS / -19 HEAD" puts the number first. The owner (S545): "you do not need to spell everything out".
6. **Verdict line pronouns are unclear.** "MADE HIM MISS AND COUNTERED" in red (n_after): it is Iron who made you miss, but it reads as if you did. And "NOW nobody hurt or tired" right after a -26 crit (t_block) reads wrong, even if the rules say "not hurt".
7. **Booth and tiles disagree on the same beat** (t_block): tile 2 says "YOU SLIP - NO COVER", the booth's list says "YOU Cover up" (its first line is cut to "..."), and WHY says "You slipped".
8. **The warning tape runs right across the ring** (f_warn): two full-width yellow/black bands at y 310-340 and 640-668, across the men's shoulders and knees. Even if they are drawn behind the men, they are the loudest thing on the screen for a warning, and the "!" card sits in the ring beside Silk.
9. **"YOUR MOVE - pick one card..." is 14 px yellow text** over a dark strip (b_answer, y 811): the most useful sentence on the defence frame is the smallest.
10. **The top bars are crowded**: "OUT-FIGHTER - YOU" / STAMINA and "PRESSURE FIGHTER" / GUARD sit on top of each other; the holo figures add a third look (glowing 3D blue) beside a flat arcade bar.
11. The crit impact ticks (exe_crit) sit above the men's heads, in front of the ring: small, but the owner's rule is nothing near the men.
12. Corner page (exe_corner): fine in place; the three corner cards are about 170 x 230 at 1080 and the right third of the bottom is empty; "YOUR CORNER / one thing before round 2" is 12-14 px.
13. 945 window: nothing cut off; same layout as 1080. Good.

## To reach 10/10 (MATCH and READ), most important first

1. **Give the booth one fixed home: top right, under IRON'S PICKS, x 1346-1906, y 212-300, two lines only.** Line 1: a 24 px headline on a yellow bar ("IRON SLIPS YOUR JAB - CROSS -7"). Line 2: a 19 px "Why:" line. The full play-by-play opens on hover or the tab key, as a panel over the right card area, never over the ring floor. It never moves to the left.
2. **One place for "what just happened" per moment.** While the exchange plays: the tile strip + one number slab (right side, like the mock's "2 HITS / -19 HEAD", 90 px number, 34 px line under it). The booth headline waits until the strip ends. No three-line sentence call-out: number first, punch name second, at most 6 words.
3. **The CRIT slab gets its own fixed spot (left edge, y 300-480, as in mock c) and the booth hides for its 0.7 s.** Never two slabs on one side at once.
4. **Lead effect = a solid, flat punch shape BEHIND the men**: a 46 px tall arrow-fist bar in the leader's colour (#3f8cff / #ff4a4a), from behind his back shoulder to the other man's guard, hard edges, two short speed lines behind it, slides in over 120 ms, holds 400 ms, cuts off (no fade). Drop the 6 px rim; mark the leader with a 5 px flat ellipse in his colour on the canvas under his feet (drawn under the men). See the drawing.
5. **No glow left**: swap the holo body figures for a flat two-zone body (head disc + torso block, filled in his colour; the hurt zone turns red with a 3 px white edge). Swap the red edge haze for a hard 8 px red frame line round the screen while hurt.
6. **One hand layout, always one row.** All cards the same height (236 px); when there are more than 8, card width shrinks from 166 to 140 px with 8 px gaps; head / body shown by a small HEAD (red) / BODY (orange) tag on each card, not by two rows with headers.
7. **Tiles: the result word big.** Under each tile: line 1 = who + punch at 18 px; the result ("-7 HEAD", "SLIPPED", "BLOCKED") at 26 px in its colour on its own line. Frame the tile picture on the pair's centre so both men are whole; no "..." - shorten the name (L HOOK).
8. **Defence strip matches the rules**: only the punches you can see are named; the rest are "?" tiles. The line above it 20 px, white, not 14 px yellow.
9. **Verdict line names the man**: "IRON MADE YOU MISS - COUNTER -7", in the colour of the man who did it.
10. **Top bars**: name line, then the role line at 15 px, then stamina and guard in their own column starting at x 350 (left) / x 1380 (right), so no label touches another. Head and body numbers in flat white-edged boxes, not rings.
11. **Warning**: a 60 px tall hazard band across the top of the card area (y 770-830) only, not across the ring; the "!" goes into that band.
12. **Crit ticks**: move the impact marks behind the men (between the heads and the back rope) or drop them; the slab and the number roll carry the crit.
