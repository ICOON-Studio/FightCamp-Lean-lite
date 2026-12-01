# SEAT AUDIT (S589, 2026-12-01) - answers sitting in a seat's chat that never reached the repo

Owner, S589, after linking a Dola thread ("have you checkedthis ?"): "check all responses for missing threads
fromdola,grokbots,arena". Every seat was read at the source (its own chat list / branch list), not from our queue.

## Result
| seat | read how | threads | missing |
|---|---|---|---|
| Kalli, John, Maria, Grok Dev | `node ops/Tools/grokbot_direct.mjs scan 16` (new: every thread, last activity, who spoke last) | 66; 4 moved in 16 days | **none**. Their last replies are from 28 Nov 13:40. Never answered: PCSTEAM1 (all three, sent 28 Nov), COREIDEAS1 (Kalli, 30 Nov), OUTBOX1 (John, 30 Nov); GENRE1 for John was never sent (it waits behind OUTBOX1). Grok Dev's last answer (BUILD1 critique, 27 Nov) is in the repo |
| Dola | `python ops/Tools/cici/dola_chats.py <dir> list` (new) + the seat queue's 25 Dola rows since 22 Nov | 23 chats reachable | **one answer + two of the owner's own chats** (below). GRIDIDEAS1 (SQ350, 29 Nov) has no answer in any reachable chat: her send ended without a transcript; the grid fight is superseded and Fable + Opus answered that task |
| Arena | GitHub: the mirror's 93 `arena/*` branches compared with main, both repos' pull requests, its chat list | 93 branches, 90 + 68 pull requests | **none**. No open pull request. Seven branches added files that are not on main today: all seven were collected and later moved or removed on purpose (ALLPLAY1 / ALLPLAY3 live under `ops/research/allplay*/arena/`; LOYAL3 probe, CoachFit and the card-game rounds 1-4 were deleted by S490 / S538 / S540) |

## What was missing
1. **Dola's SECOND answer to COREIDEAS1** (the thread the owner linked). The same brief ended up in two chats with the
   same title; the queue saved the other one (`COREIDEAS1_DOLA.md`). Now saved: `COREIDEAS1_DOLA_2.md`. It differs:
   the corner and the round card ranked first, two ideas of her own (rhythm, a remembered range), DEPTH 6 / FUN 7.
2. **Two chats of the owner's own with Dola, "fighter personalities"**: he asked her how she would give our fighters
   distinct personalities and whether she can see the game. She cannot, so both answers are a general fighting-game
   framework (berserker / duelist / trickster, costume colours) - nothing about our fight. The ASK is the finding:
   he wants the fighters to feel like different men. Sent on properly as `TASK_PERSONA1.md` (the game described in the
   brief itself, so the answer is about our three fighters and the open exchange).

## What carries over to fight4 from the two COREIDEAS1 answers (both judge the old hidden-beat fight)
| idea | fight4 |
|---|---|
| The Corner: one pick between rounds (stamina / guard / ...) | not built; fits as it is; next mechanic after movement (FIGHT4CORNER) |
| The Round Card: punches landed this round stay in view | the ring shows the round's points; the list a man is a small page job, with the corner |
| A block pays forward | in: stop every punch and you take the lead |
| Knockdown, toned down | in: a crit on a hurt head, the chin can hold, three end it |
| Body shots take cards | no drawn hand any more; "body work lowers his stamina" is in Arena's FIGHT4THINK2 |
| Late beats score more, pay for speed in secret, the referee | not building (she dropped two herself) |
| Rhythm bonus for repeating, a remembered range | not building: in fight4 a man who repeats himself gets READ (S589 bot) - the stronger form |

## Why it was missed, and the check from now on
The seat queue trusts its own row: one task, one chat, one file. A second chat with the same title, a chat the owner
opened himself, or a branch with no pull request never shows in `start`. At a session start where a seat has been
silent or the owner mentions a thread: run the three reads above (two minutes) before saying "no answer".
