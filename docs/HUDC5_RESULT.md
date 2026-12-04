# HUDC5 - the fight screen, look C round 5: critic 4's list to 10/10, web and .exe (S597)

Brief: ops/research/TASK_HUDC5.md (items 1-11). Spec: docs/hudc4/exe_critic4_review.md. Worktree E:/FightCamp/wt/hudc5 off main.
Stills from the game's own window: ops/previews/s597_hudc5/exe/ (1080, with the lead clips clip_me/ and clip_he/) and exe945/
(his 945 window); web stills in ops/previews/s597_hudc5/web/ (local, git-ignored; also copied to the main checkout's
ops/previews). Sheets in git at half size: docs/hudc5/exe_compare_a, a945, b, c, lead, busy, crit_tiles, feint, walk (mock
left, .exe right), exe_corner, exe_leadhe, exe_crit, lead_clip_you, lead_clip_him, web_lead945 (.webp).

## The list, item by item
1. **One word for whose turn.** The ribbon says YOUR LEAD / IRON LEADS, and NEXT: YOUR LEAD / NEXT: IRON LEADS after an
   exchange (Fight4Fx.lead_word, Fight4Hud.replay). HIS LEAD and ATTACKS are gone from the ribbon, the THROW button's small words
   ("+4 stamina - IRON LEADS"), the ONLY MOVE button, and on the web page (fight4.html ribbon + fx.js). The still tool now shoots
   his lead in his lead (the defence hand under it) and redraws the HUD after every moment, so f_feint no longer inherits a red
   banner. Tested every frame of the bout: ribbon_bad=0, hand_bad=0.
2. **Card text / headers.** CARDFACE5's text is in (its file, not touched). The combination header is two lines: COMBINATION
   left + PUNCHES n of m right, FROM CLOSE on its own line. The corner cards' big word is "+N" (the corner word above says
   LEGS / BODY / HEAD), so "+0 STA..." is gone.
3. **Defence choices.** Two stacked rows, 30 px each, the card's width less 12, 4 px apart (Fight4CardArt.gd: the only place
   those buttons are drawn - a CardArt file, flagged to the main session). Tested: choice_bad=0.
4. **Mark 06, the lead is a punch thrown.** A 0.3 s hard-edged trail in the leader's colour at shoulder height (stage y 425),
   its head from x 960 -/+ 440 to 960 +/- 40 (from behind the leader through his lead glove toward the other man), a tail up to
   360 px, 20 px thick with a 6 px white core and two 3 px speed lines 17 px above and below; ease-out, gone in 0.1 s; drawn on
   the ring's fx layer, BEHIND both men. Then a rim: the leader's silhouette in his colour, 6 px toward his back, 90 %, under
   him (Fight4LeadRim.gd), while he leads; hidden on the corner / end / pick. The floor smear is gone. Web (fx.js 'chev'): the
   same numbers (#arena .fx-gl at top 425, fxThrust -440 -> 40 px over 0.3 s, fxSmOut 0.1 s, tail 360 / 20 px, core 6 px, lines
   3 px at +/-17), rim = #ring[data-lead] drop-shadow 6 px 0 0 at 90 % (no blur radius). Note: at y 425 the trail runs along the
   blue rope's height; most of it passes behind the men, so it reads as a short sharp streak between them (clip sheets).
5. **Live exchange.** While an exchange plays the strip says THE EXCHANGE - ROUND 1, EXCHANGE 2 (live=138 live_bad=0). The
   corner page: the ribbon says CORNER - ROUND 2 NEXT in gold and the lead banner and rim hide. The narrator line is NARREXE1's
   booth now (Fight4Booth.gd, not touched): its "IRON attacks" / "YOU attack" line is theirs to change (flagged).
6. **Plate type.** Chips and IRON'S PICKS in the plates' bold italic 22 px (arcade face), the % in yellow.
7. **Air.** Cards 8 px apart (HandLay GAP and Bottom.lay_cards), the hand starts 24 px after the combination column (HAND_R x
   488) and ends 24 px from the right edge (HAND_R end 1896). Cards keep their full size; a short hand does not stretch to the
   edge.
8. **One picture per tile.** A landed / short punch shows its contact frame; Fight4Beats.unique_pics steps a frame already used
   to an earlier one, so no two tiles of a row share a frame (pics_dup=0 over 3,507 rows).
