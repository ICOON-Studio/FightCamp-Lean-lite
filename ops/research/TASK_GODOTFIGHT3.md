# GODOTFIGHT3 - the fight screen in the .exe, third pass: it SOUNDS like a fight, and the two panels he reads (S596)

Kind: build (the fight screen's sound + two panels + its test + stills). Model: claude-opus-5-5.
Discipline: boxing (Puncher's Chance, the fight4 rules).
Read first: ops/research/WORKER_S566.md (commits, watchdog, no questions), this brief, ops/research/GDSCRIPT_TRAPS.md,
docs/GODOTFIGHT2_RESULT.md (what is built, "What the page still has that the screen does not").

## Why
GODOTFIGHT1B + 2 put the fight in the game (TITLE > NEW FIGHT): the page's rules and bot, his HUD, the men moving, effects
behind the men, the knockdown count, the corner picture. It is SILENT, and two things the page shows are missing: the
RINGSIDE line (what just happened, in a commentator's few words, with LAST on the previous exchange) and the HABITS panel
(what he threw after each of your moves, his stamina, your own picks "he sees them too") - the panel that makes the fight
about reading him (owner S585: "it is too much based on luck guessing"; the thinking is in reading his habits).

## Prior research
- Page reference: proto/twohands/fight4.html (#ringside, #habits, lines ~203-310 and 373) and fight4_hud.js `ringside()`,
  `picksPanel()` - port their content, not their HTML.
- Sound: scripts/audio/Sfx.gd (`Sfx.play(id, opts)`, `Sfx.loop`, `Sfx.stop`, `Sfx.duck`) and SoundBank.gd over
  assets/audio/sounds.json (93 events). EAR RULE: SoundBank serves only sounds the owner heard and kept - use only event ids
  that exist there; never add a sound file, never generate one. Useful ids: punch_jab_head, punch_power_head, punch_body,
  punch_big, punch_block, punch_blocked, punch_miss, punch_miss_whoosh, footwork_canvas, clinch_grapple, clinch_break,
  knockdown_fall, ref_count_one .. ref_count_ten, ref_box, bell_round_start, bell_round_end, crowd_arena_loop, crowd_roar,
  crowd_club_oooh, crowd_groan, crowd_swell, corner_stool, corner_towel, corner_water_spray, menu_click.
- The old 3D fight already sounded its punches: `grep -rn "Sfx.play" scripts/` - follow its powers / cooldowns.
- Owner rules: nothing written on or near the fighters' bodies (panels sit in the HUD's free space, never over the ring's
  men); every value a word and a number; no card cut by the bottom of 1080; fight moments as effects + icons, not sentences
  (the ringside line is the ONE place for words, short).

## What would a human do?
Hook the screen's beat playback: each beat's run already knows what landed / missed / was blocked - play the matching sound
at the frame the punch lands, the count's numbers with the ref's voice, the bells, a crowd bed that swells on a big moment.
Then two Labels-in-panels fed by the same data the page uses.

## Prefab check
Our own Sfx / SoundBank (no new addon); Godot Label / PanelContainer / RichTextLabel.

## Do
1. Sound: each beat's punch (by kind and result: head / body / big / blocked / missed), footwork on a step, the clinch and
   its break, the knockdown fall, the count (ref_count_N with the big number), the bells at round start / end, the crowd
   bed (loop) that swells on CRITICAL / knockdown / a knockout, the corner sounds between rounds, menu_click on the buttons.
   At beat_s 0 (tests) count what would play, do not wait. A `Sfx.played` count goes in the test.
2. RINGSIDE panel: the line of the exchange being played, LAST on the previous one, "waiting for the first exchange" before
   it - same words as `ringside()` in fight4_hud.js (port the function to a pure GDScript helper with a tiny test).
3. HABITS panel: his name, what he threw after each of your moves (top 3 with %), his guard and stamina (tired = "his hit %
   is down 15"), your own picks "he sees them too" - same content as `picksPanel()` + the two calls in fight4.html.
4. Place both panels in the HUD's free space (check Fight4Hud.gd's layout); BOUNDS clean at 1920x1080 AND his window
   1920x945 (his monitor's usable height).
5. tests/fight4_screen_test.gd still plays the whole bout (beat_s 0), failures=0, RUNS missing=0, and prints
   `SOUNDS played=<n> missing=0` (every id asked for exists in SoundBank) and `PANELS ringside=<lines> habits=<updates>`.
6. Export trap: the .exe packs only imported resources plus export_presets.cfg `include_filter` (assets/audio/*.json is in
   it already). Load every sound through SoundBank / `load("res://")`.
7. Stills: tools/fight4_still.gd - add (h) mid-bout with both panels full. Run ONLY on the hidden desktop through
   `python ops/Tools/godot_slot.py run --who GODOTFIGHT3 -- python tools/hidden_desktop.py run --timeout=240 --log=<file>
   <godot.exe> --path . --windowed --resolution 1920x1080 --audio-driver Dummy --script res://tools/fight4_still.gd --
   E:/FightCamp/tmp/fight4_stills4`. OPEN EVERY PNG and fix what is wrong; copy the final stills to ops/previews/s596_fight4c/.

## Running Godot (nothing may open on his monitors)
Every Godot run through `python ops/Tools/godot_slot.py run --who GODOTFIGHT3 -- <command>`; headless with
`--headless --audio-driver Dummy`; windowed only via tools/hidden_desktop.py. Never the `_console.exe`, never an image
viewer, never a sound player (no sound reaches his speakers from a test).

## Feedback loops
None between game systems: sound and panels read the fight, they never change it. Check: the rules match tests stay 0 and
the bout plays the same exchanges with sound on and off (same seed, same log length).

## Not allowed
- No edit to scripts/rules/fight4/, scripts/audio/ (use, do not change), assets/audio/, proto/twohands/*, any other screen,
  Main.gd. No export (the main session exports). No questions.

## Contract
- OWNS: scripts/ui/fight4/ (edits + new files), tests/fight4_screen_test.gd, tests/fight4_ringside_test.gd (new),
  tools/fight4_still.gd, ops/previews/s596_fight4c/, docs/GODOTFIGHT3_RESULT.md
- RED_TEST: tests/fight4_screen_test.gd -> SOUNDS played=<n> missing=0 (red today: no sound is played)
- REGRESSION: tests/fight4_rules_match_test.gd -> failures=0; tests/fight4_screen_test.gd -> failures=0, RUNS missing=0
- Files under 500 lines each.
- VISUAL: the stills in ops/previews/s596_fight4c/, opened by the worker, then by the main session

## End
docs/GODOTFIGHT3_RESULT.md: files with line counts, the pass lines, which sound plays on what, the stills' paths, what you
fixed after looking, what the page still has that the screen does not. Last line `GODOTFIGHT3 DONE`. Commit your paths by
pathspec, push, stop.
