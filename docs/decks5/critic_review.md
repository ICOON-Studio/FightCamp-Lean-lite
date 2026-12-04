# DECKS5 critic review - the deck pictures, round 5

Critic: fresh eyes (Claude Opus 5.5 console worker, S597), pictures only. I read every picture at full size with the file tool:
the 7 panels, all 45 kb_/mt_/wr_/bjj_/mma_ cards and the 7 screen stills. I did **not** read the DECKS4 review (the worker
brief said not to read any earlier critic review), so this list stands on its own and does not check DECKS4's P/C/S ids.
No BALANCE, DEPTH or FUN score (pictures only).

## Score: 6 / 10 - not a pass (35 faults; the bar is 0)

What works: wrestling (wr_lock, wr_shot, wr_tie) is clean: right kit, right mat, the moves read. The stand-up punches
(kb_jab, kb_cross, mma_cross, kb_bjab, mma_bjab) land and use the strike-line language. Boxing, kickboxing and MMA panels
read in under a second. The deck screen holds at 1920x1080 and 1920x945, the hover box says "stamina" and covers no fighter,
and the fan cards show only a picture and the green number.

What fails: the three submission/guard cards do not show their names, the strike lines still come in two shapes (the
**spike crown** on uppercut / head kick / head knee), about a third of the strikes do not make the hit man react, several
cards show a man with one glove, and two MMA cards are the same painting.

## Faults: picture - what is wrong - the exact fix

### Named move not shown (check 3) - most important
1. **bjj_tsub "Arm Lock" (from top)** - the blue man kneels beside a white man who is sitting up; he pulls the arm up like a
   wrist lock. No mount, no legs across the chest, no hips under the elbow. - Repaint as an armbar from mount: the attacker
   sits back on the mat, both legs across the bottom man's chest, the trapped arm straight along his body, thumb up, hips
   lifted under the elbow.
2. **mma_tsub "Arm Lock"** - same pose as 1 in MMA kit; same fault. - Same fix in MMA kit (black 4 oz gloves, shorts).
3. **bjj_gsub "Triangle"** - the legs do not lock. One leg points straight up, a second "leg" comes out above the blue man's
   shoulder from the wrong side of the body and ends in a foot near a sleeve. It reads as a tangle, not a figure-four. -
   Bottom man on his back, one shin across the back of the top man's neck, the other leg's knee folded over that ankle
   (a clear figure-four), the top man's one arm trapped inside, his head pulled down.
4. **mma_gsub "Triangle"** - same tangle as 3; also the bottom man shows no shorts and no gloves. - Same fix in MMA kit.
5. **bjj_pull "Pull Guard"** and **the BJJ panel** (same painting) - the blue man sits with his legs folded under him; nothing
   pulls. - Show the moment of pulling: seated man's grips on the collar and sleeve, one foot on the standing man's hip,
   the other leg hooking behind his knee, his back going to the mat.
