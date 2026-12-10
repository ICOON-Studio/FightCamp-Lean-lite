# TASK CLINCH1B - the clinch's one untested fix: a read inside the clinch (the ? hides STRIKE / GRAPPLE), measured, then two fresh critics (S614)

Kind: probe (engine keys + measurement + two critics; no page or game screen). Model: Opus 5.5, high. Discipline: rules design
on the JS engine, the KD20 / CLINCH1 instrument, a fixed-plan grid search.

## Why
The owner (Q-S294-460): "add knees and elbows now i expect deep implentation and more features". CLINCH1 (docs/CLINCH1_RESULT.md -
read it whole; merged on main, off by default behind `rules.clinch1`, code under proto/mmaduel/engine/clinch1/) built the clinch
and it is USED (12.4% of turns, own cards 41-63%, TKO - CUT 2.2%, no fixed plan above 38%), but four critics scored its depth
5-5.5 (bar 7) and the thinking premium is 1.2 (bar 5): the ? says STRIKE or GRAPPLE and the grip is public, so "grip + band"
names the card - there is nothing to read. All four critics put ONE change first, and CLINCH1 could not make it (v12/view.mjs
was not its file). The owner has been asked "keep it or cut it" (board Q-S294-463); this task measures the fix that "keep" needs.
It follows CLINCH1's verdict and its critics' merged to-10 list (CLINCH1_RESULT "The critics"), in that list's order.

## Do - in order; each step on the one-rep trial first, the full instrument only for a survivor
1. THE READ. Behind a new key (`rules.clinchBand`, off by default): while the pair is in the clinch, a covered slot of the ?
   strip shows ATTACK only - never STRIKE / GRAPPLE (v12/view.mjs, one guarded place; the bots must see exactly what the view
   shows: check the bots' information arm reads the same field). Measure the thinking premium (CLINCH1's tool, 800 bouts,
   LOOKAHEAD v the same bot blind to the grip and the cut; bar >= 5) and the clinch's own bars. This is the task's measurement:
   report it even if nothing else is done.
2. ONLY IF the premium is still under 5 - the critics' next two, one at a time, each measured alone on the premium:
   (a) two threats from every grip in the SAME band with different answers (Kickboxer: Knee to the Head + an elbow from the
   plum; Wrestler: Trip + a lift; BJJ: Snap-Down + a Guillotine); (b) the Elbow on the Break face down with a "Frame Fake"
   twin, so the exit is a read (it was set 0.18 a bout and fired 0.00).
3. THE BALANCE FAILS CLINCH1 left, after the read works: rein in the Boxer (Collar Tie control 1, Short Elbow cut 45%, no punch
   bonus from the head; Smother ties up only on a FULL) and revive the grapplers' chain (Snap-Down cheaper / from OPEN TIE) until
   strikers v grapplers is 47-53, no pairing above 60 and no fighter beats all three. At most two rounds.
4. THE FULL INSTRUMENT on the survivor (KD20's: 4,800 pairs, premiums, the fixed-plan grid SEARCH incl. the clinch abusers,
   best plan <= 60%), tables in docs/clinch1b/tables.md.
5. TWO FRESH CRITICS (one code-checked), each opening ops/research/CRITIC_PACK.md + CRITIC_ACCESS.md, the map, the numbers;
   neither sees an earlier score or our proposal. DEPTH and BALANCE only (no fun / PLAY score: nothing is played yet). Each ends
   with its list to 10/10 and DRAWS its 10/10 (1920x1080 HTML rendered with tools/render_mockup.py). Bar: DEPTH 7.
If the premium is still under 5 after steps 1-2, STOP: write that the grip layer does not carry a read and what a clinch of
cards only (knees, elbows, the cut - no grips) measures on the same instrument (one run), so the owner's "keep knees, elbows,
cuts" option has numbers. No third design round of the grip layer.

