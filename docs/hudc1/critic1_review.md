# HUDC1 critic: does the built fight page match look C?

| # | Score | 1-10 |
|---|---|---|
| 1 | MATCH to the C mocks (layout, sizes, the men, badges, holo, full-art cards, buttons, after-exchange tiles and big line, crit slab, type and colour) | **7** |
| 2 | READABILITY and HIERARCHY as a fight screen | **6** |

There is no fun score because I played nothing; I judged from the 18 page stills against the 4 mock frames.
Mocks: `mock/C_arcade_a_lead(_945)`, `C_arcade_b_after`, `C_arcade_c_crit`. Page: `page/a_lead0_*`, `a_lead_*`, `b_after_*`, `c_crit_*`, `answer_*`, `react_*`, `over_*`.

**In one line:** the calm frames (the lead, the answer, after the exchange) are look C and close to the mock. The loud frames (crit, feint read) and the result break look C's hierarchy, because several big words stay on screen at once, the centre banner contradicts the narration, and the result is a plain box.

---

## 1. MATCH: 7/10

### What matches (keep it)
- **Frame and stage.** The ring background, the size and position of the men (head at y≈190, boots at y≈760, the same as the mock), and the 945 letterbox (1680 stage with 120 px black bars) are the same as `C_arcade_a_lead_945`. Neither man is cropped in any still.
- **Top bar.** The torso badges (head circle 122/124, body 65/69), the italic SILK/IRON names in blue and red, OUT-FIGHTER · YOU, STAMINA and GUARD big numbers with yellow pips, the blue and red underlines, the black hexagon with R1 / EXCH n / 10, the two score boxes and the skewed lead banner all match the mock almost pixel for pixel.
- **Status chips** (FEINT READY in purple, HEAD HURT in red, TIRED in amber) use the same skewed slab, colours and position (y 172-196).
- **Bottom block.** The CLOSE / MID / LONG tabs with yellow for the current range, the four combination slots, STEP IN / STEP BACK, the yellow skewed THROW slab with its stamina cost, and the hand of tall full-art cards with a cost coin and a HIT % box. This is the mock's structure, and it answers "no full art cards" in full.
- **After the exchange** (`b_after_1080`). Tiles with blue YOU · n or red IRON · n headers, an art strip, the punch name, a big coloured result word (LANDS -2 body, MISSES) and a roll line. On the right sits the big line and the big yellow YOUR LEAD / PICK YOUR PUNCHES ▶ button. This is the mock's layout.
- **Crit slab.** The yellow CRIT! slab with a black subline (LEFT HOOK · -12 HEAD) is the mock's slab, and the damage chip (-12) on the hurt man's badge is there.

### What is wrong or missing (still, element, what it should be)
1. **The crit frame is not the mock's crit frame** (`c_crit_1080`, `c_crit_945`). This is the biggest gap.
   - The CRIT! slab sits at y 590-765 (1080), down on the ring floor and touching the tile row. The mock puts it at **y 330-505**, centred on the men's chests.
   - A second big block, HIT / -12 HEAD / YOUR EXCHANGE, sits at the same edge at y 290-440. The CRIT slab and the HIT combo counter say the same thing twice. The mock shows only the slab.
   - A ghost of the previous slab ("R LEAD", a blue skewed slab cut off at x 0) sits at y 450-530. The old YOUR LEAD slab was not cleared before the new one came in.
   - The centre banner says **IRON THROWS** while Silk's hook is the crit and the narration says "Silk lands a crushing hook… Now it is Silk's lead". The mock says **SILK THROWS**. At 945 the banner says YOUR LEAD in the middle of an exchange.
   - The tile row is faded to about 25% opacity, so it can't be read. In the mock the row is at full strength and the punch that crit is a **solid yellow NOW tile** (Cross / CRIT -15 HEAD / crit 32% · rolled 12). At 945 the yellow NOW tile is IRON · 2 Body Jab "…", not the punch that crit.
   - No burst at the glove is visible in either crit still. The mock's white-blue burst with a yellow core is the picture of the crit.
