# S612 digest (10 Dec 2026, Fable 5.2) - the kick hands, the all-cards workbook, the ground poses

Started 16:20 while S611 was still finishing in the same checkout (it collected GROUND3D1 and built v0.609.22, then handed the
queue over at db396ade8). Builds: v0.609.23 (17:03), v0.609.24.

## 1. KICKARM1 - his markup "where are his hands ?" (C597, the 3D low kick still)
- Reproduced on v0.609.21 from the game camera (tools/fight3d1_stills.gd move=md_low_kick): the kicker seen from behind had no arms.
- NOT the take: tools/kick_sheet.gd flip=1 (the kicker's back side, raw take) shows the Mixamo low kick's own arm reaching out.
- The cause: PC3D plays a kick as a "punch"; v2/GuardHold holds "the hand that is not working" at the face and reads the
  working hand from Player2's clip table - the kicks have no row, so it defaulted to LeftHand. On every right-leg kick (low
  kick, roundhouse, head kick, spinning back kick, short knee) the kicking-side arm was pinned in front of the face and the left
  hand stayed where the take had it (the belly). The teep kicks with the left leg, so it always looked right.
- The fix (scripts/fight3d/md/MDTakes.gd `_tell_player`): each kick's row carries `hand` = the kicking leg's side, found in
  `measure` (the striking part that reaches furthest), flipped when boxer 0 is a southpaw. Only `hand` - no `kind`, so PunchAim
  still does not aim a kick.
- tests/md_kickarm_test.gd: every MD kick by each man through PC3D's kick path, as drawn at the furthest reach: the hold is off
  the kicking arm (< 0.1) and on the other (> 0.75), the held wrist is nearer the head (0.21-0.25 m v 0.32-0.84 m). 26 pass.
  CONTROL: with the rows erased the hold sits on the kicking arm (1.00).
- Dead ends, for the record: (a) the bought ActorCore "Lowcut R" is a low right HAND, not a kick (ACTORCORE_S602.md corrected);
  (b) three passes of re-keying the arm in the take's FBX through Blender changed nothing visible, because the game's hold
  overrode whatever the take did - the lesson is to look at the raw take from the SAME side as the game camera before touching
  it. The Blender round trip itself was made exact (anim_offset=0, a rest-pose key one frame before the take) and then dropped.

## 2. ALLCARDS1 - "an excel with all our cards with their description and same for the other games we have researched"
docs/allcards/ALL_CARDS.xlsx + ALL_CARDS.html: README, All cards (one filterable list), Our cards (75, LIVE 1.9, the page's
own words from web/words.mjs `does`; answer cards say what they stop), Slay the Spire 2 596, Breachway 1,713, Mixed Martial Cards
187, Kungfu Card 1,366, MMA Arena 754, Lonestar 472 = 5,163. No Excel / LibreOffice on his PC, so the same data is a web page
(search, sort). Follow-up "make it a google doc better ?": Google Drive / Sheets connectors are not connected - Connect buttons
shown; upload once Drive is connected.

## 3. GROUNDPICK1 - the ground poses S611 flagged
GrappleMap 188 (the open guard's first pick) carries the tag top_airborne; 150 (mount) is a low mount. Three candidate pairs
rendered from cameras A and B (docs/groundpick/candidates.jpg): picked 591 combat base vs flat butterfly and 352 strike threat
from mount. md_clip_test ground: 0 frames inside on 49 beats (control reads 20); md_ground3d_test 0 failures.

## 4. Launched / written
NWGREY3 (wt/nwgrey1) and GROUNDLADDER1 (wt/cage3d1) as console workers in terminal tabs; TASK_CAGEWALK1.md written (held: RAM
73% with two workers); the cage beats' stale "no cage in the ring yet" gap words corrected.
