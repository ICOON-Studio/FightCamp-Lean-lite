# HUDFX1 - Critic 1 review: the fight screen, three directions

I opened: BRIEF, CRITIC_PACK, CRITIC_ACCESS, FUNCTIONS, the five stills in today/ (owner_lead_screen, fight4 a/b/c/d), fx2_sheet,
all nine mocks, sheet.png, ring_bg, the three men frames and the eight card arts. These are design stills. I played nothing, so there is no
fun score, and all speed comments below are read off the stills.

## Scores

| Direction | Frame | READABILITY | HIERARCHY | POLISH |
|---|---|---|---|---|
| A TV broadcast | a lead / b after / c crit | **7** | **6** | **6** |
| B Card table | a lead / b after / c crit | **6** | **6** | **7** |
| C Bold arcade | a lead / b after / c crit | **7** | **8** | **7** |

I give one score per direction across its three frames. Per frame: A a7/6/6, b8/7/6, c7/6/7; B a5/5/7, b8/7/7, c7/7/8;
C a7/8/7, b8/8/7, c7/8/8. The (b) frames score best in every direction because the five beat tiles and the "what it means" box are the best
idea in this round.

## What today's screen gets wrong (the reason for this pass)

- The HUD takes 43% of the height (y 430-1080): two full-width bar blocks, a beat log and the hand. The fight is a strip in the middle. The owner
  is right that the bars waste space. HEAD 58/122 is shown three ways (bar, number, chip), and the bar adds nothing the number does not already say.
- The 11 moments (fx2_sheet) are all centred text slabs with a glow: HE IS HURT, GUARD BROKEN, CRITICAL. They are **words that pretend to be effects**.
  Nothing happens where the punch lands, nothing happens on the meter that changed, and there is no hit-stop. That is what "your effects are not
  so good" means. In a fighting game the effect lives at the contact point and on the number that moved. The banner is the last 10%, not all of it.
- The after-exchange screen (fight4_c_react) is a log with a dead tray under it. One beat is shown and the rest of the screen is empty dark navy.
- Name rule (pack: "names only in headers"): today's ringside line, banners and picks plate use the names everywhere ("Iron slips the jab",
  "IRON LEADS", "IRON'S PICKS"). All three mocks copy this.

## A - TV broadcast (7 / 6 / 6)

What works: it is the cleanest of the three. The score bug top-left reads like a real broadcast. The status pills appear only when true. The holo
panels in the corners free the centre. (b) is clear: five tiles, a "what it means" box, and one big YOUR LEAD button. The REPLAY tag tells you why
the men are moving.

What fails:
- **The holo is a jersey icon, not a holo fighter.** The owner asked for "the holo fighter, numbers linked to head and body". A pictogram of a vest
  with a circle on it is the minimum version, and it looks like a kit-selection screen.
- **The corner panels are tall and empty.** 214x320 px holds four numbers. They sit inside the ring posts and cover the blue/red pads that place you
  in the ring.
- **Cards lost the target.** Today's cards say "SPEED 3 - HEAD" / "- BODY". In A that word is gone, so the player cannot tell which holo zone a
  card hits. That is exactly the link the owner asked for. All three directions drop it.
- **Two identical yellow circles on a card** (cost 1 and click order 1 on Jab and Stiff Jab). Today has the same bug, and A copies it. At hand size
  you cannot tell cost from order.
- DAMAGE and CRIT values are ~16 px, under the HIT number. DAMAGE is the second most important number on a punch card, and here it is the smallest.
- The habit strip is cut to "Slip 100%, 2 seen, he sees yours too". YOUR picks (the half he reads) are no longer on screen, so "he sees yours too"
  has nothing to point at. Show your % too, or cut the line to hover.
- (c) The CRIT slab is a small sticky note at the left edge and too polite. The gold burst at the glove is good. The "-15" chip floats outside the
  panel and is not attached to the head number.
- Overall look: generic sports-app navy. There is no material and no depth except the gold bug.

Missing: the HEAD/BODY target on cards; your own picks %; a damage preview on the opponent's holo when you hover a card; a his-lead frame (answer
cards with the Block high/low split buttons, the hardest layout, is not drawn by any direction); "HE THINKS".
Useless: the empty lower half of each corner panel; "Out-fighter · you" repeated in two places in (a).

**A to 10/10, most important first**
1. Replace the jersey with a real holo of the fighter: a translucent, scan-lined silhouette (head, shoulders, torso) in the corner colour. The head
   number goes on the head and the body number on the torso. Lost health darkens the zone from the top, so no bar is needed. Words HEAD / BODY
   go inside the zones.