2. **Card faces are denser than the mock.**
   - The mock shows two stats (DAMAGE big, CRIT big) and one short footer ("combo: crit +10").
   - The built cards add a SPEED n · HEAD/BODY row, a third column (CRIT DMG) and old values struck through ("7 17%", "12 22%", "17 27%"). The footers are cut off with an ellipsis: "COMBO +10 behind the B…", "he misses: you lead and cou…", "each one stopped - guard 6,…", "+ his combination ends, you…".
   - The art window is therefore about 20 px shorter than in the mock, and the card reads as a spreadsheet slab, not as the mock's poster card.
3. **The right-edge info block outgrew the mock.**
   - The mock has one line: "IRON'S HABIT SLIP 100% · 2 seen · he sees yours too".
   - The page has up to four lines: IRON'S PICKS…, "After his Overhand he threw: …", "He has 11 stamina.", "Your picks so far (he sees them too): …". "He has N stamina" and "His guard 6 of 6, stamina 22" repeat the badge.
   - In `react_1080` that block runs into the HIT / -3 BODY / IRON'S EXCHANGE / FEINT! words at x 1700-1890, y 290-440. The text overlaps.
4. **The big line after the exchange is weaker than the mock** (`b_after_1080`, `b_after_945`).
   - The mock gives a headline fact plus a numbers line: HE MISSED A HEAVY PUNCH / "You -19 head · Iron tired, stamina 1".
   - The page gives A CLEAN PUNCH LANDED / "You lead next" / NOW / "nobody hurt or tired", with a speech-bubble icon before it. "You lead next" repeats the button and the banner, and "NOW nobody hurt or tired" is filler.
   - The mock's damage chip on the badge (-19) is missing after a landed punch (Iron's body went 69 to 67 with no chip).
5. **The result frame has no C design** (`over_*`). It shows a thin yellow-outlined black box at x 362-1558, y 262-678 over the men, IRON WINS, one grey line of numbers and a title-case "New bout" button. That is a web dialog, not a slab. The banner still says **YOUR LEAD** after the bout ended. The bottom 300 px are empty black. There is no Why, although the pack calls the Why "the hook" (section 4.9).
6. **Developer bar on top.** At y 0-15, x 700-1270 the page shows "You [Silk - Out-fighter ▾] [Iron - Pressure fighter ▾] [one step ahead ▾] New bout v0.597.1". This is not in the mock and shows in every still.
7. **A drawing on the men** (`react_1080`). A purple dashed ring is drawn between the two men at x 840-1010, y 200-410. MOTION_C says "nothing is drawn on or near the men except the spark at the glove".
8. **Text cut off on the THROW slab** (`a_lead0_*`). The empty-hand state reads "TAKE A BREATH +4 stamina, he le…", cut off at the slab's right edge. The idea of a button that says what an empty throw does is good; the fit is not.
9. **Chips overflow** (`over_1080`): Iron has 5 chips (TIRED, HOLDS 1/3, FEINT READY, SEEING RED, HEAD HURT) running to x 1340, and the case is mixed ("DOWN 1 of 3"). The mock has at most 2 per side.

