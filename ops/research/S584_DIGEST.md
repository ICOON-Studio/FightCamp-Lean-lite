# S584 digest (2026-11-30, Fable 5.2) - beats built from cards again; the out-fighter is the weak style; our rules 5.5 against three rulebooks, and the plan

## Owner calls this session (verbatim)
- "i click fight and it stuck : http://127.0.0.1:8797/CORE2.html"
- "why did you created an attack+guard card ? what happened to the card combination ?"
- "how much do you rate the rules of the tabletop games i gave you earlier and how much do you rate your rules?"
- "https://www.geektopiagames.com/original-games/cage-match/ can you find these rules and check them"
- "alsocheck this : https://www.mmaccg.com/mmaccgrules.pdf"
He did not answer the scope question asked in chat (he sent the Cage Match link instead): it is on the board as Q-S294-359.

## Built (core2.html, v0.584.1 to v0.584.3)
- **No shape tiles (v0.584.2).** S582 built his shape reveal as a first step of tiles (Attack, Attack + guard ...) that
  looked like cards and hid his card combination. Now STEP 1 builds the beats with real cards (a second card on a beat
  combines them), Lock in reads the shapes FROM the cards, he sees the kind of one of his beats, STEP 2 may swap cards
  (each beat keeps its kind), Fight!. Same rules, same server protocol, same balance numbers.
