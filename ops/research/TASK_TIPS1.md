# TIPS1 - the fight screen's tooltips (designed, out of the way, numbers first) + a card already played reads as used (S596, the owner playing the .exe)

Kind: build (Godot fight screen hover help). Model: claude-opus-5-5. Discipline: boxing (fight4 in the .exe).
START RIGHT AFTER WOMENART1 IS COLLECTED (it edits scripts/ui/fight4/ now), BEFORE HOLOHUD1 and CARDFRAME1.
Read first: ops/research/WORKER_S566.md, this brief, ops/research/GDSCRIPT_TRAPS.md, scripts/ui/fight4/Fight4Kit.gd
(button / chip / card tooltips), Fight4Hand.gd, Fight4Hud.gd, Fight4Panels.gd (every tooltip_text), and the owner's still:
ops/research/tips1/owner_tooltip_s596.png (the Cross card's hover).

## Why (the owner, playing the 20:02 .exe, 3 Dec)
"your tooltips are crap they hinder things and visually shit". His picture: Godot's DEFAULT tooltip - a grey see-through box
at the mouse, plain lines ("Hit 80%", "+74 Cross", "+6 Speed", "Crit 32%", "+10 Cross", "+6 Timing", "-4 his Chin", "+10 at
full reach", "+10 behind the jab", "Damage 5, a crit 9", "Reaches Close, Mid"), sitting ON TOP of the neighbouring cards he is
choosing between. Three faults: it covers what he is deciding on, it is unstyled, it is a column of words with no shape.

## Do
1. ONE hover panel for the whole fight screen (a new scripts/ui/fight4/Fight4Tip.gd, our own node - not Godot's built-in
   tooltip): opaque dark panel (Kit.PAN / Kit.EDGE border, radius 10, soft shadow), at most ~300 px wide, font 15-17.
   Shows after ~0.3 s of hover, hides at once on exit; never flickers.
2. NEVER OVER WHAT HE IS CHOOSING: a card's panel opens ABOVE the hand, anchored to that card's top edge (not at the mouse,
   never over another card); a chip / bar / panel's opens beside its own panel; always clamped inside 1920x1080 and his
   1920x945 window. Nothing on or near the fighters in the ring (owner rule).
3. NUMBERS FIRST, SHAPED: a title ("Cross - from Mid"), then the totals as big label + value rows (HIT 80%, CRIT 32%,
   DAMAGE 5 / crit 9, REACH Close, Mid), each total's parts under it small and indented as label left / value right, plus in
   green, minus in red ("Cross +74", "Speed +6"; "his Chin -4"). The breakdown stays (he wants the odds explained), but it
   reads as a table. Every value a word and a number.
4. Every tooltip_text on the fight screen goes through it (cards, slots, answer buttons, chips, bars, panels, the beat
   rows); Kit.say (she / her) still applies. Delete no information, only reshape it.
5. Tests: tests/fight4_screen_test.gd - every hoverable node with help uses Fight4Tip (no tooltip_text left on the fight
   screen), a card's panel does not overlap any other card's rect, every panel stays inside 1920x1080 and 1920x945.
   fight4_career_test, fight4_she_test, fight4_rules_match_test stay 0.
6. Stills (hidden desktop through godot_slot; never while ArcheAgeChronicles runs): hover on a hand card (the Cross from
   his picture), on an answer button, on a side-panel chip. OPEN each; copy to ops/previews/s596_tips/; put them on the
   review board.

7. A CARD ALREADY IN THE COMBINATION (the owner, 3 Dec, picture ops/research/tips1/owner_jab_twice_s596.png: the Jab sits in
   slot 1 and the same Jab in the hand still looks fully playable, gold-edged): "make it easier for player to understand
   that he cannot select jab again". In the hand, a card in the combination is plainly USED: the art and numbers dimmed,
   a band across the art "IN SLOT 1" with the slot's number badge (the combination's colour), the gold "ready" edge gone,
   and its bottom line "in slot 1 - each punch once an exchange". Clicking it TAKES IT OUT of the combination (the slots
   close up), and its hover says so. The same for a move or Guard card. Test: fight4_screen_test - after a card is put in
   a slot, its hand card reports used=true, is not pickable again, and a click returns it (`USED shown=1 twice=0 undo=1`).
   Still: the hand with the Jab in slot 1 (his picture's moment), opened.

8. THE FEINT'S HELP (the owner sent its tooltip, 3 Dec, ops/research/tips1/owner_feint_tip_s596.png: one paragraph of
   sentences - "Your FIRST punch is shown to him and not thrown: it costs 1 instead of the punch. If he slips or rolls it,
   his slip and roll are -15% against your next punches. If he BLOCKS it, he may counter. Once a round."). In the new panel
   it is rows, not a paragraph: FAKES - your 1st punch (after FEINTANY1: the punch you mark) / COSTS - 1 stamina / IF HE
   SLIPS OR ROLLS - his slip and roll -15% v your next punches / IF HE BLOCKS - he may counter / LIMIT - once a round. Do the
   same for every card whose help is a paragraph (Guard, moves, answers).
9. FEINT SPENT MUST READ AT A GLANCE (the owner, 3 Dec, his picture of both corners' "FEINT READY" chips: "when someone is
   not feint rdy"). Today a used feint turns the chip to "FEINT SPENT" in a dark dull purple (Fight4Hud.gd ~line 144) - too close
   to READY to see. Make it plain: grey chip, grey words "FEINT USED", and "back in round N" under or in it; READY keeps the
   bright purple. Same rule for any chip that has a used state. Test: fight4_screen_test - after a feint, that corner's chip
   reads USED and differs in colour from READY (`FEINTCHIP ready=1 used=1`).
10. TIRED IS NOT HURT - SAY WHAT EACH STATE LETS HIM DO (the owner, 3 Dec, Iron at stamina 1 of 22, head 111/124: "my opponent
   is exhausted , how i safely finish him"). He read TIRED as finishable. Hovers, as rows: TIRED chip -> HIS PUNCHES -15% hit /
   EVERY ANSWER costs 1 (he has N) / CAN THROW only punches costing N or less / BACK +1 an exchange, +4 if he rests a lead.
   HEAD bar -> HURT AT <half> (now N) / THEN a crit with a Cross or heavier can knock him down / KO at 0. When the opponent can
   only afford light punches, his chip hover says "cannot knock you down this exchange" (knockdowns need a medium or heavy crit).
   STAMINA chip (owner: "how to damage his stamina?") -> HE PAYS every answer (block / slip / step back 1, a trade the punch's
   cost, clinch 2) / HE PAYS +1 to press / BODY HURT (half) = no stamina back / RESTS +4 if he leads with no punch / YOUR BLOCKED
   PUNCH costs you 1. Numbers from TUNE (tired, tiredHit, stBack, breathe, hurt, kdLight, pressCost, clinchCost, blockTax), never typed in. Test: the TIRED and HEAD hovers carry
   those rows (`STATEHELP tired=1 head=1`).
11. THE COMBINATION'S LIMITS ON THE SLOTS (the owner, 3 Dec: "can i throw 4 punches?" - the four empty slots look alike and the
   limit is only in the small line above the hand). With comboMax punches in (the feint counts), the empty slots read
   "move or Guard" and every punch card in the hand goes grey with the reason "3 punches already - the feint counts"; the
   slot strip says "PUNCHES 2 of 3" as it fills. Numbers from TUNE (comboMax, moves, seqMax). Test: `LIMITS punches_full=1
   grey=N reason=1`.

## Feedback loops
None (help text only).

## Not allowed
No rules edit. No export (the main session exports). No questions. No pop-up that needs a click to close.

## Contract
- OWNS: scripts/ui/fight4/Fight4Tip.gd (new), the tooltip lines in Fight4Kit.gd / Fight4Hand.gd / Fight4Hud.gd /
  Fight4Panels.gd / Fight4Bottom.gd, tests/fight4_screen_test.gd, ops/previews/s596_tips/, docs/TIPS1_RESULT.md
- RED_TEST: fight4_screen_test -> `TIPS builtin=0 overlap=0 outside=0` and `USED shown=1 twice=0 undo=1` and `FEINTCHIP ready=1 used=1` and `STATEHELP tired=1 head=1` and `LIMITS punches_full=1` (red today)
- REGRESSION: fight4_screen_test failures=0 RUNS missing=0; fight4_career / she / rules_match 0

## Prior research
Owner S545: "A simple You pay : 123456$ is enough, if more things are needed use the fucking tooltip" (the tooltip is where
detail lives - so it must be good); S586 "i want to see critical damage ,crit chance" (the odds stay).

## What would a human do?
What a card game does on hover: a styled panel beside the card with the big numbers on top and the small print under,
never covering the other cards.

## Prefab check
Godot's own Control / PanelContainer; nothing to buy.

## End
docs/TIPS1_RESULT.md (files + line counts, pass lines, stills). Last line `TIPS1 DONE`. Commit by pathspec, push, stop.

## METHOD (HUDFX_SCOPE_S596, set after this brief was written)
The fight screen's LOOK is being redesigned (HUDFX1 is making three looks; the owner picks; HUDFX2 rebuilds the HUD in it).
So build what each tooltip / chip / slot SAYS and DOES (items 1-11, their check lines) with ONE small hover panel class whose
colours, font sizes and corner radius come from Fight4Kit tokens only (no new one-off styles), so HUDFX2 can restyle it in
one place. No new effect, no new panel art, nothing added over the ring. Video critic notes in
ops/research/VIDEOCRITIC_FIGHT4_S596.md (11: names twice, BODY numbers white on yellow, roll math as debug text) are
HUDFX2's, except the roll math: on the beat row keep the chance word + number and move "rolled X, needed Y" into the hover.
