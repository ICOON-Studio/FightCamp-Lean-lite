# KICKFIGHT1 - the kickboxing fight, web and .exe (S597)

Owner S597: "how do we add kickboxing fight next and fix the progression ?" - this is the kickboxing half (TASK_KICKFIGHT1).
Prior research followed: KICKFIX4's verdict (the limp loop capped, a checked low kick costs the kicker) carried as fight4m's tuned
numbers; ops/research/topics/kicks_legs.md.

## What now works
- WEB (part A, c060e3fe9): fight4.html?deck=kickboxing; DECKS > KICKBOXING > PLAY is READY. One engine, two decks
  (newGame(a, b, seed, deck)). The kickboxing deck = the punches + Low Kick, Body Kick, Head Kick, Teep, Knee.
- .EXE (part B, this branch): the same deck in scripts/rules/fight4 (F4Kick.gd + F4Core / F4Rules / F4Finish / F4Corner /
  F4BotSim), TITLE > DECKS > KICKBOXING > PLAY opens the fight with it (DecksScreen.play_deck -> F4Kick.deck_pick), the hand
  groups HEAD / BODY / LEGS, a LANDED kick shows its painting large over the ring (a stand-in until part C renders kick frames).
- The kick paintings (assets/fight4/cards_b/kb_*.webp) had been committed without Godot .import files, so the .exe showed blank
  kick cards and an empty stand-in. Imported; the .import files are committed.
- The stand-in drew UNDER the ring men; it is now on top (z 100). And it showed a kick LANDING for a jammed kick - now only a
  hit or crit shows the painting (every painting we have is a landing). Jammed / checked / blocked / missed kicks: sound and row only.
- DECKS page: the kickboxing panel showed the MMA engine's numbers (fight4m); it now shows the numbers the kickboxing fight plays
  (fight4), e.g. Body Hook 72 / 5, no "in the clinch".

