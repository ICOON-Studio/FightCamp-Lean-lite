# HUDC1 critic 2: the built fight page against look C "bold arcade"

| Score | 1-10 | One line |
|---|---|---|
| **1. MATCH to the C mocks** | **8** | The frame, the badges, the score block, the lead banner, the range tabs, the slots, the THROW slab, the after-exchange tiles with the big line and the CRIT! slab all sit within about 10-20 px of the mock. It loses points on the cards (a denser, smaller grid where every card uses the same picture), the tile art cropped at the neck, no combo counter after an exchange, no visible holo, and stray big words cut off at the left edge. |
| **2. READABILITY and HIERARCHY** | **6** | You can read who leads in under a second, from the blue YOUR LEAD or red IRON LEADS banner. What you can do is harder: 9-10 cards, each with 4 rows of 9-11 px text and several lines cut short with "..". What happened is weakened by "You -0", a CRIT slab that can name the other man's beat, and overlaps on the right side. |

Not scored: fun (I did not play it; the owner's rule). SPEED and FIRST FIVE MINUTES (the pack asks for them) need a played bout too. From the stills alone: a beat is 1-4 clicks and then THROW, and the main button always names the next step (YOUR LEAD / TAKE A BREATH / NEW BOUT), which is a good sign for both. No number given.
The RINGSIDE panel is left out of both scores, as asked. Where something overlaps it, I mark only the part of our own HUD that gets hidden.

---

## 1. MATCH: what is right, what is missing or wrong

### Matches the mock (keep exactly as it is)
- **Frame and the men's size.** The ring fills the stage. The men stand about 570 px tall (head y≈190 to boots y≈760), against about 600 px in the mock, and sit in the same spot. This answers the owner's "the window they fight is way too small". The 945 stills letterbox to a 1680-wide stage exactly as C_arcade_a_lead_945 does.
- **Top HUD.** Skewed black slabs 0-578 / 1342-1902, the blue and red under-rule, the body-silhouette badges with head and body numbers (65/65, 122/122), the italic name 52 px, the style line, STAMINA 28/31 with the yellow pip bar, GUARD 6/6. The centre hexagon R1 / EXCH n/10 with the two score boxes, and the lead banner under it (blue = you, red = him). All as in the mock.
- **Status chips** under the bars (FEINT READY, HEAD HURT, TIRED): same skew, same colours, same place.
- **Bottom left:** the CLOSE / MID / LONG tabs at y 752-790 with the yellow active tab, COMBINATION · FROM MID, four slots 1-4, the STEP IN → CLOSE · 1 / STEP BACK → LONG · 1 lines, and the yellow THROW slab 30-440 x 995-1068 with the stamina cost. All as in the mock.
- **After the exchange (b_after_*):** THE EXCHANGE · ROUND 1, EXCHANGE n header; tiles 236 px wide with the coloured YOU/IRON tabs; the result word in colour (LANDS / MISSES); the "rolled 35, needed 90" line; the big line at the right (A CLEAN PUNCH LANDED + the damage line); and the huge yellow YOUR LEAD · PICK YOUR PUNCHES ▶ button at 1290-1895 x 930-1020. All as in the mock.
- **CRIT (c_crit_*):** the yellow CRIT! slab from the left edge (0-385 x 330-450) with the black under-strip "LEFT HOOK · -12 HEAD", and the -12 delta chip in the badge slab. All as in the mock.

### Missing or wrong (concrete)
1. **The cards are not the mock's cards.** (a_lead_*, a_lead0_*, react_*)
   - **Same picture on every card.** Jab, Body Jab, Cross, Stiff Jab, Check Hook and Body Cross all show the same red-vs-blue two-man shot. In the mock, Body Jab and Cross are close-ups where the punch itself is the picture. At a glance the hand reads as 7 copies of one card. The owner asked for "full art cards": the art is full-bleed now, but it does not show the punch.
   - **No holo.** None of the 14 stills shows any foil sheen, even on the picked (1ST/2ND) cards. If the holo only moves on hover, a still never shows it. The owner said "no holo" about the old page.
   - **Too many, too small, too much text.** The mock has 8 cards about 165 px wide, each with 2 stats (DAMAGE, CRIT) and 1 effect line. The build has 9 cards about 148 px wide (10 at 945, about 130 px on screen). Each has a SPEED · HEAD tag row, 3 stat columns (DAMAGE / CRIT / CRIT DMG) and a 2-line effect at about 10 px. The card name dropped from about 20 px to about 17 px.
   - **The order mark changed.** The mock shows the click order as gold circles (1, 2) stacked at the top-left corner. The build adds a "1ST / 2ND" tab, which is fine, but it overlaps the HIT box.
2. **No combo counter after the exchange.** (b_after_1080, b_after_945) The mock's "2 HITS / -19 HEAD / IRON'S EXCHANGE" block at the doer's edge (x 1620-1890, y 300-455) is absent in both stills. It does appear in react_1080 ("HIT -3 BODY"), so it exists but did not fire or hold for the b_after beat. MOTION_C says it holds 1.5 s and then shrinks into the badge.
3. **Tile art is cropped at the neck.** (b_after_*, c_crit_*) Every tile picture shows two torsos with the heads cut off. The mock tiles (b_after) show both heads and the contact point.
4. **The crit has no spark.** (c_crit_1080, c_crit_945) The mock shows a big white-blue burst at the glove. The stills show none and Iron's pose is neutral. The slab was held 3 s for the still, so the 300 ms burst may simply have ended. But the hit man has no hurt pose either, and no "his head number rolls" trace beyond the chip. Needs a check in motion.
5. **Big words cut off at the left edge.** In react_1080 a huge "THE" sits at x 0-160 y 550-600, and in react_945 "SED" at x 120-235 y 480-530. These are slam words ("YOU READ THE FEINT" / "SLIPPED") that never fully entered the frame, or never left it. The mock has nothing like this. It looks like a bug.
6. **A stray "⊙ BOUT" tab** sits at the top centre (880-1040 x 0-12) in every still. It is not in the mock.
7. **The narrator line is smaller and on the wrong side.** The mock's "▶ Iron swings big and misses. Silk is hurt! Now it is Silk's lead." is about 17 px italic white at y 248. The build's "Iron leads: Uppercut and 2 more" / "Iron's Body Jab" (c_crit_945) is about 14 px and, in c_crit_945, describes Iron's action on Silk's side. MOTION_C says words appear only on the doer's side.
8. **The opponent read block grew from 1 line to 3.** The mock has one line, "IRON'S HABIT SLIP 100% · 2 seen · he sees yours too". The build (answer_1080, react_1080) has 3 lines: IRON'S PICKS / After his Uppercut he threw / He sees your picks. In react_1080 the HIT -3 BODY word sits on top of the third line.

### Shown on the page but not in the mock: keep or cut?
| Element | Where | Verdict |
|---|---|---|
| ANSWER hand (Block / Slip-Roll / Step back / Trade / Clinch / Take it), with % badge and coloured frame by risk | answer_* | **Keep.** It is the right option set for the defence beat. Shorten the text (see 10/10 list). |
| Opponent's combo shown as 1 known + 2 "hidden" cards | answer_*, react_* | **Keep.** It is a very clear read of "what he will do". |
| COUNTER? - one click hand + Keep blocking | react_* | **Keep.** |
| TAKE A BREATH (+4 stamina, he leads) when nothing is picked | a_lead0_* | **Keep the option, change the look.** Today it is the same yellow slab as THROW, so a stray click passes the lead away. |
| HOLDS 1/3, DOWN 1 OF 3, SEEING RED chips | react_1080, over_* | **Keep.** Each is a real rule state. |
| "+1" / "+2" chips | over_* | **Cut, or add a word** ("+1 CARD"?). A bare number means nothing. |
| COMMENTARY ON toggle | all | **Keep**, but move it beside the ⊙ BOUT tab into the top-centre strip so it stops stacking on the read block. |
| IRON WINS result band | over_* | **Keep**, but see the 10/10 list (it needs the Why line). |
| ⊙ BOUT tab | all | **Cut**, or merge it into one top-centre menu strip. |

---

## 2. READABILITY and HIERARCHY

**Who leads:** very good. The 350 x 40 lead banner under R1, blue YOUR LEAD / red IRON LEADS, is the strongest element on the screen. NEXT: YOUR LEAD after an exchange is also clear.

**What I can do:** weak in the hand phase.
- The eye lands first on the THROW slab (good). Next it has to scan 9 near-identical pictures to find a punch by name, because the name sits in the bottom third at 17 px.
- Each card carries 8 data items at about 10 px: SPEED 3, HEAD, DAMAGE, CRIT, CRIT DMG, combo note, the ▲ marker and HIT %. At 945 that is about 8 px on screen. A player 40 years in games reads HIT % and DAMAGE. CRIT DMG and SPEED belong on hover.
- Text is cut off mid-word on the cards:
  - answer_1080: "each one stopped - guard 6,..", "he misses: you lead and cou.."
  - react_*: "COUNTER - YOU LEA"
  - c_crit_1080, tile 4: "Left Hook SPEED 2 CRI"
  - react_1080 caption: "Counter now and his combination en.."
- The range tab and the slot line disagree. In a_lead_945 the MID tab is lit while the slots read "FROM CLOSE" (a Step in card in slot 3). One of them is lying.

**What happened:** mostly good, with errors.
- "You -0 · Iron -2 body" (b_after_1080) and "You -0 · Iron -0" (b_after_945): write "No damage to you".
- "HE KEEPS IT" (b_after_945) sits beside a NEXT: YOUR LEAD banner. "He" can only mean Iron, so the line reads as the opposite of the button. It should say "YOU KEEP THE LEAD".
- c_crit_945: the CRIT! slab "BODY CROSS · -7 BODY" overlaps a banner that already says IRON THROWS and a yellow IRON · 2 · NOW tile. The 3 s hold causes this, but in play a slow reader can still see the slab after the beat has turned. The slab should hide the moment the lead banner changes colour.
- The tile pictures add nothing because the heads are cut off. The word (LANDS / MISSES / STOPPED) carries the tile. Make it bigger.

**Owner rules this page breaks (the mock breaks them too, so flag rather than score):**
- **Names outside a header** (owner S448): "IRON · 2" tiles, "Iron leads: Uppercut and 2 more", "IRON'S PICKS", "Iron's Check Hook put Silk down", "IRON WINS", "Silk went to trade 5 times". The headers are the two name slabs. Everything else should say YOU / HIM: "HIM · 2", "HE LEADS", "HIS PICKS", "HE WINS ON THE CARDS".
- **SANDBOX** (S412): fixed "he / his / him" appears throughout ("he sees your first punch", "HE MISSED", "his slip"). This must follow the boxer's sex so a women's bout reads "she / her".

---

## To reach 10/10 (most important first; px on the 1920x1080 stage)

### MATCH 8 → 10
1. **One picture per punch, full-art, with holo you can see in a still.**
   - Each card's art is a close-up of that punch landing: the jab at full extension, the body jab into the ribs, the hook from the side, the uppercut from below, the feint as a shoulder dip, the guard as a high shell. It fills the card at 165 x 230.
   - Add a permanent diagonal foil band: `linear-gradient(115deg, transparent 30%, rgba(255,255,255,.28) 45%, rgba(120,200,255,.25) 50%, rgba(255,120,220,.2) 55%, transparent 70%)` with `mix-blend-mode: overlay` at rest. It moves with the mouse on hover, and the picked cards get a gold foil instead.
2. **Cards back to the mock's grid.**
   - 8 cards, 165 x 235, gap 15, from x 470 to x 1895, top at y 818.
   - Name 22 px bold.
   - HIT % box 64 x 44 at top right, number 26 px.
   - 2 stats only (DAMAGE, CRIT) at 18 px.
   - 1 effect line at 12 px, kept to 26 characters ("combo: crit +10", "too far from Long").
   - SPEED, CRIT DMG and the target tag go on hover.
   - With more than 8 cards, the 9th and later go on a second page (a ▸ tab at x 1900), or the worst out-of-range card folds away.
3. **Combo counter on every exchange that lands 1 or more punches.**
   - Block at the doer's edge, x 1600-1890 (him) or 30-320 (you), y 300-460.
   - "2 HITS": 96 px italic heavy, red for him, blue for you.
   - "-19 HEAD": 52 px white.
   - "IRON'S EXCHANGE", or "HIS EXCHANGE" under the names rule: 24 px.
   - Holds 1.5 s, then shrinks into the badge (MOTION_C).
4. **Tile art shows the heads.** On the 236 x 96 picture use `object-position: center 18%`, or recrop the source so both heads and the gloves are in frame.
5. **Crit spark and reaction.**
   - A 260 px white-blue burst with a yellow core at the contact point. It is drawn above the men and is the only thing drawn on them.
   - Speed lines from the doer's edge for 250 ms.
   - The hit man plays the head-snap or body-fold pose.
   - The badge number rolls 124 → 112 in 60 ms steps.
6. **Fix the cut-off slam words** (react_*): the word animates in from x -400 to x 30 and is removed at the end of its hold. Never leave a word at x < 0.
7. **Remove the ⊙ BOUT tab.** Put the bout menu in a 160 x 28 chip at top-centre y 0 only on hover, together with COMMENTARY ON.
8. **Narrator line back to the mock's size.**
   - 18 px italic white with a ▶ at x 32, y 248, on the side of whoever acted.
   - One line only: "▶ He swings big and misses. You are hurt! Your lead."
9. **Opponent read back to one line**, at x 1890 right-aligned, y 244: "HIS HABIT SLIP 67% · 3 seen · he sees yours too". The two extra lines go on hover.

### READABILITY 6 → 10
1. **Cut every card to 3 readable items.** HIT % (26 px), DAMAGE (18 px) and one effect (12 px, never cut short). No text under 12 px at 1080 (that is 10.5 px at 945). Test with the longest strings: "his combination ends, you lead" becomes "counter: you lead".
2. **No text cut off anywhere.**
   - Write a short form for every effect line.
   - Tag "COUNTER · YOU LEAD" becomes "COUNTER" with a blue "→ LEAD" arrow chip.
   - Block's text becomes "stops each punch · guard 6".
   - Slip/Roll's becomes "he misses: you lead".
3. **TAKE A BREATH looks different from THROW.** With nothing picked, the slab is a dark 410 x 73 outline (2 px yellow border, yellow text "TAKE A BREATH · +4 STAMINA · HE LEADS"). It turns solid yellow THROW the moment the first card is picked.
4. **The tab follows the slot line.** After a Step in card, the yellow tab slides to CLOSE and the slot header reads "FROM CLOSE". Both always show the same range.
5. **Plain result words.**
   - "You -0" becomes "you took nothing".
   - "HE KEEPS IT" becomes "YOU KEEP THE LEAD" or "HE KEEPS THE LEAD", always naming who in the same colour as the banner.
   - "A CLEAN PUNCH LANDED" becomes "YOUR BODY JAB LANDS · -2 BODY".
6. **The CRIT slab dies when the beat turns.** It is removed the moment the lead banner changes, and it names the doer: "YOUR LEFT HOOK · -12 HEAD" in the slab under-strip.
7. **The result word on each tile is bigger.** LANDS / MISSES / STOPPED / FALLS SHORT at 26 px heavy italic in the result colour (green, grey, red, yellow), the punch name at 20 px, the roll line at 12 px.
8. **Nothing overlaps the read block.** The combo counter's y-band (300-460) and the read line (y 244) never share pixels. Move the read line to y 205 when the counter is up.
9. **The result band carries the Why.**
   - Under "IRON WINS" (or "HE WINS"), 3 lines in the band: YOUR PLAN (worked / failed, one fact), AGAINST YOU ("his Check Hook, round 3, put you down"), NEXT ("drill Slip vs hooks").
   - Then NEW BOUT plus a second button, "SEE THE CARDS".
   - Pack 4.9: the Why is the hook of the game.
10. **Names and pronouns.** "IRON · 2" becomes "HIM · 2" and "IRON WINS" becomes "HE WINS". Every he / his comes from the boxer's sex (SANDBOX).

---

The drawing is tenten.html: the frame that matters most, a_lead (your lead, two cards picked), at 10/10.
