# CARDFACE3 critic review (one fresh Opus critic, 3 Dec 2026)

Read: CRITIC_PACK.md, CRITIC_ACCESS.md, the brief. Opened at full size with the file tool: sheet.png, web/a_lead_1080.png,
web/answer_1080.png, web/a_lead_945.png, exe_answer_1080.png, cardface_page.png, zoom_punch.png, zoom_def.png.
No FUN score (the brief: nothing here is a mechanic, and I did not play it).

## Scores

| | Score | In one sentence |
|---|---|---|
| BELONGS | **6 / 10** (bar 7: not passed) | The dark ink and gold rim are a clear step up from the cyan holo, but the figure still stands on top of the painting, usually over the blue fighter's trunks or legs, so it reads as a small sticker rather than part of the art. |
| READS | **5 / 10** | At 150 x 236 px the one lit dot is about 6 px; head and body sit ~15 px apart and can be told apart, but a hook and a straight look the same, Slip and Roll look the same, Guard and Block low are both a blue torso, and in the .exe several figures nearly disappear into the dark painting. |
| SPEED | **5 / 10** | Three chevrons count clearly, but they are the same gold as the cost coin and the combo text, they sit where the eye reads "move forward" (the Step in arrow is the same shape), and cost runs the opposite way (Jab cost 1 / speed 3, Overhand cost 3 / speed 1), so a new player can read them as cost, rank or "step in". |

## What I saw

BELONGS
- Good: the ink fill and thin gold rim take their colour from the painting's dark corners and the cost coin, so the clash the
  owner named ("the holo is terrible looking compared to the background art") is gone.
- Not good enough: the figure has no seat. On Jab, Stiff Jab, Cross, Left Hook (web, sheet row 2) it is laid over the blue
  boxer's trunks and thigh; on Body Cross it sits on his knee. A painted card would never put a diagram on the hero's body.
- It is a flat pictogram (stick legs, round head) in a painted, lit, 3D-shaded scene. Nothing in it shares the painting's
  light (no rim light, no glow, no shadow), so it reads as UI.
- The defence figures (blue fill) and step figures (green legs) break the "card ink and gold" idea the punch cards follow.
- In the .exe (sheet row 4, exe_answer_1080) the figure is smaller still and the unlit body is near black on a near-black
  painting: on Jab and Body Jab only the gold dot shows.

READS
- Punches: head vs body works if you lean in (Jab yellow head, Body Jab yellow belly). Hook vs straight, left vs right: no
  difference at all, though the game has Left Hook, Right Hook, Check Hook, Left Body Hook as separate cards.
- Defences: Block (head dot) vs Block low (torso) differs; Slip and Roll are the same picture; Guard and Block low look
  alike; Clinch is a blue torso like Guard. "What each defence covers" is not answered for the four that matter most.
- The painting itself already shows where the punch lands (the impact sparks on the jaw); the figure repeats it in a second,
  weaker place instead of pointing at it.

SPEED
- Lit vs unlit chevrons: on the web the unlit ones are faint but visible, in the .exe they almost vanish, so it becomes
  "count the arrows", which works.
- Gold on gold: cost coin, chevrons, CRIT number and the COMBO line are all the same yellow-gold. Chevrons in that colour
  look like rank stripes or a power level.
- ">>>" is the universal "go forward / fast-forward" mark; the Step in / Step back buttons beside the hand use arrows too.
- No legend on the fight screen; only cardface_page.png has one. The hover "Speed: fast / medium / slow" helps only a
  player who already guessed it is a thing to hover.

## THE LIST TO 10/10 (most important first)

1. **Give the figure a seat, not a spot on the fighter.** Put it in a gold-rimmed medallion (same metal and bevel as the cost
   coin, dark warm inside) anchored to the card's right edge just above the name band, in the shade gradient - never over a
   fighter's body. Both homes: cardface.js and Fight4CardFace.gd use one fixed rect per card size.
2. **Put the hit IN the painting.** A soft additive flare in the power colour (yellow / orange / red) on the spot the punch
   lands on the red-trunks man (one x,y per painting, stored with the art; 22 numbers). The medallion confirms it; the
   painting carries it. This is what makes the mark "belong".
3. **Double the figure and make it front-on with zones.** Min 36 x 54 px at hand size (150 x 236): head, body, left side,
   right side as separate fills. Hooks light the side and draw a small arc from that side; uppercut draws an upward
   arrow; straights light the centre. Left / Right / Check hooks then differ at a glance.
4. **One shape per defence.** Block = a blue bar in front of the head; Block low = a bar at the belly; Guard = a shield
   outline over head and body; Slip = a dashed ghost head with a side arrow; Roll = a U-arc under the head; Clinch = two
   arms wrapping the torso; Take it = an empty figure. No two defences share a picture.
5. **Speed off the gold.** Make the speed mark 3 white / cream slanted streaks (motion lines), lit vs 20% unlit, centred
   above the name. Gold stays for cost only. Streaks are not arrows, so they cannot read as "step in".
6. **Fix the .exe contrast.** In Fight4CardArt.gd give the medallion its own dark-warm fill and a 1 px gold rim at full
   opacity even on dimmed (already-picked) cards; check Jab, Body Jab and Take it on the exe still.
7. **A legend the first time.** On the first three fights a one-line strip above the hand: "streaks = speed · glow = where
   it lands · blue = what it covers"; after that only on hover of a streak or the medallion (our own styled panel, not a
   Godot tooltip).
8. **One test that sees it.** A still-based check (both homes) that each card's medallion rect does not overlap the painted
   fighters' bounding boxes and that the medallion's lit zone matches the move's target, so a later art swap cannot put
   the figure back on someone's legs.

## My 10/10 hand
![10/10 hand](critic_10.png) - `docs/cardface3/critic_10.png` (HTML: `docs/cardface3/critic_10.html`, rendered with
tools/render_mockup.py at 1920x1080). Top row 2x, bottom row at the game's 150 x 236 size. Honest limits of the drawing:
the flares are placed by eye, and at 2x the medallion still touches the blue boxer's trunks on some paintings - item 1's
rect needs checking per painting (item 8).

Verdict: **BELONGS 6 - below the bar of 7.** Direction is right (ink + gold beat the holo, the speed word is gone); items
1, 2 and 5 are what lift it over 7.
