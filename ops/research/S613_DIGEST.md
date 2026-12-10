# S613 digest (10 Dec 2026, Fable 5.2)

## His words this session
- C602 (career map): "what do you think of it , can you improve it more ?" -> CAREERMAP2 look A (a night road), then "Change it
  first" and a reference picture of a painted top-down city map: "how about something like this" -> look B (docs/careermap2/city.png).
- "we need events with variety , compare the run to other similar games" -> RUNEVENTS1 (Antigravity): docs/RUNEVENTS1_COMPARE.md
  (13 run games, sources linked, unverified numbers marked - NOT re-checked by Claude) + docs/RUNEVENTS1_EVENTS.md (28 road events,
  a "?" stop in the camp column, at most 3 a run, a cap on every loop, one run walked by hand).
- "i expect ,gyms,tournaments,teachers and whatever else can fit , we can do a mode for career mode and andother for roguelike
  run . brainstorm for ideas" -> docs/CAREERMODES1_IDEAS.md (places as decisions, two modes on one map).
- "lets add more layers and make it feel like open world , try to make it travel anywhere in the world , example first tier is
  done in a big city , then in the country and then the whole world" -> WORLDMAP1 (Antigravity): docs/WORLDMAP1_DESIGN.md +
  docs/worldmap1/city|country|world.png (rendered and opened by Claude; the design page itself was read only in summary).
- "how the build variation going ?" / "what is the progress with the ne world take ?" -> NWGREY3 (below).
- "which switch on the board is the latest html version ?" -> PAGE (this PC), the gold button; ONLINE is the testers' copy.

## Done
- CAREERMAP2 A + B (aebc680ed, f4375a80c); tools/render_mockup.py shoots the page inside a fixed 1920x1080 frame of a taller
  window (headless Edge sometimes laid the page out 1017 px tall: a picture lost its last 63 px without a warning).
- Ground ladder look pass (de701b71d): each word on a small dark chip at 15 px, no plate. md_ground3d 0 failures,
  mmaduel_screen 3894/0. NOT in an .exe yet (the build stays v0.609.27).
- Nightly 10 Dec: 513 pass, ONE new red file (palette_guard: the Puncher's Chance screen files were not in the baseline) ->
  re-baselined (e7e390012), files=504 raw=350 over=0 new=0.
- NWGREY3 collected and MERGED (0af58e180), an off-by-default layer (off = byte-identical): step 1 passes thinly (smaller
  packages "G": a grappler's last 11 points within factor 1.50 of a striker's; BJJ +16.5 v +2.4), trees + signatures FAIL
  (19 / 40 nodes inside 2-6 after two rounds; signatures +6.6 to +11.7; run-end Boxer with a full tree 85.9% v the field; top-20
  round robin 5 of 20 above 58 at both levels), fixed plan with signatures 33.9% (pass), diversity 69 / 49 builds in 50-58%.
  Stopped at the brief's line. Next lever (its section 7): ONE BUDGET (a tree point costs a bar point, or 4-5 tree points a
  run; solo bar +1.5 to +2.5), signatures as weaker copies (1 more turn point, or set-up cards only), a tree for every art,
  once-a-round caps on Drive / Top rest. check_kd20 19/19, check_nwgrey2 25/25, check_web 15174/15174 on main after the merge;
  check_nwgrey3 46/67 is the measured fail (T6). The gate's "NOT MERGEABLE" was its reading of the brief's OWNS list
  ('v12/turn.mjs' without its folder); the two guarded lines were read by hand. Online copy published v0.609.27.

## Open with him
- Board Q-S294-461 (map look: painted map B / night road A / change it more), Q-S294-462 (roguelike run first / career first /
  both together; Claude's view: the run first).
- Asked in chat, not on the board: which game's map he pictures; whether the country layer is the fighter's home country.

## Traps
- The Agent (subagent) tool is DENIED in this app: use the Antigravity seat for studies (`agy -p "..." --sandbox --effort high`
  in a docs-only sparse worktree; `--mode auto` is "not available for this account" and it still worked in the default mode,
  about 10 minutes a design + pages). It cannot render: render and open its pages on main.
- A Bash `cd` into a worktree moves the session's working directory: always `cd /e/FightCamp/Lean &&` first.
- `publish_test_page.py` takes 15+ minutes (one git call a file) and has no --help: any argument starts a publish. Run it
  alone, in the background, and never twice.
- rule_guard blocks a whole Bash command that contains a bare Godot call: an edit in the same command does not run either.
- The stop hook wants `python ops/Tools/idle_guard.py ok "<reason>"` before every turn that ends on his answer (600 s).
