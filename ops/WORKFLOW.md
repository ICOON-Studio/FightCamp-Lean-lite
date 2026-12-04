# FightCamp - workflow gates (trimmed S598)

Trimmed on 2026-12-04 (owner S598, asked "Should I trim the workflow rules page down to the rules still in force?": "Yes, trim
it"). The full page as it stood, with every incident story and the old repo's rules: `ops/research/WORKFLOW_FULL_S597.md`
(reasons per rule: `ops/research/RULES_HISTORY.md`). Where this page and CLAUDE.md disagree, CLAUDE.md WINS. No gate script
was changed: rule_guard, heat_governor, idle_guard, the watchdog and the board checks enforce what they did before.
The game is the repo root (`scripts/`, `tests/`, `sh tools/run_tests.sh`); the workflow lives in `ops/`.

## 0. Gates at a glance
- PC: `ops\Tools\pc_watchdog.ps1 -Once` before every heavy job; RED = do not start (s4).
- SCREENS: nothing opens on the operator's monitors - file tools only, windowed Godot only on the hidden desktop (s4).
- VISUAL: `.claude/skills/visual-gate/SKILL.md` - red on the shipped clip first, game-camera stills, the operator closes it (s2).
- TESTS: parse check first; only the tests the change touches; the exit code alone is not a pass (s6).
- GIT: explicit `git add -- <files>`; never bare stash / reset --hard / checkout . / clean / add -A (s7).
- AGENTS: launch through the launchers (Idle priority, hidden), seeded worktree, live_runs.json at launch and landing (s8).
- OPERATOR: ask only money / taste / scope; every question on the board with `--attach`; never end a turn mid-stage (s2, s3).

## 1. Objective
- Finish the agreed release (the whole game); `roadmap.json` `objective` holds his words. Resume from the recorded next action;
  judge progress by playable milestones; never make a new roadmap or reopen a settled decision without new evidence.
- No date (operator S151: "chill with the demo remove the deadline"): quality over the calendar.
- Settled decisions: `ops/research/DECISION_LEDGER.md` and `ops/AgentComms/route_decisions.json` (quote it, never from memory).

## 2. How to work
- Carry on from roadmap `now.next_action` without asking. Ask him ONLY about money, taste (he watches or plays) or scope.
- CLAUDE IS THE DEVELOPER (operator S194: "i have no clue on game development [...] you are the developer"): code structure,
  refactors, tooling, tests and agent workflow are decided and done, then reported. Never a technical choice dressed as a
  question. Spot structural debt yourself and queue the fix.
- PACE: no mid-stage reports; one short report at the end of a stage: what now works, the evidence, what is next.
- NEVER IDLE (operator 2026-09-30): a turn does not end mid-stage; finishing an item is not a reason to stop - the next tool
  call after a commit starts the next queued item. Stop hook `ops/Tools/idle_guard.py`; `idle_guard.py ok "<reason>"` only
  before asking him money / taste / scope. A turn ends when the queue is empty, the next item needs him, or the context is full.
- A defect you notice, you fix now. The backlog is for features and cleanup.
- FOCUS CAP (operator S220): at most 14 FOCUS rows in the queue; a new row enters when one leaves; PARKED rows need his call.
- PRIMARY SOURCE BEFORE ACTION: before writing a task, stopping a route, merging or discarding a branch, or telling him what
  exists, open the primary source (files, branch diff, git log, live tool state) and say which you read. A summary is a
  pointer, never evidence. Open the stills, renders and logs before trusting a gate.
- A VISUAL FIX IS DONE ONLY ON THE GAME'S CAMERA (S161): a body / glove / animation task closes on a still from the game's own
  camera in the poses the game shows, opened by you, plus his OK. A test closes nothing visual alone and must first go red on
  the shipped tree. No feet-only stills (S191): both men head to feet in frame. No gym still with a drawer or pop-up open (S275).
- NO DEFAULTS WITHOUT DIRECTION (operator S213): an open design / number / look question goes to research, real-world numbers,
  an agent or a skill first - never an average.
- RESEARCH IS MEMORY: `python ops/Tools/prior_research.py <terms>` before any brief or study; every brief carries
  `## Prior research`, `## What would a human do?` and `## Prefab check`.
- Be concise. Plain words, no option letters. Quote his rulings verbatim.

## 3. Session start and end
- START: `git pull && python ops/Tools/agent_comms.py start` ONCE, then `NEXT_SESSION_PROMPT.md`. State the queue in the first
  message, then work `now`. Runs in flight are YOURS: do not relaunch, collect them when they land. Never ask what to work on.
- FIRST MESSAGE ALSO: every open board question and roadmap `awaiting_operator` item (operator S181); each new board answer
  and each new comment on a still, quoted, then acted on (S182, S192).
- QUESTIONS go on the board: `python ops/Tools/agent_comms.py ask "<text>" --options "a|b"`; an approval carries what he
  approves (`--attach <doc.md|still.png>`, S191).
- AGENT SWEEP (operator S164): in the first 15 minutes give every free seat a self-contained queue item.
- NIGHTLY: read `ops/AgentComms/nightly/latest.txt`, diff its failing set against the last check in roadmap `NIGHTLY1`; report
  only a NEW red test or a landed fix (operator S159: "why you keep repeating this every session").
- A session keeps working stage after stage and hands over only when the context is nearly full or every queue item needs him
  (operator S400: "do it 420k"; S518: there is no one-stage-per-session rule).
- A STAGE SHIPS WHOLE: digest `ops/research/S<n>_DIGEST.md`, roadmap `now` written as a DECISION (never a menu), queue, board
  `plan`, `route_decisions.json`, memory, then `python ops/Tools/agent_comms.py ship`.
- OPS BOARD AT EVERY WRAP-UP (operator S178): `plan`, `live_runs.json` (finished runs out to the archive, running ones in),
  the queue; then check 127.0.0.1:8787/api/roadmap serves it.
- HANDOVER (last message): the queue as it stands, ONE line proposing the next session's model + effort with the reason, then
  ONE `bash` block and nothing else: `git pull && python ops/Tools/agent_comms.py start`. NEXT_SESSION_PROMPT.md is REWRITTEN,
  never appended to, and stays under 25 KB (S598).
- Stills and videos he should see: SendUserFile AND `python ops/Tools/review_add.py --stage S<n> --rating "<score, who>"
  --title "<what it shows>" <file>` (operator S192: he comments at 8787/review).
- Read big files in windows, never whole. Connectors not needed for the task stay off.

## 4. Safety (PC, processes, disk)
- LIMITS: CPU never above 84 C. Watchdog RED = 84 C held 2 min, 88 C at once, CPU 92%, commit < 4 GB, E: < 10 GB free or writes
  > 250 ms (AMBER 74 C / 60% / E: < 20 GB). Live meters on the board (/pc). Before ANY heavy job (Godot test, render, agent
  launch, big download): `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once` - exit 1 means
  do not start; tell him what is RED. Never scan a whole drive.
- ENFORCED: `ops/Tools/rule_guard.py` (PreToolUse hook) blocks `_console.exe`, the forbidden git commands and any Godot / test /
  agent start on RED; `ops/Tools/heat_governor.ps1` suspends the newest Godot on RED and resumes it on GREEN
  (`ops/Tools/proc_pause.ps1 -Id <pid> -Action suspend|resume` by hand).
- DRIVES: C: NVMe - keep free, nothing new. E: SATA SSD - the project and agent worktrees (`E:\FightCamp\wt`); worktrees are
  retired by the 30-min job (`ops/Tools/worktree_retire.py`, log `ops/AgentComms/retire.log`), dirty or unpushed ones are HELD,
  ZIVA never. D: is OFFLINE (failing): nothing there.
- NOTHING OPENS ON HIS SCREENS (operator 2026-10-02): images and videos are opened with the FILE tool only - never start /
  Invoke-Item / explorer / a viewer app. Every brief says so. Never delete `ops/AgentComms/allow_viewers.flag`.
- GODOT: headless for tests (never `_console.exe`, `--audio-driver Dummy`); windowed only on the hidden desktop
  (`python tools/hidden_desktop.py run ...` or `ops\Tools\godot_hidden.ps1`); Godot jobs go through `ops/Tools/godot_slot.py`.
  Never kill Godot by image name - by PID or command line only. Two windowed renders never at once.
- AGENT LAUNCHES: the watchdog before EACH launch is the gate - GREEN or AMBER launches, RED does not; Idle priority, hidden.
- SCHEDULED TASKS: restart the board or watchdog only with `Start-ScheduledTask` after stopping the PID; every task starts
  `conhost.exe --headless powershell.exe ...` (a bare powershell.exe task opens a terminal window).
- BROWSER: his Chrome (signed in) for any site that needs his login, through the Claude-in-Chrome tools; `tabs_context` first,
  reuse the tab on that site, close what you opened. The built-in pane is for localhost previews.
- DOWNLOADS: check what is already on disk first (operator S215); an approved batch is done whole in one run.
- One blocking wait per thing you wait for; kill a waiter before deleting what it watches; absolute paths in redirects.

## 5. Fixtures and measurements (operator rules, no exceptions)
- NEVER TEST IDENTICAL FIGHTERS: two fighters differ in stats, techniques, frame, plan. A measurement names its population in
  its own output. Only the determinism tripwire reuses a seed.
- A FIGHTER IS LEGAL FOR HIS RULESET: differ by style and attributes inside the ruleset, never by removing techniques it
  permits. Females never fight males; booking matches weight class.
- Ground realism tests in real studies first; bound values, never gate an exact count or an extremum; every fix has a control
  arm that cannot share the bug; a green instrument must be able to read worse.

## 6. Tests
- Parse check before any test (a parse error hangs a headless test; rc=124 = hang).
- TIERS: research only - no gate; a new test file - parse + that test; a script edited - parse, the focused test, then the
  tests of the systems it touches. Never the full suite in a session (it runs at 05:00; CLAUDE.md "How we work" 6).
- ONLY WHAT WE USE (operator S249): run the tests that play the game path the diff touches.
- `sh tools/run_tests.sh` with JOBS=4 on a GREEN idle PC, JOBS=2 beside agents. Wait on the runner's own exit, never on a
  string in its output.
- The exit code alone is NOT a pass: a SCRIPT ERROR, the test's own FAIL line or no output is a fail. Leak lines are not.
- Headless runs keep the game switches OFF (the control arm); `-- as_game` plays the game the player gets.

## 7. Commits and git
- REPO: `ICOON-Studio/FightCamp-Lean`, branch `main`. Push on every completed task, once per task (not per commit).
- Stage explicit paths; `git status -s` first (another session's work may be staged); beside other workers commit by pathspec
  (`git commit -- <files>`). Never `audio_exports/`. Never a bare `git stash` / `reset --hard` / `checkout .` / `clean`.
- A script's `git fetch` in this checkout takes `--no-write-fetch-head` (S410).
- ACTIONS MINUTES (operator S380: "careful to not run out of actions on github"): never add a schedule or widen a matrix;
  pushes touching only ops/, docs/ or .md skip ci; renders belong on the PC.
- AGENT BRANCHES: merge by DIFF after `python ops/Tools/check_workflow.py branch <branch> <task>` passes - never whole files
  from a branch. FAST LANE: a PR that only ADDS a pure module + its test goes through `python ops/Tools/auto_collect.py <pr>`
  once its CI is green; unattended merging stays OFF until he arms it (S249 "Push, merge off").
- Other sessions may be alive: check `git log` before assuming the tree is yours.

## 8. Agents
- The OPS BOARD (127.0.0.1:8787) is the roster authority; per-seat details in `ops/AgentComms/roster.json`. Roles: CLAUDE.md
  "Agent roles". A seat's account and quota are his business (S197) - except a seat he says is out (CLAUDE.md, `out_until`).
- DELEGATE BY DEFAULT (operator S222: "delegate as much work as possible"): every queue row an agent can do goes out in the
  first hour; Claude briefs, reviews, merges and makes the taste calls. Headless work goes to cloud seats first; the PC keeps
  GPU work (stills, Cascadeur, windowed Godot) and merging. No Claude subagent for a search one grep answers.
- A TASK is `ops/research/TASK_<id>.md`, self-contained: spec, owned files, the parse check, the one test command, a `Model:`
  line, a `Discipline:` line, the `## Contract` block (OWNS / RED_TEST / REGRESSION / VISUAL), `## Feedback loops` for a design
  or probe (CLAUDE.md), and the names of the exact functions the GAME runs. It starts with a test that is red on main.
- LAUNCH: console workers with `ops\Tools\claude_cm.ps1`; shell agents with `ops\Tools\agent_window.ps1 -Title <t> -Command
  ops\Tools\<agent>_task.cmd -ArgumentString "prompt|workspace|out"`. One worktree per agent on E:, SEEDED first
  (`ops\Tools\seed_godot_cache.ps1 -Worktree <wt>`). Update `ops/AgentComms/live_runs.json` at every launch and landing.
  Caps: CLAUDE.md "Agent roles".
- COLLECT the same session a run lands: read the transcript and the diff, never the rc; relaunch the seat in the same turn.
  Every brief asks for `RESULT: tests/<x>_test.gd -> <exact pass line>` lines. While waiting on agents, arm the Monitor on
  `python -u ops/Tools/agent_events.py 60 quiet` - never poll by hand, never type a 'started' time by hand.
- CHAT SEATS (Kalli, John, Maria, Dola): questions, research, design - never code (their page text loses indentation). Between
  sessions: `python ops/Tools/seat_queue.py add --seat <name> --brief <file>`; `start` prints SEAT ANSWERS. Grok bots through
  `python ops/Tools/gbot.py`, never bare gbot.
- ARENA: works on the public code-only mirror (`ops/Tools/lite_mirror.py`); a NEW chat per task; Claude reviews and merges -
  never Arena's "Merge PR" button. It deletes tests to go green: read the CI log yourself (`ops/Tools/ci_arena.py guard`).
  Everything sent there is PUBLIC.
- GOOSE: cloud issues with label `goose`, at most 3 a day and 2 in flight (Actions minutes).
- LUDO: assets and a second opinion on an uploaded still (D49); pictures are UPLOADED, never described (operator S220).
- A blind contract test is written from the contract, never from the implementation; prove it with mutants.
- How each tool is driven: `ops/AgentComms/AGENT_TOOLS.md`.

## 9. GDScript traps
- Read `ops/research/GDSCRIPT_TRAPS.md` before writing GDScript.

## 10. Product rules
- NEW FEATURES SHIP ON (operator S221: "everything new built i want it defualted to on"): `GameSwitches.GAME_ON`, read with
  `GameSwitches.on()`; plain `--script` tests stay the OFF control arm.
- The facility is a "gym"; a fight camp is only the pre-bout preparation. Organisations and tournaments real; fighters fictional.
- Assets ripped from other games never ship. Keep asset files light. Gym art is bright and alive.
- Check for prefabs (Asset Library, GitHub, itch, Fab, Mixamo, datasets) before building anything new; name the licence.
- Gym camera, rooms, items and build mode follow `ops/research/TWOPOINT_ALIGNMENT.md` (operator S244).

## 11. History
- Incident stories, retired rules, the old repo's rules: `ops/research/WORKFLOW_FULL_S597.md`, `ops/research/RULES_HISTORY.md`.
