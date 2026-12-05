# RESOLVE3 result (S600, worker RESOLVE3, branch resolve3)

Task: ops/research/TASK_RESOLVE3.md. Web first, then the .exe. No rules change. No .exe export. Not merged.

## Tests
- RESULT: proto/twohands/tools/narrate_check.mjs -> `NARRATE_CHECK PASS bouts=60 seeded=57 verdicts=1345 sum_bad=0 why_repeats=0 contradictions=0`
- RESULT: tests/fight4_resolve_test.gd -> `FIGHT4_RESOLVE PASS bouts=60 seeded=57 verdicts=1345 beats=3056 sum_bad=0 why_repeats=0 contradictions=0`
- RESULT: tests/fight4_resolve_why_test.gd -> `FIGHT4_RESOLVE_WHY PASS bouts=126 exchanges=1969 even=38 why_bad=0 winner_miss=0 on_men=0 web_diff=0`
- RESULT: tests/fight4_resolve_fit_test.gd (NEW) -> `FIGHT4_RESOLVE_FIT PASS sizes=2 frames=407 labels=9727 cut=0`
- RESULT: tests/fight4_screen_test.gd -> `FIGHT4_SCREEN failures=0 exchanges=22 rounds=3`
- RESULT: tests/file_limits_test.gd -> `FILE_LIMITS failures=0`
- The run_tests.sh line (5 tests, JOBS=2): all five PASS.
- The fit test was RED on main first: with main's Tiles/Resolve/Booth/Why/Cause swapped in it cut "YOU" 33>30, "Cross" 46>30, "NOT THROWN" 90>85, "IRON - 1" 54>51 and more.
- Web driver (docs/resolve3/resolve3_web.py, headless Edge): 1920x1080 `empty_lane=0 clipped=0 errors=[]`; 1680x945 `exchanges=4 samples=138 empty_lane=0 clipped=0 errors=[]`.
- .exe stills (docs/resolve3/resolve3_still.gd, hidden desktop, 1080 and 945): every stamp kind `bounds=0 on_men=0`.

## What was done
0. The headline in plain words, both homes (narrate7.js netHead, F4NarrateCause.net_head): `IRON DID MORE DAMAGE: 5 TO YOUR 3` / `YOU DID MORE DAMAGE: 5 TO IRON'S 3` / watched `IRON DID MORE DAMAGE: 5 TO SILK'S 3` / `EVEN: 5 DAMAGE EACH`. The winner's part keeps [[w|...]]. It shrinks 40 -> 28 px and then wraps on the web; it wraps in the .exe - never cut (fit test, stills at 1920 and 945).
1. No empty lane: both cards and the stamp of every beat hold until the next beat (no fade); a beat is 1.75 s (>= 0.9 s). Driver: empty_lane=0 at both sizes. Between exchanges the lane is hidden so it never sits over the open hand.
2. The Why is one sentence built from the deciding beat ("Iron's Cross [3] landed 7 to the head because you were punching too."), with a feint case ("... was open after his feint"), and the beat number as a yellow tag in both homes. Fixtures narrate.json and resolve_why.json re-dumped; web_diff=0.
3. Nothing cut: Tiles grow or go to two rows and drop words whole, measured with the font Kit really draws; new tests/fight4_resolve_fit_test.gd plays the real Fight4.tscn at 1920x1080 and 1680x945 and scans every label we own.
4. The strike: the thrower's card lunges into the answer card - it passes behind a slip, stops on a block, both lunge on a trade, the answer card flips on contact (f4_resolve.js; Fight4ResolveKit.strike).
5. The damage number flies to the body figure and a ring lights the hit part on arrival (web .rhit; .exe RK.mark at the holo figure, not the whole plate).
6. A feint is said once: the ghost fx text is hidden while the resolve plays (web CSS); the .exe already said it once.
7. "NOT THROWN - broken at beat N" instead of STOPPED: web fight4_hud.js (one line changed, no line added) and .exe Fight4Tiles (relabel of the ghost tile, tooltip says where it broke).
8. Partly: the .exe SPEED box moved beside the lead bar (no longer over IRON'S PICKS). NOT REACHED: the strip header can still show the previous exchange while EXCH has moved on - that header is drawn in fight4.html (not owned, and at 501 lines).
9. Partly: the .exe now marks the deciding punch on its strip tile (gold frame + DECIDED IT, as the web) and hides the "so far / the exchange plays" box while beats play. NOT REACHED: the rest of the .exe layout (the web's top-bar COMMENTARY / HISTORY buttons, the bottom panel) is in Fight4Bottom.gd / Fight4Hud.gd, not owned.
10. A knockdown shows DOWN on the body figure (both homes) plus DOWN! over the pair.

## Files outside the owned list
- proto/twohands/fight4_hud.js (item 7, one line changed in place).
- docs/resolve3/resolve3_web.py and docs/resolve3/resolve3_still.gd (the still and film drivers; docs/resolve3/ is owned).

## Stills (opened by the worker)
docs/resolve3/: exe1080_strike / landed / blocked / feint / down / verdict / history, exe945_landed / blocked / feint / down / verdict,
web1080_landed / blocked / verdict, web1080_film_sheet (24 frames of two exchanges, the lane only, 100 ms apart),
web945_landed / blocked / feint / trade / verdict.

## Setup note
The worktree's checkout of resolve3 was blocked by five local files of the cardface6b branch (NEXT_SESSION_PROMPT.md, ops/AgentComms/live_runs.json, live_runs_archive.json, roadmap.json, ops/research/S600_DIGEST.md). They were copied to the session scratchpad (scratchpad/resolve3_setaside) and restored before the checkout; nothing of them is in this branch.

The critic round is not this worker's.
