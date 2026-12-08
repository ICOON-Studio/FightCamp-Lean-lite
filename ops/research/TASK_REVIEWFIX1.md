# TASK REVIEWFIX1 - the defects the REVIEW608 critics found in play: page first, then the game (S608)

Kind: bug fixes (page JS + the Godot port). Model: Opus 5.5, high. Discipline: web front end, GDScript UI, game rules UI.
Seat: console worker or Agent SDK worker (PC). Node + headless browser for the page; Godot headless for the game's tests.

## Why
The owner (S608): "check the board and have the agents review and rate the current build". Two critics played 10 whole bouts
(docs/review608/REVIEW608_FABLE.md - the page v0.607.5; docs/review608/REVIEW608_ZIVA.md - the .exe at v0.607.1). Besides taste,
they found DEFECTS - the screen says something false or the game misbehaves. CLAUDE.md: a defect you notice, you fix now. Taste
items (bigger hand, coach line, live score, a weak first opponent) are NOT in this task - they go to the owner.
Claude checked D1 himself on ev1: slot 1 still "?" ATTACK with his answer pending, the log already prints "HE Single Leg - you did
not answer".

## The defects (each: reproduce first on main = RED, then fix, then a check that would have caught it)
- D1 THE LOG GIVES AWAY HIS HIDDEN CARD (Fable ev1, every turn of his in 5 bouts): the fight log prints his card's name before it
  resolves or is Read. Fix: a card of his appears in the log only when it resolves (or as "Read: <card>" when Read); before that the
  log shows nothing for it, or "ATTACK ?".
- D2 "undefined" in result lines: "your Basic Cover: undefined", "your High Guard (read): undefined" when a feint was answered
  (Fable). Fix the missing result word for every answer x feint / no-attack case.
- D3 TWO RESULT LINES FOR ONE CARD that contradict each other (Fable, ev3): one line per card, one outcome.
- D4 "FROM ON TOP" refused while the position box says "you on top" (Fable ev2: Mount Advance / Ground Pound in his open guard):
  the refusal names the real need in plain words ("needs: past his guard - play Guard Pass first"); the position box and the
  card's need use the same words.
- D5 "fizzled" with no reason (Double Leg twice, his Technical Stand-Up twice): every fizzle names why ("he stepped out of range",
  "you were already on the ground", ...), in the log and on the card.
- D6 THE REACH LIST IS COMPUTED AFTER THE STRIP, NOT FOR NOW (Ziva ex 14: "HOOK needs CLOSE" while the box says CLOSE): label it
  "after your strip" or compute it for where you stand now and a second line for after; no false statement.
- D7 SPACE CAN PASS A TURN BY ACCIDENT (Ziva: cost two turns in bout 1): Space with an empty strip does nothing (PASS stays the
  button); the HOW TO PLAY / key help says so.
- D8 THE BOT PASSES TURN AFTER TURN WITH 0 BREATH ON TEST 1.5 (Fable bout 3: five turns in a row, the Kickboxer's Chop taking 1
  breath off what he gets back): check whether a fighter can be locked at 0 breath with no playable card for many turns; if yes, the
  smallest fix that keeps the rules' numbers (e.g. Recover Breath always affordable at 0) - flag-gated as a ruling if it changes a
  measured number, and say so; if it is a correct rules outcome, the screen says why he passes ("no breath: he rests").
- D9 THE .EXE OPENS ON THE SHELVED OLD TITLE (Ziva: 12 items, 9 dimmed): if the MMAPORT4 front end (merged S608) does not already
  open straight into Puncher's Chance's own menu, make it so; the gym career stays reachable from that menu's last line.
- D10 the 0.607.4 options fix in the .exe (Ziva top 2): confirm MMAPORT4 ported it (PCOptions v options.mjs); if not, port it.

## Do
Reproduce each on main (page: a seeded bout that shows it - name the seed; game: the same seed through the GDScript port), fix it
on the PAGE first (proto/mmaduel/web + only the engine's log / reason words if the text comes from there), then the SAME fix in the
game (scripts/ui/mmaduel, scripts/rules/mmaduel). A check per defect in check_web.mjs (page) and in tests/mmaduel_screen_test.gd
(game) that is RED on main and green after. Page version bump + changelog line (his rule).

## Feedback loops
None for D1-D7, D9-D10 (screen text and input). D8 only: rest -> breath back -> a card -> spend -> rest: capped by the breath max
(10) and one Recover Breath a turn; a one-rep trial of 50 bouts before the instrument, report the rules' gates unchanged or the
ruling's effect.

## VISUAL GATE
Before / after stills for D1, D4, D5, D6 on the page and in the game at 1920x1080, opened by the worker (file tool only, nothing on
his monitors), no card cut by the screen bottom.

## Not allowed
No taste changes (hand size, coach lines, live score, bots' difficulty) - those go to the owner. No change to rules_v14 / rules_v15 /
content files (a rules-number change goes in rulings.json, flag-gated, D8 only). No generated art, no glow. Never `git add -A`.
Do not touch proto/mmaduel/web/stage*.mjs, img/ground/ (GROUNDART1 owns them) or the men's frames / glove files (MMAGEAR1).

## Work
The EXISTING worktree `E:/FightCamp/wt/combo1` (COMBO1 is merged; E: is too full for a new one): `git fetch --no-write-fetch-head origin`, then `git switch -c reviewfix1 origin/main` there (its leftover .import changes: `git checkout -- .` is NOT allowed - commit them to a local wip branch first if the switch refuses). Commit by explicit
paths, push the branch, never merge.

## Contract
- OWNS: proto/mmaduel/web/ (except stage*.mjs, img/ground/, the men's frames), proto/mmaduel/engine/v12/resolve.mjs and turn.mjs
  (log / reason words only), proto/mmaduel/engine/rulings.json (D8 only), scripts/ui/mmaduel/, scripts/rules/mmaduel/,
  scripts/ui/TitleScreen.gd (D9), tests/mmaduel_screen_test.gd, docs/REVIEWFIX1_RESULT.md, docs/reviewfix1/
- RED_TEST: proto/mmaduel/web/check_web.mjs new D1-D7 checks (red on main), tests/mmaduel_screen_test.gd new checks (red on main)
- REGRESSION: check_web v14 / v15, check_v12..v15, check_answer2, mmaduel_rules_match / bots_match / run_match / data_sync tests,
  golden_path_test
- VISUAL: docs/reviewfix1/*_before.png, *_after.png (opened)

## Result
`docs/REVIEWFIX1_RESULT.md`: per defect the seed that shows it, the cause, the fix, the check. RESULT lines per check file; last
line `REVIEWFIX1 DONE`.

## Prior research
REVIEW608 (both reviews, their ev / numbered stills), MMAPORT4_RESULT (what the port carries), the 0.607.4 fix (page changelog),
KDHEAL1 / SIGNATURE1 (breath and Chop).

## What would a human do?
A QA lead takes the reviewers' defect notes, reproduces each with a seed, fixes the page and the game the same way, and adds the
check that would have caught it.

## Prefab check
None: our own page and port.
