# DECKS5 critic brief - the deck pictures, round 5 (fresh eyes, 0 faults to pass)

Open ops/research/CRITIC_PACK.md and ops/research/CRITIC_ACCESS.md first (the game: Puncher's chance, a boxing gym game with
card fights in seven decks). You judge PICTURES and the deck screen only. Score BALANCE / DEPTH nothing here and FUN nothing.
Read every picture at full size with your file tool, never from a thumbnail. Open nothing in an app or a browser window.

## What to open
- The seven deck panels: proto/twohands/img/decks/{boxing,kickboxing,muaythai,wrestling,bjj,mma,karate}.webp
- The deck cards: proto/twohands/img/cards_b/kb_*.webp, mt_*.webp, wr_*.webp, bjj_*.webp, mma_*.webp
- The screens: docs/decks5/stills/web_decks_1080.png, web_decks_945.png, web_decks_hover.png, web_decks_hover2.png,
  exe_decks.png, exe_browse_boxing.png, exe_browse_mma.png
- The last round's faults: docs/decks4/critic_review.md (P1-P8, C1-C21, S1-S4); the before/after sheets
  docs/decks5/before_after_cards_1.png, before_after_cards_2.png, before_after_panels.png (left = before, right = after)
- What this round did and did not fix: docs/DECKS5_RESULT.md

## Card names (the rules decide what a card shows: core/fight4m_data.mjs)
tsub = "Arm Lock" (from top), gsub = "Triangle" (from the bottom), pull = "Pull Guard", hhit = "Hold and Hit",
gpunch = "Ground Punch", gbody = "Body Shot", bpunch = "Punch from Below". Judge each card against ITS name.

## Gear sheet (what each deck must wear)
| deck | gear | place |
|---|---|---|
| boxing | 10 oz boxing gloves, shorts | boxing ring |
| kickboxing | boxing gloves, shorts, bare legs and feet | ring |
| muay thai (mt_) | Thai gloves, Thai shorts, bare feet, armbands | Thai ring |
| wrestling (wr_) | singlets, wrestling shoes, no gloves | wrestling mat |
| bjj | gi, belts, no gloves, bare feet | tatami |
| mma | 4 oz open-finger gloves, BLACK on both men, colour on the shorts | cage |
| karate | gi + belts, bare feet | tatami |

## For every picture, check
1. The gear matches the sheet (exactly two gloves per man where gloves are worn).
2. Two men, whole, correct anatomy (no extra limb; a foot reads as a foot, a hand as a hand).
3. The move named by the card is the move shown.
4. A strike is seen landing (contact, the hit man reacting) and marked in the ONE strike-line language: three short hard white
   lines with a black outline, at contact height, on the far side of the hit body. No glow, bloom, spray or radial burst.
5. The three ground punches (gpunch / gbody / hhit) read as three different pictures.
6. Screen: the fan cards are picture only with the green stamina number; the hover box covers no fighter and never says "costs";
   nothing is cut at 1920x945 or 1920x1080; the Muay Thai header does not sit on a head.

## Pass
0 faults. List every fault as: picture - what is wrong - the exact fix. Give a score out of 10 and end with the list of changes
that take the deck pictures to 10/10, most important first, and draw your 10/10 of one panel (1920x1080 HTML rendered with
tools/render_mockup.py; link the picture).
Write your review to docs/decks5/critic_review.md.
