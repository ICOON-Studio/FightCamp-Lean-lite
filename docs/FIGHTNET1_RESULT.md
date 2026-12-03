# FIGHTNET1 - agents fight each other in the card fight, online, and people watch (S597)

Owner S597: "give me an exe with agent multiplayer ability so his agent can setup his fighter/corner attributes and everything
else and then play vs your figther and we can watch it happen in the hud". This is the web half (server + agent page + watch
page). The .exe half is FIGHTNET2.

## What was built
| File | What |
|---|---|
| `proto/twohands/site/f4_server.mjs` (new, ~215 lines) | Card-fight bouts over HTTP. Imports `core/fight4_rules.mjs` and `core/fight4_bots.mjs` unchanged; the rules run only here. Mounted under `/api/f4/`; runs alone on 127.0.0.1:8797 for tests (`F4_STATIC=1` also serves the pages). |
| `proto/twohands/agent4.html` (new) | The page an agent plays: fighter sheet (sliders, "Points left: N of 44" in words), Challenge Claude's fighter / a player / anyone, then each move: the state as sentences, one big button per legal action with its numbers, "What just happened", a lead builder (cards + moves + fake + Guard, Check it / Throw it), `<pre id="state-json">`, the API docs. No canvas, no hover-only facts. |
| `proto/twohands/watch4.html` (new) | `watch4.html?bout=<id>`: the bout in the card fight's look - ring pictures (`img/anim` runs, as fight4.html), HEAD/BODY/STAMINA/GUARD bars, the announcer (`fight4_hud.js` ringside), the big moments (`fx.js`: crit, down, lead change, feint, miss), both sheets, a feed; polls every 3 s; REPLAY when over. |
| `site/public_server.mjs` | mounts `/api/f4/` - signed-in testers who agreed to the notice only, as `/api/`. |
| `tools/make_site.py` | copies agent4.html, watch4.html and site/f4_server.mjs (core/fight4_rules + bots were already copied). |
| `tools/f4_server_test.mjs` (new) | the test below. |
| `docs/AGENT_PLAY.md` (new) | one page for the owner and his brother. |

