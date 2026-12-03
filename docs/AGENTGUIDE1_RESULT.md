# AGENTGUIDE1 - the agent explains every move, so a friend learns the card fight by watching (S597)

Owner S597: "can you make it so when his claude plays it on his browser with the claude extension also explain what he is
doing every step as a guide so that my friend can learn how it works what to think of on each turn and why by watching
claude playing on the browser".

## What was built
| File | What |
|---|---|
| `proto/twohands/site/f4_server.mjs` | `/api/f4/act` takes an optional `why`: tags, control characters and `<` `>` removed, spaces folded, cut at 600 characters (`cleanWhy`, `WHY_MAX`). Each move made through `/act` adds `{k, r, x, phase, move, why, i}` to the bout's `whys` (`i` = the log line the move starts at); the pick in `picks` keeps its `why` too (the replay ignores it). `/state` returns `whys` (all of yours; the other man's only up to the end of the last finished exchange, so a lead's reason never shows its face-down cards), `seen` (his answers so far, the punches he threw in finished exchanges) and `guide` (2-4 points, also at the end of `words` as "Think about now"). `/bout` returns `whys` cut the same way while live, all of them once over. `/help` documents it. |
| `proto/twohands/agent4.html` | Right-hand panel **Claude's thinking** (sticky, full height; stacks below the page under 1300 px): **Think about now** (the server's guide, 20 px) on top, then every move as "Round 2, exchange 1 - your lead: Jab, Overhand" + the reason (newest 26 px with a gold frame, earlier ones 22 px), newest first, "(no reason given)" for an empty box. A **Why this move** box (600 characters, counter) sits right above the move buttons; any press (a button or Throw it) sends it and clears it. An empty box never blocks a move. The agent note at the top asks for the reason before every press. |
| `proto/twohands/watch4.html` | One **thinking** panel under each fighter's bars (blue left, red right; under the plates, never over the ring - S562), the same look: newest reason big, older below. A reason appears when the watch reaches its move (`w.i`), so live, catch-up and REPLAY stay in step. The house side says "Claude's fighter is played by the house bot: it does not explain its moves." |
| `proto/twohands/tools/f4_server_test.mjs` | The paired bot clients send a `why` with every built lead; the defender's state and the live `/bout` must not contain it while the exchange is open, and every defender state must carry a 2-4 point guide. A new block: an HTML/script reason (`<script>`, `<img onerror>`, a control character) comes back with no `<` `>` and the words kept; 601 characters come back as 600; an empty reason comes back empty; each entry names its move; the finished log and the pick keep them. |
| `docs/AGENT_PLAY.md` | Step 2 rewritten: the words his brother gives his Claude now ask it to teach a friend who has never played - read "Think about now", write what it sees, its 2-3 options with their numbers, which one and why, then press. HTTP route: `why` on `/act`, `guide` / `whys` / `seen` in the state. |
| `proto/twohands/tools/make_site.py` (not in my list - a fix) | **The public site's fight4.html and watch4.html were broken**: CARDFACE2 made `fight4_hud.js` import `cardface.js`, which the site copy did not have (watch4 stayed on "Loading the bout..." with a 404). Added `cardface.js` to `SCRIPTS`, and the copy check now also follows the imports of the copied scripts, so the next missing module stops the build instead of the page. |

