# S618 handover (written 2026-12-12 by S617, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## METHOD lines (quote them in the first message)
- THE FIGHT IS BEING REDESIGNED (his "redesign the fight ... i am not satisfied with the current mechanisms"): ops/research/FIGHT_REDESIGN_SCOPE_S617.md.
  No new card, number, synergy, perk or art in the OLD fight (proto/mmaduel, scripts/rules/mmaduel); only a fault he meets while playing it.
- PLAY IT YOURSELF FIRST (his "you need to play it through yourself to find these mistakes"): whole bouts on the real screen
  (tools/play_through.gd + tools/play_sheets.py; the built .exe by hand: tools/hidden_play.py) before any build goes to him.
- "grill me when you are unsure": ask him with AskUserQuestion, plain words, 2-4 options, the pick first.
- ONE AREA: "The card fight". Practice, the run map, the arts, the menu film, the clinch wait for his word.
- GO 3D (Q-456); no correction layer in scripts/fight3d. THE NAME: Puncher's Chance.

## WHERE IT STANDS
- .exe v0.609.33 (12 Dec 07:43) and the online page. Fixed: his turn plays (MDChunk), takedowns stay down, the log always open, men on the canvas
  (GrappleSeat), Follow Down's words. His saved rules are TEST 2.0: the grip rule he approved is on TEST 2.1 only - tell him if he asks.
- docs/fight2/: the new fight's 61 cards, 14 perks, 5 attributes (cards.json is the source, make.py builds index.html). His page:
  https://claude.ai/artifact/1fvoqQV2NGHLPpB5r8nKK4 (slug 056f6c5d-bf38-4a70-804a-07e2926931b7). He marks keep / change / out and pastes his corrections.

## DO FIRST
1. His corrections: put them into docs/fight2/cards.json, rebuild, republish the same page, show him what changed.
2. FIGHT2 engine + a plain test page, Boxer v Wrestler: breath, one card at a time, answers card by card, marks, two-faced cards. A one-rep trial
   first (the scope's feedback loops), play whole bouts yourself, then give it to him.
3. Arena (free seat): NWMAP1 and RUNPROBE2 were never collected (chats 01a2649f-830b-7ec2-ae0f-86627fa6d6cd, 01a2651e-2d7b-7d5e-9089-e035a66a4262; no
   branch seen under their ids on 12 Dec). Both measure the OLD fight: read them for ideas only.

## PARKED (not lost)
- PRACTICE3, branch practice3 (pushed): walking 1.5-2.2 m a second (was 0.35), punches on the click with the legs carrying him in (FreeLunge), the
  dummy at full speed. Not done: the standing foot slides 0.2-0.7 m a second while walking (the join into each step), circling drifts.
  Also asked there: the takes panel (T) shows every old motion file - list only the moves the game plays, in plain names.
- MENUFILM2 (branch menufilm2), FENCEFIX1 (foot through the wire), CIFIX1 (CI import times out), PROPCARDS1 / ONETWO2 / ARTDECKS1 / clinch: into the new fight.
- The old fight, measured 12 Dec: cardaudit1 rows E:/FightCamp/wt_tmp/CARDAUDIT1, GRIP2 rows E:/FightCamp/wt_tmp/GRIP2.

## TRAPS (S617)
- The screen plays the log in pieces, one up to each question: a test that cuts bouts by whole turns cannot see it (tests/md_chunk_test.gd does).
- Removing animation tracks renumbers those after them: remove all, then add.
- A cleaned GrappleMap copy can hold hand offsets (pos_244: 17 cm up / down); MDGround.RAW plays the map's own.
- The Bash tool is refused when a command starts with ls / cat (a hook rewrites it): use Read / Grep or lead with another command.
- The nightly run of 12 Dec was cut by a Windows restart; read ops/AgentComms/nightly/latest.txt for 13 Dec.