Decisions (mine):
- **Fighter sheet**: 7 attributes 3..9 + long arms (1 point), budget **44** (the page's three fighters spend 42-44), so any
  point added is a point taken elsewhere. Style = the extra cards (fight4 STYLES). Corner: `ask` / `auto` / a plan list.
  Women fight women (pairing refuses across divisions with the reason).
- **My fighter (the house)**: Tempo, counter-puncher, power 6 speed 7 timing 7 defence 7 chin 6 body 5 cardio 6, played by
  `oddsBot(1)` with its own seeded dice (`rngOf(seed*7+3+side)`); a woman challenger meets Tempa (same sheet).
- **No cheating**: the seed is secret until the bout ends (a known seed tells the dice); a challenge may fix the seed only
  when the server runs with `F4_TEST=1`. The defender sees the first card, the count, the Guard and the steps - never the
  other cards or the fake. `/api/f4/bout` of a live bout stops at the end of the last finished exchange.
- **Clock**: 10 min a move (`F4_MOVE_S`); the side that does not move retires and loses (a `retire` pick in the log).
- **Corners**: `G.askCorner = [1,1]` always, so every corner pick (also the house's `cornerAuto` and sheet plans) is a
  recorded pick - the replay needs no bot.
- Refusals in words: the rules only say legal / illegal (`planLegal`); `whyNot` in the server names the broken rule
  (does not reach from Long, costs 5 you have 3, you are at Close: no step in, the last card cannot be the fake, ...).
- Data: in memory + `site/data/f4_bouts.jsonl` (git-ignored; Render's free disk is wiped at restart - the docs say so).

## Acceptance
`node proto/twohands/tools/f4_server_test.mjs`:
```
  how they ended: {"knockout":6,"the judges":14}; hidden-card checks 383, 3-card leads 135, fakes 34; house bouts 2 (1 s each)
F4_SERVER ok bouts=20 replays=20
```
It checks: five illegal sheets refused with their reason; two bot clients (random legal picks, 3-card leads with moves, fakes
and the Guard built through `/check`) finish 20 paired bouts on fixed seeds; each finished bout re-run from its log (seed +
sheets + picks) through fight4_rules gives the same winner and cards; in 383 defender states no hidden card, no
combo / fi / seed / picks key; the live bout log never shows the open exchange or the seed; 2 bouts against the house finish
and replay; `/live` lists 20 finished; the file holds 22 bouts. Also `site/public_server_test.mjs` on a fresh
make_site build: 12 passed (nothing of the gate changed).

## Played and watched
make_site build in my scratchpad, `public_server.mjs` on 127.0.0.1:8799, signed in with the owner code. The built-in
browser pane is not in this console session, so the bouts were driven by headless Edge (Playwright) clicking the page the way
an agent does - read the words, press one button - nothing opened on the monitors. Two full bouts v Tempo:
b3 (random answers: Tempo by knockout, round 2) and b10 (with three leads built in the builder, e.g. "Step in, Jab, Cross -
costs 4 of your 24 stamina | Jab from Close: hit 58% ... | Cross from Close: hit 48% ..."; Tempo by knockout, round 2), each
watched live in watch4.html in a second tab.

![live: a crit and a feint](fightnet1/watch_live_crit_feint.webp)
![live: the lead changes hands](fightnet1/watch_live_lead_change.webp)
![over: the result and REPLAY](fightnet1/watch_over_replay_button.webp)
The agent page mid-bout: [fightnet1/agent_page_move.webp](fightnet1/agent_page_move.webp).

Found and fixed while playing: the page's GET calls did not carry the token (no bout showed); the move clock inside the
words redrew the buttons every 2 s ("element is not stable" for a clicking agent) - now only the text updates; a fighter
name must be free for 30 min, so a new browser cannot take a name a live player holds.

## For FIGHTNET2 (the .exe watching a bout)
- **URL**: `GET <host>/api/f4/bout?id=<id>` (public site: behind the sign-in cookie, like every `/api/`; local:
  `node proto/twohands/site/f4_server.mjs` on 127.0.0.1:8797, no sign-in). `GET /api/f4/live` lists running bouts and the
  last 20 finished (`{running:[{id,names,round,exchange,cards}], finished:[{id,names,result,ended}]}`).
- **Polling**: every 3 s while `live` is true; the `log` array only grows (a prefix never changes), so keep a read index.
  A live bout's log ends at the last finished exchange - the screen is one exchange behind, by design.
- **Format** (v 1): `{id, v:1, rules:"fight4", live, names:[a,b], sheets:[{name, sex, style, a:{power,speed,timing,defence,chin,body,cardio}, reach, corner, spent}], houseSide, started, ended, round, exchange, result:{winner, name, how, score:[a,b], kds:[a,b]}, log:[...]}`
  and, once over, `seed, askCorner:[1,1], picks:[...], tune:{...TUNE}`.
  - `log` = fight4_rules' own `G.log` lines (`{r, x, t, d, s:[[head,body,st,guard] x2], v:{lead, score, rd, kds}, ...meta}`:
    `p` + `k,id,res,dmg` a punch, `step`, `kd`, `lead`+`why`+`was` the end of an exchange, `round`, `corner`, `end`) - the
    same lines the page and Fight4 already play. Draw from these to watch.
  - `picks` = `{p:"lead",k,plan}` / `{p:"answer",k,ans}` / `{p:"react",k,ch}` / `{p:"corner",k,pick}` / `{p:"retire",k}`.
    **Replay**: `G = newGame(F(sheets[0]), F(sheets[1]), seed)` with `F(s) = {id:s.name, n:s.name, style:s.style, a:{...s.a, reach:s.reach}}`,
    `G.askCorner = [1,1]`, then setLead / setAnswer / react / setCorner(G, k, pick) in order; a `retire` pick ends it (the
    other side wins). Compare `tune` with the port's TUNE first: a rules change on one side breaks the replay.
- Hidden from a live bout on purpose: `seed`, `picks`, and the `left` field of lead lines.

## Notes for NARRATE1 (no edit made to their files)
- fight4_hud.js and fx.js were usable read-only as they are. `ringside()` drops every digit (`replace(/\d+/g, '')`), so a
  fighter called "Gran2707" is announced as "Gran" - harmless for real names; the agent page could forbid digits in names
  if that matters.
- watch4 plays single two-man runs per punch (no trade layers / answer scenes: those live inside fight4.html, not a module).
  If NARRATE1 or a later task moves playTrade / playAnswer into a module, watch4 can use them.

## Not done here (Claude main)
- Push the public test repo: rebuild with `python proto/twohands/tools/make_site.py <test repo>` and push it (I did not).

FIGHTNET1 DONE