2. Put the target word (HEAD / BODY) back on every punch card as a chip that matches the holo zone. On hover, draw a hatched "ghost" chunk on the
   opponent's holo zone with "-5 if it lands".
3. Separate cost from order: cost as a stamina gem (one shape, one colour) top-left; click order as a blue "#1" tab top-right that appears only
   when picked.
4. Raise DAMAGE to the same size as CRIT (20 px+) and keep HIT the biggest (26 px+).
5. Shrink the corner panels to the top corners (about 540x150 each) and free the ring posts and the lower ring.
6. Habit plate: "His picks: Slip 100% (2 seen) · Yours: Step back 100% - he reads these". Both halves or neither.
7. Crit: hit-stop 150-180 ms, white flash at contact, the opponent's head zone flashes white and the number rolls 111 to 96. The text slab is
   optional and comes after.
8. Names out of every non-header line ("You are hurt", "Your lead", "He leads").

## B - Card table (6 / 6 / 7)

What works: it has the most material. Gold plaques, gem orbs for STAMINA and GUARD, and a framed stage make it look like one object. (b) is the best
single frame in the round: real cards laid on the table, each with a WORKS / LANDS -12 HEAD band. (c) is the best effect idea in the round: the
Cross card **lifts out of the row and slams**, so the card you chose is the thing that pays off.

What fails:
- **It makes the fight smaller, not bigger.** The gold frame insets the ring by 40 px on every side, and the three top plaques add another band. The
  owner's first ask was "the fight should be bigger".
- **The hand is fanned and tilted.** Rotated numbers at 148 px wide are the worst reading case in the round. "his slip / roll, if he bites" on the
  Feint card is at an angle and about 12 px. This breaks the "readable at hand size" rule.
- **The THROW orb (200 px gold coin) outshouts the hand.** It is the loudest object on the screen while the player is still deciding. THROW is
  the last click, not the first thing to look at.
- The serif italic ringside line (Cambria-like) is a third type voice on top of Bahnschrift and the gold serif plaques. The gold-and-gem casino
  material also pulls toward a poker or mobile app, which the owner rejects ("not mobile, not casual"). The pack's agreed fight night is
  "dark and tight".
- The status tags float on the ropes above the panels, as in A.
- Same card gaps as A (no target, double yellow circles).

Missing: the same list as A. Useless: the diamond corner gems on the stage frame; the JUDGES label printed twice at 11 px inside long plaques where
the number is all that matters.

**B to 10/10**
1. Drop the stage frame. The ring goes full-bleed and the gold lives only on the HUD objects.
2. Lay the hand flat and straight (no tilt) with the same card proportions as today (about 160x250). Keep the fan only as a hover lift.
3. THROW becomes a gold bar under the combination slots, the size of two slots. Its glow starts only once a card is picked.
4. One type family: Bahnschrift for everything, with gold serif only on the round plaque.
5. The medallion holo becomes a real silhouette holo (as A.1). Keep the gem orbs for STAMINA / GUARD; they are the best small meter in the round.
6. Keep the (c) card-lift slam and add contact-point hit-stop, plus a flash on the opponent's head zone.
7. Card target chip and cost/order split, as in A.2-A.3.
8. Names out of non-header lines.

## C - Bold arcade (7 / 8 / 7)

What works: **this is the direction that does what the owner asked.** All stats go to two top badges (fighting-game standard: health top-left vs
top-right), the fight gets the whole middle (men about 600 px tall against about 470 today), and the hand sits along the bottom. The hex round plate
with judges' boxes is strong. The stamina pips are the "small meter with just the numbers" he asked for. (b) "2 HITS / -19 HEAD / IRON'S EXCHANGE"
in huge type on the red side is the first real fighting-game hit-confirm in this project. (c) is the strongest effect: burst at the glove, speed
lines, screen shake, a CRIT! slab entering from the edge, and the head number rolling.

What fails:
- **The holo is about 90 px tall** in the badge corner, and HEAD 58/122 sits in a 50 px circle at about 18 px. The most important number on the
  screen (how close you are to going down) is one of the smallest. The holo needs about 150 px, with the head number at 26 px+.
- **The ringside line and the habit line are thin italic text floating over the crowd** with no plate. They are unreadable on a busy background,
  and the habit read is a real decision input.
- Italic everywhere: the digits in STAMINA 28 and GUARD 6 lean, and "1 /22" against "7 /22" is hard at a glance. Use italic on headers and slabs,
  upright on numbers.
