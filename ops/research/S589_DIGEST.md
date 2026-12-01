# S589 digest (2026-12-01, Fable 5.2) - movement is a card, the bot reads a habit, the seats audited at the source

## What the session was
Started on FIGHT4HOLE from the handover. The owner played and spoke three times, and each time the queue followed him:
1. "you have restricted movmeent, i need to be able to use a movement as a card or no ?"
2. A Dola thread link: "have you checkedthis ?"
3. "check all responses for missing threads fromdola,grokbots,arena"

## Built
- `proto/twohands/core/fight4_bots.mjs`: the bot carries "he blocks where the first punch goes" across every kind of
  first punch (`BOT.gen 8`), not "he makes the right read" (`genR 0`); the two-step bot counts how often its model of
  the man called his answer and leans on his habits when it keeps missing (`trust 2`). `plansMoves()` offers plans with
  a step before (two at most), between and after the punches; `chooseLead` samples the S587-kind plans as before and
  half as many of the new ones.
- `proto/twohands/core/fight4_rules.mjs`: MOVEMENT IS A CARD - `moves 2, seqMax 4` ON. A plan carries `mv` (the moves
  before each punch and after the last); `planLegal` walks the row; `midMove`; `distAt` (the range a hidden punch will
  be thrown from). `moves 0` is the S587 rule, byte-identical (proved on the sim output).
- `fight4_check.mjs` 73 -> 86; `fight4_habits.mjs`: `plainOnly` (never uses the new steps), `cut()`; `fight4_sim.mjs`
  prints the moves a bout.
- `fight4.html` v0.589.2-.5: "He has seen it: you block where his first punch goes" / "He blocks where your first
  punch goes: 5 of 6"; movement cards in the hand; ONE ROW of up to 4 cards in click order (`myLeadSeq`); the defender
  sees the other man's steps among the hidden punches; shorter card labels, DMG; `?tune=k:v` tries a switch on the page.
- Page tests: `fight4_page_read.py` (blocks the shown place, checks the line), `fight4_page_moves.py` (punch, Step in,
  punch; two steps; his feet), `F4_TUNE=...` on all four tools; `fight4_page_step.py` works with both builders.
- Console workers (Opus, `claude_cm.ps1`): FIGHT4PIC3 16 min - blue's landed body hook has its one-man pictures (the
  other take clears the picture check, head 0.729 m, no bar changed), the trade is one scene at Close, Mid and Long;
  LAYERCLEAN1 15 min - `layers_specks.py`, 367 of 6,066 one-man pictures cleaned of a detached scrap, the cutter now
  removes them. Both sets of sheets opened by Claude.
- Seat audit tools: `node ops/Tools/grokbot_direct.mjs scan [days]`, `python ops/Tools/cici/dola_chats.py <dir> list | <n>`.
- Pages: `ops/research/FIGHT4HOLE_S589.md` (every round), `SEAT_AUDIT_S589.md`, `COREIDEAS1_DOLA_2.md`,
  `TASK_FIGHT4THINK2.md` (Arena, running), `TASK_PERSONA1.md` (Dola, queued SQ356), `TASK_FIGHT4PIC3.md`,
  `TASK_LAYERCLEAN1.md`.

## What the measuring decided
1. THE BLOCKER HOLE WAS THE INSTRUMENT'S. A man who always shows the body and goes to the head beats the blocker
   (35-43% for the blocker); the bot simply learned it five times too slowly. With the pattern carried across kinds the
   blocker v the pressure fighter is 46-64% on both bots (65-88% before), styles 51.5 / 50.0 / 48.5 and 52.2 / 48.2 /
   50.0. No rule changed. Six guard and stamina switches had failed at it in S588.
2. Carrying the RIGHT-READ pattern too sinks the counter-puncher on the two-step bot (41-44%): his game is the right
   read. OFF.
3. MOVEMENT ANYWHERE is balanced as it is: 50.5 / 46.8 / 53.2 and 49.0 / 48.0 / 53.2, pairings 44-56, ending early
   36% and 39%. Among bots it is not yet an edge (a bot that ignores it wins 46% and 56%).
4. Step back as an ANSWER fell to 2.2-2.8% under movement (the leader chases); `shortLead 1` brings it to 5%, not 8.
5. STILL OUT: two-step v one-step 54.8% (bar 70-85), the line reader v Iron 56-70%, the random line 11% (bar 10), one
   roll 20 points (bar 15), Clinch 6%.

## Seats
- Arena FIGHT4THINK2: launched 07:16 from the built-in pane (chat 01a23009, branch arena/756ae3b4-fightcamp-lean-lite),
  on main ba463fdf = BEFORE the bot defaults and movement. Baseline it printed: deep v one-step 44%, two-step v
  one-step 55.3%. Not landed at the wrap-up.
- Dola: her app is up; PERSONA1 queued. The audit read 23 chats.
- Kalli, John, Maria: nothing since 28 Nov 13:40 (PCSTEAM1, COREIDEAS1, OUTBOX1 unanswered; GENRE1 for John never sent).

## Mistakes worth keeping
- I told the owner the Dola thread "was collected two sessions ago" from the repo file. It was a second, different
  answer in another chat. Open the thread he points at before answering (memory: feedback_seat_audit_at_source_s589).
- A background job started with `&` inside a Bash call is not tracked: two of them looked dead and were alive. Use
  run_in_background and a done line.
- Heredocs with quotes and backslashes break in this shell: write the script with the Write tool and run the file.
- Several chats read in ONE run of the Dola reader pile up in each file: one chat a run.

## Not done
- His words on v0.589.5. The corner between rounds (Dola's two answers both rank it first). Critics wait for his play.
- No export: nothing in the .exe changed (the fight is a browser page).
