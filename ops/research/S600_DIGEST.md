# S600 digest (5 Dec 2026, Fable 5.2) - stage 1

## His words
- Board Q-S294-392 "Overhand round 2: glove over the top, coming down onto the head - OK?": **"Needs changes"**, marked on the sheet:
  "tewrriblethe elbow needs to extend to the outside not like your angle"; "wtf is that"; "lmao wtf".
- Board Q-S294-383 (cards v4): "fix better holo on othe card too" -> ops/research/TASK_CARDFACE6.md (briefed, not launched).
- No chat message besides the start line: he was in ArcheAge (RAM 67-93%, watchdog RED on RAM twice and on CPU 92% once).

## Done
- OVERHAND3 (in-session, the three seats were full): METHOD line (the shape from a real overhand, the ELBOW keyed, three poses to
  his eye first). New take in Cascadeur with elbow keys (ops/Tools/cascadeur/overhand3/author.py): load elbow 24 cm out, top 19 out /
  19 up at 89 deg, contact 13 out / 16 up at 119 deg, trunk lean 37 deg. One run rendered on the ring camera, sheet round 2 v round 3
  + a front view -> **Q-S294-393 open** (docs/overhand3/overhand3_poses.png, docs/OVERHAND3_RESULT.md). NOTHING installed.
  My read: no raised hand any more; from the side it sits near a leaning cross - next lever if he says no: the elbow above the glove.
- Cup round 1 read across Fable, John and Opus: the same three faults (the 80% clinch answers everything; the tired house bot's lone
  jabs; stacked crit bonuses) -> ops/research/TASK_LOCK1A.md (probe first; launch after DEFENCE5).
- The mix's two critic briefs: docs/rtmix1/CRITIC_BRIEF_A.md (code-checked, console worker, NOT launched) and
  ops/research/RTMIX1_CRITIC_BRIEF_B.md (sent to Kalli, SQ366; answer -> ops/research/RTMIX1_CRITIC_BRIEF_B_KALLI.md).
- GROUNDLOCK1 was merged by the S599 session (f725d4eff) minutes before this one looked; the import of its ~15k pictures and the
  three fight-screen tests were started on main (see the handover for the result).
- Board: 13 collected runs archived; plan, live runs and map cards current.
- Nightly: 526 pass, the same ten red files NIGHTRED598 covers - nothing new.

## Not started (why)
- WALK5, NIGHTRED598, RTMIX_CRIT_A, LOCK1A, CARDFACE6, RESOLVE2: the three PC seats were held all session by KICKFIGHT3, DEFENCE5 and
  PROGRESS4 (alive, probes running), and the PC was RED or near it beside his game.
- The v2 fight stage's frame order: parked (scripts/fight3d METHOD; needs a red Godot test first).

## Found
- scripts/ui/fight4/Fight4LayerData.gd is 933 lines after GROUNDLOCK1 (limit 500): belongs to NIGHTRED598's file_limits fix.
- Eight finished S599 console workers still sit idle in the other session's tabs (~2.4 GB of RAM); this session cannot close them.
- The ring camera looks at the puncher's side: an elbow going out points at the camera. A pose sheet for an arm shape needs a front
  view beside it (ops/Tools/cascadeur/overhand3/front.py).