- Move cards (Step in to Close · 1) are bare green italic text, and they do not look clickable.
- The range tabs are detached bottom-left and read as a decoration strip.
- "2 HITS" and "CRIT!" are still text. They are fine as the last layer, but the owner said "effects, not text". The 2 HITS block sits on the red
  corner post, which is good placement (off the men).
- Same card gaps as A.

Missing: the same list as A, plus a plate behind the habit read. Useless: "EXCH 5/10" abbreviated (write EXCHANGE 5 of 10, there is room);
"OUT-FIGHTER · YOU" in 13 px caps, which no one reads at a glance.

**C to 10/10 (this is what tenten.html draws)**
1. Holo fighter, 150 px tall, in each top badge: translucent scan-lined silhouette in the corner colour. **HEAD** with its number on the head,
   **BODY** with its number on the torso, 26-30 px upright digits, and lost health darkened from the top of each zone. No bars.
2. Card hover links to the holo: a hatched ghost chunk on the opponent's zone, "-5 if it lands", and a fixed **detail dock** above the red corner
   that lists every number (HIT, DAMAGE, CRIT, CRIT DAMAGE, combo bonus, what it does to his head number). The dock always sits in the same
   place and never on the men.
3. Each card shows: a target chip HEAD / BODY / TRICK / DEFENCE in the kind colour; a cost gem (stamina, one shape); an order tab #1 / #2 only
   when picked; HIT 26 px; DAMAGE and CRIT 20 px; the combo or "too far" footer line; greyed cards keep their numbers readable at 45%.
4. Ringside and habit lines go on solid plates under each badge (about 560 px wide, 19 px upright). The habit plate shows both halves: his picks
   and yours.
5. Upright digits everywhere; italics only for slabs and the state tab.
6. Range switch, combination slots, move buttons and THROW form one left column: range on top, the four slots, two real buttons, then THROW.
   Read top to bottom, that is the order of the decision.
7. Moments in layers: hit-stop 150 ms, then the contact spark, then the changed holo zone flashes and the number rolls, then the edge slab
   (CRIT!, DOWN!, GUARD BROKEN) on the doer's side for 700 ms. Every one of the 11 moments gets a holo reaction: guard broken cracks the guard
   pips, hurt makes the head zone pulse red, tired drains the stamina pips grey, and a knockdown drops the whole holo.
8. Names only in the two badges. Every other line says you / he: "He swings big and misses. You are hurt. Your lead."
9. Check the 1920x945 window: the HUD anchors top and bottom and scales uniformly (0.875), and nothing sits in the 135 px that disappear. The
   top badges end at y 150 and the tray starts at y 790, so the men keep the middle at both sizes.
10. Draw the missing frames before building: his lead (his first punch plus the answer cards with Block high/low split buttons in the same 9-card
    tray), he missed (counter cards), and HE THINKS (state tab pulses, hand dims to 60%).

## Across all three (options)

- **Missing everywhere:** the HEAD/BODY target on punch cards; a damage preview on hover; your own habit %; the his-lead / answer frame; HE THINKS;
  a visible keyboard hint (Space / Enter to go on) on the state tab.
- **Useless everywhere:** the second "1" circle on a card; style words at 13 px (move them into the badge hover); "from Long" printed in three places
  in frame (a). Once is enough, on the range switch.
- **What each option changes:** range (which cards are legal and their %); combination slots (the order he sees; slot 1 is shown to him); Step in /
  Step back (range for 1 stamina, which changes every card's numbers); THROW (commits, costs the summed stamina); card hover (shows only,
  changes nothing); the habit plate (a read; it changes your choice, not the dice). All of these are kept in tenten.html.

## Speed and the first five minutes (read off the stills, not played)

- Speed **7/10**: a lead takes 2-4 card clicks plus THROW, and (b) adds one more click. To reach 10, make (b) auto-advance after 2.5 s unless
  hovered (Space skips), and let a double-click on a card throw it alone.
- First five minutes **6/10**: nine cards with four numbers each, a range, moves and a habit read is a lot. To reach 10, open the first bout with
  four cards (Jab, Cross, Guard, Step back) and add one kind per exchange. Pulse the holo zone a card targets on the first hover, so the link
  teaches itself.

## My pick

**C, Bold arcade.** It is the only direction that makes the fight bigger, puts health where fighting-game players look for it, and has effects that
land at the contact point. Build it with A's restraint on the cards and B's card-lift on the crit.

CRITIC 1 DONE