## Feedback loops
- Hidden band -> the defender guesses wrong more -> grips last longer -> more knees -> his breath down -> he cannot break. Caps
  (CLINCH1's, unchanged): a knee costs the kneer breath, a grip ends when answered or after 3 of his turns, each failed break
  adds +1 to the next, the referee at 3 quiet turns. Watch: clinch share (stop above 25%), grips broken by an answer a bout
  (it must not fall under half of CLINCH1's 0.13 - that would mean guessing, not reading).
- A read that pays -> Read cards worth more -> the Read premium rises (bar: it stays under 20; today 12.3).
- Elbow -> cut -> Reads cost more -> answers worse -> more elbows: CLINCH1's caps (one grade a turn, grade 3 is the doctor).
- One-rep trial (50 bouts Kickboxer v Wrestler and Boxer v BJJ) before every full run; stop at any fighter above 70%, a clinch
  share above 40%, or cells that converge.

## VISUAL GATE
VISUAL: docs/clinch1b/map.png only if the map changes (rendered with `python tools/render_mockup.py`, opened); numbers otherwise.

## Not allowed
No change to LIVE / TEST files; every key off = byte-identical bout logs (a check proves it). No page / game screen / 3D
(CLINCH2 is later, on the owner's yes). No fun words. Never `git add -A`, `reset --hard`, `checkout .`, `clean`, a bare stash.
Node at idle priority, at most 2 node lanes and NONE while the watchdog reads RAM above 80% (the owner plays games on this PC;
pause your own node processes above 80% with ops/Tools/proc_pause.ps1); the watchdog before each batch: `powershell -NoProfile
-ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once` (RED = wait 5 min). Another worker (NWGREY4, wt/nwgrey1) runs node
lanes too and edits v12/odds.mjs / resolve / state / turn behind its own key: touch only your guarded lines. Rows under
E:/FightCamp/wt_tmp/CLINCH1B; delete them once tabled. Nothing opens on the owner's screens (images with the file tool only).
Run `python ops/Tools/prior_research.py clinch grip read band` before the first probe.

## Work
Worktree: E:/FightCamp/wt/clinch1 (sparse, node). `git fetch --no-write-fetch-head origin`, `git switch -c clinch1b origin/main`.
Commit by explicit paths (`git add --sparse` if git refuses a path), push the branch, never merge.

## Contract
- OWNS: proto/mmaduel/engine/clinch1/, proto/mmaduel/engine/content_clinch1.json, proto/mmaduel/engine/check_clinch1.mjs,
  proto/mmaduel/engine/check_clinch1b.mjs, proto/mmaduel/engine/v12/view.mjs, proto/mmaduel/engine/v12/bots.mjs,
  proto/mmaduel/engine/v12/odds.mjs, proto/mmaduel/engine/v12/resolve.mjs, proto/mmaduel/engine/v12/state.mjs,
  proto/mmaduel/engine/v12/turn.mjs (guarded lines only), docs/CLINCH1B_RESULT.md, docs/clinch1b/,
  ops/research/CLINCH1B_CRITIC_A.md, ops/research/CLINCH1B_CRITIC_B.md
- RED_TEST: proto/mmaduel/engine/check_clinch1b.mjs (clinchBand off = byte-identical bout logs AND the view's strip unchanged;
  on = no covered slot shows STRIKE / GRAPPLE while in the clinch - red on main; the bots' information equals the view's)
- REGRESSION: `node proto/mmaduel/engine/check_clinch1.mjs`, `node proto/mmaduel/engine/check_kd20.mjs`,
  `node proto/mmaduel/web/check_web.mjs`
- VISUAL: none unless the map changes (then docs/clinch1b/map.png, opened)

## Result
docs/CLINCH1B_RESULT.md, opening with ONE line for the owner in plain words. Then: the premium before / after step 1 (and 2a,
2b if run), the release gates side by side with CLINCH1's final, the clinch's own bars, the grid search, the critics' table
(DEPTH / BALANCE, report, drawing) and their merged to-10 list, and the verdict: PASS (depth 7+: the map and numbers are ready
for his board, then CLINCH2), or CUT THE GRIPS (with the cards-only run's numbers). `RESULT:` lines for each check and each
measurement. Last line `CLINCH1B DONE`.

## Prior research
docs/CLINCH1_RESULT.md (whole), docs/CLINCH1_MAP.md, docs/clinch1/critic_c_r2.md, docs/clinch1/critic_d_r2.md,
ops/research/CLINCH1_CRITIC_A.md, ops/research/CLINCH1_CRITIC_B.md, ops/research/CLINCH_SCOPE_S612.md; the ? strip's rules
(memory S601 / S605: the opponent's turn uncovered in two steps - attack or not, then which); memory S585: the fight must reward
thinking, not guessing - measure the thinking premium; memory S600: a pass needs a grid SEARCH for the best fixed plan.

## What would a human do?
A designer whose new position is used but not READ does not add more cards: he removes the hint that gives the answer away,
checks that the right answer is still findable from what stays visible (the grip, the man's habits), and only then tunes who wins.

## Prefab check
None to take: the instrument, the lanes and the tables are CLINCH1's own (proto/mmaduel/engine/clinch1/).
