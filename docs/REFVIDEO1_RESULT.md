# REFVIDEO1 - the owner's reference video: what makes its boxing look good, and our gaps (S600, 5 Dec 2026)

Brief: ops/research/TASK_REFVIDEO1.md. The owner's words: "we need this quality , the fight and movement and camera is spotless".
Video: youtube.com/watch?v=dolDGF70kAk (a reaction video; only the game footage inside it was studied). Downloaded once at
720p60 to E:/FightCamp/tmp/refvideo1 (scratch, not in git); no bot check. Read with ffmpeg contact sheets: the whole video at
4 s, the game footage at 0.5 s, four exchanges at 0.2 s, one punch at 1/30 s and the knockout at 0.05 s; cut times by ffmpeg
scene detection. Everything below is our own notes and numbers. The 8 frames in docs/refvideo1/ are for our review only.

Prior research followed: R121_UNDISPUTED_ANIMATION.md, FIGHTPLAYER2_SCOPE_S510.md, topics/hit_reactions.md,
topics/footwork.md, GROUNDLOCK1_RESULT.md, CASCREFINE1_RESULT.md; METHOD lines NATURAL (S596) and THINKLIFE3 (S596).

## WHAT IT IS
- Game: an early boxing prototype by a small studio, Overhand Interactive. The title cards call it "Boxing showcase - our
  first run at boxing-specific movement, all work in progress".
- Footage: an EDITED SHOWCASE REEL, not a played round. It has captions: Angle creation, Ring locomotion (WIP), Head movement,
  Feinting, Physics based strikes/block, Vulnerability & active ragdoll KO (WIP). The commentator shows it at about a third of
  the screen with his webcam in the corner.
- 3D, real time, a third-person engine look (it reads as Unreal or similar; not confirmed). Two plain mannequin men in
  headgear (white/grey and yellow), sparring in an empty gym ring.
- Game footage timestamps in the YouTube video: 0:00-0:04 (cold open), 0:22-0:50 (a near-static guard showcase, the
  commentator talks over it), 0:50-2:12 (the real fighting, captions in the order above). The knockout is at 2:05-2:06. From
  2:12 on it is the commentator, X/YouTube pages and Undisputed trailers: not studied.

## CAMERA
- Where it sits: LOW and CLOSE. The lens is at about the fighters' chest to waist height, 2-4 m off, at a 3/4 angle or over
  one man's shoulder. Both men fill 55-80 % of the frame height, head to feet. Ours: high, wide, side-on, men about 30 % of
  the height.
- Often outside the ropes: a rope or ring post crosses the foreground (frames m3, m7, m8). That gives depth and a "you are
  at ringside" feel.
- Movement: inside one shot it drifts slowly (a dolly or orbit of a few degrees a second) and keeps both men in frame. It
  never shakes, never zooms on a punch, never re-aims at each glove.
- Cuts: very many, because this is a trailer edit. Scene detection finds 49 cuts in 0:50-2:12 (82 s), a median of about
  0.6 s between detected changes (some are burst-counted inside one cut). By eye a shot lasts 1-4 s. This hides every join
  between clips. A played game would not cut like this. Do not copy the cut rate. Copy the lens position.
- On a big hit: no special camera. The KO is shown from a low ringside angle with a rope in front, and it is held for about
  1 s while the man falls.

## MOVEMENT
- Footwork: wide, low stance (feet about 1.5 shoulder widths, knees bent). The men are almost never on both feet at the same
  time. They shuffle, step in and out, pivot on the lead foot and circle ("Ring locomotion", 0:54-1:08).
- Weight shift is visible all the time: the hips sit over the back foot while waiting and go forward on the punch. The head
  bobs a little with every step.
- Feet sliding: I did not see clear skating at 0.5 s or 0.2 s. A slow side-step looks planted (m3). Some fast cuts are too
  short to judge.
