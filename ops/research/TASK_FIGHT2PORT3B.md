# TASK FIGHT2PORT3B - the .exe plays the new fight: its screen in Godot on the ported rules (S621)

Kind: screen (GDScript UI on pure rule modules that are already ported and green; a headless golden-path test; stills).
Model: Opus 5.5 (console worker on the PC). Discipline: Godot 4.7.2 UI, one scene per screen, no script over 499 lines.
Seat: one console worker in its own worktree on E:\FightCamp\wt (seeded), branch `fight2port3b`. Commit by pathspec, push the
branch, never merge, never push main.

## Why
The owner plays the new fight (Puncher's Chance, TEST 3.4) only on the web page; his verdict on 3.3: "i played the v3.3 it
plays ok". The product is the .exe and it still plays the OLD fight. The rules (F2Fight), the opponent (F2Bots), the run
(F2Run) and what the screen says (F2Peek, F2Why, F2Words, F2Text - FIGHT2PORT3A) are ported and match the page on recorded
bouts. This task builds the screen on them. THE PAGE IS THE SPEC: its flow, its words, its HUD pieces, its order of things.
Nothing is redesigned here; where Godot needs a different control the behaviour stays the page's.

## Read first
- The page (the spec), all of it, 520 lines: proto/mmaduel/fight2/web/app.mjs (the flow of a bout on screen: `start`, `pump`,
  `show(e)` = one thing that happened, `choose`, `finish`, `runOn`), hud.mjs (`hud`, `man`, `where`, `lockRow`, `face`, `askBox`,
  the acts row, the hand, the "No card to play now" line), screens.mjs (`buildScreen` = fighter + deck editor, `rulesPanel`,
  `endScreen`), run.mjs (`roadScreen`, `rewardScreen`), scene.mjs (the picture's six calls: `sync`, `strike`, `move`, `place`,
  `finished`, `wait`, and `artOf` = which painting a card shows where the men are), fight2.css (sizes and places in the
  1920 x 1080 frame). See it running: http://127.0.0.1:8797/mmaduel/fight2/web/index.html?go=1&me=wres&him=bjj&mind=amateur&seed=21
  (the page server is up; read it with Playwright headless or node, never open a browser window).
- docs/fight2/TEST34_S620.md, ops/research/FIGHT_REDESIGN_SCOPE_S617.md (why each HUD piece exists, in the owner's words).
- The ported modules: scripts/rules/fight2/F2Fight.gd (`new_fight`, `options`, `act`, `actor`, `cost`, `blocked`, `where`,
  `step_cost`, `getup_cost`, `letup_cost`, `cover_cost`, `cover_says`, `stop_pct`, `answer_why`, `wrestled`, `hand_max`, `has`,
  `top`), F2Bots.gd (`mind(name, s, rng)`, `think`), F2Run.gd (`new_run`, `foe`, `man`, `offer`, `result`, `take`, `cut_why`,
  `spend`, `perk`, `ready`, `next`), F2Builds.gd (`fighter`, `deck_of`), F2Peek.gd (`peek`, `helps`, `trap`), F2Why.gd
  (`cost_why`, `dmg_why`), F2Words.gd (`words`, `tally`), F2Text.gd (`card`, `name`, `says`, `label`, `hint`, `range_says`),
  scripts/rules/mmaduel/MDRng.gd (`make_rng`). Their tests: tests/fight2_*_test.gd.
- The .exe's present fight screen, for HOW things are done here (not for its rules): scripts/ui/mmaduel/PunchersChance.gd (the
  host), PC3D.gd (the 3D cage in the stage band: `build(host)`, `sync(s)`, `fire(b)`, `man(i)`, `contact_pt`), PC3DGround.gd
  (`sync(s)`: the men on the ground from GrappleMap), PC3DCage.gd (`see(s)`), PCTips.gd / scripts/ui/fight4/Fight4Tip.gd (our own
  styled hover panel), scripts/ui/fight4/Fight4CardArt.gd (a card painting), scripts/ui/TitleScreen.gd line 45 (the title's item),
  tests/mmaduel_screen_test.gd (how a screen test opens a scene with `instant = true` and plays it through its own controls),
  tools/jump_snapshot.gd and tools/layout_snapshot.gd (stills on the hidden desktop, BOUNDS).
- ops/research/GDSCRIPT_TRAPS.md whole. CLAUDE.md "A DECISION SCREEN IS A SCENE" and "NO POP-UP AND NO ICON TILES".

## Build (scenes/fight2/Fight2.tscn + scripts/ui/fight2/, every file under 499 lines)
1. `F2Screen.gd` - the root Control (1920 x 1080) and the flow, a port of app.mjs: `start(cfg)`, `pump()`, `show(e, L, i)`,
   `choose(o)`, `finish()`, `run_on(run)`, `menu()`. Public for tests and tools: `instant` (no waits, no 3D, no sound),
   `seed_fix` (0 = clock), `s` (the fight), `live` (the player may click), `lines` (the log as shown), `chain` (this turn's
   tiles), `save_dir` (default `user://`). The opponent plays `F2Bots.mind(name, s, rng)` with `MDRng.make_rng(seed ^ 0x55aa)`
   exactly as the page does, so a bout on a seed is the page's bout on that seed. Keys 1-9 play a card, Space ends the turn,
   Esc asks "Leave the fight?".
2. `F2Hud.gd` (+ helpers as needed: `F2HudMen.gd`, `F2HudHand.gd`, `F2HudAsk.gd`) - every piece of hud.mjs, the same words:
   both men (name, style, health bar with the number, BREATH pips with the number, the marks Dead Leg / Winded / Cut / Rhythm /
   the powers / the perk, "N cards in hand" for him); the middle (ROUND n of 3, turn n of 3, the place strip Long / Mid / Close
   or In guard / Side control / Mount / Back with the current one lit, who is where, YOUR LOCK ON HIM / HIS LOCK ON YOU rows with
   pips and "n more and he taps"); the FIGHT LOG, always open, scrolled to the last line; HIS HAND after Read Him; this turn's
   tiles (the card's painting, its name, what came of it; his attack a "?" tile with its hint until it lands or is stopped,
   unless Film Study or Fight IQ 10); the ask box (the hint headline, what he paid, the stop chance, Cover up / Resist hard /
   Take it with their prices; the feint and buck boxes); the pick box (throw / take any kick / take a card back); the row of
   buttons that are not cards (Step in, Step out, Get up, Let him up / Tear free, Break free, Break the cradle, End turn with
   "keep N breath to defend with"); the hand (each card: painting, price, the damage or the Lock it would add NOW from
   `F2Peek.peek`, name where the men are, type and range, the words for where he is, why it cannot be played ON the card, the
   Deep Breath warning ON the card); the "No card to play now: ..." line with its reasons; "N cards to draw, N used, hand of N";
   Speed 1x / 1.5x / 2x, How it plays, Leave.
   Bars and pips TWEEN to their new value (the owner's rule: every bar animates). Numbers pop where they land (damage red,
   breath green), the stamps (ROUND n, STOPPED, TAKEDOWN, KNOCKDOWN, THE BELL) as on the page. NO GLOW anywhere.
3. `F2Tip.gd` - the hover panel (our own styled panel, never Godot's default tooltip, never over the thing he is choosing):
   a card in hand (its names elsewhere, why it is blocked, every label printed on the card explained - type, range, a price
   that is not the printed one with `F2Why.cost_why`, Lock, damage with `F2Why.dmg_why` - and "Goes with"), a card of his hand
   (`hisTip`), every mark and button (`data-tip` on the page). Pointing at a card lights the cards it would make better and
   writes how on them (`F2Peek.helps`).
4. `F2Menus.gd` (+ `F2Deck.gd` if needed) - `buildScreen`: the four fighters with their line, Start a run / Go on with your run,
   the deck editor (12 to 18 cards, two of a card at most, the gold ones not in the starting deck, every card by style tab, the
   card read on the right), the five numbers with + and - and the points left, one perk, the opponent's level (Novice ..
   Champion with its why) and the three opponents; `rulesPanel` (How it plays, the page's six boxes word for word);
   `endScreen` (You win / You lose / A draw, how, the round table, damage done, tightest Lock, best turn, the buttons).
   `F2RunScreens.gd` - `roadScreen` (four men: BOUT n, WON / now / later, name, rank, what he says, his build; your fighter:
   level, the numbers with "was -> now" and NEW on what the last reward changed, the deck with NEW on the new card) and
   `rewardScreen` (one move on the deck: take a card / make one stronger / throw one out / take nothing; 2 points; a perk at
   level 3; "On to bout n" greyed with the reason until the move is picked). Saved like the page's localStorage:
   `<save_dir>fight2_build.json`, `<save_dir>fight2_run.json`.
5. `F2Ring.gd` - the picture, scene.mjs's six calls on OUR 3D CAGE: `sync(st)`, `place(st)`, `strike(w, id, out, how)`,
   `move(w, kind)`, `finished()`, `wait(ms)`. THIS TASK: the two men stand in the cage built by PC3D (give it a small host
   object with the fields it reads; change PC3D only where a field cannot be given, and keep tests/mmaduel_screen_test.gd
   green), and `sync` / `place` put them where the rules say with the page's own mapping (scene.mjs `snap()`: range LONG / MID /
   CLOSE, clinch, ground `{pos: OPEN_GUARD | SIDE_CONTROL | MOUNT | BACK_CONTROL, top}`) through `PC3D.sync`, `PC3DGround.sync`,
   `PC3DCage.see`. `strike` and `move` only wait the page's time and return (the number, the bar, the sound and the stamp
   still show): the men PLAYING each exchange is the next task (FIGHT2PORT3C) - do not start it, and add nothing under
   scripts/fight3d. Headless or `instant`: no 3D at all, every call returns at once.
6. Card paintings: copy the page's set `proto/twohands/img/cards_b/*.webp` (66 files, our own art) to `assets/fight2/cards/`
   and port `artOf(id, at)` with its three tables (ART, TOPART, LOWART) as data in `assets/data/fight2_art.json`, written by a
   small node script `tools/fight2/dump_art.mjs` that reads the tables out of scene.mjs (never typed by hand).
7. The title: `scripts/ui/TitleScreen.gd` gets a new FIRST item "PUNCHER'S CHANCE - THE NEW FIGHT" ("four styles, a run of four
   bouts: breath, answers, the Lock") that opens scenes/fight2/Fight2.tscn; the present item stays under it, unchanged.
   Leave / Esc goes back to the title.

## The red test first: tests/fight2_screen_test.gd (headless, `instant = true`, a temp `save_dir`)
Write it BEFORE the screen and see it fail on main. It ends `FIGHT2 SCREEN: <checks> checks, <failures> failures`, exit 0 only at 0.
- ONE BOUT (me wres, him bjj, mind amateur, seed 21) played through the screen's own controls (press the hand card's node,
  the buttons of the acts row, the ask box buttons, the pick box), the choices from `F2Bots.think` for seat A: the bout ends;
  the screen's `s.log` equals a rules-only replay of the same picks on the same seed (line count and every line).
- AT EVERY DECISION of the player: each hand card shows `F2Fight.cost`; a card that cannot be played shows `F2Fight.blocked`'s
  text on it and is not pressable; a playable Attack shows `F2Peek.peek`'s damage or Lock; the Lock rows are on screen exactly
  when the men are down or a Lock is above 0; the "No card to play now" line is on screen exactly when no card can be played,
  and names a reason; End turn says how much breath is kept; in the ask box the headline is `F2Text.hint` (or the card's name
  with Film Study), Cover up shows `cover_cost`, and with no answer card it says "You hold no answer card for it."
- THE LOG: every log line the rules wrote that has words (`F2Words.words(e, "A", names)` not null) is in `lines` in order;
  his hidden attack reads as the hint, never the card's name, before it resolves.
- THE SECOND BOUT (me box, him kick, seed 22, mind champion): the same checks at 30 decisions, then the test ends the bout.
- MENUS: the fighter screen opens first; taking a card out below 12 greys the opponents with the reason; a third copy is
  refused with "Two <name> at most."; the numbers spend exactly the points; How it plays opens and closes.
- A RUN: Start a run as the Boxer -> the road shows four men, bout 1 "now" -> fight (seat A by `think`; if lost, "Fight him
  again", at most 6 tries) -> on a win the reward screen: "On to bout 2" is greyed until a move is picked; take a card, spend
  2 points -> the road shows NEW on that card and "4 -> 5" on the number -> bout 2 starts with the run's deck (13 cards + 1).
  The run file is written and read again by a fresh instance of the scene.
- BOUNDS: at each of these screens no visible Control's rectangle leaves 1920 x 1080, and no two hand cards cover each
  other's price or name.
- THE TITLE: the new item exists, is first, and opens the scene.
RESULT lines in the result page: `RESULT: tests/fight2_screen_test.gd -> <exact last line>` and one for each regression test.

## VISUAL GATE
Before: the page at the same states (Playwright headless screenshots at 1920 x 1080 into docs/fight2port3/page_*.png).
After: `tools/fight2_stills.gd` on the hidden desktop (`python tools/hidden_desktop.py run --timeout=240 <godot.exe> --path .
--windowed --resolution 1920x1080 --script res://tools/fight2_stills.gd -- docs/fight2port3`) writes ten stills from the real
scene: the fighter screen; my turn standing with a full hand; a tooltip on a card with the lit cards; his attack with the ask
box; on the ground with both Lock rows; the "No card to play now" line; HIS HAND open; the end screen; the road; the reward.
It prints BOUNDS for each. Open every still with the file tool and check: both men head to feet in the cage, no card or panel
cut by an edge of 1080, no text over the men's heads, the log readable, nothing glowing, the same words as the page's still.
The owner closes it by playing the .exe; a test closes nothing visual on its own.

## Not allowed
No change to the rules (scripts/rules/fight2/*) - a difference from the page is reported, not patched in the screen. No edit
under proto/. Nothing new under scripts/fight3d. No default Godot tooltip. No glow. No new art (the page's own paintings and
our 3D men only; no generator, no Ludo). No row of key/value as a screen's main content. Never `git add -A`, `reset --hard`,
`checkout .`, `clean`, a bare stash. Godot jobs through `python ops/Tools/godot_slot.py run --who fight2port3b -- ...`;
windowed ONLY through `python tools/hidden_desktop.py run ...`, one windowed Godot at a time, never `_console.exe`,
`--audio-driver Dummy` in tests; `ops\Tools\pc_watchdog.ps1 -Once` before each heavy job (RED = wait). Nothing opens on the
owner's screens: images are opened with the file tool only. Parse check before any test.

## Contract
- OWNS: scenes/fight2/Fight2.tscn, scripts/ui/fight2/F2Screen.gd, scripts/ui/fight2/F2Hud.gd, scripts/ui/fight2/F2Tip.gd,
  scripts/ui/fight2/F2Menus.gd, scripts/ui/fight2/F2RunScreens.gd, scripts/ui/fight2/F2Ring.gd, scripts/ui/TitleScreen.gd,
  tests/fight2_screen_test.gd, tools/fight2_stills.gd, tools/fight2/dump_art.mjs, assets/data/fight2_art.json,
  docs/FIGHT2PORT3B_RESULT.md
- RED_TEST: tests/fight2_screen_test.gd (does not exist on main)
- REGRESSION: tests/mmaduel_screen_test.gd, tests/fight2_rules_test.gd, tests/fight2_view_match_test.gd, tests/file_limits_test.gd, tests/palette_guard_test.gd
- VISUAL: docs/fight2port3/*.png (ten stills from tools/fight2_stills.gd, opened and checked against the page's)

## Result
`docs/FIGHT2PORT3B_RESULT.md`: the files with line counts; what each page function became; every place the Godot screen
differs from the page and why; what is NOT built (FIGHT2PORT3C: the men play each exchange - list the fight2 events and the
take each would need); the stills with one line each on what you checked; the RESULT lines. Last line `FIGHT2PORT3B DONE`.
Commit by pathspec after each numbered step; push the branch after each commit.

## Prior research
FIGHT_REDESIGN_SCOPE_S617 (the fight), docs/fight2/TEST34_S620.md (the HUD pieces he asked for: the Lock meter - "make clear
indication for lock-in in the hud"; the dead turn that says why - "i can't play anything here"; labels explained in the
tooltip - "you need to explain what it does in the tooltip"), GODOTFIGHT1B / MMAPORT3 (how the two earlier fights' screens
were ported from their pages: tests/mmaduel_screen_test.gd), FIGHT3D_SCOPE_S611 (GO 3D: the fight is shown by our 3D scene; no
new 2D fight art), CLAUDE.md S544-S546 (a screen is a scene, a click shows what changed, plain words, little text),
feedback S596 (our own tooltips), S597 (no glow), S604 (every no-effect state says why on screen).

## What would a human do?
Sit the page and the game side by side and make the game say the same thing at the same moment, from the same rules, before
touching how the men move: a player who learned the fight on the page must not have to learn it again in the .exe.

## Prefab check
None bought or downloaded: the 3D cage (PC3D), the hover panel (Fight4Tip / PCTips), the card painting control
(Fight4CardArt), the UI helpers and palette already in scripts/ui are reused; the paintings are the page's own.
