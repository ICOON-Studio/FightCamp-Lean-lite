# DECKS4 result - the deck pictures, fan and the five blank MMA cards (S597)

Worker DECKS4, worktree E:/FightCamp/wt/decks4, spec docs/decks3/critic_review.md (59 faults).

## Decided (Claude)
- **MMA gloves are BLACK** (real pro MMA). Gear sheet: "MMA: black open-finger gloves, colour on the shorts". No glove repainted.
- **The hit mark** is the karate panel's: 3 short tapered strokes on the far side of the contact, along the strike's path.
  No radial star, no glow. Ink follows the ground: black on light, off-white on the dark arenas (black vanished there).
  Drawn by our own tool (wt_tmp/DECKS4/strokes.py), the same on every picture.
- **Fan:** 96 x 86 px (22% of the 444 px picture), in the corner each painting leaves empty: decks_data.mjs FAN_AT
  (corner + the men boxes, fractions of the picture), carried to the .exe in DecksData.gd (fan_at, men). Boxing,
  kickboxing, muay thai, bjj and karate bottom-right; wrestling top-right; MMA top-left.
- **Blank MMA cards:** not an import bug - decks_data.mjs mapped no art for teep, ground punch, punch from below,
  body shot, hold and hit. Added the art keys and six pictures (kb_teep, mma_teep, mma_gpunch, mma_gbody, mma_bpunch,
  mma_hhit). The 10 blank MMA grapple cards (pummel, trip, out, ...) stay blank by design, as before.

## How the pictures were made
Every picture is an edit of OUR existing card or panel (never a text prompt). Local repair was tried first:
inpainting the bursts scarred faces and gloves, and a local skin recolour washed the wrestler's arm out, so the
bursts and repaints went through Ludo image edit (unmasked, 0.5 credit; four cards in one 2x2 tile when the edit is
small). Only the soft circle round each old burst was pasted back from the Ludo cell for the 12 punch cards, so the
rest of each picture is unchanged. Two local fixes stayed: the strike lines, and kb_knee's stray glove (Ludo kept
painting a third blue glove three times; the extra glove was recoloured red as the red man's pushing hand).
Ludo's content filter refuses a bare-skin ground tile (mma_pull) and a close crop of the wrestler's arm; the whole-panel
edit passed. **Ludo credits: about 22.5 of the 28 allowed. Higgsfield not used.**

## My own check, every changed picture at full size
| picture | the critic's fault | fixed |
|---|---|---|
| decks/boxing | radial star behind the head | Y - 3 strike lines past the face; men moved left, lower-right corner empty for the fan |
| decks/kickboxing | radial star at the face | Y - 3 lines past the face; men moved left, corner empty |
| decks/muaythai | radial burst; knee on the waistband | Y - knee up to the ribs, 3 lines, no burst |
| decks/wrestling | red man: dark arm + wristband, two shoe colours | Y - one light skin tone, no wristband, both shoes red |
| decks/bjj | blue gi trousers end above the knee | Y - full blue gi trousers to the ankle, bare feet; scaled so the lower-right is open |
| bjj_tsub | no feet; arm over the knee | Y - both bare feet seen, arm across the hips, tatami and crowd |
| kb_bhook | no lines, no reaction | Y - red man bends toward the hit, lines past the liver |
| kb_bjab | radial burst | Y - 3 short lines |
| kb_bodyk | bare far hand; radial burst | Y - no bare hand left (the dark shape at his side is the kicker's foot), 3 lines |
| kb_cross | radial burst | Y - 3 short lines |
| kb_headk | kicker headless; long rays | Y - kicker's head and face seen, one skin tone, 3 lines past the face |
| kb_hook | radial burst | Y - 3 short lines |
| kb_jab | radial burst | Y - 3 short lines |
| kb_knee | three blue gloves; white star | Y - two gloves per man (the stray glove repainted red as the red man's pushing hand), 3 lines |
| kb_lowk | no lines, no reaction | Y - red leg buckles, foot off the canvas, lines at the thigh |
| kb_over | radial burst on the head | Y - 3 short lines past the temple |
| kb_upper | radial burst | Y - 3 lines above the head along the rise |
| mma_bhook | no lines, no reaction | Y - red man folds toward the hit, lines |
| mma_bjab | radial spike burst | Y - 3 short lines |
| mma_bodyk | bare far hand; radial burst | Y - no bare hand, 3 lines |
| mma_elbow | long radial rays | Y - 3 short lines |
| mma_headk | kicker headless; long rays | Y - head seen, one skin tone, 3 lines |
| mma_hknee | spark on the back of the head | Y - no spark; 3 lines at the knee-to-face contact, along the knee's rise |
| mma_hook | big radial star | Y - 3 short lines |
| mma_jab | radial spike crown | Y - 3 short lines |
| mma_knee | knee on the hip, no lines, upright | Y - knee in the stomach, red man folding, lines |
| mma_lowk | no lines, shin barely touches | Y - shin on the thigh, leg buckling, lines |
| mma_over | radial burst | Y - 3 short lines past the temple |
| mma_tie | bare collar-tie hand | Y - both hands gloved (black open-finger) |
| mma_tsub | legs end at the knees | Y - whole legs: shins and bare feet in frame |
| mma_upper | radial burst | Y - 3 lines above the head |
| mt_tie | not a plum; bare taped hand | Y - two blue gloves locked on the back of the red man's head pulling it down; two gloves per man; Thai ring |
| screens x 18 | fan covers a fighter on 6 tiles x 3 screens | Y - fan 22% of the tile in each painting's empty corner (FAN_AT per deck); decks_screen_test checks bounds and no overlap with the men boxes at 1080 and 945; web stills checked |
| MMA deck-wide | black gloves, not his colour | Y - decided: real pro MMA gloves are black; the gear sheet now says so, colour is on the shorts |
| exe_browse_mma | five MMA cards with no picture | Y - the art map never named teep / gpunch / bpunch / gbody / hhit; six new pictures (also kb_teep), all from our own cards |

## Files
- Panels: proto/twohands/img/decks/{boxing,kickboxing,muaythai,wrestling,bjj}.webp + assets/decks/ (same files)
- Cards: proto/twohands/img/cards_b/ + assets/decks/cards/ - 33 changed or new (see the sheets)
- Fan: proto/twohands/decks.html (CSS), decks.js (corner class), decks_data.mjs (FAN_AT), scripts/ui/decks/DeckPanel.gd,
  DecksData.gd (generated), tests/decks_screen_test.gd (drawn fan rect <= 24% of the picture, inside it, in its corner,
  touching no men box)
- version.js 0.597.26
- docs/decks4/: cards_before_after_1.jpg, cards_before_after_2.jpg, panels_before_after.jpg, decks4_screens.jpg,
  web_decks_1080.png, web_decks_945.png, web_decks_hover.png, exe_decks.png, exe_browse_mma.png, critic_brief.md

## Test
python ops/Tools/godot_slot.py run --who DECKS4 -- godot --headless --audio-driver Dummy --path . --script res://tests/decks_screen_test.gd
-> DECKS_SCREEN failures=0 (every fan 22%, ok at 1920x1080 and 1920x945; BROWSE mma 34 cards, 24 painted - the
five strikes included). Stills: web 1080 / 945 (headless Chrome), .exe on the hidden desktop (tools/decks_still.gd).

## Not done here
- The critic round on docs/decks4/critic_brief.md (written, not run, as the brief says).
- The boxing deck's own fight cards (Fight4 art) still carry their old spark; they are outside this brief (kb/mt/wr/bjj/mma).

DECKS4 DONE