### Shown by the page but not by the mock: keep or cut
| Element | Still | Verdict |
|---|---|---|
| Developer bar (bout selectors, version) | all | **Cut** (dev flag only) |
| SPEED n · HEAD/BODY row on each card | a_lead*, react | Move to hover. Keep only a 10 px HEAD/BODY tag in the art corner. |
| CRIT DMG third column | a_lead*, react | Move to hover |
| Struck-through old values (7 → 17%) | a_lead* | Keep as a change, but show the new value in green with a small ▲. No strikethrough. |
| "↳ Slip FAILED / NO COVER / Bit BIT" defence line on tiles | b_after | **Keep**. It is the answer to "what happened". |
| TAKE A BREATH empty-hand THROW | a_lead0 | **Keep**, and make the text fit |
| Opponent's combination with hidden "?" slots (answer, react) | answer, react | **Keep**. It is a clean read of what he will do. |
| Answer hand (Block / Slip-Roll / Step back / Trade / Clinch / Take it) | answer | **Keep**. It uses the C card language well. Cut the stacked sub-chips on the art (see the 10/10 list). |
| COUNTER? hand after a read feint | react | **Keep** |
| HIT combo counter at the doer's edge | c_crit, react | Keep (MOTION_C has it), but **never at the same time as a CRIT! or FEINT! slab** |
| FEINT! / HE DID NOT BITE slab | react | Keep one slab. Not together with HIT and a 4-line info block. |
| Purple dashed ring between the men | react | **Cut** |
| HOLDS 1/3, DOWN n OF 3, SEEING RED chips | react, over | Keep, at most 3 per side by priority, all caps |
| "His guard 6 of 6, stamina 22" / "He has N stamina" | all | **Cut** (the badge shows it) |
| Second narration line ("Iron leads: Uppercut and 2 more", "Iron's Body Jab") | answer, c_crit_945 | Keep only when it adds a fact the screen doesn't show. Cut in c_crit_945, where it is a third, stale voice. |

---

## 2. READABILITY and HIERARCHY: 6/10

### What works
- **Who leads.** It reads at once: the skewed banner under the score is blue YOUR LEAD or red IRON LEADS, and the bottom-left hint follows it (HAND… / IRON THROWS / YOU READ THE FEINT / HE MISSED).
- **What I can do.**
  - On the lead, the hand is one row and the picked cards rise with a gold edge and an order coin.
  - Cards that can't be used are grey and say why ("does not reach from Mid", "needs 2 punches").
  - On the answer, every card's % is against this combination, and the colour edges group SAFE, RISKY, RESET and BET YOUR CHIN.
- **What happened (calm case).** The after-exchange tiles show each punch with a coloured result word and the roll ("rolled 35, needed 90 or less"). That is honest and clear.

### What breaks
1. **The loudest moments have no single voice.**
   - `c_crit_1080` has three big words on the left edge at once (HIT -12 HEAD, a ghost R LEAD, CRIT! LEFT HOOK -12 HEAD), a banner that says the other man throws, and a narration line that says it is Silk's lead.
   - `c_crit_945` names three different events: the narration is the feint, the tile NOW is Iron's body jab, and the slab is Silk's body cross crit.
   - `react_1080` has HIT, -3 BODY, IRON'S EXCHANGE, FEINT!, HE DID NOT BITE, a four-line info block, speed streaks and a "…THE" ghost slab cut off at x 0.
   - A player can't tell in one look what just happened. This is the main hierarchy fault.
2. **Text too small and cut off.**
   - Card footers are about 11 px at 1080 and about 9.5 px at 945, and many end in "…".
   - The combination mini cards carry three lines of about 9 px ("90% - 2 dmg / crit 7%").
   - The hint lines ("he sees your first punch", "3 punches, 2 moves, a Guard; numbers from Mid") are about 12 px grey italic. At the owner's 945 they are the hardest text on the screen.
3. **Two identical coins on a picked card.** A picked card shows its cost coin (yellow circle "1") and its order coin (yellow circle "1" or "2") on top of each other (Body Jab, Check Hook in `a_lead_1080`). The same shape and colour means two different things. The mock has the same fault, which is no reason to keep it.
4. **The banner lies in three stills:** IRON THROWS during Silk's crit, YOUR LEAD during an exchange (c_crit_945), and YOUR LEAD after the bout ended (over_*). The banner is the strongest "who leads" cue, so it must never be wrong.
5. **The result has no hierarchy.** The winner is big. "How" is one grey line mixing cards, damage and knockdowns. There is no why, no next step, and one button.
6. **Rule flags from the pack.**
   - Names only in headers (S448): "IRON'S PICKS", "IRON THROWS", "IRON LEADS", "Silk lands…", "IRON WINS".
   - SANDBOX (S412) forbids a fixed he/she: "he sees your first punch", "his slip", "He has 11 stamina".
   - The mock did both, so the owner may have accepted them for the fight HUD. Because they are standing rules, I flag them, and the 10/10 list gives neutral wording.

