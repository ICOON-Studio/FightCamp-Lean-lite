# Implementation Backlog — MMA Duel v1

## Epic 0 — Project foundation
- [ ] Choose engine, platform targets and repository conventions.
- [ ] Create domain/data/UI separation.
- [ ] Define schema versioning and stable content IDs.
- [ ] Add JSON/content validation to development startup and CI.

## Epic 1 — Combat domain
- [ ] Define enums and domain data classes.
- [ ] Implement seeded random generator for deck shuffles.
- [ ] Implement deck zones and card instance lifecycle.
- [ ] Implement AP, stamina, Momentum and Fatigue.
- [ ] Implement turn/activation phase machine.
- [ ] Implement command validation and event log.
- [ ] Implement effect queue and recursion guards.

## Epic 2 — MMA combat
- [ ] Implement standing range and movement.
- [ ] Implement clinch state and control.
- [ ] Implement strike damage and reaction contests.
- [ ] Implement takedowns and sprawls.
- [ ] Implement ground position graph and top/bottom ownership.
- [ ] Implement positional advances, sweeps and stand-ups.
- [ ] Implement submission threats and escapes.
- [ ] Implement health-zone thresholds and stoppages.
- [ ] Implement judge scoring.

## Epic 3 — Starter content
- [ ] Load 4 fighter definitions.
- [ ] Load Core cards and fighter Signature cards.
- [ ] Load starter card pool.
- [ ] Create four legal starter deck fixtures.
- [ ] Validate all cards for legal requirements and effect types.

## Epic 4 — Playable client
- [ ] Match HUD and health/stamina/resource display.
- [ ] Card hand, cost preview and disabled reasons.
- [ ] Reaction window and reaction choice UI.
- [ ] Position/range/clinch/ground display.
- [ ] Combat log and animation event consumer.
- [ ] Decision/result screen.
- [ ] Tutorial and Training Lab.

## Epic 5 — AI
- [ ] Legal action enumeration.
- [ ] Action evaluation function.
- [ ] Reaction evaluation.
- [ ] Difficulty profiles.
- [ ] Archetype strategy profiles.

## Epic 6 — Career and persistent progression
- [ ] Branching run map.
- [ ] Fight, elite, boss, training, shop, medical, coach, event and rest nodes.
- [ ] Card reward/draft and run deck edits.
- [ ] Temporary card upgrades and coach perks.
- [ ] Injuries and between-fight recovery.
- [ ] Account XP and level rewards.
- [ ] Fighter mastery.
- [ ] Achievements, daily/weekly challenges.
- [ ] Save/load and migrations.

## Epic 7 — Online/ranked and live features
- [ ] Authoritative match server.
- [ ] Command validation, anti-replay and sequence checks.
- [ ] Matchmaking and private lobbies.
- [ ] Reconnect and forfeit logic.
- [ ] Rating/divisions/seasons.
- [ ] Replay and match history.
- [ ] Friends, invites, mute, block and report.

## Epic 8 — Launch readiness
- [ ] 8 fighters and 100+ cards.
- [ ] Balance telemetry/dashboard.
- [ ] Accessibility and localization.
- [ ] Security/privacy review.
- [ ] Save corruption recovery and migration tests.
- [ ] Performance and soak tests.
- [ ] Full rules audit and onboarding usability test.


## Explicit sub-systems added to the v1 scope

- [ ] Persistent player profile envelope and schema migrations.
- [ ] Idempotent reward ledger with grant source and rules version.
- [ ] Account prestige (cosmetic-only) after account level 50.
- [ ] Card mastery usage milestones and cosmetics-only rewards.
- [ ] Fighter mastery token earning/spending for fighter cosmetics.
- [ ] Fight Camp reputation and five horizontal-progression facilities.
- [ ] Daily/weekly challenge rotation, fixed-seed Daily Circuit and event schedules.
- [ ] Season track configuration; optional paid path cosmetics-only.
- [ ] Career map generator validation and deterministic fallback map.
- [ ] Card upgrade overlays for Career; guarantee no overlay leaks into Standard/Ranked.
- [ ] Tutorial progress save state and six lesson definitions.
- [ ] Cosmetic catalog ID validation against achievement/mastery/season rewards.