- The guard between punches is LIVE. The gloves drift and pump, the shoulders roll, the head moves off the centre line ("Head
  movement", 1:08-1:15; the deep dip in m4). Even the 0:22-0:50 "standing" part sways all the time. No pose is held for more
  than a few frames.
- Distance keeping: they work at real range, close enough for the heads to overlap in depth. Each man steps in for his own
  punch and steps out after it. Distance is made by the feet, not by a cut.

## PUNCHES
- Wind-up: almost none on a jab or a cross. The hips and the rear heel turn start the punch. The overhand and hook show a
  short dip and load (about 3-5 frames at 30 fps).
- Speed (counted at 1/30 s, 1:25.0-1:25.8): the rear straight goes from chamber to full reach in about 3 frames (~0.10 s).
  The glove is back at the chin about 6 frames (~0.2 s) later. A whole straight takes about 0.3-0.35 s.
- Where the glove lands: on the head or on a raised glove ("physics based strikes/block"). The glove visibly stops on what
  it hits and the arm compresses a little. In m5 the cross is caught on the forearm and glove and pushes the head back.
- Follow-through: short. The arm does not stay out. The shoulder rolls over the chin and the rear heel stays turned for a
  moment.
- Chaining: 2-3 punch strings (jab-cross, cross-hook) with no return to a set guard between them. The next punch starts from
  wherever the last one ended.
- Body turn: big. The trunk turns 30-60 degrees on a cross or hook. On hooks the lead knee and hip pivot. The head leaves the
  centre line on the punch.

## THE MAN WHO GETS HIT
- He is never frozen before the hit. He is already moving (stepping, raising a glove, dipping) when the glove arrives.
  Sometimes he answers late, which makes the punch land.
- Head: snaps away from the blow and turns a little (m5). The neck and upper trunk follow within 2-3 frames. The amount
  follows the power: a jab gives a small nod, a cross a clear snap.
- Trunk: bends back or sideways. The legs mostly stay planted, or he takes one short step back. The feet stay on the floor.
- How long: a light hit is back in a live guard in about 0.3-0.5 s, and the way back goes straight into movement (a step or a
  punch), not into one set pose.
- KO (2:05.0-2:06.0, "active ragdoll"): the glove lands, and over about 0.15-0.25 s the knees go. He sits by about 0.5 s and
  lies on his side by about 0.8 s. The legs fold under him, the arms trail. The winner does not freeze: he keeps his stance,
  steps back with his guard up and looks at the man down (m7, m8).

## LOOK
- Models: plain mannequin bodies, shirtless, skin left as a flat material colour (red-brown, dark). Headgear and gloves are
  the only clean props. Shorts and shoes are simple.
- Shading: lit, real-time 3D with soft shadows. Strong low daylight through big windows throws long hard shadow stripes
  across the ring (lovely), and dark corners. Contrast is high, some windows blow out.
- Ring: a blue canvas, black ropes, metal posts, in a real-looking gym (bags, lockers, benches, a timer clock). No crowd.
- HUD: none in the footage. Only captions and a site watermark.

## WHAT IS NOT GOOD IN IT
- It is an edit. No single shot runs longer than about 4 s, so we never see a full minute of joins. Their continuous play
  has not been shown.
- Gloves sometimes sink into the headgear or forearm on contact (1:25, 1:32). The KO ragdoll is loose: the arms flop and the
  body goes limp too fast for a man who still has a little tone.
- The bodies are unfinished: flat skin and the same model for both men.
- No crowd, no HUD, no sound design worth noting (the commentator talks over it).
- The 0:22-0:50 standing part shows a near-identical sway loop on both men (only the swaying gives life).

## THE 6 BEST MOMENTS (frames in docs/refvideo1/)
1. 0:01 - over the shoulder at waist height. Both men in a wide, planted stance with real shadows (m1_over_shoulder_cam_wide_stance_0m01s.jpg).
2. 0:57 - a side-step at the ropes, with the camera outside and a rope across the front (m3_ring_locomotion_low_rope_cam_0m57s.jpg).
3. 1:15 - a feint that drops into a deep dip, the rear knee almost on the canvas: whole-body defence (m4_feint_deep_dip_1m15s.jpg).
4. 1:25 - a cross is caught on the glove and the head goes back. Both men are in motion at contact (m5_cross_lands_head_turns_1m25s.jpg).
5. 1:32 - in close, one man covers up and the other loads: a live guard, not a set pose (m6_block_on_gloves_close_1m32s.jpg).
6. 2:05 - the KO. The knees go first, then he sits, then he lies down while the winner stays in stance
   (m7_ko_knees_buckle_2m05s.jpg, m8_ko_on_canvas_winner_in_stance_2m05s.jpg).
Extra: m2_hit_man_sinks_step_in_0m03s.jpg (0:03, the yellow man sinks low as he steps in).

Opened with the file tool and checked: m1 (over-shoulder waist-height view, wide planted stance), m5 (cross caught at the
head, both mid-motion), m7 (KO knees buckling, the winner's guard up), m3 (rope in the foreground, side-step), m4, m6, m8.

## OURS, AS SEEN TODAY
- Runs: blue_jab_landed_r2 (11 pictures) and red_cross_landed_r2 (10 pictures). The hit man holds one shared guard drawing
  from the first picture to contact (jab: pictures 0-6; cross: 0-5). Then he switches into the reaction (red bends back and
  sinks, blue folds and covers) and holds it. The puncher's trunk barely turns: the arm does the punch. Both men start and end
  on the same guard drawing.
- Ring camera (ops/previews/s596_groundlock1/after/contact.jpg): a fixed, high, wide broadcast view from the side. The men
  are about 30 % of the screen height. The HUD, the card strip and the text panels take up the rest. The look is cel 2D
  pictures rendered from our 3D rig over a painted arena.
- The latest critic (GROUNDLOCK1, 3/4/4/4/3): "puppets", and "the shared, static guard pose for the upper body" is the most
  robotic thing. CASCREFINE1's critic: the hit man is "frozen until the glove arrives" and switches pose "in one frame".

## GAP LIST (most visible first)
Kinds: CAMERA, TAKES (the motion itself), JOINS (what happens between clips), LOOK. "Card fight can close it" means it is
closed with pictures rendered per punch, played between choices. "Needs continuous 3D" means only a fight that runs every
frame can close it.

| # | gap | kind | card fight can close it? |
|---|---|---|---|
| 1 | Between punches they never stop. Ours snap back to one shared guard drawing and hold it for 0.25-1.0 s. | JOINS + TAKES | MOSTLY. Start and end every run inside a guard loop (several loops per man, not one pose), and play a live sway loop during the choice wait. The snap at the very start and end of a run stays, unless runs share loop phases. |
| 2 | The hit man moves before contact (steps, covers, dips). Ours is frozen until the glove arrives. | TAKES | YES. Render the pair so the defender's take starts 3-5 frames before contact (a cover-late, a lean). This is a render choice, not a timer. |
| 3 | Punches are thrown with the whole body: heel turn, hip, 30-60 degrees of trunk, head off the line. Ours are arm-led with a still trunk. | TAKES | YES. Choose or author punch takes with the trunk turn (Animo and Mixamo on disk, our Cascadeur), and re-render. |
| 4 | Reactions scale with the blow and return straight into motion in 0.3-0.5 s. Ours switch in one frame, hold, then switch back. | TAKES + JOINS | MOSTLY. In-betweens on the snap (CASCREFINE1's cap), the end of the reaction in a moving loop, not a held pose. The three strengths exist already. |
| 5 | The camera is low (chest to waist), close (men 55-80 % of the height), 3/4 or over the shoulder, often outside the ropes. Ours is high, wide and side-on, with the men about 30 %. | CAMERA | PARTLY. One new fixed angle closer and lower is possible, but every run must be re-rendered at that angle (thousands of pictures) and the HUD must leave more room. A drifting or orbiting camera, or cuts, need continuous 3D. |
| 6 | Footwork during the punch: step in, pivot, step out. Distance is made by the feet. Ours: since GROUNDLOCK1 the feet stay down, but the range is set by Long / Mid / Close slots. | TAKES + JOINS | PARTLY. A step can live inside a run (a step-in jab run). Moving freely between ranges needs continuous 3D. |
| 7 | The KO crumple: knees, then sit, then lie, about 0.8 s, and the winner stays live. Ours has 2 knockdown takes. | TAKES | YES. Bake an active-ragdoll fall (Kickback, MIT, prototyped in C217 / C218) into 2-3 knockdown runs per direction. |
| 8 | Contact on the head or glove with compression. Ours: CASCREFINE1's critic found the punches landing on the raised guard glove, and once through a head. | TAKES | YES. The aim of the punch takes, gated as today (heads check). |
| 9 | Look: lit 3D, low window light and hard shadows across the canvas, a real gym. Ours: cel 2D over a painted arena with a crowd. | LOOK | NOT A GAP TO CHASE BY DEFAULT. It is a different style. The light (shadow stripes on the canvas, a darker ring edge) could be painted into our ring art. A full 3D look is a taste and scope call for the owner. |

Honest summary: about 6 of the 9 gaps (1, 2, 3, 4, 7, 8) live in the takes and the renders, and a card fight that plays one
clip a punch can close most of them. The camera that drifts and cuts (gap 5 in full) and moving freely between distances
(gap 6) cannot be closed by pictures shown between choices. They need a continuous 3D fight. The real-time mix was parked by
the owner on S600 ("Park it"), so these two stay with him.

## WHAT IT CONFIRMS OR CONTRADICTS IN OUR STUDIES
- R121 (Undisputed: stance and idle are the biggest clip family, 333 clips; motion matching, no fixed crossfades): CONFIRMED.
  The single thing that most separates this footage from ours is the never-still guard. It is the same lesson.
- FIGHTPLAYER2 (the footwork makes the distance, a clip is chosen to fit it, reactions sit on the upper body over the legs,
  short joins): CONFIRMED. The feet keep stepping through punches and reactions, the reactions are mostly trunk and head,
  the distance changes only by steps.
- GROUNDLOCK1's critic ("the shared, static guard pose" is the most robotic thing): CONFIRMED as gap 1.
- CASCREFINE1 ("frozen until the glove arrives", one-frame pose switches): CONFIRMED as gaps 2 and 4.
- hit_reactions.md ("reactions play whole on the blow"; active ragdoll stays OFF until the owner sees a recording): this video
  is the first strong case FOR an active-ragdoll KO. It shows only the fall, not ragdoll on ordinary hits.
- METHOD NATURAL (S596, fix it in the takes and renders, not a timer layer) and THINKLIFE3 (the waiting fighters are fixed in
  the takes): CONSISTENT. Everything proposed below is takes and renders. No new ordering or timer layer.
- Contradicts nothing. One caution: the reference's polish partly comes from editing (many cuts). An edited reel always
  looks better than a played round.

## PREFAB CHECK (on disk first)
- On disk: the bought Animo pack (121 takes, incl. idle and bounce loops, Philly_Shell_Side_Step / Step_Away, Get_Hit and
  Stagger takes; CASCREFINE1). 263 boxing-like files in his Downloads folder (Mixamo, free to use in games): Bouncing_Boxing_Idle,
  Boxing_Idle, Boxing_Advancing_Forward, Boxing_Side_Step_Walk / Left_Side_Step_Walk, High_Left / High_Right_Boxing_Pivot,
  Boxing_Dodge_Advance / Retreat, Boxing_Jab_Cross_Combo, Boxing_Body_Jab_Cross_*, the hooks and uppercuts,
  Falling_Down__Knocked_Over_And_Falling_To_The_Ground, Getting_Up_From_Being_Knocked_Down. Kickback active ragdoll (MIT)
  is already in addons/ (OFF).
- So gaps 1, 2, 3, 6 (in part) and 7 need no purchase for a first round. Nothing new is named for purchase here. If the
  first round shows the guard loops are too few, a further boxing idle and footwork pack is the thing to price then, after
  watching its preview (feedback S566).

## PROPOSAL (nothing built; plain words)
1. FIRST - THE LIVE GUARD (gaps 1 and 4; TAKES and JOINS in the renders).
   - Give each man 3-4 guard loops (bounce, sway, shell, tired) from the Animo idles and Mixamo Bouncing_Boxing_Idle.
     Play one under the choice wait.
   - Render every run so it starts and ends on a frame of those loops, not on the one shared guard drawing.
   - End the reactions inside a moving loop.
   - Needs: our own renders and Cascadeur clean-up. No purchase, no camera change. Judge it with a fixed-camera before/after
     film and a fresh critic (as GROUNDLOCK1 did). This is the critic's top item, so it should move the "puppets" score most.
2. SECOND - BOTH MEN MOVE AT THE PUNCH (gaps 2, 3 and 8; TAKES).
   - Re-pick or author the punch takes with heel, hip and trunk turn and a short step.
   - Render each landed pair with the defender's take starting 3-5 frames before contact (a late cover, a lean, a small
     step). Contact lands on the head or the glove, with the heads gate as today.
   - Needs: Animo and Mixamo takes already on disk, our Cascadeur, re-renders. No purchase.
3. THIRD - THE CAMERA ANGLE (gap 5, part a card fight can do; CAMERA).
   - Mock up 3 stills of one exchange from a lower, closer 3/4 angle, men 50-60 % of the height, the HUD trimmed to fit.
   - The owner picks one (taste). Only then re-render the runs at that angle: a big render job, so it comes after 1 and 2,
     so we render once.
   - A punch-in (a 2D zoom on the picture for about 0.4 s on a crit) is cheap and could ride along.
   - Needs: a camera change in the renderer, a full re-render, the HUD layout. No purchase.
4. THEN - THE KO CRUMPLE (gap 7; TAKES).
   - Bake an active-ragdoll fall with Kickback into 2-3 knockdown runs (from the front, the side, the knees).
   - The winner steps back in a live guard.
   - Needs: the prototype already in addons/, a render.
5. NOT IN A CARD FIGHT - a drifting ringside camera, free movement between distances, motion-matching smoothness (gaps 5 in
   full and 6). These need a continuous 3D fight, which the owner parked on S600. It is his scope call to reopen it. Steps
   1-4 do not block it: the takes they produce would feed a 3D fight too.

REFVIDEO1 DONE
