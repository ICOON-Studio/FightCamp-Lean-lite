# S586 digest (2026-11-30, Fable 5.2)

## What now works
- **Knockdown pictures on core3.html (v0.586.1)**: KDPIC2 collected (worker commit 6644193f3, report `docs/KDPIC2_RESULT.md`).
  The fall and the get-up at Long, Mid and Close; the landed run to its contact, the fall, the get-up made for that fall.
  Found and fixed on the page: knockdown pictures drawn at half size; the pair hopping 36 / 56 px at Mid / Close for every
  red picture (`slideM()`; measured 0-3.6 px at every run change). Evidence: 210 random exchanges ERRORS [], four
  knockdowns out of the rules in the right order.
- **The owner's question** ("do you need to study the tabletops and the deckbuilding,simulation,strategy,turn-based
  genres to invent fun and deep mechanics and game structure for our game ?"): yes, targeted. `TASK_GENRE1.md` queued for
  John (SQ354) and Dola (SQ355); first pass `GENRE1_CLAUDE_S586.md`.
- **First finding + probe**: at 1 beat the fight is slip then cross (49% of punches slipped). The resting card
  (`TUNE.rest`, OFF) trialled in six variants on one seed: it cuts the slipping (28%) and the draws, and sinks the
  pressure fighter every time (24-33%). Not ON; back in the probe with IRONFIN1.
- **DOLALIVE1 built (v0.586.2)**: `site/core3_match.mjs` (8803, running in terminal tab c1), `tools/core3_cli.mjs`,
  `tools/dola_live_relay.py`, page `core3.html?vs=dola` / `?vs=claude`. Tested with a stand-in seat (corner reads DOLA,
  bad answers refused with the reason, house bot when nobody sits). NOT tested against Dola: her app is not running with
  its debug port; `cici.py launch` opens a window - his yes first.
- The range label moved to the ring's corner (it lay across the men's legs).

## Not done
- GENRE1 answers (John, Dola) - collect. Part B (what goes between fights) is not started by anyone but them.
- The live match against Dola itself; OUTBOX1 (John) and COREIDEAS1 (Kalli, Dola) still silent.
- CORE3BARS, IRONFIN1, CHECKHOOK1, CORE3PAGE2, two critics at 8 - untouched.
- His answers: Q-S294-360, Q-S294-358, "is v0.585.7 still a guess, 1 beat or 2".

## Decisions (Claude, code)
- A knockdown run is named from the fall actually chosen (`koRuns()`), so a punch with no Mid / Close fall plays the
  Long set consistently instead of mixing ranges.
- The picture node is swapped whole at a width change; pictures of a beat are decoded before the first is shown.
- The match server sends the whole fighter state: nothing of a core3 fighter is hidden, only this exchange's plan.

## Late S586 (2026-12-01) - the live match, his verdict, the new fight approved
- Power cut at 01:50: nothing lost (repo intact and pushed; the match server, Dola's app and the relay restarted).
- The relay against Dola's REAL chat: two bugs from the first real beats fixed (it read the chat before her answer was
  there; the retry crashed). Four beats in a row, 17-24 s each. `ops/AgentComms/dola_live.flag` keeps the seat queue out
  of her chat during a match.
- He played and stopped after a few beats: "it still feels like a guess , i want you to properly design the rules and
  the fight , check your researches , design it as a proper game ,with depth and ease of access , i want to see critical
  damage ,crit chance, etc", then "the issue is not its a guess the issue is there nothing to react to other step back
  to save helath or stamina".
- Research read again: CARDREF1 (the games he likes make the defender answer a card he can SEE; "the blind forms
  measured as a guess or a lookup"), LUCK_SKILL_S585 (the all-seeing bot wins 100%), the S586 trial (slip or cross),
  S579 (showing everything with no uncertainty is solved the other way). Conclusion: stop hiding the pick, put the
  uncertainty in odds the player sees and builds.
- `FIGHT_SCOPE_S586.md` + the mock screen `docs/mockups/s586/fight4_mock.png`: one man leads and shows his attack, the
  other answers (five answers, each with its own payoff), a reaction window inside the exchange, hit %, crit %, crit
  damage on every option, bars, phases. HE APPROVED IT (Q-S294-362: "yes build ..."). Nothing built yet: S587 starts at P1.
