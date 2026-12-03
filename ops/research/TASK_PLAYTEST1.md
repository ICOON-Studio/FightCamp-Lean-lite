# PLAYTEST1 - a standing agent playtester for the browser pages (S596)

Kind: playtest (no code change). Model: claude-opus-5-5. Discipline: boxing (fight4 + the turn idea). Read first:
ops/research/WORKER_S566.md, this brief, ops/research/PLAYTEST_PROTOCOL.md (how pros playtest: broad tasks, severity 1-4),
ops/research/FIGHT4_PLAY_S587.md (the last Claude bout), and the owner's two playtest reviews written by his own Claude chat:
ops/research/turnap3/PLAYTEST_REVIEW_S596.md and ops/research/turnap3/CHAT_REVIEW2_S596.md. Those two are the BAR: his chat
played the page like a player and found what our bot harness cannot see (help text teaching the wrong model, a crit on the card face
that differs from the resolver, a judge card that hides a 15-0 round). Do the same, every time a page version lands.

## Why
Owner S596: "isnt it good idea to have an agent playtest it on the browser ?" - yes. The bot harness measures balance; only a player
at the screen sees what the page teaches, hides or gets wrong.

## How (ON HIS SCREEN - his word, overriding the no-window rule for this task only)
Owner S596: "i wnat it on the browser so i can watch it play and see the flow". So:
- BROWSER: Playwright's own Chromium is NOT installed (no %LOCALAPPDATA%\ms-playwright; do not download it). Drive the installed Chrome:
  `p.chromium.launch(channel="chrome", headless=False, slow_mo=400)` - checked 3 Dec, Chrome 158 starts. launch() gives a fresh temporary
  profile, never his own. Start the browser in the MAIN thread (or catch and print a launch error): round 1 started it in a worker
  thread, the launch failed silently and every request hung for 10 minutes. Test the loop with one goto + one screenshot within a minute.
- Playwright (Python, installed) with a HEADED window: `headless=False`, `slow_mo` about 400 ms, viewport 1600x900, ONE window
  for the whole run (never open and close windows per bout; never his own Chrome profile, never the app's browser pane).
- Pace it for a watcher: about 1.5-2 s between actions, 3 s after a knockdown / round end, so he can follow each card and answer.
- THOUGHT BANNER: inject a small fixed box at the top-right of the page (position fixed, semi-transparent, does not cover the ring or
  the cards) and before every action write one plain line in it: what you see and why you choose this ("He is at 2 stamina - Check Hook
  now, it gains +10 on a gassed man"). He watches the flow through this line. Remove nothing else on the page.
- Pages at http://127.0.0.1:8797/ (fight4.html = the best version, turnap.html = his turn idea, guide.html = rules).
- Play like a new player: read only what is on screen (screenshot + page text after every action), decide from that, click the real
  buttons. Do NOT read the rules source before playing; read it only afterwards to check a claim, and mark each claim "seen on
  screen" or "checked in code".
- Order: fight4.html Silk v Iron, then Iron v Silk; then turnap.html Silk v Iron, Iron v Silk; then one bout with Ghost. Fixed seeds
  (`?seed=N&a=..&b=..` where the page takes them). Log every turn in ops/research/playtest1/<page>_<bout>.md: what you saw, what you
  chose and why, what happened. Keep 6-10 screenshots of key moments per bout (ops/research/playtest1/*.png).
- When all bouts are done, leave the window open on the last result for 60 s, then close it.

## Report (docs/PLAYTEST1_RESULT.md), the same shape as his chat's reviews
Verdict; how it was tested (table of the bouts and the cards); what the system actually does v what the UI implies (table); what
works and should be protected; what is broken or misleading; recommendations P0 / P1 / P2 (P0 = display passes before balance);
bugs and polish (each with severity 1-4); open questions. Score BALANCE, DEPTH and PLAY (fun) out of 10 - this IS a played build,
so PLAY is allowed - and end with the concrete list that would take each to 10/10, most important first.
Then compare with his chat's two reviews: what they found that you missed, what you found that they did not.

## Feedback loops
None: no rule or page change. One bout first as a trial of the Playwright loop, then the rest.

## Not allowed
No edits outside ops/research/playtest1/ and docs/PLAYTEST1_RESULT.md (TURNAP2 edits the turnap files, THINKLIFE5 the screen,
IRON1 the rules). No Godot. No questions. Do not stop or restart the page server.

## Contract
- OWNS: ops/research/playtest1/, docs/PLAYTEST1_RESULT.md, a scratch script in your temp dir (copy it into ops/research/playtest1/
  play.py at the end so the next round reuses it, headed and headless both by a flag)
- REGRESSION: none (no code touched)

## End
Last line of the result `PLAYTEST1 DONE`. `git pull --rebase` (never --autostash), commit by pathspec, push, stop.
