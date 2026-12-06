# S605 handover (written 2026-12-06 ~22:10 by S604, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page. Digest: ops/research/S604_DIGEST.md.

## METHOD (quote in the first message)
- THE CARD FIGHT'S CORE (S604, LEVERS_SCOPE_S604.md): ONE ANSWER DOMINATES AND EVERY CHOICE IS TOO SMALL - one fixed plan
  (body jab, body hook, rear hook, step in + block the zone of his shown first punch) wins 72%; no read, effect, card or upgrade
  moves a bout by 5. No new READSTRIP / SYNERGY / PROGRESS / LOCK patch round until the scope is built: LOCK3 (running) ->
  LEVERS1 -> re-run what waited. Board Q-423.
- OVERHAND / MOTION: lift from real HD side-view video (Cartwheel), never key by hand; his eye closes it. What SHIPS must be
  lifted from video we film ourselves (broadcast footage is not ours - Cartwheel's terms, section 4.4).
- THE REAL-TIME FIGHT (the mix) stays PARKED; the card fight is the game's fight. The roguelike run is DESIGN ONLY.

## WHERE S604 ENDED
- Merged: READSTRIP2 (failed), PROGRESS7 (the 72% plan), RINGCLICK1 (click page), SYNERGY2B (failed, by diff: result only),
  LOCK2 (FAILED its bar; its lead set E2 ported to both homes), LIVEGUARD6 (waiting men round 3 + 4 in both homes, his Q-418/421).
- His asks done: Feint from the first click, any slot but the last (web; the .exe had it); a NOT THROWN tile shows why, the
  verdict names the punches that never came (the booth keeps "it landed first"); WON IT FOR YOU / WON IT FOR <HIM>; the ? page
  (fight4_q.html, make_q.py) as a classic board, his 4 over your 4; the women's overhand from the HD lift. Page v0.604.4.
- The run (his Q-416/417): RUNSCOPE -> RUNDESIGN3 (nine RUN_*_S604.md pages + overview) -> critics A 5/4, B 6/5 (docs/runcrit1)
  -> RUNDESIGN4 answered every item (docs/RUNDESIGN4_RESULT.md); six pages need LEVERS before they can reach 7.
- FREELOCAL1 (his video's tools): ops/research/FREELOCAL1.md - ZONOS3-Mini (narrator voice, MIT/Apache) first; RGBMocap only
  with GEM-X; MiniMax / 4DAnyone no.
- KNOWN, NOT REPRODUCED: his screenshot showed "IRON - 4" over a COUNTER Jab during Iron's lead (the rules give a counter only to
  the defender). Reproduce from a live bout (fight4.html?fast=1, block every lead, wait for his feint + your counter window).

## RUNS (check each at the source)
| Run | Where | Collect |
|---|---|---|
| LOCK3 | tab c4, wt/lock3 (session lock3-80) | the zone answer: measure, BLOCKFADE / ZONESWITCH / SHOWNOT; bar best fixed plan <= 60 both levels; port the passer by diff, both homes |
| PRACTICE1 | tab c5, wt/practice1 (session practice1-6a) | LANDED 22:17 "PRACTICE1 DONE": read its report in the tab, merge by diff (it also edited scripts/ui/TitleScreen.gd - title opens the room); films ops/previews/s604_practice1/practice1_side.mp4 + _follow.mp4, sheets docs/practice1/ - open them, then to him; side film 11-17 s cuts the boxer at the left edge |
| GROUNDFIX7 | Ziva, wt/ZIVA_LEAN, chat 127.0.0.1:7012 | head/face lever, last 94 positions |
| DEFENCE7 | Arena (cloud chat 01a2497e-...) | silk habits that fire, readable COVER, the learner at 960 bouts |
Idle S603 sessions still open: ringclick1-ef (done; its next step - the ? board in the click page - waits on LEVERS).

## WAITING ON HIM (board)
Q-422 Cartwheel after the trial (~13 Dec; Basic $16 / Pro $50); Q-423 fix the core first; Q-424 cards into the ring (8 / all);
Q-425 after the title; Q-426 trait slots; Q-427 bosses drawn / fixed; Q-428 money in a run; Q-429 cost of a double day.

## NEXT (in order)
1. Collect LOCK3 when it lands; on a pass port it (both homes, golden fingerprints), then brief LEVERS1 (LEVERS_SCOPE phase 2).
2. RUNCRIT2: two fresh critics on the run round 2 (TASK_RUNCRIT1.md as the model) once LOCK3's fight is in.
3. Collect PRACTICE1 (LANDED, see RUNS; his "would it be possible to have direct control like in action games" -> "Yes, brief it"); the .exe for his playtest only when he asks.
4. ZONOS3-Mini trial: 10 narrator lines beside our current voice, to his ear (re-read the weights licence first).
5. His mark 2 on the overhand (the hit man covers with ONE glove) - a reaction take; the .exe export only when he asks.
6. Ludo is paid until ~11 Dec: give it asset work (card art / sounds) once a design is approved.

## Traps (S604)
- The board's `ask` refuses > 20 words, options > 5 words, attachments > 4 lines of 120 chars.
- A worktree's branch merge of version.js conflicts every time: put the newest version on top, renumber.
- make_q.py rebuilds fight4_q.html from fight4.html: re-run it after every fight4.html change.
- resolve_why.json is the web half of two .exe tests: re-run proto/twohands/tools/resolve_why_dump.mjs after any rule or why change.
- A longer booth line can overlap the replay words: fight4_screen_test catches it ("replay words on the booth").
- Never `git checkout --` the roadmap.json mid-session: other processes write it (S604 lost their uncommitted lines once).