9. **Corner page.** One line a man ("You landed: Body Jab x3 (crit), Check Hook (crit), Left Hook (crit)"), 16 px (14 at
   least), "+N more" when it would not fit, the whole list on hover; no lone wrapped numbers (corner_bad=0).
9b. **No glow.** Removed, .exe: the crit's radial burst (now 6 white strike lines over a dark under-stroke, fanned away from the
   thrower, 0.08 s in, 0.2 s out) - the knockdown dust's soft radial puffs (now hard-edged grey ellipses) - the comet tail's soft
   edges - the lead smear's soft floor glow (replaced, item 4) - the heartbeat's 9 px glow line. The screen-edge tint (a linear
   band at the edges, Fight4FxLooks line 80) stays: it is a tint, not a halo. Web, fx.js: the title's 30 / 70 px glow, the slam
   and slide blurs, the hurt man's red drop-shadow glow, the lock brackets' glow, the bar glow, the shard glow, the heartbeat
   line glow, the 40 px text glow, the spark glow, the dust blur, the referee card glow, the ghost word blur, the card go / pulse
   glows (now a hard 4 px ring). fight4.html: the hurt title glow, the plate edge glow, the damage chip glow, the combination
   slot's inner glow, the gold buttons' 30 px glow, GO ON's 50 px glow and its glow pulse (now a ring that grows), the picked
   card's inner glow. A hit is crisp strike lines plus the shake.
10. **Bounds.** .exe: 0 elements outside the window at 1920x1080 and 1920x945 (tools/fight4_still.gd now prints a BOUNDS line
   per element, clip-aware; bounds_bad=0 both); the last offender was the replay slab's dark back, 14 px past x 0 (now starts
   at x 0). The screen test's own BOUNDS (pick, end, 945) pass. Web: tools hudc5_play.py at 945 and 1080, nothing below the
   stage (THROW 60 px high, the corner text 20 px / max 226 px). The web run's only failures were card pictures refused by the
   local python server under load (connection refused), not layout.
11. **The cut.** The next punch of a combination now starts on the wind-up frame (1 .. contact - 1) nearest the picture on
   screen (Fight4RingPlay.match_in, both men compared). tools/exchflow_trace.gd + exchflow_jumps.py: cut_max 48 px men (was 59)
   and 46 px women (was 57); red_body_hook_missed_r1 -> its next punch is now 36 px. In-run jumps unchanged (getup 90 / 93 is
   inside one run).

Also: the STEP buttons' small words sat 4 px under their 40 px button - now inside.

## Evidence
- tests/fight4_screen_test.gd: FIGHT4_SCREEN failures=0 exchanges=22 rounds=3; RUNS missing=0 (men and women); HUDC2 next_bad=0;
  HUDC3 pics=195/195; HUDC4 all 0; HUDC5 frames=4673 ribbon_bad=0 hand_bad=0 choice_bad=0 live=138 live_bad=0 corner=6
  corner_bad=0 pics_dup=0 rows=3507 rim_bad=0 rim_on=4652. New: tests/fight4_hudc5_check.gd (read every frame of the bout).
- Stills: bounds_bad=0 at 1080 and 945. Lead clips opened frame by frame (docs/hudc5/lead_clip_*.webp).
- node --check fx.js, version.js: OK. version.js v0.597.27.

## Decisions taken without asking (worker rule)
- Item 3 needed Fight4CardArt.gd (the defence buttons live only there); a 6-line change in its subs block, nothing else.
- The worktree's .godot lacked the 330 OVERHAND1 pair-picture imports (main's too). A full --import re-imported every picture
  (SHARPMEN1's 1024 px pictures) and took E: to 10.6 GB free, so I stopped it and imported just the 330 missing files in a
  scratch project with the same paths (E:/FightCamp/wt_tmp/HUDC5/imp, 30 s), then copied the .ctex in. The main session can do
  the same for main's cache (list: python script in this result's notes, E:/FightCamp/wt_tmp/HUDC5/missing.txt).
- Tiles.pair_texture returns null for a missing picture instead of crashing.

## For the main session
- NARREXE1's booth still says "IRON attacks" / "YOU attack" and "Next: Iron attacks" (Fight4Booth.gd, F4NarrateWhy) - item 1's
  word is LEADS; not touched.
- Card body words (e.g. "guard 3 - his") are CardFace's.
- Export the .exe (not done: his call). Public test site not pushed.
- One fresh critic: claude -p --model claude-opus-5-5 "Read docs/hudc5/critic5_brief.md and do exactly what it says."

HUDC5 DONE
