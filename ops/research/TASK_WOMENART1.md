# WOMENART1 - the card fight draws WOMEN when two women box: the women's frame set and layers, picked by the boxers' sex (S596)

Kind: art render + wiring (the women's pictures for the Fight4 screen, rendered with our own tools; the screen picks the set).
Model: claude-opus-5-5. Discipline: boxing (Puncher's Chance, the fight4 rules).
START ONLY AFTER GODOTFIGHT5 IS COLLECTED (both touch scripts/ui/fight4/). Read first: ops/research/WORKER_S566.md, this
brief, docs/RINGANIM1_RESULT.md, docs/PICS2D1_RESULT.md, docs/GODOTFIGHT2_RESULT.md (how the screen picks a run / layer),
docs/GODOTFIGHT4_RESULT.md (career mode).

## Why
Since GODOTFIGHT4 every booked bout of the career is fought in the card fight (owner Q-S294-370: "Yes, I play them"). The
career has women boxers (Lucy Jackson, the women's divisions; women only ever box women - a house rule). The main session's
still of Lucy v Maria showed the two HOUSE MEN (shirtless, male bodies) - the Fight4 screen has only the men's set
(assets/fight4/men, 2,526 frames, 85 MB, rendered with tools/pics2d_set.gd / pics2d_anim.gd `set=m`). The same tools already
know a women's pair: `SETS["w"] = ["11", "14"]` (Lucy Jackson v Priya Nair, tools/pics2d_set.gd line 37).

## Prior research
- How the men's set was made: tools/pics2d_set.gd (stills), tools/pics2d_anim.gd (frame runs; `art=toon set=m`, range=1|2|3),
  proto/twohands/tools/anim_film.py / anim_stills.py / layers_cut.py / layers_specks.py (the one-man layers + masks the
  answer / trade scenes use), docs/RINGANIM1_RESULT.md (render time on a GREEN PC: 48 punch runs 19 min, 15 other runs 5 min).
- The run list the screen actually uses: scripts/ui/fight4/Fight4Pics.gd, Fight4LayerData.gd, Fight4Layers.gd (only those).
- Owner rules: MetaHuman bodies only (never MPFB / a generator body); no feet-only stills; nothing written on the fighters;
  OPEN EVERY PICTURE before calling it good (S592: "never call a move picture good from a thumbnail"); a punch that lands is
  SEEN landing.

## What would a human do?
Run the same render with the women's pair, cut the same layers, put them beside the men's set, and let the screen pick the
set from the two boxers' sex.

## Prefab check
Our own render tools and MetaHuman bodies. Nothing to buy or download.

## Do
1. Render the women's set of EXACTLY the runs and layers the Fight4 screen uses (list them from Fight4Pics / LayerData first;
   write the count) with `set=w art=toon` and the same ranges, on the hidden desktop through godot_slot, one windowed render
   at a time. Then the layers cut as for the men. Into assets/fight4/women/ (webp, same names). Pack growth: say the size
   (the men's set is 85 MB; at most +160 MB).
2. Open a contact sheet of every punch run's contact frame and every answer / trade scene: both women head to feet, the
   punch lands where it says (landed / blocked / missed), no body through a body. Re-render what fails (or name it and use the
   men's run's fallback rule the screen already has - never the men's picture for women).
3. The screen picks the set: career mode reads the two boxers' sex (f["sex"], the opponent's division sex); TITLE > NEW
   FIGHT stays the men's house bout. A women's bout never shows a man's frame (the test checks every run played).
3b. THE CORNER COLOUR (main session, S596, from the GODOTFIGHT5 stills): the versus, headline and result pages draw his boxer
   in her BOOKED corner (Lucy red), the card fight draws the player BLUE. Make the card fight follow the booked corner: when
   his boxer is in the red corner, the HUD names / bars / chips use red for him, and the pictures show him in red (render the
   women's set with `south=red` for that case or tint the trunks / gloves in the frames - pick the cheaper that looks right,
   say which). Check: the versus page, the fight and the result page show the same colour for the same boxer.
4. tests/fight4_screen_test.gd gets a women's bout: `RUNS missing=0` and `SET women frames_from_men=0`; fight4_career_test
   still green. After adding assets run `--headless --import` once.
5. Stills (n_w) career fight night Lucy v Maria at the lead, (e_w) a knockdown, (i_w) a trade at contact - opened, copied to
   ops/previews/s596_fight4w/.

## Feedback loops
None between game systems (pictures only). Check: the bout plays the same log with either set (same seed, same log length).

## Not allowed
- No edit to scripts/rules/fight4/ (rules), proto/twohands/core/*, BoutFinish, any non-fight screen. No new body model, no
  MPFB, no generator body. No export (the main session exports). No questions. Never an image viewer: the file tool only.

## Contract
- OWNS: assets/fight4/women/ (new), scripts/ui/fight4/ (the set choice only), tools/pics2d_*.gd (args only, if needed),
  tests/fight4_screen_test.gd, ops/previews/s596_fight4w/, docs/WOMENART1_RESULT.md
- RED_TEST: tests/fight4_screen_test.gd -> `SET women frames_from_men=0` (red today: the women's bout plays the men's frames)
- REGRESSION: fight4_screen_test -> failures=0, RUNS missing=0; fight4_career_test -> failures=0
- VISUAL: the contact sheet + stills, opened by the worker, then by the main session

## Running Godot (nothing may open on his monitors)
Every Godot run through `python ops/Tools/godot_slot.py run --who WOMENART1 -- <command>`; windowed only via
tools/hidden_desktop.py; one windowed render at a time; the watchdog before each render batch. Never the `_console.exe`.

## End
docs/WOMENART1_RESULT.md: the run list and count, render time, pack size added, the contact sheet's path, what was re-rendered,
the pass lines. Last line `WOMENART1 DONE`. Commit your paths by pathspec (the webp files too), push, stop.
