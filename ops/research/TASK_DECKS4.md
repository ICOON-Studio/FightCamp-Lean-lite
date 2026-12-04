# DECKS4 - the deck pictures, round 4: no star bursts, the fan off the fighters, whole men (S597)

Kind: art fixes (Ludo edits of OUR pictures) + small UI fixes, web and .exe. Model: claude-opus-5-5.
Why: DECKS3 (45d06f35e, 3691bc05a) fixed DECKS2's 11 faults (10 of 11), but its fresh critic (docs/decks3/critic_review.md, fe8044d8e)
found 59 faults: NOT passed (0 needed). Board question Q-S294-386 was posted before that critic; this round answers it.

## Decided by Claude (say so in the result)
- MMA GLOVES ARE BLACK: real pro MMA (UFC, PFL, ONE) gives both men black open-finger gloves; the corner colour is on the shorts.
  The gear sheet changes to "MMA: black open-finger gloves, colour on the shorts" - no MMA glove is repainted.
- THE HIT MARK is the karate panel's: 3-4 short black strokes on the far side of the contact, along the strike's path. No radial star,
  no long rays, no glow (owner S597: "stop using this annoying glow remove it from everywhere").

## Do (the critic's table is the spec - every row, every exact fix line)
1. FAN (code, both homes, no credits): the card fan on a deck tile covers a fighter on 6 of 7 tiles. Make it smaller (about a quarter of
   the tile width) and place it per tile in the corner the art leaves empty (a per-deck corner key beside the art keys); BOUNDS check
   that it overlaps no fighter box on web 1080, web 945 and the .exe. decks_screen_test checks it.
2. FIVE MMA CARDS SHOW NO PICTURE in the .exe card browser (critic, outside the brief): find why (import, key, path), fix, test it.
3. STAR BURSTS -> strike lines on the 20 pictures the critic lists (3 panels, 17 cards) + mma_hknee's mark moved to the knee/face contact.
   Try it locally FIRST (our own paint-over of the burst from the clean surrounding pixels + drawn strokes, tools in the repo) on one
   card; use Ludo edit only where the local way leaves a scar you can see at full size.
4. Whole men: kb_knee (2 blue gloves, not 3), kb_bodyk / mma_bodyk / mma_tie / mt_tie bare hands -> gloves, bjj_tsub feet, mma_tsub shins
   and feet, kb_headk / mma_headk heads seen, the wrestling panel one skin tone + matching shoes, the BJJ panel gi trousers to the ankle.
5. Hits that land: kb_bhook, kb_lowk, mma_bhook, mma_knee, mma_lowk - strike lines + the hit man reacts (bends, buckles, folds); the
   muay thai panel knee up to the ribs (not the waistband); mt_tie a real Thai plum (both gloves clasped behind his head).
6. Every picture from OUR pose / our picture repainted, never a text prompt (feedback: card art from our poses). Ludo refuses bare-skin
   ground renders: dress the outline first (DECKS2 trap).
7. Check every changed picture at FULL size with your Read tool (never a thumbnail); your own table: picture, the critic's fault, fixed Y/N.
8. Version line + changelog (version.js, no apostrophes, node --check); stills web 1080 / 945 + .exe on the hidden desktop.
9. A fresh critic brief docs/decks4/critic_brief.md (copy decks3's; 0 faults to pass). Do not run it. Update Q-S294-386's attachment with
   the new screens only after your own table is clean (python ops/Tools/agent_comms.py ask with the new sheet, then note it).

## CREDITS (his money)
Ludo has about 32 credits left. Spend at most 28 on this round, most important first (bursts on the 7 panels, then the cards he sees
first). If more is needed, finish everything else and post ONE board question: "Decks: N more Ludo credits to finish the bursts?"
--options "Yes|No" --attach the sheet. Higgsfield has ~3.5 credits: do not use it.

## OWNED FILES
proto/twohands/img/decks/, proto/twohands/img/cards_b/ (kb_*, mt_*, wr_*, bjj_*, mma_*), the deck tile fan CSS / code in the web page and
the .exe decks screen (name the files in the result), tests/decks_screen_test.gd, the gear sheet, docs/decks4/, docs/DECKS4_RESULT.md,
proto/twohands/version.js (one line). Own worktree E:/FightCamp/wt/decks4 off main. Commit by pathspec (git commit -- <files>).
Godot only through python ops/Tools/godot_slot.py; stills on the hidden desktop; nothing opens on the owner's monitors.

## Test command
python ops/Tools/godot_slot.py run --who DECKS4 -- <godot> --headless --audio-driver Dummy --path . --script res://tests/decks_screen_test.gd

## Prior research
DECKS2 / DECKS3 results and critic reviews, feedback_card_art_from_our_poses_s591, feedback_no_glow_s597, reference_s597_decks2_art_traps.

## What would a human do?
An art lead marks each fault on the sheet, fixes the cheap ones (layout) first, then paints over the rest by hand before buying new renders.

## Prefab check
DECKS3's tools and before/after sheet makers; the karate panel as the hit-mark model.

## Feedback loops
None (pictures and layout).

## Acceptance
Your own table clean, decks_screen_test green (fan bounds included), the five MMA cards shown in the .exe, before/after sheets, the critic
brief ready, pushed; print DECKS4 DONE.
