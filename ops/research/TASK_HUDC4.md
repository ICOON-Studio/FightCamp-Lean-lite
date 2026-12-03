# HUDC4 - the .exe fight screen, look C round 4: one headline per event, nothing on the men (S597)

Kind: build (.exe fight screen layout + the lead effect in both homes). Model: claude-opus-5-5. Discipline: boxing (fight4).
START AFTER CARDFACE4 HAS COMMITTED (`git log -1 --grep=CARDFACE4`): one worker edits / films the .exe fight screen at a time.
Why: HUDC3's fresh critic round 3 (docs/hudc3/exe_critic3_review.md): MATCH 7, READ 6 (bar 8); his mark 06 (the lead arrows:
"can the arrows be replaced with like a punch thrown to the direction ? it looks cheap effects") still PARTLY - the glove floats
above the ropes like a sticker. His tiles note ("this is not clean at all need to show action reaction from both fighters")
PARTLY: tiles lack the defender's reaction pose and a line for each man.
Read first: ops/research/WORKER_S566.md, this brief, docs/hudc3/exe_critic3_review.md (THE LIST TO 10/10 = your spec),
docs/HUDC3_RESULT.md, the C mocks (ops/previews/s596_hudfx/mock/C_arcade_*.png), memory feedback_nothing_near_fighters_s562.

## Do (the critic's list; decisions by Claude, designer)
1. Delete the purple dashed boxes round the men and the dashed line between them (t_block / t_crit; find them in Fight4Fx.gd
   or the screen). Any guard / feint read they carried goes into the tile or the chip row.
2. One headline per event: keep the side slab (CRIT! / "1 HIT -26 HEAD") and the tile; the top banner keeps saying who leads
   next only; the header "-26" becomes the mock's small red chip (~60 x 34) at the hurt man's panel end; the narrator line
   says the reaction only, never the punch and number again.
3. After-exchange button: the action is the big word (28-32 px): "CONTINUE >" / "DEFEND >" / "PICK YOUR PUNCHES >"; the
   who-leads word small beside it.
4. The red hurt tint = a 120 px edge vignette, the ring centre clear; the heartbeat line only inside the hurt man's top panel
   (Fight4Fx.gd "hurt" look "pulse"), never across the ring.
5. Every tile has a line for each man, his colour word first ("YOU  NO ANSWER" / "IRON  HELD").
6. Tiles show the defender's reaction pose (block, slip, step back, rocked) and the mock's dim ring picture behind (50 %), not
   flat black.
7. MARK 06, BOTH HOMES: the floating glove goes. The lead = a short blur-smear in the leader's colour from his side toward the
   other man, LOW (below the knees, y 760-800 at 1080) behind the men, 0.4 s, then gone. No icon above the ropes, nothing on a
   man. The web page gets the same numbers in proto/twohands/fx.js (only the lead effect; say the numbers in the result).
8. Label the holo rings: tiny "HEAD" / "BODY" (10-11 px, grey).
9. RANGE PILLS STAY LONG - MID - CLOSE left to right (HIS ruling, 3 Dec: "close should be right side and long left side" -
   the critic's "mock order" loses to him). Only add "FROM MID" (the range) to the combination label.
10. Narrator line on one line (cap ~660 px; if longer, the reaction half only). The whole web narrator booth comes to the .exe
    after you (NARREXE1 Part B, his "put the narrator in the exe too"): keep the one-liner simple, leave room for a side booth.
11. The bottom band is one shape on every screen: the result panel from the first beat ("THE EXCHANGE SO FAR - ...").
12. Combination slots with the card picture: that is CARDFACE4's item e (the slot card is the hand card) - do not redo it; check
   it landed and say so.

## OWNED FILES
scripts/ui/fight4/* layout files and Fight4Fx.gd (not Fight4CardFace.gd / Fight4CardArt.gd), the fight screen's .tscn,
tests/fight4_screen_test.gd, proto/twohands/fx.js (the lead effect only), docs/HUDC4_RESULT.md, docs/hudc4/,
ops/previews/s597_hudc4/. No rules change. Godot only through `python ops/Tools/godot_slot.py run --who hudc4 -- <cmd>` (never
with timeout); stills on the hidden desktop (tools/fight4_still.gd); nothing opens on the monitors.
MAIN HOLDS SHARPMEN1's UNCOMMITTED 1024-px PICTURES (assets/fight4/men, proto/twohands/img) until it ships: work and test in
your own clean worktree off main, never commit those paths. Commit by pathspec (git commit -- <files>).

## Then
Stills 1920x1080 + his 945 window, side-by-side sheets with the C mocks (as HUDC3 made), fight4_screen_test green, and print
for the main session the exact command for ONE fresh critic with docs/hudc3/critic3_brief.md (round 4, review to
docs/hudc4/exe_critic4_review.md): bar 8 MATCH and READ, mark 06 ANSWERED. Tell the main session to export.

## Prior research
HUDC1-3 results and critic reviews, FX1 (effects not text, S593), NARRATE4 (the web glove lead).

## What would a human do?
A broadcast graphic says one thing per event in one place, and never paints on the athletes.

## Prefab check
Our own screen.

## Feedback loops
None: layout only; the rules never read it.

## Acceptance
Items 1-11 in (12 checked), mark 06 answered (nothing on or near a man, no icon over the ropes), range order kept as his,
MATCH 8 + READ 8 from a fresh critic, screen test green.
