# EXEMOTION1 - the .exe's fight: the camera, the joins, the holds (S624, 13 Dec 2026)

His words: "the camera shakes sometimes and it looks terrible , also there is no blending between animations, it just play a clip with no
continuity"; then "why the animation of the red player do not show any of the locking attempts ?he is just laying on his back and moving";
"doesnt glapplemap has that animation???"; "this frame needs fixing , reds hands need to be grabbing blues right hand".

## Measured (the same bout, same picks: Kickboxer v Wrestler, seed 21, 129 s; tools/exemotion1_measure.gd + exemotion1_read.py)
| | .exe v0.622.3 | now |
|---|---|---|
| the picture turns back on itself | 121 a minute | 0 |
| most the picture moves in one frame | 140 px | 11 px |
| standing -> ground, the most a hand / hip jumps in a frame | 168 cm | 8.5 cm |
| ground -> standing | 53 cm | 19 cm once, else under 4 |
| into a kick, the first time it is thrown | 22 to 50 cm | fixed after this film: see the last line of "The joins" |

## What it was
1. THE CAMERA (F2Lens) fitted both men's bones every frame: every long arm pushed the picture and it came back. Now it follows where they
   STAND on a leash (12 cm, 7 degrees), one size on the feet, a critically damped spring on everything. The boxing lens's own nudge on a
   power shot (RingCamera.nudge, 2.5 to 6 cm) is off here. PCHitFx.shake, named in the brief, is not on this fight's path at all.
2. THE JOINS. Not three players fighting: the one joiner (JoinSmoother, which makes punches smooth) was switched OFF while GrappleMap had the
   men. It now runs on what GrapplePose draws (PC3DJoin), over 0.32 to 0.8 s by how far they go. No new layer: the same one.
3. THE KICKS: each kick's contact and range were measured by posing the man through the whole take LIVE, the first time it was thrown (one
   flashed picture). Done before the bout now (F2Play.warm). A take that ended on the frame a new one began also cut the new one (Player2).

## The holds (scripts/fight3d/md/F2Holds.gd)
- 25 of the 32 card / side / place pairs have their GrappleMap moves; 4 had. The seven without: everything from underneath a man on your
  back, the armbar and the triangle on top from the back, the triangle on top in guard. While the Lock is on the men stay in the hold; the
  same hold again pulls tighter; the Lock off = back to the place.
- GrappleMap does not say WHO puts a hold on. Seven first picks were the other man's: only the pictures showed it. Never file a row unseen.
- HANDS (scripts/grapple/GrappleHands.gd): where the recording has a hand on the other man, ours goes to the same place on OUR man (our
  arms are not the recording's length). His armbar frame: palms 32 / 33 cm from the arm -> 9 / 1 -> 2 / 2 once it is on. `-- nogrip` = off.
  The fingers close (GrappleGrip, which only the Grappling theatre used).
- Nobody floats: lowest skin within 3 cm of the mat in all 25; a shadow beside a man near the fence is the light's angle.

## The Lock is seen (HITFX2, the game's part: scripts/ui/fight2/F2Lock.gd)
It closes as a chain on the men, link by link, and each new link flies to its row; from two short of the tap a red frame stands round the
picture. Tests green; NOT YET LOOKED AT ON FILM (the page's copy was).

## Tests (18:20)
PASS fight2_beats, fight2_screen, fight2_view_match, md_kickarm, player2, join_return, own_gloves, grapple_grip, grapple_pose, palette_guard.
RED: md_clip_test, 10 pictures of 1/60 s with one trunk inside the other over 49 ground beats while the men go down (it was red before too,
with 2; `-- nohand` = the cut it was). A quicker join does not help (half=0.2, 0.14). md_fence2_test was stopped after 26 minutes (not in the
daily list). file_limits (FreeBoxer.gd) and mmaduel_screen_test were red before.

## Left
- Film the Kickboxer's bout once more: the first kick of each kind must be under 10 cm now (before: 22 to 50), and look at the Lock's chain.
- Film is still missing on the ground for punches, knees and elbows (the man holds his place, the hit shows on the other).
- A move that starts and HOLDS for his choice, as on the page.
- One 36 cm head snap on a head-kick knockout (two takes in two pictures).
- HE closes it by playing the .exe.