### Speed (an observation, not a score: not played)
From the stills, a lead costs 2-4 card clicks plus THROW, an answer costs 1 click, and a counter costs 1 click. After every exchange you also need one more click on YOUR LEAD / PICK YOUR PUNCHES. Over 3 rounds × 10 exchanges that is up to 30 clicks that make no choice. Consider letting the first card click count as "continue". Keep the button for players who want to read the tiles.

---

## To reach 10/10: MATCH (most important first)

All positions are on the 1920×1080 stage. The 945 view scales the stage to 0.875 inside a 1680 letterbox, as now.

1. **Rebuild the crit frame to the mock.**
   - CRIT! slab: x 0-400, y 330-450, yellow #FFC400 → #FFB000, skew -14°, 96 px heavy italic black text.
   - Subline slab: x 0-310, y 450-505, black 85%, 30 px italic yellow "LEFT HOOK · -12 HEAD".
   - Slam in from the doer's edge in 90 ms, hold 700 ms, as MOTION_C says.
   - While the CRIT slab is up, **hide the HIT combo counter**; its total goes into the badge chip.
   - Clear every previous slab before a new one enters (no "R LEAD" ghost).
   - Banner = "<DOER> THROWS" in the doer's colour (blue #2F7BFF for you, red #E02A2A for him).
   - Tile row at full opacity, with the crit punch's tile solid yellow, black text: "YOU · 2 · NOW / Left Hook / CRIT -12 HEAD / crit 17% · rolled 12".
   - Burst at the glove: 160 px white-blue radial with a 40 px yellow core, 300 ms.
2. **Hide the developer bar** (y 0-15) behind a debug flag. It must not appear in any build the owner plays.
3. **Card face back to the mock.** Card 150×228.
   - Cost coin 34 px at the top left.
   - HIT box 64×40 at the top right, 26 px bold.
   - Art from y +44 to y +150.
   - Name 20 px bold white.
   - Two stats only: DAMAGE (label 11 px, number 28 px) and CRIT (label 11 px, number 28 px, white, green with ▲ when a combination raised it).
   - One footer line, 13 px, at most 22 characters, never an ellipsis.
   - SPEED, HEAD/BODY and CRIT DMG go in the hover card. Keep a 10 px HEAD or BODY tag in the art's bottom-left corner.
4. **The right edge gets one line, as in the mock.** At x 1890 right-aligned, y 236, 18 px italic: "HABIT  SLIP 60% · 15 seen · sees yours too", with the % in yellow. The rest (after his X he threw…, your picks so far) goes in a hover card on that line. Cut "He has N stamina" and "His guard 6 of 6, stamina N". Keep x 1600-1900, y 280-470 free for the combo counter.
5. **The big line after the exchange to the mock's form.**
   - At x 1290, y 845: headline 28 px heavy italic, the single biggest fact ("A CLEAN BODY JAB LANDED", "HE MISSED A HEAVY PUNCH", "HE KEEPS IT").
   - At y 880: numbers line 20 px italic ("You -0 · He -2 body · stamina 22").
   - Cut the icon, "You lead next" and the "NOW / nobody hurt or tired" pair; when somebody is hurt or tired, that becomes the numbers line.
   - Damage chip on the hit man's badge, at the mock's place (x 455-510 or x 1408-1465, y 113-143), held until the next exchange starts.
6. **The result in look C.**
   - Remove the outlined box.
   - Full-width black slab at y 300-470, skew -6°: winner 120 px heavy italic in the winner's colour ("IRON WINS" → under the S448 rule, "RED CORNER WINS", or the name in the header slab only).
   - Under it, a 3-row strip 28 px: "JUDGES 27-29 · 28-29 · 27-30", "DAMAGE 110 v 110 · DOWN 0 v 1".
   - Then the Why, 3 lines of 20 px: YOUR PLAN / AGAINST YOU / NEXT.
   - Two slabs at y 900: yellow **THE WHY** (opens the full Why) and black **NEW BOUT**.
   - Hide the lead banner.
