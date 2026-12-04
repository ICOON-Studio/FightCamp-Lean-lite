# CUP598 - the card-rules cup: five players rate each version, we fix it between rounds, until 7.5-8 (S598)

OWNER S599 (4 Dec, 19:50): "drop the 31". BUST AT 31 (M32B2) IS DROPPED: do not play, rate or fix it in any later round; its round 1 row stays in the result as the record.
OWNER S599 (4 Dec, 19:55): "drop match the last card too". MATCH THE LAST CARD (M31A) IS DROPPED the same way. The cup plays the current fight (CUR) and the hidden lead (H1A) only.

Kind: probe + design rounds (played ratings). Model: claude-opus-5-5. Discipline: boxing. Assigned 2026-12-04 (S598).
Owner, board Q-S294-385 (4 Dec): "make a short tourname (fable,opus,ziva,john,gemma) and provide feedback after every round
improve it and play next round and so on until it it until fun,mechanics,dpeth,clarity, whatver plkayers judge these games
about ,target aroung 7.5-8". Q-S294-387 (hidden lead test): "include each version in the tournament and see what everyone say".
S598, chasing it: "have you started rating the current version through the cup ?"

## What is rated
Every version on the table, each as its own entry: (1) the CURRENT card fight (the live rules, proto/twohands fight4 /
scripts/rules/fight4) - rate this one FIRST; (2) match the last card (MATCH31); (3) bust at 31, go on or stand (MATCH32,
ops/research/MATCH32_MAP_S597.md, page v0.597.32); (4) the hidden-lead test versions (HIDDEN1, board button HIDDEN LEAD TEST).

## The players
Fable, Opus, Ziva, John, Gemma - each PLAYS (never reads a description): whole bouts against the house bot and against each
other through the tooling we already have. Find it before writing anything: ops/research/agent_league/, ops/Tools/league.mjs,
proto/twohands/tools (grid_league.mjs, grid_llm_client.mjs, match31/, match32/), TASK_LEAGUECLAUDE.md, TASK_LEAGUEZIVA.md,
TASK_CUPZIVA576*.md / 577*.md, memory reference_local_model_seat_s568 (Gemma: think=false, num_ctx 8192, 1.5 s a beat).
A seat that cannot be reached is named as absent for that round and retried the next - never replaced silently, never faked.
John is a chat seat: `python ops/Tools/gbot.py`; Ziva: free model only once its plan has expired (about 50 short messages a day).

## A round
1. Each player plays at least 3 bouts of each version (both sides), then rates it 1-10 on FUN, MECHANICS, DEPTH, CLARITY and
   "what players judge these games on" in its own words (it names its own fifth axis), with the three changes that would lift
   its lowest score most, and one moment from its own bouts as evidence (the log lines).
   These are PLAYED ratings, so a fun score is allowed here (CLAUDE.md: fun is rated only on a build someone has played).
2. Table: version x player x axis, the mean and the spread; which complaints two or more players share.
3. Fix round: take the shared complaints on the best-rated version(s), change the rules on a COPY (never the live rules
   without the main session), prove 0-diff where nothing was meant to change, re-run the balance habits (METHOD lines S587-S590:
   4 seeds, both bots, the fixed lines), bump the page version + changelog line.
4. Next round on the changed version. Drop a version only when every player rates it below the others twice - and say so.
Stop when one version holds a mean of 7.5-8 on every axis from at least four of the five players for two rounds running, or
after 4 rounds: then report the best version, its table and what still blocks 7.5.

## OWNED FILES
ops/research/cup598/ (logs, ratings, tables per round), docs/CUP598_RESULT.md, proto/twohands rules COPIES for the fix rounds
(name each in the result), the cup runner script if one is needed (under 300 lines). Not owned: the live fight4 rules,
scripts/ui/fight4 (other workers), anything in scripts/fight3d.

## Test command
`node --check` on every edited .mjs / .js; the 0-diff sim: `node proto/twohands/core/fight4_sim.mjs n=10 seed=30 level=1 lines=0`
to a file before and after, diff empty.

## Contract
- OWNS: docs/CUP598_RESULT.md
- RED_TEST: tests/fight4_rules_match_test.gd
- REGRESSION: tests/fight4_rules_match_test.gd
- VISUAL: none

## Prior research
searched: card tournament league players rate (S599) -> CARDSCOPE3_CRITIC_KALLI.md, CARDREF1_REFERENCE_GAMES.md; neither is a play-and-rate cup, so the S568 league below is the study followed.
Run `python ops/Tools/prior_research.py league cup agent play ratings` first and name the study followed in the result.
Known: the S568 league (local model seat), CUPZIVA576-577 (Ziva's cup runs), MATCH31 / MATCH32 critic rounds (match 4/7 and 4/6,
bust 6/7 and 5/6 - critics, not players), HIDDEN1 (hiding the lead LOWERS thinking: T 32.4 > 28.7 / 28.6 > 26.4).

## What would a human do?
A designer runs a playtest night: the same few testers play each version, score it on a fixed sheet, the designer fixes the
two loudest shared complaints, and the same testers play again. He never averages away a tester who hated it - he reads why.

## Prefab check
Our own league tooling (above). Nothing new is bought or installed.

## Feedback loops
The fix round feeds the next rating, and players who see their own complaint fixed rate higher (a courtesy loop): each round
also includes ONE fresh-eyed bout set by a player instance with no memory of earlier rounds, reported beside the others; the
cap is 4 rounds. One-rep trial first: one player, one version, one bout, end to end, before the full round.

## Rules for the worker
Work in the main checkout only on the OWNED paths, commit by pathspec, push each finished round. Node only, no Godot, nothing
on the owner's monitors. The owner may be playing a game: before each Gemma (local model) set run
`powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`; on RED or RAM above 85% wait, and play
Gemma last. Post each round's table to the board: `python ops/Tools/agent_comms.py ask "<round n: best version, mean, the
fix>" --attach <table.md> --options "Go on|Stop here"`. End with a DONE line naming docs/CUP598_RESULT.md.

## Acceptance
Round 1 table for the CURRENT version first (five players or the absent ones named), then every version; each fix round with
its 0-diff and balance evidence; the final table and the verdict in plain words.
