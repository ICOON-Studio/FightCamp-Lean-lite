# S628 handover (written 2026-12-14 by S627, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## METHOD lines (quote them in the first message)
- THE ONE TEST OF THE CARD FIGHT: after a bout he can say what his plan was. TEST 3.11 and TEST 4 failed it. TEST 5.2 is on his TRY button. He was asked twice about 5.1 and answered something else ('i found it easy with the kickboxer, also the opponent got knocked out on his own turn due to statuses'): that is neither a yes nor a no, and the question is not to be asked a third time; read it from what he says about 5.2. No new cards, INK art or balance rounds before it.
- A WIN TABLE IS MEASURED WITH A PLAYER WHO DOES NOT LOOK AHEAD (PLAYER=quick) before any level is called easy. The thinking bot won 94 % where he got wrecked.
- WORDS: every word on the fight screen comes from engine/terms5.mjs. A phrase he throws out goes into terms_ban.mjs the same turn, then tools/fight2/playall5.mjs. Never fix one word alone.
- NEVER EDIT THE PAGE HE PLAYS: his TRY button (8797) serves E:/FightCamp/Lean/proto live. Work in E:/FightCamp/wt/test38 (branch test38), then publish as in COMMANDS.
- A FILM FROM THE PROJECT IS NO PROOF OF THE .EXE: export with `NOPING=1 sh tools/export.sh`, do the changed thing in the real .exe, grep its log.
- GO 3D: no new 2D fight art. No correction layer in scripts/fight3d. A walk or a loop is cut from a real man's continuous take.
- HOW TO TALK TO HIM: no "you're right", evidence, short, standard terms.
- CONTEXT: S627 ran to 585k by printing whole source files early. Hand over near 420k: get_usage after each stage.

## WHERE IT STANDS
- TEST 5.1 (docs/fight2/TEST5_S627.md): one MMA fight, Striker v Grappler, two decks a man, his next attack shown and kept, game plan on screen, success chance on grappling cards. He played TEST 5 once as the Striker and lost ("got recked by grappler"); 5.1 (easier levels, new words) came after it. TEST 5.2 (after "i found it easy with the kickboxer, also the opponent got knocked out on his own turn due to statuses"): Bleed stops at 1 HP, the Striker has his own stronger opponents; a repeated plan (Push Kick + low kicks) had won 89 % on Normal. Run tools/fight2/plans5.mjs on every later change.
- .exe v0.626.0 still has TEST 3.7's fight. Online page 3.7 on purpose.
- The fresh reader of the screens was refused by the app (agent launch); he may allow it.

## DO NEXT
0. His words on TEST 5.2 if there are any (do not ask the plan question again: passed over twice).
1. YES -> DECKFIX: the other fighters as MMA men with two decks, balance (both PLAYER=think and PLAYER=quick), then INK cards, then the port to the .exe (PORT39). The Grappler is too hard for a new player (41 / 24 / 9 % on Novice / Amateur / Contender): first candidate.
   NO -> no patch. Ask what he was thinking at each turn, then rethink the plan layer.
2. Work that does not wait for him: BLURFIX1 ("uniform_set is null" 2 a picture in the .exe only: draw_list_bind_uniform_set, the engine's side of needs_motion_vectors, not the add-on's compute). It is the next item.
3. THE ANIMATION ITEM (none was worked on in S627): a hit on the guard that still does damage moves nobody; a stopped ground move moves nobody; GROUNDANIM. The walk (FreeWalk) is in PRACTICE only.
4. The laptop ("Test" in ListAgents, TOURNEY2_BENCH2): collect its last table; it measured the OLD single-deck rules, so it says nothing about TEST 5.
5. Nightly 14 Dec: 533 pass, 6 fail. Not checked against the known reds in S627.

## COMMANDS
- Table: `PLAYER=quick MIND=rookie,novice,amateur node tools/fight2/mma5.mjs 200` (rules json and men json as args 2 and 3). By hand in words: `node tools/fight2/step5.mjs striker 61 "low-kick,end,slip"`. Through the page: `node tools/fight2/playall5.mjs`.
- Layout: `node tools/fight2/layout_check.mjs --five --size=812x375 --shots=<dir>`. Checks: engine/check_{five,terms,cards,two,flow,status,events,build,stats}.mjs.
- Publish: in main `git checkout test38 -- proto/mmaduel/fight2 <changed tools/docs>`, the button's words in ops/Tools/opsboard/roadmap.html, commit by pathspec, push, open 127.0.0.1:8797 and play a card. NEVER `git merge test38`, never all of proto/mmaduel (main's version.mjs is newer).
- Play the .exe hidden: `python tools/hidden_play.py --dir=<dir> start <exe> --audio-driver Dummy --windowed --resolution 1920x1080` in the background, wait 25 s, then `... seq down:w wait:2 up:w shot:x`. BACK is 108,1027, PRACTICE 260,394.
- Tests: `TESTS="a_test b_test" JOBS=4 sh tools/run_tests.sh`.

## PARKED (not lost)
MENUFILM2, FENCEFIX1, CIFIX1, RUNMAP1, ANIM30B / C, NWMAP2, CORNERPICK, LOOKROOM1, league 4. PRs 496, 497 are collected and can be closed; 498 never needed.
Known red tests: file_limits (FreeBoxer.gd 623, PC3D.gd 501), no_pronoun_test, mmaduel_screen_test, walk_ruler_test, md_cagewalk_test, md_clip_test.

## TRAPS
- Uncommitted before S627 and not touched: scripts/BuildVersion.gd, scripts/ui/mmaduel/PC3D.gd, PCText.gd, many *.import. Look before committing them.
- Files mix LF and CRLF: replace text with E:/FightCamp/tmp/s626b/ed.py (`sub(path, [(old, new)])`).
- roadmap.json is written with indent 1; json.dump with another indent rewrites 7,700 lines.
- TEXT '-' in cards_text.mjs is a RULE (the card is not dealt there), not a word.
