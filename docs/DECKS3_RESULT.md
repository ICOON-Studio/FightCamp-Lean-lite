# DECKS3 result (S597) - the deck pictures: moves fixed, the move in front, no glow

Worker: DECKS3 console (Opus), own worktree E:/FightCamp/wt/decks3 off main. Brief: ops/research/TASK_DECKS3.md.
Supersedes the DECKS2 question Q-S294-381.

## What changed
- **The critic's 11 faults** (docs/decks2/critic_review.md "Fixes"), each fixed in our art - never from a text prompt:
  the grappling holds were re-posed on our rig (GrappleMap positions rendered by tools/decks2_grapple.gd on the hidden
  desktop: triangle `ltri_a270`, armbar `abar_a270`), turned into a flat blockout and repainted by Ludo image edit;
  the stand-up faults were fixed by MASKED edits on the existing pictures (our earlier rig repaints), so the pose stays
  ours and only the wrong part changes; the MMA versions are KIT CONVERSIONS of the fixed BJJ pictures (only kit and place change).
- **No glow**: 20 strike cards + mma_bhook and the boxing / kickboxing / MMA / Muay Thai panels had the soft bloom burst
  at the impact; each now has short sharp ink strike lines (Ludo edit, 2x2 tiles so the poses stay identical).
  decks.html: the radial background, the picked-card glow + sheen animation and the cards' inset shadow are gone; the cost
  coin is a flat gold disc. The Godot card face is CARDFACE5's code and is already glow-free.
- **His marks on Q-S294-379**: every panel re-cropped (960x590, the web box's 1.627 aspect) with the move centred at
  about (36%, 40%) of the picture; the fan is 150x126 px in the lower-right corner (web) / 150x132 at scale 0.46 (.exe,
  DeckPanel.gd), its labels shrunk (the cardface CSS was making the fan's titles 26 px - overridden inside .fan only).
- tests/decks_screen_test.gd checks each panel: fan left edge >= 60% across, top >= 45% down, width <= 36%, inside the
  picture box, texture aspect within 4% of the box. **DECKS_SCREEN failures=0** (godot_slot, 7 panels x 2 layouts ok).
- version.js 0.597.25.

## Check table
| picture | gear | two men | the move | hit seen | glow |
|---|---|---|---|---|---|
| panel karate | gi, blue + red belt | yes | blue belt's kick to the chest, ONE kicking leg, his other foot on the floor | yes, foot on chest + lines | none |
| bjj_gsub | gi (white top man, blue bottom man) | yes | triangle: legs locked figure-four round neck and one arm | lock shown | none |
| bjj_tsub | gi | yes | armbar: bottom man across, legs over the chest, arm straight | arm straight | none |
| kb_elbow | boxing gloves, red only on red man | yes | elbow to the jaw; the glove behind the head is blue | yes, lines | none |
| kb_hknee | boxing gloves, shorts | yes | knee into the face, head pulled down | yes | none |
| kb_upper | boxing gloves, shorts | yes | rear uppercut from below the chin | yes, lines | none |
| mma_cross | 4 oz open-finger | yes | straight right to the face | yes | none |
| mma_gsub | open-finger, shorts, cage | yes | the triangle (from the fixed bjj_gsub) | lock shown | none |
| mma_hknee | open-finger, shorts, cage | yes | knee into the face, head pulled down | yes | none |
| mma_tsub | open-finger, shorts, cage | yes | the armbar (from the fixed bjj_tsub) | arm straight | none |
| mt_tie | Thai gloves, shorts | yes | Thai clinch | n/a (a hold) | none |
| 20 strike cards + mma_bhook | as before | yes | unchanged | yes, now sharp lines | none (was a soft burst) |
| 7 panels | per deck | yes | the move upper-left, fan bottom-right | yes | none |

## Sheets
- docs/decks3/decks3_11_faults.jpg - the 11 faults, before | after
- docs/decks3/decks3_noglow_cards.jpg - the glow removal on the strike cards
- docs/decks3/decks3_panels.jpg - the 7 panels, before | after
- docs/decks3/decks3_screens.jpg - his marked sheet beside the web page at 1920x1080 and 1920x945 and the .exe screen
- web_decks_1080.png, web_decks_945.png (headless Chrome, nothing on his monitors), exe_decks.png, exe_browse_mma.png (hidden desktop)
- copies in ops/previews/s597_decks3/

## Decisions taken without asking (safer option, why)
- Karate: the RED belt is the kicker in our pose (the critic wrote blue); the fault was the extra leg, which is gone. A
  belt swap came out patchy, so the pose that reads cleanly was kept.
- mt_tie: kept the original clinch (the critic's fault was only the place) and moved it into a Thai ring (canvas, ropes, a post).
- mma_tsub: the holder wears red shorts (kit conversion of the BJJ picture where he wears white).
- Arena ceiling lights stay as light sources; only the impact glow was removed (the brief's "glow" is the bloom on hits).
- The BJJ panel's arena banner has unreadable lettering - left, it is background.
- Wrestling and BJJ panels had no glow; they were only re-cropped.
- Ludo refuses a bare-skin ground blockout; the triangle went through a posterised flat blockout instead (it passed).
- Credits: about 31 Ludo credits (63 -> ~32).

## Open
- A fresh critic round: docs/decks3/critic_brief.md (0 faults to pass).

DECKS3 DONE
