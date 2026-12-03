# Motion note - B: premium card table (HUDFX1)

The look: a carved table, a gilded stage, gems and medallions (the premium card games). Motion is weighty: cards have mass,
gems pop, the stage is a frame that glows.

| What moves | How | ms |
|---|---|---|
| Hand | flat fan; hover lifts a card 24 px and grows it 1.12, its neighbours part 12 px | 140 |
| Picked card -> socket | lifts, flies to its socket on an arc with a slight spin, lands with a 1.08 -> 1.0 thump and a gold dust puff | 320 + 140 |
| THROW orb | breathes while a combination is legal; press = squash 0.94 then the cards fly from the sockets onto the stage edge | 160 + 300 |
| Played card (during the exchange) | lifts from the row and slams (1.0 -> 1.18 -> 1.1), its result ribbon unrolls left to right | 220 + 180 |
| Landed punch | gold-white flash at the glove 60 ms, spark size by weight, hit-stop; the hit man's medallion shakes 4 px | 60-300 |
| CRIT | the above + 8% punch-in of the stage, the stage's gold rim flares 300 ms, the card's CRIT ribbon glows; a -15 gem pops on the medallion rim (scale 1.3 -> 1.0, 160 ms) | 300 / 160 |
| Crystals (stamina, guard) | a spent point cracks and fades from the gem (number rolls), a gained point fills from the bottom | 240 |
| After the exchange (b) | the beat cards are dealt face down on the table and flip in order (300 ms each, 80 ms apart); the YOUR LEAD orb pulses with a light ring; the hand rises from the table edge when it is clicked | 300 x 5 / 1600 loop / 260 |
| Ribbon (state) | unfurls from the centre plaque | 240 |

Shared by all three (from the study): hit-stop jab 50 ms / straight or hook 90 ms / crit or knockdown 180 ms; spark at the
contact point sized jab = fist, power = head, crit = torso; the hit part of a holo meter turns white and holds, then drains in
one 500 ms snap after the exchange's last punch while the number rolls down (60 ms a step); nothing is drawn on or near the
men except the spark at the glove; words appear only at the screen edge on the doer's side.
