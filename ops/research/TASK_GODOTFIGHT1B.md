# GODOTFIGHT1B - the new fight as a playable Godot screen, on the HUD he picked (S596)

Kind: build (one scene + its UI scripts + a test + stills). Model: claude-opus-5-5.
Discipline: boxing (Puncher's Chance, the fight4 rules).
Read first: ops/research/WORKER_S566.md (commits, watchdog, no questions), this brief, ops/research/GDSCRIPT_TRAPS.md.
Starts only after GODOTFIGHT1A has landed (docs/GODOTFIGHT1A_RESULT.md ends `GODOTFIGHT1A DONE`).

## Why (the owner, S595)
"when are we going to actually build the game ? , we arte not releasing and html game right ?" The browser page is the test
bench; this brief puts the fight he has been playing there INTO the Godot game, so the next .exe has it.

## Prior research
- The rules + bot in GDScript: scripts/rules/fight4/ and docs/GODOTFIGHT1A_RESULT.md (the API, one line a function). They play
  the same bouts as the JS (tests/fight4_rules_match_test.gd, tests/fight4_bot_match_test.gd). Change NOTHING in them; a bug you
  find there: fix it only with both match tests still at failures=0, and say so.
- The look: ops/previews/s596_hud/hud_ac_1080.png (+ hud_ac.html, make_hud2.py, docs/HUDMOCK2_RESULT.md) - A as the base with
  C's beat-by-beat row, his pick. OPEN THE PNG FIRST.
- The behaviour: proto/twohands/fight4.html + fight4_hud.js + fight4_layers.js (read them whole): how the player builds a lead
  (up to 3 punch cards + movement cards anywhere among them + Guard / Feint, each card's HIT % and DAMAGE from odds() as word +
  number, the cost in stamina), how he answers what he sees (Block high / low, Slip, Roll, Step back, Trade with a punch, Clinch,
  Take it - each with its %), the react windows (counter / stay, cover / clinch / fire back / keep, press / bank), the corner
  between rounds (Legs / Body / Head and what each gives), the end (who won, how, cards score).
- Owner rules (memory): every value a WORD and a NUMBER; nothing written on or near the fighters' bodies; fight moments as
  effects and icons, not sentences; card text = action + numbers + "Costs N stamina", no flavour; a grey button says why it is
  grey; no card cut by the bottom of a 1080 screen; plain words (Block high, not "guard: head").

## What would a human do?
Build the screen the mock-up shows, wire each button to the same rule call the page makes, and play it to the end in a test.

## Prefab check
The game's own UI kit: scripts/ui/UI.gd, Palette.gd, WarmKit.gd, MenuFx.gd (look at two screens in scripts/ui that build in
code first). No new addon.

