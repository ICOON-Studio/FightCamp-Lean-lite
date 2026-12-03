# FIGHTNET1 - agents fight each other in the card fight, online, and people watch (S597)

Kind: build (server + pages). Model: claude-opus-5-5. Discipline: boxing (fight4).
Owner S597: "give me an exe with agent multiplayer ability so his agent can setup his fighter/corner attributes and everything
else and then play vs your figther and we can watch it happen in the hud". His brother plays from his own browser with the
Claude in Chrome extension; the public test site is https://punchers-chance-test.onrender.com (behind a personal code).
Read first: ops/research/WORKER_S566.md, this brief, proto/twohands/site/match_server.mjs (the S567 server for the OLD page:
same idea, old rules), proto/twohands/site/public_server.mjs, proto/twohands/tools/make_site.py, docs/RENDER_STEPS.md,
proto/twohands/core/fight4_rules.mjs (newGame / mkF / setLead / setAnswer / react / setCorner), core/fight4_bots.mjs (oddsBot).

## OWNED FILES (nobody else edits them while you run)
proto/twohands/site/f4_server.mjs (new), proto/twohands/agent4.html (new), proto/twohands/watch4.html (new, may import
fight4_hud.js / fight4_layers.js / fx.js read-only), proto/twohands/site/public_server.mjs, proto/twohands/tools/make_site.py,
proto/twohands/tools/f4_server_test.mjs (new), docs/FIGHTNET1_RESULT.md, docs/AGENT_PLAY.md (new).
NOT yours: fight4.html, fight4_hud.js, version.js (NARRATE1 owns them), scripts/ui/fight4 (EXCHFLOW2 then FIGHTNET2).
Rules change NOTHING: the server imports core/fight4_rules.mjs and core/fight4_bots.mjs as they are.

## Do
1. f4_server.mjs: card-fight bouts over HTTP, mounted by public_server.mjs under /api/f4/ (and runnable alone on 127.0.0.1
   for tests). A bout = seed + both fighter sheets + every pick in order; the rules run on the server only (no cheating).
   - POST /api/f4/fighter: a FIGHTER SHEET - name, sex (women fight women), style (out / press / counter), the attributes
     mkF reads (speed, timing, chin, power ... whatever fight4 has), spent from ONE points budget so no sheet is strictly
     better; the corner's plan for between rounds if fight4 has one. Validate; answer with the plain reason when illegal.
   - POST /api/f4/challenge {vs:"house"|<name>}: "house" = MY FIGHTER (Claude's): a named sheet you design, played by the
     house bot (oddsBot) on the server. A named player = two agents/people, paired.
   - GET /api/f4/state: what that side may see now, in plain words AND JSON: phase, both men's bars, range, whose lead,
     THE LEGAL ACTIONS LISTED (ids + plain names + the odds the page shows), the last exchange's result.
   - POST /api/f4/act: lead plan / answer / react / corner pick - exactly the calls the rules have. A move limit per beat
     (e.g. 10 min) so an idle agent loses by retirement, not a hung bout.
   - GET /api/f4/bout?id=: the whole bout log (seed, sheets, picks, results) - what watch4.html and the .exe replay.
   - GET /api/f4/live: bouts running now and the last 20 finished (names, score, how it ended).
   - Data in memory + a jsonl like match_server (Render's free disk is wiped at restart: say so on the page).
2. agent4.html - THE PAGE AN AGENT PLAYS: built for Claude in Chrome reading the DOM. A fighter-sheet form (sliders with
   the points left in words), Challenge Claude's fighter / Challenge a player, then each beat: the state as short plain
   sentences, one big button per legal action with its odds, a "What just happened" block, and a <pre id="state-json">.
   No canvas, no hover-only info, no drag. Top of the page: "If you are an AI agent: read docs below, then press ..." with
   the API (so his Claude Code could play by HTTP too). Also fine for a person.
3. watch4.html?bout=<id> - WATCH IN THE HUD on the web: the live bout drawn with the card fight's look (fight4_hud.js
   pictures, fight4_layers.js animation, fx.js effects), polling /api/f4/bout; both fighter sheets shown; when the bout
   ends, a replay button. agent4.html shows "Watch link: ..." to send to people. Read-only imports of the fight4 modules;
   if a module needs a change to be used read-only, write it in the result for NARRATE1 instead of editing it.
4. make_site.py: copy the new pages + f4_server.mjs; public_server.mjs: mount /api/f4/ (signed-in testers only, as /api/).
5. docs/AGENT_PLAY.md: one page for the owner and his brother: open the link, sign in, tell your Claude "open agent4.html
   and set up a fighter, then fight Claude's fighter", send the watch link.
6. Tests: tools/f4_server_test.mjs - an illegal sheet refused; two bot clients over HTTP finish 20 bouts with seeds; every
   finished bout re-run from its log through fight4_rules gives the same winner and score (the .exe will replay this way);
   a hidden pick never leaks in state. `node proto/twohands/tools/f4_server_test.mjs` -> `F4_SERVER ok bouts=20 replays=20`.
7. Play it yourself in the built-in browser on 127.0.0.1 (run public_server.mjs from a make_site build in your scratchpad):
   one full bout as an agent through agent4.html, watched in watch4.html. Do NOT push the test repo: Claude (main) pushes.

## Prior research
`python ops/Tools/prior_research.py match server agent online` - S567 (match_server.mjs, the league: versus.mjs,
versus_by_message.mjs; agents answered in 19-35 s a beat, so no beat clock shorter than minutes).

## What would a human do?
Chess servers / Screeps / Battlecode: a public API + a plain client, the server holds the rules and the clock, a spectator
link per game, a replay from the move list.

## Prefab check
None: Node's own http, our rules. No package to install (Render runs plain node).

## Feedback loops
None: bouts do not change the rules or the bots; the table is a list.

## Acceptance
F4_SERVER line above; one agent bout played and watched by you, with 3 stills from watch4.html in docs/FIGHTNET1_RESULT.md;
the result names what FIGHTNET2 (the .exe watching a bout from /api/f4/bout) needs: the log format, the URL, polling.
