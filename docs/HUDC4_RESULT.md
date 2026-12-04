# HUDC4 - the .exe fight screen, look C round 4: one headline per event, nothing on the men (S597)

Brief: ops/research/TASK_HUDC4.md. Spec: critic 3's list to 10/10 (docs/hudc3/exe_critic3_review.md: MATCH 7, READ 6).
Started after CARDFACE4 (2b49ed854) and NARRATE6 (81f524caf), in a clean worktree off origin/main (E:/FightCamp/wt/hudc4).
Stills from the game's own window: ops/previews/s597_hudc4/exe/ (local, 30 shots incl. his 945 window). Sheets with the C mock on
the left, in git at half size: docs/hudc4/exe_compare_a, a945, b, c, lead, walk, crit_tiles, busy, feint (.webp).

## The list, item by item
1. **Purple dashed boxes gone.** They were the feint's "ghost fist" look (Fight4FxLooks._look_ghost: three dashed fists sliding
   over the men, and their dashes made the "line between the men"). The feint now draws nothing on the ring - only its edge
   tint. The read lives where the critic asked: the tile (purple strip, "FEINT" / "NO BITE") and the FEINT READY / USED chip.
2. **One headline per event.** The lead ribbon only ever says who leads (Fight4Fx: only leadme / leadhe change its word - no
   "IRON'S CRIT", "CRITICAL", "HE MISSED", "FEINT!" on it any more). The plate's "-26" is the mock's small red chip, 64 x 34 at the
   plate's inner end (Fight4Hud TOOK_W). The narrator says the REACTION only (Fight4Ringside.react, new, pure): "Silk is
   rocked!", "Iron slips it and takes over.", "Silk takes it clean.", "Silk does not bite on the feint." - never the punch's
   name, never a number; the mid-exchange crit line is "You are rocked!" / "Iron is rocked!". Ringside.line is kept (its 9-case
   test still green). The result line beside the tiles came down 42 -> 32 px so the side slab (CRIT! / "1 HIT -26 HEAD") is the
   headline.
3. **After-exchange button: the action is the big word**: PICK YOUR PUNCHES > (YOUR LEAD small), DEFEND > (IRON LEADS small),
   NEXT ROUND > (TO THE CORNER), THE RESULT >, NEXT EXCHANGE > when watched. Big word ~60 px (Kit.big_button sizes it to the
   button; never under 28).
4. **Red hurt tint = a 120 px edge band** (Fight4FxLooks._edges, EDGE 120 stage px, along the ring's four edges, the centre
   clear); every moment's tint uses the same band now (no radial wash over the ring). **The heartbeat runs only along the hurt
   man's own plate** (Fight4Fx._heartbeat: on the plate's colour stripe, from the words to the plate's end), never across the ring.
5. **A line for each man on every tile**: when the other man did nothing, "YOU  NO ANSWER" (under a punch or feint), "YOU  OUT OF
   REACH" (under a punch that fell short), "YOU  STAYS PUT" (under a step or clinch) - Fight4Tiles.no_answer. Test: 207 of 207.
6. **The defender's reaction in the tile picture**: the frame 2 past the contact of the pair run (Fight4Beats.REACT_AFTER) - the
   head snapped back on a landed punch, the lean of a slip, the gloves taking a block (contact sheets of red_rear_hook_landed /
   _blocked, red_jab_missed: frame 8 of 11 shows it, the contact frame 6 did not). **The ring picture behind the pair**, its
   middle band (ropes, crowd, lights) at 50 % brightness, not flat black.
