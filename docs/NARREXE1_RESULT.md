# NARREXE1 - the narrator in the .exe (S597)

Owner: "put the narrator in the exe too". Worker NARREXE1, brief ops/research/TASK_NARREXE1.md.

## Part A - the words (done earlier this session, on main: c1da372c0, f33a8fac4, 5eb75d000)
- scripts/rules/fight4/F4NarrateWords.gd, F4Narrate.gd, F4NarrateWhy.gd, F4NarrateRound.gd: a 1:1 GDScript port of
  proto/twohands/narrate4.js (the web booth's words), no guessing added.
- tests/fight4_narrate_test.gd against tests/fixtures/fight4/narrate.json (proto/twohands/tools/narrate4_dump.mjs):
  `FIGHT4_NARRATE failures=0 bouts=50 outputs=7070`. Two mutants went red (31 and 9 failures).
- Re-synced after NARRATE6 (0 differences), and again in part B after KICKFIGHT1 changed narrate4.js (the kick words:
  CHECKED, JAMMED, "lands - his leg"; ported by hand into F4NarrateWords.res_word and F4NarrateWhy.headline). The re-dump is
  the same file (boxing bouts never give a kick result), so the kick words are ported but not yet covered by the fixture -
  when the kickboxing deck reaches the .exe, add one kickboxing bout to narrate4_dump.mjs.
- TWO HOMES OF ONE THING: a narrator change goes to narrate4.js AND F4Narrate*.gd, then `node proto/twohands/tools/narrate4_dump.mjs`
  and the match test.

METHOD (S597, NARRATE6 2nd red round: "the narrator's why comes from the rules, not from the log"): this work adds no
guessing layer. Part A is a copy; part B is display only. NARRATE7 (audit first) is untouched.

## Part B - the booth on the .exe fight screen
scripts/ui/fight4/Fight4Booth.gd (new, 467 lines), owned by Fight4Panels:
- The web's look A (his pick, Q-S294-373): three slabs on the acting man's edge - the gold PLAY-BY-PLAY (exchange number,
  LAST, the headline), the chain (every punch and answer one a line with its man's chip, the damage total) and the navy
  WHY (cause, grey sub, NEXT with the lead rule, the status tag). At the bell: BELL + the score, ROUND STORY.
- A side change slides the booth in over 150 ms from its own edge; the edge colour says who acts (blue left, red right; gold
  at the bell; the WHY slab keeps its cyan edge).
- Sizes at 1080 (NARRATE6): headline 40, chain/WHY 30, sub/LAST 24, nothing under 22. A long exchange steps down through
  five tiers (narrate_css.js t1..t4 + a floor tier); still too tall at the last tier, the chain keeps its newest lines
  ("..." says some went), then the sub goes. Clipped to its box as a last guard.
- Place: top 268 (under the plates and his picks line), x 32-612 or 1308-1888, 580 wide; ends 24 px above the tray under
  its side (y 752 left, 776 right). Never inside x 640-1280 (the men, S562). Slabs 92-94% opaque.
- LAST shows while an exchange begins and clears at its first punch.
- One headline per event beside HUDC4: while HUD's CRIT! slab shows on the booth's side, the booth steps back to 12%
  (the punch is said once at a time). The replay words (Hud.replay) of a man whose edge the booth holds go to the other
  edge, stacked under the other man's if both are there.
- It replaces the one-line ringside narrator: Fight4Panels hides "Ringside" (its words are still made, the HUDC4 test reads
  them).
- Watched bouts (Fight4Watch.on): spectator words - both men by name, nobody is "you", no advice line. This is an .exe-only
  switch in F4NarrateWords.me(); with it off the words are the web's (the match test runs with it off).
- The voice lines (assets/audio/voice/narr, 106 files, ours) play on the Voice bus (Master if missing), one at a time;
  a big line cuts in; at most three wait. In headless tests the line is recorded and not loaded (Dummy audio).
- Hooks: Fight4Panels (build/reset/begin at an exchange's start, after() per line), Fight4Screen.gd one line after each
  picture (499 lines), Fight4Hud.replay (the side swap, 495 lines). No card file, no rules change, narrate4.js untouched.

## Tests (run in this worktree, through godot_slot, Dummy audio)
- fight4_screen_test: `FIGHT4_SCREEN failures=0 exchanges=16 rounds=2`; new check tests/fight4_booth_check.gd:
  `NARREXE1 booth_seen=84 with_why=84 bad=0 over_men=0 low=0 small=0 replay_on_booth=0` (it measures the real layout and
  the booth's own estimate). HUDC2 replay check now reads "his side unless the booth holds it": `replay_bad=0`.
  HUDC3/HUDC4 unchanged (narr_bad=0). SOUND_OFF and the women's set play the same bout (177 lines).
- fight4_watch_test: `FIGHT4_WATCH ok beats=179 same_result=true`.
- fight4_narrate_test: `FIGHT4_NARRATE failures=0 bouts=50 outputs=7070`.
- Fault found and fixed on the way: wrapping Labels with no width reported one word a line (the gold slab measured 851 px
  in the real layout); every text line now has the slab's inner width.
- One run showed the on-bout ending at 63 lines (11 exchanges) v 177; the booth-off control and the next three booth-on
  runs all gave 177 = 177 - a wall-clock cap while the PC was RED (E: 6.8 GB free), not the booth.

## Stills (hidden desktop, tools/narrexe1_still.gd, seeds as fight4_still.gd)
docs/narrexe1/: narrexe1_crit_1080/945 (a counter crit: chain Slip -> slipped -> Left Hook CRIT, WHY "You made Iron miss,
then countered"), narrexe1_block_1080/945 (Iron's five-punch lead, the uppercut crit and three blocked, the chain trimmed
with "..."), narrexe1_bell_1080/945 (BELL "Round 1: IRON 10-9" + the round story over the corner). narrexe1_stills.mp4 =
the six at 3 s each, for the critic.
Not seen in a still: the 150 ms slide and the CRIT! dim (they last under a second); the voice (no sound on the hidden desktop).

## For the main session
1. ONE fresh critic (bar 7 on all four, no fun score):
```
python tools/video_critic_frames.py docs/narrexe1/narrexe1_stills.mp4 --brief ops/previews/s597_narrate3/critic_brief_a.md --fps 1 --model claude-opus-5-5 --out docs/narrexe1/narrexe1_stills.critic.md
```
2. Export the .exe (sh tools/export.sh) - the booth is in the fight screen now.

NARREXE1 DONE
