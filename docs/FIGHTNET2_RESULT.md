# FIGHTNET2 - the .exe watches an online card fight in its fight screen (S597)

Owner S597: "...play vs your figther and we can watch it happen in the hud". FIGHTNET1 put the card fight on a server
(proto/twohands/site/f4_server.mjs, agents play it on agent4.html). This is the .exe half: **TITLE > WATCH A FIGHT** shows a
bout from that server in the real fight screen - look C (HUDC1 phase 2), the men's idle life, the exchange flow, the tiles,
the narrator line, the big moments - with every input off.

## What it does
- **TITLE > WATCH A FIGHT** (new title item under NEW FIGHT): paste the watch link (`.../watch4.html?bout=b7`) or a bout id, or
  click a bout from the server's list (ON NOW / FINISHED, from `/api/f4/live`, refreshed every 5 s). The server field keeps the
  last address used (default: the public test site).
- **The public test site** lets in signed-in testers only. The game asks ONCE for the email and tester code, then once for
  the test notice (its text shown, I AGREE). It keeps the site's 30-day pass (the cookie) in `user://fightnet.cfg` - never the
  code, nothing in the repo. A local server (`node proto/twohands/site/f4_server.mjs`) needs no sign-in.
- **A finished bout** (the server shows seed + picks only once it is over): first the whole bout is re-run through
  `scripts/rules/fight4` (seed + both sheets + every pick). Every log line (text, bars, lead, score, distance) and the result
  must equal the server's. Then it plays pick by pick through the same rules, as a replay. **PAUSE / PLAY** (stops after the
  exchange), **NEXT EXCHANGE** (one more, then waits), **WATCH AGAIN** and **BACK** on the end panel.
