# HUDC3 - the .exe fight screen, look C round 3: the critic's list to 10 (S597)

Kind: build (.exe fight screen layout). Model: claude-opus-5-5. Discipline: boxing (fight4).
START AFTER CARDFACE3 HAS COMMITTED (`git log -1 --grep=CARDFACE3`): one worker edits / films the .exe fight screen at a time.
Why: HUDC2's fresh critic round 2 (docs/hudc2/exe_critic2_review.md): MATCH 7, READ 7 (bar 8); his marks 5 of 6 answered,
mark 06 (the lead arrows: "can the arrows be replaced with like a punch thrown to the direction ? it looks cheap effects") only
PARTLY - the streak ends in a starburst ON the other man's head, against his rule "nothing near the fighters" (S562).
Read first: ops/research/WORKER_S566.md, this brief, docs/hudc2/exe_critic2_review.md (THE LIST TO 10/10 - your spec),
docs/HUDC2_RESULT.md, the C mocks (ops/previews/s596_hudfx/mock/C_arcade_*.png), memory feedback_nothing_near_fighters_s562.

## FIRST: HIS NOTE ON THE EXCHANGE TILES (3 Dec evening, a still of "THE EXCHANGE - ROUND 1, EXCHANGE 2 OF 10")
"this is not clean at all need to show action reaction from both fighters". On his still: YOU-1 Left Hook BLOCKED and YOU-2 Check
Hook BLOCKED each show a one-man card painting with "I, Block high STOPS IT"; YOU-3 Step back / Mid and IRON-4 Walks through it /
Close are two separate one-man tiles; Iron's tile has NO picture and a gold-bordered tooltip ("Iron walks through it - Close")
stays open over it. Decided (Claude, designer):
a. ONE TILE = ONE BEAT WITH BOTH MEN: the picture is the pair at contact, cut from the same pair frames the ring plays for that
   beat (EXCHFLOW2 layers / the pair runs: the hook landing on Iron's high guard) - never a one-man card painting.
b. Two short lines under it, one per man in his colour: "YOU  Left Hook" / "IRON  Block high - STOPS IT" (or "LANDS -3 HEAD").
c. A move and its answer share a tile: "YOU step back -> IRON walks through to Close" with the pair after the step.
d. The "I," glyph is a broken icon (a missing font glyph): find it (Fight4Tiles / Fight4Beats) and draw the real icon or none.
e. Every tile has its picture; no tooltip stays open after the mouse leaves (hide on exit and on every redraw).
Owned: scripts/ui/fight4/Fight4Tiles.gd, Fight4Beats.gd (+ what feeds them the pair frame). Check on stills of 3 exchanges: a
blocked combination, a landed crit, a step + walk-through. The web strip gets the same in NARRATE4.

## Do (the critic's list, in its order; all ten)
1. The lead effect = a THROWN GLOVE behind the men: a painted glove in the leader's colour (~90 px), flying from the leader's
   side toward the other along the top-rope line ABOVE both heads, 3 speed lines, 0.4 s, behind the men and in front of nothing
   on them. No ring / burst on anyone. (The web page gets the same in NARRATE4; match its numbers, say them in the result.)
2. The crit moment clears the bottom like C (THIS EXCHANGE strip, the burst at the GLOVE behind the struck man's head); the
   narrator says the crit line, never "waiting for the first exchange" after one.
3. IRON'S PICKS off the red pad: one line on a dark plate under his bar; the rest on hover.
4. Every grey caption readable: #c8cdd8+ on a dark plate, 16 px min.
5-10. Gauges 14 px; holo rings room for three digits; the hand caption short + 12 px gap; boots off the HUD; the corner screen
   (no range tabs, a "+0" card greyed with the reason, the title fits); the result block 40 px after the last tile.
Card faces are CARDFACE3's: do not edit Fight4CardFace.gd / Fight4CardArt.gd.

## OWNED FILES
scripts/ui/fight4/* layout files (not Fight4CardFace.gd / Fight4CardArt.gd), the fight screen's .tscn, tests/fight4_screen_test.gd,
docs/HUDC3_RESULT.md, docs/hudc3/, ops/previews/s597_hudc3/. Not the web page (NARRATE4), not scripts/rules (no rules change).
Godot only through `python ops/Tools/godot_slot.py run --who hudc3 -- <cmd>` (never with timeout); stills on the hidden desktop
(tools/fight4_still.gd); nothing opens on the monitors. Commit by pathspec (git commit -- <files>).

## Then
Stills 1920x1080 + his 945 window, side-by-side sheets with the C mocks as HUDC2 made, tests/fight4_screen_test.gd green, and
ONE fresh critic with HUDC2's brief (docs/hudc2/critic2_brief.md, round 3, the review to docs/hudc3/exe_critic3_review.md):
bar 8 MATCH and READ and mark 06 ANSWERED. If your console cannot start a critic, print the exact command for the main
session. Tell the main session to export.

## Prior research
HUDC1 / HUDC2 results, the two critic reviews, FX1 (effects not text, S593).

## What would a human do?
A broadcast graphic says who has the initiative in the frame's top band and never paints on the athletes.

## Prefab check
Our own screen.

## Feedback loops
None: layout only; the rules never read it.

## Acceptance
All ten items in, mark 06 answered (no effect on or near a man), MATCH 8 + READ 8 from a fresh critic, screen test green.
