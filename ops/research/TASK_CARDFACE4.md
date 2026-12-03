# CARDFACE4 - the card's target mark lives in the painting; a medallion seat; speed as white streaks (S597)

Kind: build (cards, both homes). Model: claude-opus-5-5. Discipline: boxing (fight4).
START AFTER HUDC3 AND NARRATE4 HAVE BOTH COMMITTED (one worker films a fight screen at a time) - his "card frame needs
optimizing" (below) makes this task go whatever Q-S294-378 says.
Why: CARDFACE3's fresh critic (docs/cardface3/critic_review.md): BELONGS 6, READS 5, SPEED 5 (bar 7). "The figure still stands on
top of the painting, usually over the blue fighter's trunks or legs, so it reads as a small sticker." His own words that started
this: "the holo is terrible looking compared to the background art , one says fast which is speed the other says mid wihch
range , it is confusing to the player".
Read first: ops/research/WORKER_S566.md, this brief, docs/cardface3/critic_review.md (THE LIST TO 10/10 = your spec, items 1-8),
its picture docs/cardface3/critic_10.png, docs/CARDFACE3_RESULT.md.

## FIRST: HIS NOTE ON THE CARD FRAME (3 Dec evening, a still of the JAB card in a combination slot)
"card frame needs optimizing". On his still: a thick bevelled gold frame eats space at hand size; the slot coin and a red-framed
"HIT 90%" box sit on the frame and over the art (three frames stacked: card, art, HIT box); the DAMAGE / CRIT / CRIT DMG row and
the green "+ next punch crit +10" line are tiny and cramped at the bottom. Decided (Claude, designer), built WITH items 1-8
below (one card face, one pass):
a. ONE thin frame (2-3 px at 150 x 236, the power / defence colour), the art edge to edge inside it - no bevel band.
b. The HIT / STOPS % as a big plain number on a soft dark corner fade of the art - no boxed frame around it.
c. The cost coin inside the card's top-left corner, not riding the frame.
d. The stats row bigger with fewer words: three numbers with small icons (damage fist, crit star, crit-damage burst),
   labels on hover; the extra line ("+ next punch crit +10") one short line, 14 px min, or an icon chip with the words on hover.
e. The same card in the combination slots and the hand (the slot card is the hand card, smaller - nothing else stacked on it).

## Do (the critic's list, all eight, in its order)
1. A gold-rimmed MEDALLION seat (the cost coin's metal) at the card's right edge above the name band, never over a fighter.
2. The hit IN the painting: a soft flare in the power colour on the spot the punch lands (one x,y per painting, stored with
   the art).
3. The figure 2x (36 x 54 px min at 150 x 236), front-on with zones; hooks show the side with a small arc, an uppercut an up
   arrow, straights the centre.
4. One shape per defence (Block bar high, Block low bar at the belly, Guard shield, Slip ghost head + side arrow, Roll U-arc,
   Clinch arms, Take it empty).
5. Speed = 3 white / cream motion streaks above the name; gold stays for cost only.
6. .exe contrast: the medallion keeps its fill and a full gold rim on dimmed cards.
7. A one-line legend above the hand for the first three fights, then on hover (our styled panel, never a Godot tooltip).
8. A still-based test in both homes: the medallion rect never overlaps the painted fighters; the lit zone matches the move.

## OWNED FILES
proto/twohands/cardface.js, cardface.html, the card art tables (one flare x,y per painting), scripts/ui/fight4/Fight4CardFace.gd,
Fight4CardArt.gd, tests/fight4_cardface_test.gd, docs/CARDFACE4_RESULT.md, docs/cardface4/, ops/previews/s597_cardface4/.
Not fight4.html / fight4_hud.js layout (NARRATE4), not the .exe screen layout (HUDC3), no rules change.
MAIN HOLDS SHARPMEN1's UNCOMMITTED 1024-px PICTURES (assets/fight4/men, proto/twohands/img) until it ships: work, test and
film in your own clean worktree off main (git worktree add --detach E:/FightCamp/wt/<you> main, then
ops/Tools/seed_godot_cache.ps1 -Worktree <it>), never commit those paths.
Godot only through `python ops/Tools/godot_slot.py run --who cardface4 -- <cmd>` (never with timeout). Commit by pathspec.

## Then
The before / after sheet (both homes, 1920x1080 and his 945 window), CARDFACE fight4_cardface_test + fight4_screen_test green,
3 web bouts 0 errors, ONE fresh critic with docs/cardface3/critic_brief.md (round 2): bar 7 on BELONGS, READS, SPEED. If your
console cannot start a critic, print the exact command for the main session. Post the sheet: `python ops/Tools/agent_comms.py
ask "Cards v3: medallion + glow on the hit - OK?" --options "OK|Needs changes" --attach <sheet>`.

## Prior research
CARDFACE2 / CARDFACE3 results and critic, CARDFRAME1, CARDART3-4 (look B full art), memory feedback_card_art_from_our_poses_s591.

## What would a human do?
Card games put the stat icons in a fixed frame socket (a gem, a coin) and paint the effect into the art; never a sticker on it.

## Prefab check
Our own art and drawing code.

## Feedback loops
None: card faces only.

## Acceptance
All eight items in both homes, the overlap test green, a fresh critic 7+ on BELONGS / READS / SPEED.
