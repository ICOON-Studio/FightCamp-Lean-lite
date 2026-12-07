# TASK MMAWEB1 - play MMA Duel: a web fight page on the tuned rules, his board, against the computer (S606)

Kind: screen (web prototype of the fight screen; the rules engine is NOT changed). Model: Opus 5.5, high.
Discipline: card-battler UI / game feel, front-end (vanilla ES modules, no framework). Seat: console worker (PC). Read
`ops/research/WORKER_S566.md` first.

Work in a NEW worktree `E:/FightCamp/wt/mmaweb1` on branch `mmaweb1` cut from origin/main. No Godot. At most 2 node / browser
processes. Screenshots only headless (`tools/render_mockup.py` or headless Edge/Chrome as earlier pages did); nothing opens on
the owner's monitors; never start / Invoke-Item / explorer. The watchdog before every batch (RED = wait 5 min).

## Why
The owner chose MMA Duel as the fight core (Q-S294-432) and wants to PLAY it. MMACORE4 tuned it (rules_v13.json: the ? strip
matters, oracle 71, Read +11.7, draws 0.1%, the four fighters 45-55). MMAPORT1/2 put rules and bots in GDScript. His rule (memory,
S597): a look is tried on the WEB page first, then the .exe takes it. So this page is the look and feel the Godot screen
(MMAPORT3) will copy - it must be good enough that he would want to play it, not a debug view.

## Do
1. `proto/mmaduel/web/mmaduel.html` (+ small modules beside it): a browser fight on the JS engine proto/mmaduel/engine/v12 with
   `rules_v13.json` + `content_v13.json`. The engine reads its JSON with node:fs - give the browser a loader (fetch the JSON and
   pass it in; a thin browser entry is allowed in proto/mmaduel/web/, an engine edit only if flag-free and byte-neutral for
   check_v12 / check_v13 / the fixtures). Served by the ops board or `python -m http.server` from the repo root.
2. The player picks his fighter and the opponent (the four: Pressure Boxer, Kickboxer, Chain Wrestler, BJJ Technician). The
   opponent is the LOOKAHEAD bot (v12/bots.mjs makeLookahead) on its own seed; a seed in the URL replays a bout.
3. The look - his rulings, each one binding (read the memory files named):
   - THE BOARD (feedback_classic_board_4v4_s604): a classic card-battler board, his 4 slots on top, yours below. His row shows
     only "?" until a Read uncovers a slot; with the v13 `tellHide` rule a ? shows ATTACK or NO ATTACK only, never the speed.
     A ? never leaks through your row. Reference: proto/twohands/fight4_q.html (QBOARD1) and docs/format605/hud_*.png.
   - CLICK THE BODY (project_click_body_flow_idea_s601, project_final_format_s605): you build your strip by clicking the
     opponent's head / body / legs, with the cards that fit that target suggested; the hand stays out of the way.
   - NUMBERS ON EVERY OPTION (feedback_reactions_and_odds_s586): hit %, crit %, damage, stamina, from the engine's own odds
     (v12/odds.mjs) - never a second formula. A Read token, the reaction token, momentum: say what each DOES first, then how
     you get it (feedback_say_what_a_resource_does_s585).
   - EVERY NO-EFFECT SAYS WHY (feedback_say_why_nothing_happened_s604): a blocked, missed or fizzled card shows the reason in
     two or three words, and who caused it.
   - Effects and icons, never sentences (feedback_effects_not_text_s593); nothing written near the fighters
     (feedback_nothing_near_fighters_s562); NO GLOW anywhere (feedback_no_glow_s597); our own styled hover panel, never the
     browser's title tooltip (feedback_tooltips_designed_s596); plain words (Read, Block, Takedown, Guard), little text.
   - One 1920x1080 screen, nothing cut by the bottom edge; the ground game (positions TOP / BOTTOM) shown as a simple picture of
     who is where, not a table.
   - Fighter art: reuse what the repo already has for these four (find it; prefer our own poses), else clean silhouettes.
     No new generated art in this task.
4. A version number on the page and a changelog line (feedback_changelog_version_s565), a jump button on the ops board for it
   (feedback_jump_button_on_ops_board_s561: find where the board lists playable pages).
5. Tests (node, no browser needed):
   - `proto/mmaduel/web/check_web.mjs`: (a) the page's game loop, driven headless with bot answers for both seats on 16 seeds,
     gives the same event log as `v12/run.mjs` for the same seeds / bots / rules (the page adds no rule); (b) every option the
     page offers is in the engine's legal list; (c) the odds shown equal odds.mjs. Prints `MMAWEB CHECK: <x>/<y>`.
   - Headless screenshots at 1920x1080 of: the pick screen, a fresh round with his strip all ?, a Read uncovering a slot, a
     reaction choice with odds, a ground position, a knockdown, the end screen. Put them in docs/mmaweb1/ and OPEN each with
     the file tool before calling it done; check no element is cut and nothing sits on the fighters.

## Feedback loops
None in the rules (engine unchanged). The look loop: if a screenshot breaks one of his rulings above, fix and re-shoot before
DONE; list each fix.

## Not allowed
No edit to proto/mmaduel/engine/ except a byte-neutral browser loader (then check_v12 33/33, check_v13 17/17, the MMAPORT
fixtures re-dump byte-identical). No edit to scripts/, tests/, assets/, proto/twohands/. No glow. Never `git add -A`. No
questions in the tab.

## Contract
- OWNS: proto/mmaduel/web/, docs/mmaweb1/, docs/MMAWEB1_RESULT.md, the ops board's playable-pages list entry
- RED_TEST: proto/mmaduel/web/check_web.mjs (does not exist on main)
- REGRESSION: node proto/mmaduel/engine/check_v12.mjs 33/33, check_v13.mjs 17/17
- VISUAL: the seven screenshots above, opened by you; the owner closes it by playing.

## Result
`docs/MMAWEB1_RESULT.md`: how to open the page, the controls in plain words, the screenshots, every ruling above and where the
page meets it, what you could not do. RESULT lines:
- `RESULT: check_web.mjs -> MMAWEB CHECK: <x>/<y>`
- `RESULT: screenshots -> <n> in docs/mmaweb1, opened`
Commit by explicit paths on `mmaweb1`, push, last line `MMAWEB1 DONE`.

## Prior research
QBOARD1 / QSTRIP1 (proto/twohands/fight4_q.html, make_q.py), FORMAT_SCOPE_S605 + docs/format605 (his final format, the HUD
mock-ups), MMACORE4_RESULT (the rules, what each lever does), MMAPORT2_RESULT (the bot API in GDScript - the page's flow of
questions should be the same commit -> read -> react -> discard order so MMAPORT3 ports it 1:1).

## What would a human do?
Put the tuned rules in front of the player on the board he already chose, against the real opponent, with every number visible,
and play twenty bouts before calling it done.

## Prefab check
None for the engine (ours). UI: vanilla HTML/CSS/ES modules as the other fight pages; no framework.