7. **MARK 06, BOTH HOMES - the floating glove is gone.** The lead is a low smear in the leader's colour: from his side toward the
   other man along the canvas below the knees, behind the men, 0.4 s, gone in 0.12 s. Numbers (same in both homes):
   stage y 780 (band 760-800), the head from x 960 -/+ 430 to 960 +/- 380, a tail up to 420 px, 26 px thick, a 64 px glow at
   35 %, a white core; ease-out. .exe: Fight4FxLooks SMEAR_* (_look_thrust). Web: proto/twohands/fx.js look 'chev' (.fx-smw /
   .fx-sm, #arena .fx-gl top 780px), v0.597.13 in version.js. No icon above the ropes, nothing on a man.
8. **HEAD / BODY tags** on the holo rings: 11 px grey (Kit.DIM), HEAD over the top ring, BODY under the bottom ring (the two
   rings touch - over it the word sat on the head ring's "/ 122").
9. **Range pills stay LONG - MID - CLOSE** (his ruling 3 Dec). The combination label says where from: "COMBINATION - FROM MID".
10. **Narrator on one line**: never wraps; cap 660 px from the screen's left; a longer line keeps its first sentence (the
    reaction), then steps down to 18 px. Room is left for the side booth (NARREXE1 part B).
11. **The bottom band is one shape on every screen**: while an exchange plays (and while he chooses) the result panel stands at
    its place - "THE EXCHANGE SO FAR" + "IRON 1 HIT  -26 HEAD" (or NOTHING CLEAN YET), read off the beats shown
    (Fight4Hud.so_far, kept current per beat), and a dark box where the button will be ("THE EXCHANGE PLAYS . . ." /
    "IRON IS CHOOSING . . .").
12. **Slot cards (CARDFACE4 item e)**: checked on fight4_m_window945 / l_panels_lead - the combination slots carry the card's own
    painting with its name now (landed). They still print "HIT 90% / DAMAGE 3" on the art; that is CARDFACE's face (Fight4CardArt,
    not mine) - for the main session to pass on if the critic marks it.

## Tests (all through godot_slot, headless)
- tests/fight4_screen_test.gd: FIGHT4_SCREEN failures=0 exchanges=16 rounds=2, with the new check tests/fight4_hudc4_check.gd:
  `HUDC4 tiles=207 both_lines=207 ring=207 chip_bad=0 button_bad=0 narr_bad=0 smear_bad=0` (its first run went red, 3 tiles with
  one line, so it can read worse); HUDC3 tiles=207 pics=207 glyph_bad=0 big_bad=0; HUDC2 replays=60 replay_bad=0 next_ok=81.
- tests/fight4_ringside_test.gd: FIGHT4_RINGSIDE failures=0 cases=9.
- Web: node --check proto/twohands/fx.js and version.js clean.
- Stills: tools/fight4_still.gd on the hidden desktop (leadme / leadhe now frozen at 0.25 s, the smear's middle).

## For the main session
- **Export the .exe** (`sh tools/export.sh`) so he can play round 4.
- **Critic round 4** (one fresh Opus critic, read-only), review to docs/hudc4/exe_critic4_review.md:
  `claude -p --model claude-opus-5-5 "Read docs/hudc4/critic4_brief.md and do exactly what it says."`
  (docs/hudc4/critic4_brief.md is critic3_brief.md pointed at round 4's stills and sheets, plus his range-order ruling.)
  Bar: MATCH 8, READ 8, mark 06 ANSWERED. If under 8, its list is the next round.
- NARREXE1 part B (the narrator side booth in the .exe) can start: the line is one line in RS_RECT (x 24-684, y 196-260).

## Files
scripts/ui/fight4: Fight4Fx (ribbon = leads only, the plate heartbeat), Fight4FxLooks (edge band, low smear, no ghost boxes),
Fight4Hud (the -N chip, so_far), Fight4Bottom (so-far panel, action button), Fight4Tiles (a line each, ring behind), Fight4Beats
(reaction frame), Fight4Panels (one-line reaction narrator), Fight4Ringside (react), Fight4Holo (HEAD / BODY tags), Fight4Hand
(FROM MID). tests/fight4_screen_test.gd + tests/fight4_hudc4_check.gd, tools/fight4_still.gd (lead peak 0.25 s),
proto/twohands/fx.js + version.js (the lead smear only), docs/HUDC4_RESULT.md, docs/hudc4/.

HUDC4 DONE