6. **Wrestling panel** - reads as a front headlock / snap-down by the blue man (his arm round the red man's head); the red
   man's hands do not wrap a leg. - Either show a clean single leg (red man's head on the inside, both hands locked round
   blue's thigh, blue man hopping on one foot) or call the panel what it shows.
7. **mma_bhook "Left Body Hook"** - the four gloves meet in the middle; no hook reaches the body. - Blue's lead hand hooks
   into the red man's right ribs below the elbow; red's elbow pinned high; lines past his far side at rib height.
8. **mma_jab and mma_cross** - the same painting (same poses, same camera). - Repaint mma_jab with the LEAD hand out and the
   rear hand at the chin (copy kb_jab's pose), so the two cards differ at a glance.
9. **kb_lowk "Low Kick"** - the red man lifts his own knee in front; it reads as a check or a knee, and who kicks whom is
   unclear. - Kicker's shin swings across the outside of the other man's lead thigh, hips turned over; the kicked leg buckles.

### Strike lines (check 4)
10. **kb_upper, mma_upper** - a crown of three white spikes stands on top of the head. Not the one line language and not at
    contact height. - Three short white lines with a black outline just behind the jaw (far side), at chin height.
11. **kb_headk, mma_headk** - the same spike crown above the hair; the kick lands on the jaw. - Lines past the far side of the
    head, at the jaw.
12. **mma_hknee** - spike crown over the head. - Lines past the back of the head, at the knee's contact height.
13. **kb_hknee** - lines sit on the back of the head (on the body). - Move them past the body, at contact height.
14. **kb_elbow** - lines are drawn on the hit man's face/glove, not past him. - Move past the far side of the head.
15. **mma_lowk** - lines sit on the red man's thigh (on the body). - Past the back of the thigh.
16. **mma_over** - lines are wedges painted on the forehead, tinted. - Remove; three lines past the far side of the head.
17. **mma_hhit** - three white strokes under the chin read as fangs/claws. - Short lines with black outline, angled away, past
    the far side of the face.
18. **kb_knee, mma_bhook, kb_teep, mma_teep** - lines are cut by the card edge (half off the picture). - Pull them inside the
    frame (at least 12 px from the edge).
19. **mma_bpunch "Punch from Below"** - no lines at contact; the only white mark is up on the cage sign. - Lines past the top
    man's head, at the fist.
20. **mma_gbody "Body Shot"** - no lines at all. - Lines past the far side of the ribs.
21. **Boxing card faces (exe_browse_boxing.png)** - every boxing punch card still carries a white radial star-burst at contact
    (Jab, Body Jab, Cross, Left Hook, Stiff Jab, Check Hook, Overhand, Uppercut, Left Body Hook, Right Hook, Body Cross). -
    Paint the bursts out and run tools/strike_lines.py on the boxing cards like the others.

### Strike lands but nobody is hit (check 4, reaction)
22. **Kickboxing, MMA, Muay Thai and Karate panels**, **kb_headk, mma_headk, kb_knee, kb_teep, mma_teep, kb_upper,
    mma_upper** - the hit man stands upright with his face calm and guard in place. - Head shots: chin turned with the
    blow, eyes shut, one shoulder dropped. Body shots: folded at the waist, elbow dropping to cover, weight off one foot.

### Gear and anatomy (checks 1 and 2)
23. **kb_headk** - the kicker's hanging arm ends in a bare dark hand; one glove. - Glove on both hands.
24. **kb_lowk** - the blue man's hand at his face is bare. - Blue glove.
25. **kb_bodyk, mma_bodyk** - the kicker's head is lost in his shoulder (no readable face or neck), and the kicked man shows one
    glove/one arm. - Turn the kicker so his head shows over the shoulder; give the kicked man his second arm and glove.
26. **kb_hook, kb_upper, kb_teep, mma_teep, mma_upper** - the hit man shows one glove; the other arm is gone. - Show the second
    glove (at the chin or the hip).
27. **mma_bjab** - the jabbing glove has a blue cuff. - All-black glove.
28. **mma_gpunch "Ground Punch"** - the bottom man wears a blue-trimmed glove; the punches land on his chest, not the face. -
    Black glove; the fist on the cheek with the head turned by it.
29. **mma_gbody, mma_hhit** - the bottom man lies on a loose red cloth; the cage pads carry garbled mirror letters
    ("VINUA", "VoCHO"); mma_gpunch's posts carry garbled letters too. - Paint out the cloth; blank pads (or our own logo).
30. **mma_gbody** - the bottom man's hands are bare. - Black gloves.
31. **mma_hhit** - the top man's head is buried; his back reads as a lump. - Show his face beside the bottom man's head.

### Ground punches distinct (check 5)
32. **mma_gbody and mma_hhit** - at card size (exe_browse_mma.png) they are the same cage, the same pad, the same red cloth,
    the same side camera, the same man on his back. gpunch is different. - Give hhit its own camera (from the head end,
    showing the arm round the head and the fist on the face) and keep gbody's side view.

### Muay Thai kit (gear sheet)
33. **mt_tie** - no armbands on either man; plain shorts; the gloves read as boxing gloves. - Armbands on both upper arms, Thai
    shorts (side slits, lettering band), lace-up Thai gloves.
34. **Muay Thai panel** - the knee lands at the belt line, not the ribs; shorts carry no Thai lettering; a pale haze sits on
    the red man's crown and in the .exe (exe_decks.png) his hair touches the header. - Knee into the ribs, Thai shorts,
    clean background above the head with 30 px clear under the header.

### Karate panel
35. **Karate panel** - the hit man's head is cut off by the top edge (in the deck screen we see only his mouth); the kick's
    foot sits by his hip with no visible contact. - Pull the camera back so both men are whole; foot in the ribs, the hit
    man folding.

### Screen (check 6)
- Fans: picture + green number only - pass (web and .exe). Hover: "stamina", never "costs", covers no fighter - pass (both
  stills). 1920x945 and 1920x1080: nothing cut - pass. Muay Thai header: the head is clear on the web; in the .exe it
  touches the header (fault 34).
- Not a fault of this round, noted: the boxing browse card shows a body-target icon and no move tag; the MMA browse card shows
  "PUNCH/KICK" and no target icon. One card layout for all decks would read better. "PUNCH FROM BELOW" wraps onto the
  fighters.

## To reach 10/10 (most important first)
1. Repaint the four submission cards and pull guard from the rig with the right positions: armbar from mount (bjj_tsub,
   mma_tsub), figure-four triangle (bjj_gsub, mma_gsub), the actual pull (bjj_pull + the BJJ panel). Check each against
   its name at 120 px wide before shipping.
2. One strike-line pass over every card and panel: delete the spike crowns and the on-body marks, place three short
   outlined lines past the far side at contact height, 12 px inside the frame. Include the 11 boxing cards' bursts.
3. A reaction pass: every hit man turns, folds or drops - no calm faces behind a landed blow (the four panels first).
4. Two gloves on every gloved man (kb_headk, kb_lowk, kb_hook, kb_upper, kb_teep, mma_teep, mma_upper, kb_bodyk,
   mma_bodyk, mma_gbody), all MMA gloves pure black.
5. Make the cards distinct: a new mma_jab, a new mma_bhook, and a new camera for mma_hhit.
6. Clean the MMA ground set: no red cloth, no garbled pad letters, fist on the face for gpunch.
7. Muay Thai kit on mt_tie and the panel (armbands, Thai shorts, Thai gloves), knee in the ribs, headroom.
8. Karate panel reframed with both heads whole; wrestling panel made a real single leg.
9. One browse-card layout for all decks (same target icon and tag in boxing and MMA).

The 10/10 panel, drawn: docs/decks5/critic_10/panel_muaythai_10.png (source panel_muaythai_10.html, rendered with
tools/render_mockup.py). It uses the current painting as a stand-in and marks what the repaint must change: the plum knee
in the ribs, the folding hit man, the one line language past the far side, Thai kit, a 70 px headroom band, the fan in the
empty corner.
