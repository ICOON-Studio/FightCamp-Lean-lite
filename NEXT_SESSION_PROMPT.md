# S606 handover (written 2026-12-07 ~00:20 by S605, Fable 5.2). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page. Digest: ops/research/S605_DIGEST.md.

## THE FOLDER RENAME WAS DROPPED (S605)
He agreed to rename E:\FightCamp to E:\PunchersChance ("Yes, at session end"), ran `ops/Tools/rename_project.ps1` three times, it
refused each time (Ziva restarts itself under a new pid and holds the folder), and he said "fuck it i gi ve up". NOTHING was
renamed: the project is still E:\FightCamp\Lean, every task runs. Do NOT bring the rename up again unless he does. If he does:
the script must stop Ziva itself (zivacode.exe + its Godot, by pid, in a loop) instead of asking him to close things.

## METHOD (quote in the first message)
- THE CARD FIGHT'S CORE (S604, LEVERS_SCOPE_S604.md): ONE ANSWER DOMINATES AND EVERY CHOICE IS TOO SMALL. No new READSTRIP /
  SYNERGY / PROGRESS / LOCK patch round until the scope is built: LOCK3 -> LEVERS1. Board Q-423 "Yes, fix the core first".
- THE FORMAT (S605, FORMAT_SCOPE_S605.md): the ? strip + click the body + two strips of 4 is "most likely the final format".
  Every balance number is re-taken under the ? view at four fighter tiers before a fix is ported.
- S605 FINDING (docs/QFORMAT1_RESULT.md): the dominant answer is THE BLOCK ITSELF, not the read - blocking a fixed zone blind
  wins 73-77%, the same as blocking the shown zone; no block wins 34-43%. Hiding the first punch fixes nothing. A wrong-zone
  block must become clearly worse than a right one before any read, eye or strip work can pay.
- OVERHAND / MOTION: lift from real HD side-view video, never key by hand. THE REAL-TIME FIGHT stays PARKED.

## RUNS (check each at the source; the worker tabs were closed when he quit Claude - restart what was unfinished)
| Run | Where | Collect |
|---|---|---|
| LOCK3 | wt/lock3 (session lock3-80) | the zone answer; re-read its passer under the ? view (qformat1_probe.mjs) before a port |
| PRACTICE1 | wt/practice1 | 3 commits, no result page yet: read the tab / branch, films ops/previews/s604_practice1 |
| GROUNDFIX7 | Ziva, wt/ZIVA_LEAN | head/face lever, last 94 positions |
| DEFENCE7 | Arena (cloud chat) | silk habits, readable COVER |
| RUNECON1 | Kalli IN (ops/research/RUNECON1_KALLI_KALLI.md), Dola SQ385 pending, John not yet briefed | write ops/research/ECON_SCOPE |

## WAITING ON HIM
- Render: which plan he pays for, and whether the cup + balance runs move there (he pastes the API key himself).
- Cartwheel Basic ($16 a month, his Q-422 answer) is his purchase: do not nag.

## NEXT (in order)
1. (the rename was dropped - nothing to clean)
2. Collect LOCK3; brief its next round with the QFORMAT1 finding (a wrong-zone block clearly worse; the block costs or fades).
3. Launch HUDQ1 (ops/research/TASK_HUDQ1.md, layout A side by side, his Q-430) - the click board page.
4. ECON_SCOPE from Kalli + Dola (+ John: real purses, coach and camp costs); pick the double day's price (Kalli: a stamina pip).
5. QFORMAT1's remaining parts (grid search, tiers T0-T4, the bots' own lines) once the block is fixed.
6. The animation item (his mark 2 on the overhand: the hit man covers with ONE glove) - it did not move in S605.

## Traps (S605)
- Agent-tool subagents were DENIED all session: use console workers / seats.
- `seat_queue.py add --brief` takes a path relative to ops/ (research/TASK_X.md).
- The cup's live page is 8799 (board button "Watch the CUP live"); 8797/watch.html is the old league.
- THE EYE: with the exact key `read` 2 = `read` 1 (exactLevel); the eye's steps need slowBonus / paidLook / a seeded book.
- lock3_probe with LOCK3_CORE=live crashes (M.blockShare): it runs on its scratch core only.