7. **No drawing on the men.** Delete the purple dashed ring in the react state. Mark a read feint with the FEINT! slab at the doer's edge only.
8. **THROW slab text must fit.** 410×76; main word 44 px; the second line is a 16 px caps line under the main word, not beside it: "TAKE A BREATH" / "+4 STAMINA · HE LEADS NEXT". Shrink to fit down to 34 px. Never cut off.
9. **Chips:** at most 3 per side, by priority (HURT > DOWN > TIRED > HOLDS > FEINT), all caps ("DOWN 1 OF 3"). The rest go in the badge's hover card.
10. **Holo.** I can't judge the shimmer from stills. Check that the MOTION_C behaviour is in: a slow sheen across picked cards and the hit part of a meter turning white then draining in 500 ms. If it isn't built, build it, because "no holo" was one of the owner's complaints.

## To reach 10/10: READABILITY and HIERARCHY (most important first)

1. **One loud voice at a time.** Queue the big words: CRIT!, FEINT!, the HIT counter and the lead slab play one after another, each for its MOTION_C time, never two on screen. While a big word is up, the right info line and the second narration line dim to 40%.
2. **The banner is driven by the bout state, nothing else:**
   - YOUR LEAD (blue) only while you are choosing.
   - HE LEADS (red) only while you are answering.
   - <DOER> THROWS during the exchange.
   - Hidden at the result.
   - The narration line must describe the same exchange the tiles show.
3. **Minimum text sizes at 1080:** 14 px for any text (12 px after scaling at 945); 16 px for hints; 20 px for card names; 26 px for card numbers. No ellipsis anywhere. If a line doesn't fit, it goes in the hover card.
4. **Separate the order mark from the cost coin.** Cost stays a yellow circle at the top left. The click order becomes a blue tab on the card's top edge, centred, 44×24: "1ST", "2ND", "3RD". The picked card rises 14 px with a 3 px gold edge. The combination slot shows the same tab.
5. **One instruction line over the hand,** at x 466, y 808, 16 px, white 80%: "PICK UP TO 4 · CLICK ORDER IS THROW ORDER". Cut "numbers from Mid": the yellow tab already says it. The combination hint "he sees your first punch" becomes 16 px white "THEY SEE YOUR FIRST PUNCH" beside COMBINATION.
6. **Combination slot mini cards:** a 98×132 slot holds the art plus the name at 15 px and "90% · 2 DMG" at 14 px. The crit line goes in the hover card.
7. **Answer cards:** replace the stacked chips on the art (Block high / Block low; Hook 76%, Check Hook 76%, Cross 70%, Body Cross 70% on Trade) with:
   - for Block, two half-width buttons at the card's foot (y +196 to +224);
   - for Trade, one line "best vs HOOK 76%", with the list on hover.
8. **The result's hierarchy:** who won (120 px), how (28 px, one line), why (three 20 px lines), what next (two buttons). See MATCH 6.
9. **Owner's text rules.** Names only in headers: HE LEADS / THEY THROW / HIS HABIT, or a neutral "THE OPPONENT…" if the SANDBOX rule wins; the narration line too. Replace a fixed "he/his" with "they/their" or "the opponent", per S412. Ask the owner once whether the fight HUD is exempt, because his approved mock broke both rules. Until he answers, build to the rules.
10. **Fewer clicks after each exchange.** After an exchange, clicking any card in the hand (it is already shown greyed under the tiles) both continues and picks. The YOUR LEAD button stays for readers.

---

`tenten.html` draws the frame that matters most: **the lead, with cards being picked**, where the player spends most of the bout. It keeps the built page's top bar and ring (they match), covers the developer bar, cuts the right-edge block to its one-line form, and redraws the bottom third:
- mock-style card faces with two numbers and one footer;
- a separate order tab;
- legible hints;
- a THROW slab that fits its text;
- a slow holo sheen on the picked cards.
