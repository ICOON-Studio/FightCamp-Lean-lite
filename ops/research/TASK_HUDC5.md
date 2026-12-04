# HUDC5 - the .exe fight screen, look C round 5: READ from 6 to 8 (S597)

Kind: build (.exe fight screen + the web lead effect). Model: claude-opus-5-5. Discipline: boxing (fight4).
START AFTER CARDFACE5 HAS COMMITTED (which itself waits for NARREXE1 PART B) (`git log -1 --grep="NARREXE1.*[Bb]"` / its DONE line): one worker edits / films the
.exe fight screen at a time. Pull main first.
Why: HUDC4C (fresh critic, round 4, docs/hudc4/exe_critic4_review.md): MATCH 7 / READ 6 (bar 8). His marks 01 / 02 / 03, the men in
the ring, the step buttons, the exchange tiles and the range order are ANSWERED; mark 06 (the lead: "can the arrows be replaced
with like a punch thrown to the direction ? it looks cheap effects") is PARTLY - round 4's low floor smear reads as a reflection
or a skid mark, not as a punch thrown. Round 3 was MATCH 7 / READ 6 too, but on different items: round 4 closed round 3's list;
what is left is concrete and small (the critic: "items 1-3 alone would take READ to 7-8"). Not a method change.
Read first: ops/research/WORKER_S566.md, this brief, docs/hudc4/exe_critic4_review.md (THE LIST TO 10/10 = your spec, items
1-9), docs/HUDC4_RESULT.md, memory feedback_nothing_near_fighters_s562.

## Do (the critic's list; Claude's decisions where it gives a choice)
1. One word for whose turn it is: the banner says only "YOUR LEAD" / "IRON LEADS" ("NEXT: IRON LEADS" after an exchange); drop
   "HIS LEAD" / "NEXT: IRON ATTACKS". When he leads, the hand is the DEFENCE hand - fix the f_leadhe / f_feint state where the red
   banner sits over the attack hand.
2. (MOVED TO CARDFACE5: the card text.) Check it landed; the screen's own lines (corner cards' header, the combination header) one line at the card width (~18 characters: "next punch +10 crit"), the full
   sentence in our hover panel; the corner cards and the combination header ("FROM CLOSE" on its own line) the same.
3. Defence choice buttons: two stacked 30 px rows, full card width minus 12 px; never overlapping text.
4. MARK 06 - the lead as a PUNCH THROWN (his words): a 300 ms bright motion trail in the leader's colour from his lead glove
   toward the other man at shoulder height, drawn BEHIND both men (under both sprites), gone after; then a soft rim light in his
   colour on the leader's back edge while he leads. The floor smear goes. Nothing written on or near a man; no icon over the
   ropes. Same numbers in proto/twohands/fx.js for the web (the lead effect only; say them in the result).
5. Live states: while an exchange plays the strip header says "THE EXCHANGE - ROUND 1, EXCHANGE 2" (not LAST) and the narrator
   line follows the beat (or hides); on the corner page the lead banner hides and it says "CORNER - ROUND 2 NEXT".
6. Look C's type on the small lines: tags, the narrator line and "IRON'S PICKS" in the plates' bold italic, 22 px; his read with
   the % in yellow ("IRON'S HABIT SLIP 60%").
7. Air in the bottom band: cards 8 px apart, 24 px between the combination column and the first card, the last card 24 px from
   the right edge.
8. Tile pictures: one picture per tile outcome ("falls short" shows the gap, "no defence" the punch landing); never the same frame
   on two tiles.
9b. NO GLOW ON THE SCREEN (his 4 Dec "stop using this annoying glow remove it from everywhere and use better effect"): remove every soft bloom / radial glow on the fight screen (Fight4Fx.gd, fx.js); a hit = crisp strike lines + shake, never a blur; list each removed.
9. The corner page: one line a man ("You landed: Body Jab x2, Check Hook (crit)"), no lone wrapped numbers.
Leave NARREXE1's booth as it lands (its part B); if an item touches the booth, say it to the main session instead.

## Added by the main session (S597, from SHARPMEN2's report)
10. BOUNDS: ops/previews/s597_hudc1/hudc1_play.py reports card / HUD elements past the stage bottom at 1920x945 and 1920x1080 since
    CARDFACE5's hand (at the bout start #throw is ~4 px past the bottom; more later in the bout). 0 outside at both sizes, web AND
    the .exe (tools/jump_snapshot.gd BOUNDS on the hidden desktop). No card cut by the bottom edge.
11. THE CUT: a 59 px (men) / 57 px (women) jump between red_body_hook_missed_r1 and red_rear_hook_landed_r1 in today's bout path
    (over the 50 px bar; same on the 480 pictures, so not SHARPMEN's). Find which beat joins them and close it under 50 px.

## OWNED FILES
scripts/ui/fight4/* layout files and Fight4Fx.gd (not Fight4CardFace.gd / Fight4CardArt.gd, not NARREXE1's booth file), the fight
screen's .tscn, tests/fight4_screen_test.gd, proto/twohands/fx.js (the lead effect only), docs/HUDC5_RESULT.md, docs/hudc5/,
ops/previews/s597_hudc5/. No rules change. Godot only through `python ops/Tools/godot_slot.py run --who hudc5 -- <cmd>` (never
with timeout); stills on the hidden desktop (tools/fight4_still.gd); nothing opens on his monitors. Own clean worktree off main.
Commit by pathspec. If ArcheAge runs and RAM passes 85%, pause.

## Then
Stills 1920x1080 + his 945 window, the side-by-side sheets with the C mocks (as HUDC4 made), the lead effect as a short clip
(its frames opened by you: it must read as a punch thrown toward the other man), fight4_screen_test green; write
docs/hudc5/critic5_brief.md (round 5, the same bars, review to docs/hudc5/exe_critic5_review.md) and print for the main session
the command for ONE fresh critic. Tell the main session to export. DONE line.

## Prior research
HUDC1-4 results and critic reviews, FX1 (effects not text, S593), NARRATE4 (the web glove lead).

## What would a human do?
A UI artist takes the last review's nine notes, fixes them in order, and checks the one effect the owner described in his own
words against those words.

## Prefab check
Our own screen.

## Feedback loops
None: layout only; the rules never read it.

## Acceptance
Items 1-11 in, mark 06 answered (the lead reads as a punch thrown toward the other man, behind the men), screen test green, a fresh
critic MATCH 8 + READ 8.