## Merge with main (28 commits)
FIGHT4FIX1 had already put the 23 kickboxing TUNE keys into F4Data.gd and turned tiredDef on: main's copy kept, the WIP's second
copy removed (each key once). Narrator kick words: main's (NARREXE1) kept. Fixtures re-dumped: default / startlong / corner / edge
byte-equal to main; switches equal in content (FIGHT4FIX1 had dumped it with blockKeep:1,tradeLead:1 on the command line - those
two are now in the dump's SWITCHES list so it reproduces).

## Balance probe (docs/kickfight1/kb_probe.mjs, house bot level 1, 4 seeds x 240 bouts each mode, 95% intervals)
"in plays" = share of leads whose combination holds the card.

| run | red wins % | boxer wins % (boxer deck v kick deck) | kicks in plays % | top card in plays % |
|---|---|---|---|---|
| r1 kicker v kicker (main as merged) | 50.0 ±3.2 (seeds 45,52.9,49.6,52.5) | - | lowk 7.4, bodyk 3.9, headk 12, teep 9, knee 28.1 | cross 36.4 |
| r2 kicker v kicker (Body Kick 7 / 74) | 51.0 ±3.2 (seeds 48.8,52.5,48.3,54.6) | - | lowk 7.2, bodyk 5.3, headk 12, teep 8.5, knee 27.9 | cross 36.4 |
| r1 boxer v kicker | 51.6 ±3.2 (seeds 52.1,49.6,48.3,56.3) | 46.6 ±3.2 (seeds 42.1,43.8,52.5,47.9) | lowk 3.7, bodyk 2.4, headk 7.1, teep 6.3, knee 12.1 | cross 38.7 |
| r2 boxer v kicker (Body Kick 7 / 74) | 52.0 ±3.2 (seeds 51.7,51,50,55.4) | 45.5 ±3.2 (seeds 42.5,43.9,51.7,43.8) | lowk 3.5, bodyk 3.2, headk 7.1, teep 6.3, knee 11.9 | cross 38.7 |

Bars: no card in > 40% of plays - PASS (cross 36.4). Each kick 5%+ (kicker v kicker) - r1 FAILED on the Body Kick (3.9), r2 PASS
(Body Kick 5.3, every seed 5.1-5.6). Red/blue 45-55 - PASS (51.0). Boxer 25-45 - ON THE LINE: 45.5 +-3.2 (was 46.6), 3 seeds
of 4 under 45, the interval covers 45.
Feedback loops: legs hurt in 71 of 960 bouts, the legs ended 2 (the limp cap holds); a checked low kick 134 of 1,362 low kicks.

## The one tuning round (decided)
Body Kick damage 6 -> 7, hit 70 -> 74%, in BOTH homes (fight4_rules.mjs CARDS, F4Data.gd CARDS). Why: it shares its reach with
the Head Kick and costs one more stamina than the Low Kick, so the bot never found it worth the card (3.9% of plays). The rise puts
its value per stamina between those two without changing what it does. I stopped at one round as asked; the boxer bar is on the
line and moved the right way (46.6 -> 45.5). If the critic or the owner wants the boxer lower, the next lever is the check (check0).

## Tests (exact lines)
After the second merge with main (NARRATE7, HUDC5, DECKS4; fixtures re-dumped, kickboxing 2315 KB with the cause records):
FIGHT4_RULES_MATCH failures=0 bouts=83 lines=14935, FIGHT4_NARRATE failures=0 bouts=60 outputs=9103, FIGHT4_RULES_EDGE
failures=0 bouts=58, FIGHT4_KICK_SCREEN failures=0 kicks=11 standins=11, DECKS_SCREEN failures=0, FIGHT4_SCREEN failures=0 exchanges=22
(the decks / screen tests first failed on stale imports of main's new pictures in this worktree; a re-import cleared them).
Before it:
- node proto/twohands/core/fight4_check.mjs -> FIGHT4_CHECK ok=156 bad=0
- node proto/twohands/core/fight4_kick_check.mjs -> KICK_CHECK ok=54 bad=0
- tests/fight4_rules_match_test.gd -> FIGHT4_RULES_MATCH failures=0 bouts=83 lines=14935 (50 kickboxing bouts, 0 diffs)
- tests/fight4_narrate_test.gd -> FIGHT4_NARRATE failures=0 bouts=60 outputs=9103
- tests/fight4_rules_edge_test.gd -> FIGHT4_RULES_EDGE failures=0 bouts=58 hands=2 lines=6489 (before the Body Kick change; boxing only)
- tests/fight4_bot_match_test.gd -> FIGHT4_BOT_MATCH failures=0 bouts=37 decisions=2444 (before the Body Kick change; boxing only)
- tests/fight4_kick_screen_test.gd -> FIGHT4_KICK_SCREEN failures=0 kicks=11 results={"blocked":4,"crit":1,"hit":5,"jammed":1} standins=11
- tests/fight4_screen_test.gd -> FIGHT4_SCREEN failures=0 exchanges=22 rounds=3
- tests/decks_screen_test.gd -> DECKS_SCREEN failures=0 (its boxing count now leaves out the kick cards, only a kickboxing deck holds them)
- Watch data remade (node proto/twohands/tools/f4_two_bots.mjs base=spawn seed=4242 save=tests/data): every beat identical,
  only the random names and the time changed, so main's files are kept.

## Pictures (all opened at full size)
- docs/kickfight1/exe/exe_kb_lead_1920.webp, exe_kb_lead_945.webp - the .exe lead, Head Kick in slot 1, HEAD 5 / BODY 4 / LEGS 1.
- docs/kickfight1/exe/exe_kb_kick_ring_0..2.webp - a landed Body Kick painted over the ring (lands on the OTHER man).
- docs/kickfight1/film/kb_film_30s.mp4 (34 s, web, headless Edge, kick-favouring clicks; kicks dealt: head kick jammed, knees
  blocked / missed), kb_web_lead_*_1920.webp, kb_web_end_1920.webp; part A's docs/kickfight1/stills/ (1920 and 945).
- Tools: tools/kickfight1_still.gd (hidden desktop), docs/kickfight1/kb_film.py, docs/kickfight1/kb_probe.mjs (card= override added).

## Open (not this task's files)
- The Teep has no painting yet (no stand-in when it lands). Part C: the kick ring frames (landed / blocked / checked / jammed /
  missed, both corners, our rig) - waits for SHARPMEN2 and a free render slot.
- The stand-in paintings' kicker is dark-skinned in blue shorts whatever man kicks (DECKS2 art); part C's frames fix it.

## Critic command (for the main session; one fresh critic)
Brief: docs/kickfight1/critic_brief.md - CRITIC_PACK + CRITIC_ACCESS first; DEPTH and BALANCE of the kick deck, READS on the
screen; bar 7; no fun score until he plays.

Export: the main session should export the .exe (sh tools/export.sh) so the owner can play DECKS > KICKBOXING > PLAY.

KICKFIGHT1 DONE