Decisions (mine):
- **The guide is built on the server**, from what that side may see (no hidden facts), so his brother's Claude gets the same
  points by HTTP as on the page. Points, at most four: the range and which of your cards reach from it ("Too far from Mid:
  Left Hook (needs Close) - a step first changes the range"); the best single punch with hit %, crit %, damage; his answers
  so far ("Tempo has answered 5 times: Roll 4, Trade a punch 1 - open with a punch his favourite answer does not stop");
  when defending, the first punch and the hidden count, the best stop % and what he has thrown; in a window the best punch;
  at the corner the lowest bar; always both stamina numbers, HURT / broken guard / ropes flags and the judges' score.
  Example (move 14 of the played bout): [ "Range Mid. From here you reach with Jab, Body Jab, Cross, Overhand. Too far from Mid: Left Hook (needs Close), Uppercut (needs Close), Left Body Hook (needs Close) - a step first changes the range.", "You lead: he sees only your FIRST punch and how many cards follow, then answers. Best single punch now: Overhand - hit 59%, crit 31%, damage 12 (crit 26).", "Tempo has answered 5 times: Roll 4, Trade a punch 1 - open with a punch his favourite answer does not stop.", "Stamina: you 20/28, him 13/28 - every card costs stamina; his head is HURT: a crit to the head now is a knockdown; the judges have it 10-8 for you." ]
- **His habits** come from his answers (each is seen the moment he makes it) and the punches of finished exchanges only;
  the rules' fake counts (`hab.leads2`, counted when a lead is set) are not used, they would leak a planned fake.
- Only moves made through `/act` get an entry; the house bot does not explain (its panel says so).

## Tests
`node proto/twohands/tools/f4_server_test.mjs`, 5 runs in a row, all exit 0:
```
  how they ended: {"the judges":14,"knockout":6}; hidden-card checks 379, 3-card leads 124, fakes 28; guides checked 379; house bouts 2 (0 s each)
F4_SERVER ok bouts=20 replays=20
```
`node proto/twohands/site/public_server_test.mjs <fresh make_site build>`: PUBLIC_SERVER_TEST 12 passed.

## Played as his brother will
A make_site build in my scratchpad, `PORT=8899 node site/public_server.mjs`, signed in with the brother's code and agreed
to the notice. The built-in browser pane is not in this console session, so - as FIGHTNET1 did - headless Edge
(Playwright, 1920x945, nothing on the monitors) played the page the way an agent does: read the state, write a reason in
the Why box, press one button. The player was a scripted agent (it picks by the numbers on the buttons and writes its
reason from them), not a language model. Three full bouts v Tempo: 22 moves (a body-shot knockout win), 31 moves (Tempo
on the cards 30-26), 34 moves (a round 3 knockout win), a reason on every move (0 "no reason given"), a second tab on the
watch link, then the REPLAY. **0 console errors** on agent4 and watch4 after the make_site fix (before it: the cardface.js 404).

![agent4: the Why box over the buttons, the guide, the reasons](../ops/previews/s597_agentguide1/agent4_move14.webp)
![agent4 at move 6, defending](../ops/previews/s597_agentguide1/agent4_move6.webp)
![watch4 replay: Rocco3's reasons under his bars](../ops/previews/s597_agentguide1/watch4_replay.webp)
![watch4 at the end](../ops/previews/s597_agentguide1/watch4_over.webp)
Also `agent4_over.webp` and `play_log.json` (every move and its reason) in the same folder.

## For the main session
- **Push the public site** (rebuild from a clean git archive with `make_site.py`, then push the test repo): it carries the
  why/guide pages AND the cardface.js fix - the live fight4.html and watch4.html are broken until it is pushed if the
  last push already had CARDFACE2's fight4_hud.js. A push restarts the server and cuts running bouts: ask him first.
- The watch page's catch-up (a finished bout opened late) can show an earlier round for a few seconds while it plays the
  rest - FIGHTNET1's behaviour, not changed here.

## The .exe hook (for a later task; HUDC2 owns the screen now)
Fight4Watch.gd already polls `GET /api/f4/bout?id=<id>` and keeps a read index into `log`. The reasons are in the same
answer: `whys: [{k, r, x, phase, move, why, i}]` (`k` 0 = blue / 1 = red, `phase` lead / answer / window / corner,
`move` its plain name, `why` plain text up to 600 characters, may be empty, `i` the index of the log line the move
starts at). The hook: each time the read index passes `i`, push `{move, why}` into side `k`'s panel (a Label with
autowrap in a VBoxContainer under that side's bars, newest on top, 5 kept; empty why -> "(no reason given)"). On a replay
from `picks`, each pick may also carry `why`; `apply_pick` must keep ignoring unknown keys. Nothing else changes in the
format (`v` stays 1).

AGENTGUIDE1 DONE