## Do
1. scenes/fight4/Fight4.tscn + scripts/ui/fight4/*.gd (build the UI in code like the rest of scripts/ui; split so NO script is
   over 500 lines: e.g. Fight4Screen.gd (flow + state), Fight4Hud.gd (bug, plates, range, beat row), Fight4Hand.gd (cards, the
   combination slots, Throw), Fight4Answer.gd (answers, react windows, corner), Fight4Ring.gd (the ring picture + the men)).
2. Art into assets/fight4/ (all of it under 25 MB): the card pictures used (proto/twohands/img/cards/*.webp), the ring painting
   the mock-ups use (ops/previews/s595_hud/bg/*-v2.png), and from proto/twohands/img/anim + img/layers a SMALL set of the men: the
   idle pair picture, and if it fits the budget one picture a punch kind for the beat being shown. webp is fine in Godot.
3. Layout at 1920x1080 as the mock-up: the ring and both men on top; the TV score bug (names, JUDGES score, ROUND n OF 3,
   EXCHANGE n OF 10, whose lead); a name plate a man at the ring's edges (HEAD, BODY bars with numbers; STAMINA, GUARD word +
   number; TIRED / FEINT READY chips); RANGE Close / Mid / Long; the last exchange beat by beat for both men (card picture, what
   he did, the result as a word + number - "rolled 91, needed 54", "LANDS -7 HEAD"); YOUR COMBINATION slots + THROW (costs N
   stamina) when you lead; YOUR HAND along the bottom (each card HIT % / DAMAGE / SPEED / HEAD or BODY / STAMINA cost; a card that
   cannot be played greyed with its reason on hover); when you defend, his shown first punch and how many follow, and your
   answers with their %; the react windows; the corner pick between rounds; the end screen with FIGHT AGAIN and BACK.
4. You are fighter 0, the house bot (oddsBot level 1, level 2 selectable) is fighter 1. Before the bout a small pick: your man
   and his (Silk / Iron / Ghost) and the bot level. The bot's decisions run with a frame between them so the screen never
   freezes; the beats of an exchange appear one after another (about 0.4 s each), not all at once.
5. Entry: in scripts/ui/TitleScreen.gd add ONE menu line with its _item helper: "NEW FIGHT", note "against the house bot",
   placed after QUICK START; its callback opens the fight scene over the title (add it as a child of `main`, as
   scripts/ui/RosterActs.gd "plan" does with its board) and BACK frees it. Change nothing else on the title screen; do not edit
   scripts/ui/Main.gd (469 lines) unless there is no other way - then at most 10 lines.
6. tests/fight4_screen_test.gd (headless): instantiate the scene, start a bout, let a scripted player pick through the SAME
   functions the buttons call (first legal plan / answer / reaction / corner), play the whole bout to the end screen. Print
   `FIGHT4_SCREEN failures=N exchanges=E rounds=R` and quit 1 on failure. Also a check that every Control of the screen lies
   inside 1920x1080 (print BOUNDS for any that does not). Re-run tests/fight4_rules_match_test.gd: still failures=0.
7. Stills: tools/fight4_still.gd opens the screen at 1920x1080, plays to (a) your lead being built with 2 cards in the slots and
   the last-exchange row filled, (b) you answering his shown punch, (c) a react window, (d) the end screen, and saves PNGs.
   Run it ONLY on the hidden desktop:
   `python tools/hidden_desktop.py run --timeout=180 "$LOCALAPPDATA/Programs/Godot/Godot_v4.7.2-stable_win64.exe" --path .
   --windowed --resolution 1920x1080 --script res://tools/fight4_still.gd -- E:/FightCamp/tmp/fight4_stills`
   OPEN EVERY PNG with your Read tool and fix: anything cut by an edge, overlapping text, text on the fighters, a value with no
   word, text under 14 px, a grey button with no reason. Then copy the final four to ops/previews/s596_fight4/.
8. Add the two new tests to the TESTS list in tools/run_tests.sh (fight4_rules_match_test fight4_screen_test, at the end).

## Export traps (the main session exports right after you)
- The .exe packs only IMPORTED resources (export_presets.cfg `export_filter="all_resources"`). Load every picture with
  `load("res://assets/fight4/...")` / preload, never `Image.load_from_file` or FileAccess on a picture - a raw read works in
  the editor and is empty in the .exe. A non-resource file you read (a .json table) must be added to `include_filter` in
  export_presets.cfg (append `, assets/fight4/*.json`; that one edit is yours).
- The bell distance: the main session makes Mid the default (startD 2, START1 measured it) in BOTH the JS and F4Data right
  after GODOTFIGHT1A lands, before you start. Read it from the rules (F4Core.startX), never a number of your own.

## Running Godot (nothing may open on his monitors)
Headless: `"$LOCALAPPDATA/Programs/Godot/Godot_v4.7.2-stable_win64.exe" --headless --audio-driver Dummy --path E:/FightCamp/Lean
--script res://tests/<name>.gd`. Windowed ONLY through tools/hidden_desktop.py. Never the `_console.exe`, never an image viewer.
The first headless run after adding assets imports them (can take minutes): run `--headless --import` once first.

## Not allowed
- No edit to proto/twohands/*, to scripts/rules/fight4/ beyond a proven bug fix, to any other screen. No questions.
- No export (the main session exports and writes WHAT_TO_TRY.txt).

## Contract
- OWNS: scenes/fight4/Fight4.tscn, scripts/ui/fight4/ (new files), assets/fight4/ (new), export_presets.cfg (one include line, only if needed), scripts/ui/TitleScreen.gd (one menu
  line), tests/fight4_screen_test.gd, tools/fight4_still.gd, tools/run_tests.sh (two names added), ops/previews/s596_fight4/,
  docs/GODOTFIGHT1B_RESULT.md
- RED_TEST: tests/fight4_screen_test.gd (red until the scene exists)
- REGRESSION: tests/fight4_rules_match_test.gd -> failures=0; tests/fight4_bot_match_test.gd -> failures=0
- VISUAL: the four stills in ops/previews/s596_fight4/, opened and checked by the worker, then by the main session

## End
docs/GODOTFIGHT1B_RESULT.md: files with line counts, the pass lines, the stills' paths, what you fixed after looking, what the
page has that the screen does not yet (a list). Last line `GODOTFIGHT1B DONE`. Commit your paths by pathspec, push, stop.
