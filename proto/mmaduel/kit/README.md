# MMA Duel — Coding Starter Specification

This is a coding-oriented, engine-agnostic v1 baseline for a tactical 1v1 MMA deckbuilder. It contains the game rules, initial content, progression systems, save-state examples, content schemas, implementation backlog and deterministic QA scenarios.

## Start here

1. Read `MASTER_DESIGN_SPEC.md` in full. It is the authoritative rule and architecture document.
2. Read `CODING_AGENT_HANDOFF.md` before asking a coding agent to modify a project.
3. Use `IMPLEMENTATION_BACKLOG.md` to build in dependency order.
4. Load and validate the JSON package before building UI.
5. Implement the headless deterministic match engine before presentation or online features.

## Main documents

- `MASTER_DESIGN_SPEC.md` — combat rules, card system, fighter archetypes, modes, Career Circuit, progression, AI, multiplayer, UX, architecture and QA.
- `CODING_AGENT_HANDOFF.md` — implementation prompt and guardrails for an AI coding agent.
- `IMPLEMENTATION_BACKLOG.md` — epics, milestones and definition-of-done gates.

## Data package (`data/`)

- `game_config.json` — match, resource, deck, judge, online and career tuning values.
- `fighters.json` — four starter fighter definitions and passive abilities.
- `cards.json` — 50 card definitions; selected cards include two Career-only upgrade levels.
- `card_upgrades.json` — machine-readable Career upgrade overlays.
- `card_pools.json` — tag-based Career reward pools and unlock gates.
- `starter_decks.json` — four example legal 20-card decks.
- `statuses.json` — status definitions and thresholds.
- `modes.json` — tutorial, training, AI, Career, daily, casual, ranked and later modes.
- `progression.json` — account XP, prestige, fighter/card mastery, Fight Camp, currencies, Career, challenges, ranked and season track.
- `tutorial_steps.json` — six guided lessons.
- `career_map_config.json`, `career_events.json`, `coach_perks.json`, `opponents.json` — Career content and generation.
- `ai_config.json` — AI evaluation weights and strategy profiles.
- `achievement_catalog.json`, `challenge_templates.json`, `cosmetic_catalog.json` — meta-game catalogs.
- `enum_catalog.json`, `effect_catalog.json`, `career_effect_catalog.json`, `event_catalog.json` — canonical code/data contracts.
- `player_profile.example.json`, `career_run_state.example.json`, `match_state.example.json` — sample persistent-state payloads.

## Schemas and QA

- `schemas/` includes card, fighter, status, effect, match-state, player-profile, Career-run, command, event and reward-ledger JSON schemas.
- `qa/validate_content.py` — dependency-light cross-file integrity validator.
- `qa/acceptance_tests.json` contains deterministic scenarios for core combat and progression boundaries.

## Scope note

The supplied content pack is a playable vertical-slice baseline: 4 fighters and 50 cards. The v1.0 content goal is 8 fighters and 100+ cards. All numerical values are provisional tuning defaults; test and rebalance before release. The specification makes explicit rules decisions because no full existing prototype repository or original rulebook was supplied in this chat.

## Validate before coding

From the package root, run:

```bash
python3 qa/validate_content.py
```

The validator checks JSON parsing, card/fighter/deck legality, effect-handler references, Career/AI/event/pool links, cosmetic and upgrade references, and the sample match card-zone invariants. When `jsonschema` is installed, it also validates the authored content and example persistent states against the included schemas. The current pack passes with **50 cards, 4 fighters, 4 legal starter decks and 26 active effect handlers**. There are **28 deterministic acceptance scenarios** in `qa/acceptance_tests.json` for the coding team to turn into executable tests.

## What this package is — and is not

This is an implementation specification and content/data starter kit, not an already-running game or a generated engine project. It defines a complete first-pass rules baseline and the target feature scope. The numbers are tuning defaults, not proven balance outcomes. The first playable vertical slice is 4 fighters and 50 cards; the v1.0 content target is 8 fighters and 100+ cards. The first coding milestone is a headless deterministic rules engine. Choose the target engine and inspect the existing repository before creating client scenes or replacing files.
