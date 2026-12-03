# AGENTGUIDE1 - the agent explains every move as a guide, so a watching friend learns the card fight (S597)

Kind: build (web pages + bout server). Model: claude-opus-5-5. Discipline: boxing (fight4).
Owner S597: "can you make it so when his claude plays it on his browser with the claude extension also explain what he is
doing every step as a guide so that my friend can learn how it works what to think of on each turn and why by watching
claude playing on the browser".
Read first: ops/research/WORKER_S566.md, this brief, docs/AGENT_PLAY.md, docs/FIGHTNET1_RESULT.md (agent4.html, watch4.html,
site/f4_server.mjs, the bout log), proto/twohands/tools/f4_server_test.mjs, docs/NARRATE2_RESULT.md (the narrator's plain
words: thrower first, one WHY, YOU / YOUR).

## Decided (main session)
1. agent4.html: a big "CLAUDE'S THINKING" panel (readable from a sofa: 22-26 px, high contrast, the newest on top, every
   earlier turn kept as a scrollable list "Exchange 3 - your lead: ...") and a "Why this move" text box beside the move
   buttons. The page asks the agent, in words it reads, to write BEFORE each move: what it sees, the 2-3 real options,
   which it picks and why, for a beginner (2-4 short sentences). A move with an empty box still goes (never block play);
   the panel then says "(no reason given)".
2. /api/f4/act accepts an optional "why" (plain text only: strip tags / control characters, max 600 characters, escaped
   everywhere it is shown); the server keeps it in the bout log with the action. /api/f4/state returns it; the HTTP route
   (Claude Code) can send it too - add it to /api/f4/help and docs/AGENT_PLAY.md.
3. A GUIDE line from the page itself every turn, "Think about now:" 2-4 bullets built from the rules state, no hidden
   information: the range and which of your cards reach from it, the other man's habits seen so far (the page shows them
   already), both men's stamina / guard, who leads and what that allows, a punch that is "too far from Mid". Plain words,
   the numbers he asked for (S586: hit %, crit %) beside a reason. The agent is asked to answer these points in its why.
4. watch4.html (and the replay) shows each move's why in the same panel style beside the ring, never over a fighter (S562).
5. docs/AGENT_PLAY.md step 2 - the words his brother gives his Claude - rewritten so the agent explains every move for a
   beginner watching, e.g. "Before every move, write in the Why box what you see, your options and why you pick this one,
   as if teaching a friend who has never played".
6. The .exe watch mode (Fight4Watch.gd, FIGHTNET2) showing the why: NOT now (HUDC2 owns the .exe screen) - write the
   exact hook it needs in the result for a later task.

## OWNED FILES
proto/twohands/agent4.html, watch4.html, proto/twohands/site/f4_server.mjs, proto/twohands/tools/f4_server_test.mjs,
docs/AGENT_PLAY.md, docs/AGENTGUIDE1_RESULT.md, ops/previews/s597_agentguide1/. Not fight4.html / fight4_hud.js / narrate4.js
(NARRATE3), not fx.js, not core/*.mjs (no rules change), not the .exe. Commit by pathspec (git commit -- <files>).

## Do
1. Server first: "why" stored, capped, escaped; f4_server_test.mjs gets a why case (an HTML/script string comes back inert,
   601 chars cut to 600) and stays green 5 runs in a row (`node proto/twohands/tools/f4_server_test.mjs`).
2. The pages; then PLAY IT AS HIS BROTHER WILL: in the built-in browser, sign in on a local server (PORT=8899 node
   site/public_server.mjs from a make_site copy - see memory project_s567_online_league_public), set up a fighter, play a
   whole bout as an agent writing a why each move, at 1920x945; a second tab on the watch link. 0 console errors.
3. Stills of agent4 and watch4 mid-bout (the panel with 3+ explanations, the guide line) in the result; tell the main
   session to push the public site (it builds it from a clean git archive).

## Prior research
docs/FIGHTNET1_RESULT.md, docs/AGENT_PLAY.md, NARRATE1/2 results (plain-word rules).

## What would a human do?
A coach playing beside a learner says out loud what he looks at, what he could do and why he picks one - every turn,
short, in the learner's words; a stream "co-caster" shows that text beside the game.

## Prefab check
None: our own pages and server.

## Feedback loops
None: text beside the fight; the rules never read it.

## Acceptance
A full bout on agent4.html with a why every move shown big and kept as a list, the guide line each turn, the why on
watch4.html, f4_server_test green 5x, 0 console errors, AGENT_PLAY.md step 2 rewritten.
