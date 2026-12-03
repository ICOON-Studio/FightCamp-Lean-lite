# Motion note - A: TV broadcast (HUDFX1)

The look: a sports-TV package. Glass panels, one gold accent, blue / red only for the corners. Motion is quick and clean,
like a broadcast graphic: slides and wipes, no bounces.

| What moves | How | ms |
|---|---|---|
| Score bug / state tab | the tab wipes left to right to its new text (YOUR LEAD, SILK THROWS, NEXT) | 220 |
| Ringside caption | old line slides up and fades, new line slides in from below | 180 + 180 |
| Hand -> exchange | on THROW the hand tray drops 180 px (ease-in) and the ring grows into the space (ease-out) | 260 |
| Picked card -> slot | lifts 14 px, flies to its slot on a short arc, lands with a 1.06 -> 1.0 thump | 280 + 120 |
| Beat tile (during the exchange) | the active tile lifts 10 px with a gold rim; landed result types in left to right | 150 |
| Landed punch | white flash at the glove 60 ms, spark 200-300 ms (size by weight), hit-stop, his panel shakes 3 px | 60-300 |
| CRIT | everything above + 8% punch-in toward the contact (ease-out 120 ms, back over 400 ms), edge vignette, the gold CRIT slab wipes in from the left edge and holds 700 ms, the panel's head zone flashes white twice | 120 / 700 |
| Holo meter | white chunk holds, drains in one snap 500 ms after the last punch; the -N tag pops 1.2 -> 1.0 beside the panel and fades after 1.2 s | 500 / 1200 |
| After the exchange (b) | the five beat tiles deal in left to right (60 ms apart, 200 ms each), the ring shows the biggest beat as a frozen REPLAY still, the YOUR LEAD button breathes (scale 1.0 <-> 1.03, glow) | 60 x 5 + 200 / 1600 loop |
| Range switch | the gold pill slides to the new range | 200 |

Shared by all three (from the study): hit-stop jab 50 ms / straight or hook 90 ms / crit or knockdown 180 ms; spark at the
contact point sized jab = fist, power = head, crit = torso; the hit part of a holo meter turns white and holds, then drains in
one 500 ms snap after the exchange's last punch while the number rolls down (60 ms a step); nothing is drawn on or near the
men except the spark at the glove; words appear only at the screen edge on the doer's side.