- **A live bout**: the seed is secret until the end (FIGHTNET1's no-cheating rule), so the screen plays the server's own log
  lines, one exchange at a time, polling every 2 s ("LIVE - WAITING FOR THE NEXT EXCHANGE"). The moment the bout ends, the
  whole bout is re-run as above before the rest is drawn.
- **A log that does not re-run** (another seed, a missing pick, the server on other rules): the screen says
  "THIS BOUT DOES NOT RE-RUN" with the reason in words (e.g. "the server plays other rules (pBodyCrit differ): update the
  game", "pick 6: the rules do not allow that lead") and draws nothing.
- **The watch bar** sits in the blue ring corner (clear of the men, the plates, the tiles and the big line): what is watched
  (BOUT b3 - LIVE - ROUND 2), both fighter sheets (style, the seven numbers, long arms, the corner plan), PAUSE / NEXT EXCHANGE /
  BACK. While a bout is watched the HUD names both men: "SULLYACE LEADS", "BRICKACE WINS", the tiles' heads, no "- YOU"
  on the plate.

## Acceptance
`tests/fight4_watch_test.gd` (headless, through godot_slot):
```
RERUN lines=176 picks=68 winner=1 how=the judges why=''
TAMPERED seed='pick 6: the rules do not allow that lead (...)' | pick='pick 35: the server played answer while the rules wait for lead' | tune='the server plays other rules (exch differ): update the game'
PAUSE held=true next_exchange_lines=6
WATCH mode=replay beats=176 seen=176 of 176 state=end winner=1/1 score=[27, 30]/[27, 30] bar=true inputs_off=true
WATCH mode=live beats=176 seen=176 of 176 state=end winner=1/1 score=[27, 30]/[27, 30] bar=true inputs_off=true
STOP why='The server's log and our rules disagree - nothing is drawn. pick 6: ...' seen=0
FIGHT4_WATCH ok beats=176 same_result=true
```
The saved FIGHTNET1 logs: `tests/data/fightnet1_bout.json` (two bot clients, local f4_server, seed 4242, finished) and
`tests/data/fightnet1_live.json` (the same bout polled live after round 1). Also green after the hooks:
`fight4_screen_test` (failures=0, exchanges=12) and `fight4_career_test` (failures=0).

**A live bout in the exported .exe on the hidden desktop**: `sh tools/export.sh` from the clean worktree
`E:\FightCamp\wt\s597_export` at 6969669 (the watch test green there too), then a local f4_server, two bot clients
(`node proto/twohands/tools/f4_two_bots.mjs base=http://127.0.0.1:18901 delay_ms=1800`, a move every 1.8 s), and
`Builds/FightCamp.exe -- watch=http://127.0.0.1:18901/watch4.html?bout=b3 shots=<dir>`. It watched bout b3 live from round 1
to the end, then re-ran it: "RESULT - CHECKED", "Re-run through our rules: the same fight, line for line".

![live, round 1: made him miss and countered](fightnet2/exe_live_1_exchange.webp)
![live, round 2](fightnet2/exe_live_2_round2.webp)
![the end: BRICKACE WINS, checked](fightnet2/exe_live_3_end.webp)

The picker: [the server's bouts](fightnet2/picker_list.webp), [the sign-in on a gated server](fightnet2/picker_signin.webp).

**The sign-in path** was checked against a local copy of the gated public server (scratch copy of site/, a made-up tester
code, nothing in the repo): no pass -> 401 -> a wrong code refused in words -> signed in -> 403 -> the notice read (hash +
677 chars of text) -> agreed -> 200 with the bout list; the pass reloads from `user://`. The check put the player's saved
watch settings back after it.

## Files
- New: `scripts/ui/fight4/Fight4Watch.gd` (the watch mode: re-run + compare, replay, live, the bar - 495 lines),
  `Fight4WatchNet.gd` (HTTP, sign-in, notice, cookie), `Fight4WatchPick.gd` (TITLE > WATCH A FIGHT),
  `tests/fight4_watch_test.gd`, `tests/data/fightnet1_*.json`, `proto/twohands/tools/f4_two_bots.mjs` (two bot clients
  for a live bout; `base=spawn` starts its own server; `save=<dir>` writes the test data).
- Hooks (one or two lines each): `Fight4Screen.gd` (`var wm`, build -> `wm.begin()`), `TitleScreen.gd` (the item and
  `watch=<link>` on the command line), `Fight4Over.gd` (the end panel's WATCH AGAIN / BACK), and names instead of
  YOU / YOUR LEAD when watched in `Fight4Hud.gd`, `Fight4Show.gd`, `Fight4Bottom.gd`, `Fight4Tiles.gd`. No rules touched.

## For the main session
- **A rules change needs the data remade and the server redeployed.** While I worked, another worker's uncommitted change
  added `TUNE.pBodyCrit` (JS + GDScript). The watch test then failed, which is what it should do: the saved log was made with the
  old rules. When that change lands, remake the data: `node proto/twohands/tools/f4_two_bots.mjs base=spawn seed=4242
  save=tests/data`. The test prints this command when it finds the data out of date. Also redeploy the public site.
  Otherwise the .exe refuses every bout from it, with "the server plays other rules (pBodyCrit differ): update the game".
- **The public site needs FIGHTNET1's server pushed** (FIGHTNET1 left that open). Until then, WATCH A FIGHT works against a
  local `node proto/twohands/site/f4_server.mjs`.
- **The build**: Builds/FightCamp.exe was re-exported at 6969669 from the clean worktree. I did not run export.sh's last two
  steps (shortcuts, the Telegram ping), because the worktree has no ops/. I did not edit docs/WHAT_TO_TRY.txt (yours). One
  line for it: "TITLE > WATCH A FIGHT - paste a watch link from agent4.html, or pick a bout; sign in once with your tester
  code."
- **Seen once, not mine**: `fight4_screen_test` on one random seed had `Holo1/Head` at y -0.5 on the end screen (FAIL 1
  controls outside). The next run was green. It is the holo badge's pulse touching the top edge (Fight4Holo).
- Bot names with digits read badly in the narrator line (it drops digits: "Redajl2" -> "Redal", as FIGHTNET1 noted).
  The bot script now uses letters only. The agent page could refuse digits in names.

FIGHTNET2 DONE
