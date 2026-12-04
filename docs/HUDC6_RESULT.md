# HUDC6 - the fight screen, round 6 (answers critic 5: MATCH 7, READ 6)

Brief: ops/research/TASK_HUDC6.md. Critic 5's review and its list to 10/10: docs/hudc5/exe_critic5_review.md.
Worktree E:/FightCamp/wt/hudc6, branch hudc6 (off main after NARRATE7, 112122705). The .exe was done first, then the web page
fight4.html to match. Web version 0.597.29 (changelog in proto/twohands/version.js).

## What changed (both homes unless said)
1. **The booth has ONE home** (critic item 1 and the brief's decision). It sits top right under IRON'S PICKS, x 1346-1906 from
   y 300, and never changes sides. The card always shows two lines: the headline on a gold chip strip, then "Why:" in at most
   two rows. NARRATE7's other lines (the big punch, every punch, the second why line, NEXT, the tag) open on hover under it.
   HISTORY opens on the H key or the HISTORY button, in the .exe too (new Fight4BoothHist.gd: every exchange, newest first, ESC
   closes). The booth hides while the CRIT! slab shows.
   .exe: Fight4Booth.gd was rewritten; its helpers moved to the new Fight4BoothKit.gd. Web: the new f4_hudc6.js CSS.
2. **One place for "what just happened"**: the CRIT! slab has its own fixed spot at the left edge (x 0, y 300). The ringside
   call stands on the side of the man who landed; his is on the right, under the booth (y 452).
3. **His ringside call keeps its words, and the NUMBER is the biggest thing in it**: "IRON HITS YOU WITH THE CROSS" at 34 px,
   then "FOR **7** TO THE HEAD" with the 7 at 104 px in gold. Fight4Call.num_row splits the line (tested in fight4_call_test);
   the drawing is in the new Fight4HudCall.gd, and fight4.html comboHit is the web twin.
4. **The narrator says LEADS, not ATTACKS**: F4Narrate.gd, narrate4.js and narrate_booth.js. The fixture
   tests/fixtures/fight4/narrate.json was re-dumped (50 bouts, 7229 outputs); only attack -> lead changed.
5. **The lead is a flat punch shape** (item 4, his mark 06): a solid 46 px bar in the leader's colour ending in a fist block,
   from behind his back shoulder toward the other man, with two short speed lines. It has hard edges and no glow. It slides in
   over 120 ms, holds 400 ms, then cuts off (Fight4FxLooks.punch_shape, fx.js 'chev'). The coloured outline round the leader
   is gone. A flat ellipse outline under his boots marks him (Fight4LeadRim.gd, f4_hudc6.js #leadell).
6. **One-row hand** (item 6): every card is the same size (150 x 226), in one row, with a small zone tag over each (HEAD red,
   BODY orange, LEGS green, CLINCH purple, GROUND blue). When there are too many cards they overlap like a held fan. The two-row
   compact face and the column headers are gone. Clicking a zone tag (or his figure, as before) still shows only that area's
   cards.
7. **Tile result words are big** (item 7): the result is 26 px (stepping down to 20 px, never trimmed) and who/what is 18 px.
   Long punch names shorten (Left -> L), never to "...".
8. **The defence strip shows only what the rules show** (item 8, a rules leak, fixed first): the .exe named every punch of his
   combination. It now names only the ones the rules have shown (`i < shown`); the rest read HIDDEN. The web already did this.
   The strip's small line is 20 px white.
9. **The verdict names the man** (item 9): "IRON MADE YOU MISS AND COUNTERED", "YOU BROKE IRON'S GUARD", "IRON HIT AIR"
   (Fight4Bottom.verdict, f4_hudc6.js verdict()).
10. **Top bars in their own columns** (item 10): STAMINA and GUARD each sit in their own column with the bar under it. The role
    line is 15 px.
11. **The warning band is off the ring** (item 11): one short 44 px hazard band above the ring, under the ribbon (x 600-1320,
    y 196-240). The referee's "!" card sits at its left end, and a point taken shows "-1" at its right end. The first try at the
    ring's foot covered the LONG / MID / CLOSE tabs, so it moved.
12. **The crit ticks are gone** (item 12): the crit look is a white flash only. No burst, star or sparks near the men; the CRIT!
    slab and the number carry it.
13. **No glow** (his 4 Dec): the top-bar figure is now a flat two-zone body, a head disc and a torso block in his colour. A
    hurt part turns red with a 3 px white edge, and a hit flashes it white. When hurt, the screen gets a hard 8 px red frame
    that beats; the red haze and the heartbeat line across the ring are gone. The web holo lost its blur filter too.
14. **Fault 7: the booth and the tiles read the same record.** When a react card (Cover up) replaces the first pick, the tile
    now shows Cover up too, instead of "SLIP - NO COVER" (Fight4Beats.gd, fight4_hud.js).

## Evidence
- fight4_screen_test (via godot_slot.py): **FIGHT4_SCREEN failures=0 exchanges=22 rounds=3**. Every sub-check reads 0 bad:
  - HUDC2 replay_bad=0
  - HUDC3 glyph_bad=0 big_bad=0
  - HUDC4 all 0
  - HUDC5 frames=4814, all bad counts 0, rim_on=4793 rim_bad=0
  - NARREXE1 booth_seen=84 with_why=84 bad=0 over_men=0 replay_on_booth=0
  - HOLO checks=15 bad=0, women 3/0
  - TIPS overlap=0 outside=0
  - busiest at {1080: 0, 945: 0}
- fight4_call_test: FIGHT4_CALL PASS fails=0 (num_row added).
- fight4_narrate_test: failures=0, 50 bouts, 7229 outputs.
- fight4_cardface_test: CARDFACE failures=0, CARDFACE4_SEAT 440/0, CARDFACE5_HAND hands=6 failures=0 (boxing, kickboxing and
  MMA; mode fan when every zone shows, full when one zone is lit).
- A parse gate over all 17 touched .gd files: bad=0.
- Web: fight4_check.mjs ok=156 bad=0; node --check on every touched .js file.
- Web stills at 1920x1080 and 1920x945 (headless Edge, worktree page served on 127.0.0.1:8798): BOUNDS max_out=0 at both sizes.
- .exe stills from tools/fight4_still.gd on the hidden desktop through godot_slot.py, all 30 frames.
- Pictures:
  - docs/hudc6/stills/ (exe_* and web_*)
  - sheets docs/hudc6/exe_a_lead / exe_b_after / exe_c_crit / exe_a945 (C mock | round 5 | round 6 | critic 5's 10/10)
  - docs/hudc6/exe_leadhe, web, web_history

## Decisions taken without asking (the safer option, noted)
- **Cards stay 150 px wide**, not the critic's 140, because fight4_cardface_test needs at least 150 px. Too many cards
  overlap like a fan instead.
- **The shader holo figure is kept but hidden** under an opaque flat body, because the holo tests read its part map, texture
  and hurt bands. Its glow ignores modulate, so the flat body draws its own dark backdrop.
- **IRON'S PICKS is clamped to 4 rows (100 px)** so the booth always fits under it at y 300. The rest of the picks are on
  hover, as before.
- **The booth's .exe node keeps `side = 1`** for the older tests, and side_now() returns -1 ("no side: one home").
- **fight4.html did not grow** (510 lines, the same as main). The new web code lives in f4_hudc6.js, loaded from an existing
  import line.
- **Files touched outside the brief's owned list**, each needed for an owned change:
  - narrate_booth.js (the leads word, the web booth)
  - narrate.json (the fixture re-dump)
  - fx.js (the web looks: punch shape, band, crit flash, hurt frame)
  - fight4_hud.js (holo blur, verdict, tile record)
  - f4_strip.js (holo blur)
  - Fight4Panels.gd (picks clamp)
  - Fight4Beats.gd (wording and fault 7)
  - Fight4FxLooks.gd, Fight4Holo.gd, Fight4LeadRim.gd, Fight4Bottom.gd, Fight4Answer.gd, Fight4HandLay.gd, Fight4Tiles.gd
    (the items above)
  - New files: Fight4BoothKit.gd, Fight4BoothHist.gd, Fight4HudCall.gd, f4_hudc6.js
- **Not touched**: assets/fight4/men, Fight4Show.gd, Fight4RingRuns.gd, Fight4Pics.gd.

## Known, for the critic and the next round
- Effect stills are frozen at a fixed time, so the lead's punch shape is caught mid-slide in some of them. In the red lead
  frame (exe_f_leadhe) the fist reaches past the blue man. The trail check (stage y 400-450, heading toward the other man)
  passes, but the length on screen may want a shorter LEAD_TO after the critic looks.
- proto/twohands/tools/fight4_page_ring.py stops at click 0 on main too ("no option on COMBINATION"). Its click picker is
  older than the current hand, and this round did not change it. The web stills were taken with a headless script of the
  same kind.
- The critic brief is written but has not been run: docs/hudc6/critic6_brief.md (it writes docs/hudc6/critic6_review.md).

HUDC6 DONE
