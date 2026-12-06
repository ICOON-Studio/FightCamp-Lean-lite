# CODING AGENT HANDOFF — MMA DUEL v1

You are implementing a deterministic 1v1 MMA deckbuilding game from this package. Treat `MASTER_DESIGN_SPEC.md` as the authoritative source of truth. Do not invent missing combat rules; when a real contradiction exists, stop and report it with file/section references rather than silently choosing.

## First instruction

Inspect the existing repository before creating or replacing files. Preserve working project structure, art, scenes, assets and code. If no engine is selected, ask the project owner before scaffolding a full client. The game rules must remain engine-independent; if the repository is Godot, keep the combat/domain logic in plain GDScript classes/resources without scene dependencies.

## Required implementation order

1. **Content validation:** load all JSON under `data/`; validate schemas and cross-references; fail fast on unknown IDs/effect types. Validate all four starter decks.
2. **Domain models:** enums from `data/enum_catalog.json`; `MatchState`, `FighterMatchState`, `CardInstance`, `ClinchState`, `GroundState`, `SubmissionThreat`, command and event envelopes.
3. **Combat math:** implement pure integer formulas from the spec and unit tests at boundary values.
4. **Deck service:** seeded shuffle; draw/hand/discard/cooldown/exhaust/resolving zones; exactly one zone per card instance; empty-deck/GASSED behavior.
5. **Rules engine:** command validation; activation phase machine; AP/stamina/Momentum/Fatigue; card play; one reaction window; ordered effect resolver; status thresholds; KO/TKO/tapout.
6. **MMA position engine:** range, cage edge, clinch, takedown/sprawl, six ground positions, stand-up/escape, submission threat.
7. **Scoring:** three judge profiles and decision output.
8. **Headless match runner:** use scripted commands to finish full matches; serialize/restore; verify identical event logs for same seed + commands.
9. **AI:** enumerate legal actions from the same RulesEngine; evaluate visible information only.
10. **UI:** build the match screen only after headless tests pass.
11. **Career/meta:** career map, shops, upgrades, injuries, recovery, account XP, fighter/card mastery, Camp, achievements and challenges.
12. **Online:** authoritative server, command sequencing, matchmaking, reconnect, ranked, replay and reward ledger.

## Non-negotiable engineering rules

- UI never calculates damage or mutates game state. `RulesEngine` is the sole match-state writer.
- Commands express intent; clients never submit calculated outcomes, damage, shuffled deck order or hidden state.
- Every command is atomic: either no mutation on error or a committed state version plus ordered events.
- All combat values use integers. All randomization comes from the seeded PRNG.
- Every effect type has a shared handler. No card-name-specific code branches.
- Trigger processing is bounded (100 effect operations per command in development) and ordered.
- Reactions cannot open reactions. One Reaction Token per defending activation.
- Every ground/clinch/submission state has a legal escape or exit path.
- Career upgrades, injuries, coach perks and modifiers never enter ranked/Standard state.
- All rewards are idempotent and written to a ledger.
- No gameplay advantage is monetized or tied to account/fighter/card mastery.

## Required automated tests before UI work

- Validate all JSON and all cross-file IDs.
- Validate exactly 20 cards in each starter deck; 8 core + 2 signature + 10 flex; copy limits and style minimums.
- Test each range and position requirement.
- Test full/partial/failed contests at margins +2, +1, 0 and -1.
- Test one-reaction limit and unreactable counters.
- Test card lifecycle through every zone and cooldown tick.
- Test GASSED, STUNNED and threshold status application/removal.
- Test each ground transition and both sides of top/bottom ownership.
- Test submission progress 0→1→2→3, escape, and tapout.
- Test KO, TKO, decision and draw.
- Test career save/load, map graph path constraints and run-only upgrades.
- Test reward idempotency and zero-ranked-leakage of career modifiers.
- Test deterministic replay with same seed/commands/content version.

## Deliverables expected from the coding agent

1. A validated content loading report.
2. Domain model and headless simulation module.
3. Unit and integration test results.
4. A deterministic sample match replay.
5. A short list of unresolved questions, bugs and tuning decisions.
6. Only then, a playable local match UI.

Do not claim a feature is complete because a screen exists. It is complete only when the rule engine, data contract, save behavior and tests all work.
