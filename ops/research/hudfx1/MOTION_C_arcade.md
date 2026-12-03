# Motion note - C: bold arcade (HUDFX1)

The look: a fighting game. Black slabs, skewed shapes, hot yellow accent, italic heavy type, speed lines. Motion is snappy
and loud, every event has a hit.

| What moves | How | ms |
|---|---|---|
| Badges | idle: the neon edge pulses slowly; on damage the badge jolts 6 px and its edge flashes white | 2000 loop / 120 |
| Stamina pips | spent pips blink out right to left one by one | 40 each |
| Picked card -> slot | snaps up 18 px with motion blur, flies straight to the slot (ease-out), the slot flashes the card's colour | 200 + 100 |
| THROW | the yellow button slams (skew 14 -> 18 -> 14 deg), the hand drops away | 120 + 220 |
| Landed punch | blue-white burst at the glove 300 ms, hit-stop, 4 px screen shake 80 ms (power) | 80-300 |
| CRIT | 180 ms hit-stop, 6 px shake 120 ms, 8% punch-in, speed lines from the edges 250 ms, the CRIT! slab slams in from the doer's edge in 90 ms and holds 700 ms, his head number rolls down in steps | 90 / 700 |
| Combo counter (b) | at the doer's edge: "2 HITS" counts up per landed punch, "-19 HEAD" adds up, the whole block holds 1.5 s then shrinks into the badge | per hit / 1500 |
| After the exchange (b) | beat tiles slide in from the left 50 ms apart; YOUR LEAD button blinks its yellow glow twice then breathes | 50 x 5 + 180 / 1400 loop |
| Range tabs | the yellow tab shunts to the new range with a 2-frame smear | 120 |

Shared by all three (from the study): hit-stop jab 50 ms / straight or hook 90 ms / crit or knockdown 180 ms; spark at the
contact point sized jab = fist, power = head, crit = torso; the hit part of a holo meter turns white and holds, then drains in
one 500 ms snap after the exchange's last punch while the number rolls down (60 ms a step); nothing is drawn on or near the
men except the spark at the glove; words appear only at the screen edge on the doer's side.
