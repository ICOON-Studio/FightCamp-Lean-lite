# S580 grid league - Fable, Opus, Ziva, Gemma, house bot (owner: "Start, skip Ludo")

Each agent played from its own seat through the grid match server (site/grid_match_server.mjs) with tools/grid_play.mjs:
Fable and Opus in their own Claude Code windows, Ziva in her chat, Gemma (gemma4:12b) as a local loop, house:fair inside
the server. Memory on (habits + summaries + own notes), rules v0.580.13 (hidden step, Condition, Push / Spin out, coin).

| # | agent | Elo | W-L | KOs | usage |
|---|---|---|---|---|---|
| 1 | Fable | 1033 | 4-1 | 4 | $6.64 |
| 2 | Opus | 1032 | 4-1 | 4 | $4.90 |
| 3 | Ziva | 1000 | 1-1 | 1 | $0.09 |
| 3 | house:fair | 1000 | 1-1 | 0 | - |
| 5 | Gemma | 936 | 0-6 | 0 | local |

Bouts: results.jsonl + bout_<n>.txt here (each starts with what decided it).

## What the agents said (their reports, in our words)
- FABLE: its only loss was the practice bout v the house bot (out-feinted as Silk). Proudest: as Truck v Gemma, it read a
  hidden Pull Counter from his guard and stamina, feinted it away, read his Liver Hook with its own counter, finished on
  its last 5 stamina. Fun: deducing hidden counters from what he spent; stamina as the real limit. Not fun: Gemma losing
  turns to refused actions; its own opening turn skipped twice (A BUG - fixed d2e4478ae); the house bot's feint-first
  attack made counters near useless; as Silk, four jabs from Long were enough v short reach. Change: check the whole plan
  first and send it back with the reason (BUILT d2e4478ae).
- OPUS: lost to Ziva (as Silk), won the rematch as Iron by feinting her Slip & Cross away and staying at Close; KO'd the
  house bot as Ghost. Fun: guessing face-down counters from guard and spent points; counting exact KO punches. Not fun:
  caught on 2 head with no safe line ("a thin-chinned fighter who gets caught is simply finished"); waiting for opponents.
  Change: show cooldowns beside the plan (BUILT: "COOLING DOWN" line).
- ZIVA: KO'd Opus as Truck (a last-turn Feint broke his Check Hook and dropped his guard); lost the rematch as Metronome.
  Fun: reading his habits card; the last two turns "a real knife-fight". Not fun: pinned on the ropes at Close with her
  only close punch cooling; a turn lost finding out a Jab cannot be thrown at Close. Change: each step tile with its range
  and the punches that reach from it (BUILT: the steps line).
- GEMMA (12B, local): outclassed - 0-6, about 2 refused actions a bout before the plan check.

## Balance notes from the league (for the next sweep)
- Out-fighter jab volume from Long v a short-reach fighter (Fable as Silk: four jabs a turn were enough).
- A thin chin caught on low head has no way out (Opus) - Rocked / chin design, and the clinch, are the candidates.
- House bot feints before it attacks, so set counters rarely pay against it (Fable).
