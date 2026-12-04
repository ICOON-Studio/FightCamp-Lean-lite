# RTFIGHT1_CRITIC_BRIEF_JOHN - John answer (seat queue SQ364)

Brief: research/RTFIGHT1_CRITIC_BRIEF.md
Sent: 2026-12-04 23:30 | collected: 2026-12-04 23:47 by Tools/seat_queue.py (the 30-min reconcile)
Verify the sources before using it.

---

**1. Scores**
BALANCE 4/10: the jab can't be answered, a slip or roll is a lookup, and the fatigue loop snowballs with nothing to stop it.
DEPTH 5/10: per-skill waits turn the fight into a set order to press, and the wind-up bar gives away the right answer. As built it doesn't stay.

**2. Dominant strategy**
1. Stand at Mid and never hold block against jabs. Take the chip damage and keep the 5-a-second refill.
2. Watch the wind-up bar: if it shows a straight, slip; if it shows a hook, roll. The icon tells you which, so it's never a read.
3. Every success gives a free punch with no wait, plus an opening. Throw a body jab, then the hook.
4. Never throw a power punch first.

The "wrong kind, you're hit clean" rule fails because the bar shows the kind before you have to choose. A bot that reacts in 0.2 s wins every time.

**3. Rule blocks**
- **Stamina: KEEP, with changes.** Make the refill 6 in reach instead of 5, and keep the owner's back-pedal drain. Under 25, wind-ups get 15% slower, with no damage penalty, so one fatigue loop is cut.
- **Shrinking tank: CHANGE.** Lower the top of the bar by 1 for every 3 body damage, at most 30 per bout. CUT the 20% slower refill, because it punishes the same body shot twice.
- **Tempo: CHANGE.** Keep the general wait (0.6 s after a jab, 0.9 s after a power punch) and the half wait for trained combinations. CUT the per-skill waits except the uppercut (4 s) and overhand (8 s). Let stamina be the limit, not timers.
- **Openings: KEEP.** Show them as pips on his bar, and let a block that works wipe one.
- **Wind-ups: CHANGE.** Show only "punch coming" for the first 50% of the wind-up, then the kind and the height. Add a feint for 6 stamina.
- **Defence: KEEP, with changes.** Slip and roll work only in the last 40% of the wind-up. CUT the Counter key, because a slip already gives the counter. Clinch: 20 s wait and 2 a round, and the third takes a point, as in the card fight.
- **Range: KEEP** the three bands. Make a step 0.4 s instead of 0.57.

**4. Missing and useless**
Missing:
- **An interrupt (WoW kick).** A stiff jab that lands during his wind-up cancels it, the way a real jab stops a right hand. It's the best way to add depth.
- **Cutting off the ring.** In real boxing, circling (A or D) toward the side he's drifting to pins him on the ropes.
- **A dodge's safe moment (ESO).** Make the first 0.2 s of a slip impossible to hit.
- **A visible tally of the judges' score.** It shows "coming forward" in numbers.

Useless:
- The Counter key.
- Breathe, since stepping out already refills faster.
- The 1 s body jab wait.

**5. Movement**
Keep W and S stepping between bands, A and D circling, and automatic facing. Full free movement makes spacing a reflex test and multiplies the animation cost. Stepping between three bands is a decision.

**6. Gym side**
It reaches the fight, but only as small numbers. A trained fighter should feel different through what he can do:
- His trained combinations halve the wait.
- One new move per tier, such as a check hook or a shoulder roll.
- A wider slip window: 40% of the wind-up raw, 55% trained.
- The fighter defends by himself at 10% raw and 30% trained.

Cap each attribute's effect at ±25% so a read still beats a better sheet.

**7. Pace**
At 0.45–0.7 s it's a reflex pace. Seeing the punch and choosing between four answers takes most players 0.5–0.7 s. I'd use these numbers:
- Wind-ups: jab 0.6 s, cross 1.0 s, hooks 1.2 s, uppercut 1.3 s, overhand 1.6 s.
- General wait: 1.2 s.
- An optional slow-motion "read": time runs at 25% while you hold Shift, and it costs 4 stamina a second.

**To reach 10/10**
1. Hide the kind of punch for the first 50% of the wind-up, and add a 6-stamina feint.
2. Add the interrupt: a stiff jab landing during his wind-up cancels it.
3. Cut the per-skill waits except the uppercut and overhand, so stamina is the only limit.
4. Use the slower wind-ups above, plus the Shift slow-motion read.
5. Show openings as pips that a block wipes.
6. Make the shrinking tank 1 per 3 body damage with a 30 cap, and cut the slower refill.
7. Clinch: 2 a round, and the third takes a point.
8. Make a trained fighter differ by moves and windows, capped at ±25%.
9. Have bots probe jab spam, turtling, running and slip-reading before any art.

**My 10/10 screen (1920x1080)**
- **Ring:** the middle 1920x760, with nothing drawn on the fighters.
- **Top left (40–500 px):** my head bar, then my body bar under it.
- **Top right, mirrored:** his head, body and stamina bars, then three opening pips.
- **Top centre, 600x48:** his wind-up bar. It's grey with "?" for the first half, then fills to show the punch icon and a head or body marker.
- **Top centre, below it:** the judges' tally as two numbers.
- **Bottom centre:** my stamina bar, 900x28, with the hovered move's cost as a pale piece and a notch at 25.
- **Under the stamina bar:** two rows of 8 skill squares, 96x96 each.
  - Every square shows the punch path symbol and its key in the top left.
  - The cost sits in the bottom left in green.
  - A greyed square shows the seconds left.
  - A punch out of range shows a band icon instead of "CLOSE ONLY".
  - A trained combination's next card has a thin outline.
- **Bottom left:** the LONG / MID / CLOSE strip with the lit band, plus a ropes marker.
- **Bottom right:** the last three results and my current combination with its crit bonus.
- **Hover panel above a square:** damage, cost, wait, band and wind-up.
