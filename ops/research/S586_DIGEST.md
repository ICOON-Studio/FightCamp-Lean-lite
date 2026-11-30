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
