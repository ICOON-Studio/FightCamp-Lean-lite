# S625 digest (13 Dec 2026, Opus 5.5)

## What was wrong, found by filming and by playing the real .exe
- NO .EXE EVER SHOWED A KICK. assets/anim/kicks (raw FBX, read at run time) was never copied beside the .exe; the films are made from the source, where the
  files are. export.sh now copies every folder of takes the code names; a missing one is an error in the log (RkRetarget).
- BOTH MEN JUMPED 20 TO 63 CM IN ONE PICTURE at nearly every kick and takedown (PairPlace.follow let them move as fast as the asked distance changes, and a
  kick's hold or a new plan changes it at once). exemotion1_read.py looks only where two clips join: it never saw it. New ruler: tools/body_jumps.py. 0 now.
- A kick's number came up to 0.2 s after the foot (furthest forward, not first there); its contact was counted twice when no step was needed.
- A landed low kick moved nobody (no reaction in the table). Our own baked react_leg, unused since November, is now md_leg_hit.
- A landed teep / low kick stopped 25 / 12 cm short: thrown nearer, the man hit is driven back to the whole range (KICKREACH1).
## Made
- TEST 3.10 on his TRY button (docs/fight2/TEST310_S625.md), played by hand against BJJ: tapped at full health in one turn (Lock 2 -> 6, 0 breath).
- His video answered: ops/research/VIDEO1_S625.md (react where he is hit; a look room; versions side by side).
- CARDART2: three designs of the Double Leg from renders of our own two men (docs/cardart2, tools/cardart2_pose.gd). Q-S294-472. NO critics: starting agents
  was refused in this session.
- CORNERPICK: the probe (docs/fight2/CORNER_S625.md on branch test38): breath 3, two cards and a harder first attack are each worth about 5 in 100.
- CRITIC_PACK: a section on the fight as it is now.
## The laptop (round 10 part 3, docs/tourney2/bench/round10_weak_styles.txt)
- The Wrestler's fall comes from the RULES slBack 2 and chainHit, not his deck. No package yet (aim 45-50 %).
- BJJ never does damage, so every man he taps has full health; holdUnder + loosen are a no. Asked for: holds that hurt + lockTurn 3.
## Open
- The motion blur fails in the .exe only (20,000 "uniform_set is null" in a quarter of an hour; none with `-- noblur`, none from the source).
- md_clip_test is unsteady: small changes turn contacts of 1 to 6 pictures on and off in beats they do not touch.
- md_cagewalk_test was red before this session too (122 of 126; 123 now).
