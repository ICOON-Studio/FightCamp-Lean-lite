# DECKS3 - the deck pictures: the critic's 11 faults + his marks (the kick as the focus, the fan off the move, no glow) (S597)

Kind: art fix (both homes). Model: claude-opus-5-5. Discipline: the non-boxing decks.
Why: DECKS2 (9cf966481) fixed the gear; its fresh critic DECKS2C (docs/decks2/critic_review.md) found 11 faults of 45 pictures
(0 to pass): 8 wrong MOVES (karate panel leg with two feet; bjj_gsub / mma_gsub read as a closed guard, not a triangle; bjj_tsub /
mma_tsub no arm lock; kb_hknee / mma_hknee the knee not seen on the head; kb_upper reads as a straight), 3 wrong gear / place
(kb_elbow a third red glove; mma_cross boxing gloves, not open-finger; mt_tie on a wrestling mat). The critic's "## Fixes" list,
one per fault, is your spec.
His marks on the decks sheet (Q-S294-379, ops/Feedback/2026-12-04-04/marked.png - open it): 1 on the kickboxing painting "this
need to highlight the kick"; 5 "cards are hiding the kick ... and wtf again i see glow"; 2 "wtf is glowing ?". (3 and 4, the
gloves on BJJ / wrestling, DECKS2 fixed - check them.)
Read first: ops/research/WORKER_S566.md, this brief, docs/decks2/critic_review.md, docs/DECKS2_RESULT.md (the route, the repaint
command, the trap "Ludo refuses bare-skin ground renders - paint a gi outline first"), TASK_DECKS2.md (the gear sheet still
holds), memory feedback_card_art_from_our_poses_s591.

## Do
1. The 11 fixes, each from OUR rig's pose (GRAPPLEMAP / bjj_mat_still / kick_sheet renders; a triangle and an armbar need a
   posed rig frame of the real position - pose it, never a text-only picture). Open each at full size; check it against the
   critic's fix line AND the gear sheet.
2. THE PANEL LAYOUT (his marks 1 and 5): the panel's move is the focus - frame the painting so the kick (the knee, the shot, the
   hold) sits in the panel's open upper-left two thirds, and the fan of three cards sits in the lower-right corner, smaller, never
   over the move (on every panel; web decks.js / CSS and the .exe DeckPanel). If the move still sits under the fan, re-crop the
   painting.
3. NO GLOW (his marks 2 and 5, and his 4 Dec "stop using this annoying glow remove it from everywhere and use better effect"): no
   soft bloom or radial glow on any deck panel or deck card - in the CSS / Godot AND painted in the art (repaint or retouch the art
   file without it). A strike lands with a crisp impact (short sharp lines), never a soft light.
Ownership with CARDFACE5: you own the deck pictures (panels + kb_ / mt_ / wr_ / bjj_ / mma_ cards) incl. their glow; CARDFACE5
owns the card face code and the boxing card art.

## OWNED FILES
proto/twohands/img/decks/, assets/decks/, the kb_ / mt_ / wr_ / bjj_ / mma_ card pictures in proto/twohands/img/cards*/ and
assets/fight4/cards*/, decks.js + the decks page CSS (layout only), scripts/ui/decks/DeckPanel.gd (layout only), version.js,
tests/decks_screen_test.gd, docs/DECKS3_RESULT.md, docs/decks3/, ops/previews/s597_decks3/. Pull main first (KICKFIGHT1 may touch
decks.js's kickboxing PLAY line: merge, never overwrite). Godot only through `python ops/Tools/godot_slot.py run --who decks3 --
<cmd>` (never with timeout); renders on the hidden desktop, one windowed render at a time; nothing opens on his monitors. Own clean
worktree off main. Commit by pathspec. If ArcheAge runs and RAM passes 85%, pause.

## Then
Before / after sheets (the 11 pictures; the seven panels web 1920 + 945 and the .exe), your own check table (picture, gear, two
men, the move, hit seen, glow none - each OK or the fault), decks_screen_test green; write docs/decks3/critic_brief.md (the gear
sheet + the move per card + no glow + the move not under the fan; 0 faults to pass) and print the fresh critic command for the main
session. Post: `python ops/Tools/agent_comms.py ask "Decks: the moves fixed, the kick in front, no glow - OK?" --options "OK|Needs changes" --attach <sheet>`. DONE line.

## Prior research
DECKS1-2 and DECKS2C, GRAPPLEMAP (the ground positions), KICKCLIPS2, CARDART3-4.

## What would a human do?
The art director sends back exactly the eleven pictures the reviewer flagged with one note each, and moves the cards off the
picture's hero.

## Prefab check
Our rig, our renders, the DECKS2 repaint route.

## Feedback loops
None: pictures.

## Acceptance
0 faults from a fresh critic, his three marks answered (the move in front, the fan off it, no glow), test green, his board answer.
