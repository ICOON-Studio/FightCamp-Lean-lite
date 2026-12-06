# Content, State and Protocol Schemas

All game data uses `schema_version`. Persist stable IDs, never display names.

- `card.schema.json`: card definitions and optional Career-only upgrade overlays.
- `fighter.schema.json`: fighter stats, passive ability, signature and recommended deck references.
- `status.schema.json`: status definitions.
- `effect.schema.json`: typed effect envelope; exact effect contracts and semantics are in `data/effect_catalog.json`.
- `match_state.schema.json`: serializable match-state envelope; example in `data/match_state.example.json`.
- `player_profile.schema.json`: persistent account profile envelope; example in `data/player_profile.example.json`.
- `career_run.schema.json`: saveable roguelite run state; example in `data/career_run_state.example.json`.
- `command.schema.json`: authoritative client-to-server match command envelope.
- `event.schema.json`: ordered match/progression event envelope.
- `reward_ledger.schema.json`: idempotent persistent reward grant record.

`data/enum_catalog.json` is the canonical starting list of enums. `data/effect_catalog.json`, `data/event_catalog.json` and `data/career_effect_catalog.json` define handlers and telemetry interfaces. Content validation must reject unknown IDs/effect types, impossible target/position combinations, and illegal deck compositions.
