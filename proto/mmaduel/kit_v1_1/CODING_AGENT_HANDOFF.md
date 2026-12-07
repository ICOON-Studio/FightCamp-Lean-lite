# Coding Agent Handoff — MMA Duel v1.1

## Mission
Build an offline-first, single-player Steam MMA deckbuilder. Use the design specification as the source of truth. Do not implement online multiplayer, ranked play, season pass, social systems or live-service services in v1.

## Non-negotiable architecture

- Implement the fight as a headless deterministic state machine before implementing visual combat.
- UI sends commands; it never mutates fight state directly.
- Core resolver input is `MatchState + PlayerCommand + RNGSeed`; output is `NewMatchState + EventList + OddsSnapshot + ValidationErrors`.
- Same state, command and seed must yield identical events.
- Card effects are allow-listed data handlers, never arbitrary executable scripts loaded from card text.
- All odds shown in UI must come from the same pure functions used by the resolver.
- AI must not inspect hidden card IDs, hidden targets or the player's hand.

## First implementation ticket

Implement these types and unit tests before the first UI screen:

1. `FighterState` (health zones, stamina, AP, fatigue, momentum, combo, position, statuses).
2. `CardDefinition` / `CardInstance` and deck zones.
3. `MatchState` (round, activation, initiative, range, both fighters, judge state, RNG).
4. `ProbabilityService` (hit, critical, reaction contests and UI probability snapshots).
5. `RulesValidator` (AP, stamina, legal range, legal position, target, card zone).
6. `EffectResolver` (priority queue, trigger order, nested event cap 8).
7. `DamageResolver` (zone health, knockdown, KO/TKO).
8. `GrappleResolver` (clinch, takedown, top/bottom, pass, stand-up, submission).
9. `CommitmentResolver` (four hidden slots, tell reveal, Read, reaction window, Feint).
10. `ReplayService` (seed + commands + events).

## Implementation order

- Milestone A: headless combat. Do not build Career until combat is replayable and its 50 acceptance tests are implemented.
- Milestone B: smart bot + deterministic batch simulator. Re-run all four starter decks. Fix matchup failures before content expansion.
- Milestone C: six-fight Career, two card choices after each fight, bosses, route, shop and injuries.
- Milestone D: Gym Credits, coaches, hub facilities, account/fighter/card mastery and save migrations.
- Milestone E: two four-slot strips, target hitboxes, hand, odds, reaction/Read UX, controller support and Steam integration.
- Milestone F: 14 arts, 8 archetypes, 100+ cards, challenge modes, tutorial, localisation and release QA.

## Content data

Load `data/cards.json`, `fighters.json`, `starter_decks.json`, `martial_arts.json`, `archetypes.json`, `bosses.json`, `effects.json` and `economy.json`. Validate relationships using `python qa/validate_content.py`. Schema files are in `schemas/`.

## Godot note

If the current project is still in Godot, implement rule objects as pure `RefCounted` GDScript classes or Resources with no scene-tree dependency. Keep the fight resolver independent of `Node`, `AnimationPlayer`, signals from UI controls and rendering. Emit typed events; let the battle scene animate them. The same headless logic should run in editor tests and in the shipped game.

## Do not silently decide

- No effect without a named timing window.
- No card that changes hit odds without changing the displayed odds snapshot.
- No passive top-control scoring.
- Knockdown must not auto-enter Open Guard.
- No permanent account stat increase.
- No loop that returns/draws/replays the same card indefinitely.
- Do not mark the balance test passed while any starter matchup exceeds 60% or the overall parity target is missed.

## First command sequence

```bash
python qa/validate_content.py
python sim/reference_sim.py --n 2000 --fixed-n 500 --seed 427
```

These commands validate content and run the reference baseline; they do not compile a game.