- **A Fight! that is off says why**: gold line beside the button ("Fight! is off: Beat 2 must stay DEFENCE - put a guard
  or a read there"), the beat is marked. The stuck click was not a crash (60+ random exchanges clean on his address): the
  button was grey with no reason, and "Show shapes" could refuse silently (a 14-try random fill check, now gone).
- **Every clip at the distance of its own beat (v0.584.1).** The page asked for every clip at the distance the exchange
  ENDED at and the hold always stood at Long. `G.beatD` (rules: distance at the start of a beat, at its punches, at its
  end), passed by the match server in `last.beatD`; punches, steps (named by the range they end at), the feint and the
  hold follow it.
- **ROLLPIC1's pictures wired (v0.584.3)**: `<col>_roll`, `<col>_slip`, `<col>_circle_out` (+ `_r2`, `_r1`), the jab at
  Close, the jab slipped at Close, the rear hook rolled at Close. docs/ROLLPIC1_RESULT.md (30 runs, 0 jumps over 8 px).
  NOT shipped: body jab slipped and body hook rolled (both read as hits on the strip). Circle Out hops 23 px when the next
  hold plays (a side step on a fixed side camera).
- `?flip=1` mirrors the ring picture (his man is drawn on the right, his bars are left): Q-S294-358.
- Tooltips for the three candidate rules exist and show only when a rule is ON.
- Tools: `core2_why.mjs` (per pairing, from the bout log), `core2_sim.mjs` prints `pairs:`, `tools/core2_page_play.py` on
  the new flow, `tools/core2_page_random.py <url> <exchanges> <seed>` (random beats, swaps in step 2, lists the clips played).

## Measured (shape mode, one beat shown, coverLate ON; ops/research/s584_core2, `python ops/research/s584_core2/table.py`)
- THE DIAGNOSIS CHANGED. Per pairing on the stronger bot (N=200): Silk v Iron 24-31, Silk v Ghost 30-42, Iron v Ghost
  46-51. The out-fighter loses to both; "the pressure fighter is 56-64%" was the same fact read from the wrong side.
  Why: 62-66% of Silk's punches hit a guard HELD from an earlier beat while Iron steps in and punches; the men end 43%
  of exchanges at Close; Silk is on the ropes 3 times a bout.
- NOISE: 80 bouts a style = +-11 points. The same rules read Silk 28-45 across seeds. Four seeds a bot at least.
| rule | stronger bot S / I / G | default bot S / I / G | ending early | seeds a bot |
|---|---|---|---|---|
| today | 38 / 61 / 52 OUT | 42 / 55 / 52 | 15% / 5% | 4 |
| handsBusy 1 (the punching hand guards nothing that beat) | 62 / 30 / 58 OUT | 64 / 35 / 52 OUT | 29% / 22% | 2 |
| handsBusy 1 + busyVs 1 (only against a cross, hook or heavy punch) | 47 / 54 / 49 | 55 / 46 / 49 | 27% / 17% | 8 |
| handsBusy 1 + busyJab 0 (a jab does not open you) | 55 / 42 / 53 | 63 / 36 / 52 OUT | 27% / 16% | 4 |
| handsBusy 1 + busyWalk 0 (Walk In keeps its cover) | 56 / 42 / 51 | 63 / 36 / 51 OUT | 33% / 21% | 4 |
| jabStop 1 (a landed jab stops a step in) | 36 / 58 / 56 OUT | 46 / 51 / 52 | 11% / 8% | 2 |
| jabStop 2 (also on his guard) | 47 / 53 / 50 | 56 / 46 / 48 | 6% / 4% | 8 |
| pivot 1 (Circle Out on the ropes turns him) | 46 / 53 / 52 | 56 / 46 / 48 | 10% / 5% | 4 |
| jabStop 2 + pivot 1 | 50 / 48 / 52 | 58 / 46 / 46 | 6% / 4% | 4 |
All are switches in core2_rules.mjs TUNE and all are OFF (see the plan).

## The rulebooks and the plan
- Ratings: Boxing: the Game 8, Cage Match 7.5 (CAGEMATCH_S584.md: the publisher's pages and the designer's diaries; the
  rulebook itself is not published), MMA Combat Card Game 6.5 (the PDF is the rulebook S583 read as pictures), OURS 5.5.
- Why ours is lower: the result of a beat cannot be read from the two cards (eight damage bonuses ON, printed on no card),
  thirteen cards in view, a two-step screen he got stuck on twice, about 5% of bouts ending early, a rule added a session.
- Cage Match's designer on his own mistake: he built the detailed version first, cut the content in half twice, and found
  that the fun is the reveal - whatever makes you wait to read the result kills it.
- THE PLAN: ops/research/CORE_SCOPE_S584.md - keep his pairs, hands, distance, the one beat seen; a what-beats-what table
  in view; seven basics for everyone + three style cards; momentum; a block that answers; hurt shows; 25-40% finishes;
  phases P0 cut list (drafted: 25 live rules -> 14 kept, 4 folded, 6 cut, 1 changed), P1 core3 greybox, P2 the page,
  P3 two critics at 8. NOTHING NEW GOES ON IN core2 UNTIL HE ANSWERS (Q-S294-359).

## Delegated
- ROLLPIC1 (Opus console worker, 34 min): landed, collected, wired.
- OUTBOX1 (John, SQ353, sent 08:1x): what a real out-boxer has against pressure - collect at the next start.
- COREIDEAS1: Kalli SQ351 silent for an hour (0 characters), Dola SQ352 not sent (her app is closed).

## Traps
- A sweep spawns a new node process per run: an edit to core2_rules.mjs or core2_sim.mjs MID-SWEEP changes the later runs.
  Rules edits only between sweeps (page files are safe).
- An S583 test match server still sits on port 8800 (and the S583 one on 8801, the S582 one on 8799): a test copy goes on
  8802 (`node proto/twohands/site/core2_match.mjs 8802`, `?srv=8802`). The play tool's stand-in Claude talks to 8800.
- `page_parse.mjs` cannot read core2.html (it wants a plain `<script>`): extract the module and `node --check` it.
- Board: a question is at most 20 words, an option 5, a text attachment 4 lines of 120 characters; attach paths are
  relative to ops/.
- A terminal tab's last prompt line after a worker ends ("ease the next hold down after circle out") is a suggestion.
- His address was CORE2.html in capitals: the page server does not care, the browser caches it as another page.
