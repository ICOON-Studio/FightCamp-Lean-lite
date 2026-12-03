# Critic 2 - HUDFX1, the fight screen HUD (three directions)

Judged as a lead UX designer of premium card games. I looked at every image in this folder: today/* (owner screenshot, four stills, fx2 sheet), the nine mocks, sheet.png, and the assets. No fun score, because nothing here is built or played.

## Scores

| Direction | Frame | READABILITY | HIERARCHY | POLISH |
|---|---|---|---|---|
| A TV broadcast | (a) lead | 7 | 6 | 6 |
| A TV broadcast | (b) after | 7 | 6 | 6 |
| A TV broadcast | (c) crit | 7 | 7 | 6 |
| B Card table | (a) lead | 5 | 4 | 7 |
| B Card table | (b) after | 6 | 5 | 7 |
| B Card table | (c) crit | 6 | 6 | 7 |
| C Bold arcade | (a) lead | 5 | 6 | 6 |
| C Bold arcade | (b) after | 5 | 4 | 5 |
| C Bold arcade | (c) crit | 6 | 6 | 6 |
| **Direction average** | A / B / C | **7 / 5.7 / 5.3** | **6.3 / 5 / 5.3** | **6 / 7 / 5.7** |

The pack also asks for SPEED and THE FIRST FIVE MINUTES (S569). Here they are, judged on paper:

| | SPEED (clicks and seconds per exchange) | FIRST FIVE MINUTES |
|---|---|---|
| A | 6: 2-4 card clicks + THROW + a YOUR LEAD press on (b). That is the same count as today's CONTINUE; only the label changed | 6: the clearest card numbers. The (b) tray teaches the beat system well |
| B | 5: same clicks. The fanned hand makes target clicks smaller and tilted | 5: the tilted numbers and the serif italic line slow a first read |
| C | 6: same clicks. The YOUR LEAD bar is the biggest target | 5: italic numbers, and text that sits on the ropes and crowd |

To reach 10 on SPEED: cut the (b) stop. Let the exchange play live with the beat ribbon lighting up beat by beat, then deal the next hand straight in. That saves 30 clicks a bout. Add Space = THROW and 1-9 = pick card. To reach 10 on FIRST FIVE: on the first lead, the hover card should open by itself once on the best card, with one line ("HIT is the chance it lands; DAMAGE comes off his HEAD or BODY"), and never again.

## What today's screen gets wrong (the problem the three directions must solve)

- **The effects are banners, not effects.** Every one of the 11 moments in fx2_sheet is a big word laid across the fighters ("HE IS HURT", "CRITICAL", "DOWN!", "YOUR LEAD"). That breaks two of his rules at once: nothing on or near the fighters, and effects, not text. None of them has impact timing (hit-stop, punch-in, shake, flash), physical feedback on the meter (a white chunk that drains), or a sound cue. That is what is missing.
- **The HUD takes 45% of the height.** It has two full-width HP panels, a full-width LAST EXCHANGE table, and a nine-row stat table on every card. The fight sits in a letterbox.
- **The after-exchange screen is a dead stop.** It is an empty tray and a CONTINUE button, which is why he says "i dont like this".
- **The cards repeat a table nine times.** HIT, DAMAGE, CRIT and CRIT DAMAGE appear on every card at 14 px, so nothing stands out. The one number that decides a pick (HIT %) is no bigger than the rest.

All three directions fix the size problem: the stage is now about 75% of the screen. All three adopt the holo fighter he asked for. The differences are in hierarchy and finish.

## Direction A - TV broadcast

**What works**
- The stage is full-bleed. The corner panels sit over the corner posts, well away from the men.
- The hand is upright. HIT % is boxed top-right at about 22 px, so it is the first number on every card. This is the most readable hand of the three.
- The score bug is compact and reads as broadcast at once.
- (b) is the clearest "what happened" read of the three. Five tiles with LANDS -12 HEAD in red, and a "What it means" box that says why the lead changed.
- The (c) CRIT slab sits at the screen edge on the doer's side, not on the fighters.

**Problems**
1. **Holo colour means side, not health.** The head circle is red and the torso blue on the same man. At a glance, red reads "hurt" on both fighters, whether or not they are. Colour must mean health state, and the side colour belongs on the frame only.
2. **The holo does not show proportion.** 58/122 and 111/124 look the same: a circle with a number. The head needs a fill level (liquid that drains), so "half gone" reads before the number does.
3. **Two identical yellow circles on a card.** The cost and the click order are both yellow discs (Jab shows "1" twice, Stiff Jab shows "1" and "2"). That is a real misread at hand size.
4. **Cards lost the target (HEAD / BODY) and speed.** The holo exists to link damage to head and body, but no card says where it lands. A hovered card should light the head or body it hits on his holo, with a ghost of the damage. That is the "link the numbers to head and body" he asked for, and no direction does it.
5. **The range pill sits at the fighters' feet** (y 773, the boots end at 710), which is near the fighters. Move it to the hand band.
6. **(a) dropped the last exchange.** FUNCTIONS #10 and #11 live only on (b), so (b) has to stay as a stop. Keep a slim beat ribbon on (a) and (b) can go.
7. **Stamina has no preview.** THROW says "costs 2 stamina", but the panel does not show 28 -> 26. Stamina is the resource card players budget, so show the ghost.
8. **Names outside headers.** "Iron swings big and misses. Silk is hurt!", "IRON'S HABIT", "SILK THROWS". The pack rule is names in the header only. Use you / he in lines and tabs.
9. **The habit read was cut to one line.** "Your picks so far (he sees them too)" with its % is gone. It can move to the hover, but the "he sees yours too" count needs a number.
10. **Polish is flat.** These are dark rectangles with a 4 px coloured rim, with no depth or material. The broadcast look is right for a sim, but it needs bevelled glass, a light sweep, and the gold reserved for the one thing that matters.

**Useless or redundant:** "REPLAY · BEAT 3 · HIS OVERHAND" on (b), unless the replay actually plays in the ring. If it does, it should be an effect (a slow-motion beat), not a label. "NEXT: YOUR LEAD" says the same thing as the YOUR LEAD button below it.

**Missing frames:** his lead (answer cards with the hidden punches). This is today's hardest screen and it is not mocked in any direction. Also missing: knockdown, guard broken, and you are hurt in the new language.

**A to 10/10, most important first**
1. Remove the (b) stop. The exchange plays live: the beat ribbon above the hand lights beat by beat (as in (c)), the damage flies from the contact point into the holo and drains with a white chunk, and the next hand deals in. The "What it means" line becomes the subline of the state tab ("he missed a heavy punch").
2. Holo by health. Head and torso fill drains from the top. Colours: teal-white above 55%, amber 35-55%, red below 35% (the game's own bands). Side colour on the panel rim only. The number goes inside the shape at 34 px, with "HEAD" / "BODY" as a word.
3. Card hover links to the holo. Hovering or picking a card makes his head or body pulse, with a striped ghost of the damage (and of crit damage while ALT is held). Add a HEAD / BODY word pip on every card.
4. Make cost and order different shapes. Cost is a stamina drop top-left. Order is a blue numbered ribbon top-centre that only appears once a card is picked.
5. Stamina ghost on your panel: 28 -> 26 shown as a hatched segment while the combination is built. Cards you cannot afford grey out with "needs 3 stamina".
6. Move range to the hand band (top-left of the combination), out of the ring.
7. Names only in the score bug. Every line uses you / he.
8. Material pass. Panels get smoked glass with a 1 px inner highlight and a soft drop shadow. One gold accent for THROW and the picked cards only. Card frames match the kind colour (punch orange, trick violet, defence blue) with a bevel.
9. Effects pass for all 11 moments, each with a timing spec. Crit: 180 ms hit-stop, 8% punch-in, 60 ms white flash, gold spark at the glove. Knockdown: 400 ms slow-motion, desaturate, then the count as a ring of 10 ticks around his holo. Guard broken: glass-shard burst on his guard pips. Hurt: a red pulse on the screen edge on his side plus a heartbeat on his holo. Lead change: a light sweep across the state tab towards the new leader. Warn / point: the referee's card flies to the score bug and the judges' number ticks. None of them puts a word over the men. The edge slab is allowed as a 2-word label at most.
10. Mock the answer phase: his first punch in slot 1, hidden slots as face-down cards, answer cards in the hand with % big, "HIS FEET: steps in after punch 1" as a chip.
11. Lay out for 1920x945. The panels anchor to the bottom of the stage, the hand band keeps its 270 px, and the stage shrinks from the top. Check that nothing is cut.

## Direction B - Premium card table

**What works**
- This is the only direction with material: gold, gems, a felt-dark table, and a card lift in (c) that feels like Hearthstone.
- The (b) beat cards with WORKS / LANDS -12 HEAD banners are the best-looking "what happened" read.
- Stamina and guard as coins read well as resources.

**Problems**
1. **The gold frame around the stage costs the fight about 80 px on every side.** He asked for the fight bigger, and B makes it smaller than A or C.
2. **The fanned hand.** The rotated cards tilt the numbers (CRIT 27% at -4 to 6 degrees). At hand size that is the worst read of the three, and it fails his "hand cards readable at hand size" rule. A fan works in Hearthstone because the cards there carry 3 numbers, and these carry 4-5.
3. **The THROW orb is the biggest object on screen (200 px of gold)** and beats the hand for attention. The decision is the hand, and THROW is a confirm. That is a hierarchy inversion.
4. **Serif italic (Cambria) for the ringside line** reads as a novel, not a fight. It is fine as a flavour line, but numbers must never use it.
5. **The status chips sit over the ring apron next to the corner posts**, which is close to the men at this frame size.
6. **(c) leaves a 900 px empty band bottom-right.** The tray is half used.
7. The same holo issues as A: colour means side, there is no fill level, and there is no link to the cards.
8. Same names-outside-headers issue ("Iron's habit", "SILK THROWS").

**Useless:** the four corner gems on the frame (pure ornament that eats space), and "NEXT: YOUR LEAD" on the ribbon, which duplicates the orb.

**B to 10/10, most important first**
1. Drop the stage frame. Go full-bleed, and keep the gold only on the table band at the bottom (the table is the material, the ring is the show).
2. Straighten the hand: a flat row with a 4 px lift on hover, and no rotation.
3. Shrink THROW to a 360x64 gold bar under the combination. Keep the orb as a "YOUR LEAD" deal-in effect only.
4. Holo by health, with the card hover linked to the holo (A items 2-3).
5. Cost and order as different shapes. Stamina ghost.
6. Ringside line in Bahnschrift. Keep Cambria for the round plaque only.
7. Remove the (b) stop (A item 1). The (c) card-lift moment becomes the in-play beat for every punch, with a size step: a hit lifts 1.05, a crit lifts 1.18 and slams.
8. Fill the empty half of the tray with the beat ribbon and the habit read.
9. Effects pass (A item 9) in gold-and-ember material.
10. Mock the answer phase and check 1920x945.

## Direction C - Bold arcade

**What works**
- The largest fight of the three. Putting the holo in the top corners frees the stage sides entirely, and this is the layout idea worth keeping.
- The stamina pips under the number give a budget read at a glance.
- Range as skewed tabs bottom-left is the right place.
- (c) has the strongest single impact, because the burst actually reads as a punch.

**Problems**
1. **Italic everywhere.** "28/31", "6/6", the 12 px italic card text and the green italic move lines are all harder to read. Speed lines suit a header, not numbers.
2. **The ringside line and the habit read are bare text on the ropes and crowd** (y 248), with no plate. The contrast fails, and they sit on the ring.
3. **"2 HITS -19 HEAD IRON'S EXCHANGE" is 90 px text in the stage.** That is exactly "text, not effects", the thing he said he does not want.
4. **The (b) tray tiles lie on a gradient**, so the bottom of the ring bleeds into them. They read as unfinished.
5. **The "CRIT!" slab is 400x120 of text** at the edge. The size is fine, but a slab plus a burst plus a number roll is three signals for one event. Pick two.
6. **The top badges carry the HEAD number at 20 px**, the smallest holo number of the three. Head and body are the numbers he looks at most.
7. Same card issues (twin yellow circles, no HEAD / BODY), and the same names in lines.

**Useless:** the hex centre's "R1 / EXCH 5 / 10" abbreviation (his rule is a word and a number, so write ROUND 1 of 3, EXCHANGE 5 of 10), and the "IRON'S EXCHANGE" subline.

**C to 10/10, most important first**
1. Upright Bahnschrift for every number. Keep italic for the state tab and the moment slabs only.
2. Grow the top-corner holo to 120 px tall, with the numbers at 30+ px inside the shapes, a fill level and health colour.
3. Give the ringside line and the habit read a smoked plate each, under their badges, out of the ring.
4. Replace "2 HITS -19 HEAD" with the effect itself: two impact flashes on beat 3 and 4, the numbers flying into his holo, the holo shaking.
5. Card hover linked to the holo. Cost and order as different shapes. Stamina ghost.
6. Remove the (b) stop (A item 1).
7. Give the tray a solid band (no gradient into the ring).
8. Effects pass (A item 9) in the arcade palette (speed lines, white-blue cores).
9. Mock the answer phase and check 1920x945.

## Missing options (all three)

- **A HEAD / BODY target on each card, linked to the holo.** He asked for the link, and none of the three has it.
- **A stamina preview of the combination** (28 -> 26), and a "needs N stamina" grey state.
- **Keys:** 1-9 to pick, Backspace to unpick, Space for THROW, so a fight can be played without the mouse.
- **Speed of play:** 1x / 2x and skip-beat on the live exchange (the pack lists 1x / 2x and Skip round for the 3D fight).
- **"What he sees of you"** (your picks %) in the hover of the habit plate. Today has it and the mocks cut it.

## Useless options

- The (b) screen's separate YOUR LEAD press. It is today's CONTINUE renamed.
- The duplicate lead labels (tab + button + ribbon).
- The REPLAY label, unless it replays.

## Card art

The card art is in two styles: painted (jab, feint, guard) and flat cartoon (cross, hook, stiff, bjab, check). Side by side in one hand this is the strongest "no art consistency" signal on the screen. The jab and guard art also have blue on the right, where every other card has blue on the left. Pick one style and one side before HUDFX2.

## What my 10/10 (tenten.html) does

My mock is frame (a), his lead, at 1920x1080.
- C's chassis: the holo fighters sit in the top corners beside the score bug, so the stage is full-bleed and clear of every panel.
- A's upright hand and number hierarchy, with B's material restrained to the hand band.
- The holo is coloured by health and filled by level, with the numbers inside the shapes. A hovered Cross card puts a striped -5 ghost on his head.
- Cost is a drop and order is a ribbon. The stamina ghost shows 28 -> 26.
- Range sits in the hand band.
- A slim beat ribbon of the last exchange makes (b) unnecessary.
- The ringside line and the habit read sit on plates under the badges.
- No names outside the score bug.

## My pick

**Build A**: it has the only hand a player can read at a glance and the fewest wrong moves, and its flatness is the cheapest problem to fix.
Take C's top-corner holo placement and B's card material and lift effect into it, then remove the (b) stop. That is the screen in tenten.html.

CRITIC 2 DONE
