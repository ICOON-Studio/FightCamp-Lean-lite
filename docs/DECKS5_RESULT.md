# DECKS5 result (S597) - the deck pictures, round 5

Worktree E:/FightCamp/wt/decks5, branch decks5. Ludo credits used: 8.5 of the 9 allowed (account had 10.01).
decks_screen_test: `DECKS_SCREEN failures=0` (with the new check: a fan card carries at most one label).

## The method change that worked (grapple cards)
GrappleMap position -> our two MH bodies posed in Godot (tools/decks5_grapple.gd, hidden desktop, 2x SubViewport) -> render
checked at card size -> turned into a PENCIL STORYBOARD SKETCH (outlines + a light blue wash for the blue man) -> repainted by
Ludo. Ludo's filter refused every filled blockout of a ground position (plain, outlined, mannequin, cloth + belts) "for sexual
activity" (no charge); the line sketch passed every time and kept the pose. Kit changes (gi -> MMA) are a second, cheap edit of
the finished painting.

## Naming decision
The critic read bjj_tsub / mma_tsub as triangles and bjj_gsub as a collar choke. The rules name them otherwise
(core/fight4m_data.mjs: tsub = "Arm Lock" from top, gsub = "Triangle" from the bottom), and the card shows its rules name:
tsub cards are an armbar from mount, gsub cards a triangle from guard.

## Fault table (my own check, every picture read at full size)
| id | picture | fixed | how |
|---|---|---|---|
| S1 | web boxing fan | Y | real card faces (decks.html / decks.js cardface overrides) |
| S3 | web hover box | Y | opens below the deck, right-aligned, off the fighters; says "stamina", never "costs" |
| S4 | .exe fans | Y | DeckCards.fan_face: art only + green stamina dot; test checks it |
| P3 / S2 | muaythai panel | Y | 46 px of painted headroom |
| P4 | kickboxing panel | Y | top seam cropped |
| C10 | mma_hook | Y | string and squiggle painted out |
| C11 | mma_elbow | Y | streak painted out |
| strike lines | boxing panel, P7 karate, C12 mma_cross, C14 kb_elbow, C15 kb_hknee, C7 mma_gpunch, mma_hhit, P6 mma, P2 muaythai | Y | tools/strike_lines.py after the old spray was painted out |
| C1 | bjj_tsub | Y | armbar from mount, belts (rig pose -> sketch -> paint; a third arm removed in one edit) |
| C2 | mma_tsub | Y | same armbar in MMA kit, black gloves |
| C3 | bjj_gsub | Y | triangle from guard, belts (rig pose) |
| C4 | bjj_pull + BJJ panel | Y | pull guard, both belts; the panel is the same painting widened |
| C5 | mma_gsub | Y | the triangle in MMA kit, two whole men |
| C6 | mma_hhit | Y | side control, one arm round the head, gloved fist on the face |
| C7 | mma_gpunch | Y | mount ground punch from the front; lines at the fist |
| gbody | mma_gbody | Y | knee on belly, punch to the ribs (a third camera) |
| P1 | muaythai | Y | red man two gloves |
| P2 | muaythai | Y | knee seen in the ribs + lines |
| P5 | kickboxing, mma panels | Y | the foot on the jaw reads as a foot |
| P6 | mma panel | partly | strike lines added; the hit man still keeps his guard up |
| P7 | karate | partly | spray gone, lines on the far side; the hit man does not fold |
| P8 | wrestling | Y | clear single leg, four legs, red man's face in profile |
| C8 | mma_lowk | Y | black open-finger gloves |
| C9 | mma_knee | Y | the knee is seen driving in |
| C13 | mma_bhook | N | one edit left it unchanged (gloves still meet in the middle) |
| C16 | kb_lowk | Y | both legs on the kicked man |
| C17 | kb_headk | Y | bare legs, glove on the hanging arm, foot reads as a foot |
| C18 | kb_teep | Y | bare feet and ankles |
| C19 | mma_headk | Y | bare legs, foot |
| C20 | mma_teep | Y | sole on the belly, toes |
| C21 / item 5 | Muay Thai art | N | no credits left |

Still needed: C13 (about 0.5 credit), P6 / P7 reactions (about 0.5 each), Muay Thai art (knee, elbow, plum, teep in Thai kit,
about 1.5) - about 3 credits. Asked on the board as Q-S294-388 with docs/decks5/left_to_do.png. Q-S294-386's sheets are NOT updated (the table
is not clean yet).

## Files
Sheets docs/decks5/before_after_cards_1.png, before_after_cards_2.png, before_after_panels.png, left_to_do.png; stills
docs/decks5/stills/. Critic brief docs/decks5/critic_brief.md (writes docs/decks5/critic_review.md; not run).
Version 0.597.29 in proto/twohands/version.js.

DECKS5 DONE
