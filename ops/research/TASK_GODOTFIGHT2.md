# GODOTFIGHT2 - the fight screen in the .exe, second pass: the men MOVE, the moments have effects (S596)

Kind: build (the fight screen's pictures and effects + its test + stills). Model: claude-opus-5-5.
Discipline: boxing (Puncher's Chance, the fight4 rules).
Read first: ops/research/WORKER_S566.md (commits, watchdog, no questions), this brief, ops/research/GDSCRIPT_TRAPS.md,
docs/GODOTFIGHT1B_RESULT.md (what is built, the list "What the page has that the screen does not yet").

## Why
GODOTFIGHT1B put the fight into the game (TITLE > NEW FIGHT): the same rules and bot as the page, the HUD he picked. But
the men are ONE still picture a beat; on the page they play the runs. The owner judges by playing the .exe - a fight where
nobody moves reads as a spreadsheet (owner S544: "looks like spreadheet you need to use art"). This pass makes the game
screen play the fight as the page does.

## Prior research
- The page is the reference: proto/twohands/fight4.html + fight4_layers.js (read whole): how a beat picks its run (the pair
  picture `img/anim/<run>_<n>.webp`, or the two one-man layers `img/layers/...` with their masks, the *_ans_* answer runs,
  the trade double picture), slideM (the men slid to the range), the knockdown run and the get-up, the corner picture.
- Effects: proto/twohands/fx.js (+ fx_demo.html): every fight moment its own look (owner S593: "deckbuilding games have a
  tone of effects the do not use the text like that"; S595 FX2: "all effects look similar" - each moment distinct).
- The screen today: scripts/ui/fight4/Fight4Ring.gd (one frame a run, Fight4Pics.gd maps run -> frame) and
  Fight4Screen.gd's beat playback (0.4 s a beat).
- Owner rules: nothing written on or near the fighters' bodies (effects may flash over the ring, no text on the men);
  fight moments as effects + icons, not sentences; every value a word and a number; no card cut by the bottom of 1080.

## What would a human do?
Play each beat's run as a short flipbook (the frames the page uses, at the page's frame rate), keep the HUD as it is, and
put the page's effects on top with Godot tweens / particles.

## Prefab check
Godot's AnimatedSprite2D / SpriteFrames or a TextureRect flipped by a Timer; GPUParticles2D / CPUParticles2D and Tween for
effects. No new addon.

## Do
1. The men move: each beat plays its run as frames (pair picture or the two layers, as the page decides - port that choice
   from fight4_layers.js), the answer runs for blocks / slips / rolls, the trade, the knockdown fall + the count (a big
   number 1..N over the ring, not on the men) + the get-up or the knockout. Keep the 0.4 s a beat feel; a run may take its
   own length when it is the big moment (knockdown, knockout).
2. Art into assets/fight4/men/: the frames the screen uses (webp; the page's img/anim and img/layers, only the runs the
   fight4 rules can show - list them from the page's run table). The pack may grow by at most 160 MB; say the size.
   Load every picture with load("res://...") (the .exe packs only imported resources).
3. Effects: port fx.js's moments (CRITICAL, KNOCKDOWN, HE MISSED / made him miss, COUNTER, BLOCKED, GUARD BROKEN, HURT, the
   feint bit, the referee's warning) as distinct effects (a burst, a shake, a flash, an icon) over the ring and on the lead
   tab - each its own look. No sentences.
4. The corner between rounds shows the corner picture the page uses (if one exists in img/), behind the corner cards.
5. Keep the bot on its Thread and the screen never freezing; Space / Enter still CONTINUE.
6. tests/fight4_screen_test.gd still plays the whole bout (beat_s 0 = no waiting), failures=0, BOUNDS clean. Add a check
   that every beat of the bout found its run's frames (print RUNS missing=N; N must be 0).
7. Stills: tools/fight4_still.gd - add (e) a knockdown with the count, (f) an effect at its peak, (g) the corner. Run ONLY on
   the hidden desktop through `python ops/Tools/godot_slot.py run --who GODOTFIGHT2 -- python tools/hidden_desktop.py run
   --timeout=240 --log=<file> <godot.exe> --path . --windowed --resolution 1920x1080 --audio-driver Dummy --script
   res://tools/fight4_still.gd -- E:/FightCamp/tmp/fight4_stills3`. OPEN EVERY PNG and fix what is wrong; copy the final
   stills to ops/previews/s596_fight4b/.
8. One short film is welcome if the tools allow (a bout's first exchange as frames joined into a .mp4 or a GIF with ffmpeg,
   on the hidden desktop) - ops/previews/s596_fight4b/exchange.mp4.

## Running Godot (nothing may open on his monitors)
Every Godot run through `python ops/Tools/godot_slot.py run --who GODOTFIGHT2 -- <command>`; headless with
`--headless --audio-driver Dummy`; windowed only via tools/hidden_desktop.py. Never the `_console.exe`, never an image viewer.
After adding assets run `--headless --import` once.

## Not allowed
- No edit to scripts/rules/fight4/, proto/twohands/*, any other screen, Main.gd. No export. No questions.

## Contract
- OWNS: scripts/ui/fight4/ (edits + new files), assets/fight4/ (new files), tests/fight4_screen_test.gd, tools/fight4_still.gd,
  ops/previews/s596_fight4b/, docs/GODOTFIGHT2_RESULT.md
- RED_TEST: tests/fight4_screen_test.gd -> RUNS missing=0 (red today: no runs are played)
- REGRESSION: tests/fight4_rules_match_test.gd -> failures=0; tests/fight4_screen_test.gd -> failures=0
- VISUAL: the stills + film in ops/previews/s596_fight4b/, opened by the worker, then by the main session

## End
docs/GODOTFIGHT2_RESULT.md: files with line counts (none over 500), the pass lines, the pack size added, the stills' paths, what
you fixed after looking, what the page still has that the screen does not. Last line `GODOTFIGHT2 DONE`. Commit your paths by
pathspec, push, stop.
