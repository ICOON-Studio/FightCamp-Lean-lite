# Implementation Backlog — v1.1

## P0 — Headless combat (blocker)
- [ ] Port fighter/card/deck state model.
- [ ] AP + four timing slots; 1/2/3 AP slot occupancy.
- [ ] Legal ranges, positions, targets and stamina validation.
- [ ] Visible hit/crit/reaction odds.
- [ ] Hidden four-slot commitment and Read reveal.
- [ ] One reaction per opposing activation.
- [ ] Feint, baited reaction, exposed follow-up.
- [ ] Striking/body/legs, mitigation, KO/TKO and separate knockdown.
- [ ] Clinch, takedown, positions, stand-up, escapes and submission.
- [ ] Referee stand-up and no passive top points.
- [ ] Three judges, deterministic event order and replay seed.

## P1 — Simulation and tuning (blocker for campaign balance)
- [ ] Headless smart bot with no access to hidden information.
- [ ] Fixed-plan, target-aware/no-defence, defensive, random-legal and strong policies.
- [ ] Batch run 2,000+ samples per ordered starter pairing.
- [ ] Matchup target 45–55%; hard ceiling 60%.
- [ ] Initiative audit; first-mover decisive share <=53%.
- [ ] Striker vs grappler aggregate 47–53%.
- [ ] Finish targets and fight-duration telemetry.
- [ ] Stamina/GASSED telemetry; test low-cardio and full-aggression plans.

## P2 — Career run
- [ ] Six-fight run director and seeded route.
- [ ] Two card decisions after each fight (12 total).
- [ ] Deck min16/max24; copy max2; upgrade max2/card/run.
- [ ] Run cash cap120, shops, heal and reroll caps.
- [ ] Injuries and recovery nodes.
- [ ] Four named bosses; two distinct bosses per run.
- [ ] Boss pattern replay and lesson feedback.

## P3 — Persistent progression
- [ ] Gym Credits and purse reward transactions.
- [ ] Five three-level Fight Camp facilities (8,000 total completion cost).
- [ ] Coach contract selection and one/two coach limits.
- [ ] Account level1–50, fighter mastery1–10, card mastery cosmetics.
- [ ] Save schema/versioning/migrations/backups.

## P4 — UI / Steam
- [ ] Two four-slot strips and ? telegraphs.
- [ ] Click head/body/legs target hitboxes.
- [ ] Hand card AP/stamina/cooldown/legal-state display.
- [ ] Hit%, crit%, reaction chance and Read reveal display.
- [ ] Combat log and replay.
- [ ] Controller and keyboard; pause/resume; accessibility.
- [ ] Steam achievements and optional Steam Cloud.

## P5 — Content and polish
- [ ] 14 martial-art kits.
- [ ] 8 build-around archetypes.
- [ ] Expand from 54 prototypes to at least 100 balanced cards.
- [ ] Training Lab, Boss Rematches, Challenges and Endless Gauntlet.
- [ ] Tutorials, localisation, audio, VFX and release QA.
