# MMA DUEL — MASTER DESIGN SPECIFICATION

**Version:** 1.0 — Coding Baseline  
**Status:** Implementable first-pass specification; balance values are provisional  
**Genre:** 1v1 tactical MMA card battler / deckbuilder  
**Primary target:** Digital game; engine-agnostic architecture, suitable for Godot, Unity or web  
**Core match:** Best-of-three-round MMA bout  
**Players:** 1–2 (solo versus AI, local versus, online versus)  

---

## 0. How to use this document

This document is the authoritative starting point for implementation. It intentionally makes concrete decisions where the concept did not yet specify a rule. Treat these decisions as **v1 defaults**, not immutable truths. Implement them behind data/configuration where possible so that playtesting can change values without rewriting the combat engine.

No existing source-code repository, card database or complete prototype rules were provided in this conversation. Therefore, this specification is a coherent original baseline, not a claim that it reproduces an unseen prototype. Before production, reconcile it against any existing prototype and migrate only rules that are deliberately retained.

### Requirement labels

- **MUST** — required for a valid v1 implementation.
- **SHOULD** — recommended for v1; can be deferred only with a documented reason.
- **LATER** — scoped for a post-MVP release; do not block the first playable build.
- **TUNING** — a starting number that must be validated through playtesting.

### Product objective

Deliver a readable but strategically rich 1v1 MMA duel in which players build a 20-card fighter deck, manage action points and stamina, control range and grappling positions, exploit synergies, defend through limited reaction windows, and win by KO, TKO, submission or judges' decision. A complete product adds a roguelite fight circuit, persistent progression, collection, ranked competition, challenges, social features, replays and cosmetics.

The game should be easy to begin, hard to master, deterministic in combat resolution, content-driven, replayable and fair in competitive play.

---

# PART I — PRODUCT AND GAME DESIGN

## 1. Design pillars

1. **MMA is a tactical system, not a skin.** Range, stance, clinch, takedowns, top/bottom position, submissions, damage zones and fatigue change what players can do.
2. **Every action has an opportunity cost.** Cards consume action points, stamina, a reaction window, a cooldown, momentum, or a combination of them.
3. **Fighter identity matters.** A pressure boxer, kickboxer, wrestler and submission specialist should solve the same fight in different ways.
4. **Power has counterplay.** Big attacks are telegraphed, expensive, positional or reactable. No single card or archetype should be universally optimal.
5. **Deckbuilding creates a plan, not an automatic win.** Deck composition shapes the fighter's options, but reads, timing, position and resource management decide the bout.
6. **Progression rewards commitment, not grind power.** Persistent rewards expand expression and collection; ranked combat does not require hours of grinding to unlock competitive strength.
7. **Rules are data-first and testable.** Cards and fighter definitions are data. The combat engine interprets a finite set of typed effects; it must not contain one-off hard-coded branches for individual cards.

## 2. Game modes and release scope

### 2.1 MVP — required for first public prototype

| Mode/system | MVP scope | Acceptance condition |
|---|---|---|
| Tutorial | Guided 6-step tutorial | New player can complete a fight without developer help |
| Training Lab | Test any unlocked fighter/deck against a stationary or basic AI opponent | Reproducible state; reset, draw and inspect cards |
| Quick Fight | Local 1v1 versus AI; choose fighter and legal deck | Full three-round match and all win conditions work |
| Core collection | 4 fighters, 32+ cards, keywords and statuses | All starter decks legal; no missing card definitions |
| Career Circuit | 8-fight roguelite run with branching nodes, rewards, shops, recovery and boss fights | A run can be completed, lost, saved and resumed |
| Player profile | XP, level, records, currency, achievements | Rewards persist across sessions |
| Save/load | Profile, collection, career run, settings | Save schema is versioned and migration-safe |

### 2.2 V1.0 — full launch target

- Online casual 1v1 matchmaking and private friend lobbies.
- Ranked seasons, rating, placement matches, leaderboard and ranked rewards.
- At least 8 playable fighters and 100+ cards across archetypes.
- Daily and weekly challenges; fixed-seed daily circuit.
- Match history, combat log, replay file and post-match statistics.
- Fighter mastery, account progression, achievements, card library and cosmetics.
- AI difficulty levels and distinct opponent archetypes.
- Accessibility, localization-ready text and complete settings.

### 2.3 Post-launch / LATER

- Spectator mode and tournament brackets.
- Draft/limited formats, tag-team or multi-fighter modes.
- Additional weight classes, arenas, fighter styles and expansion card sets.
- Community tournaments, clubs/teams and seasonal story events.
- Shared progression across platforms, where platform services permit.

**Do not build all modes simultaneously.** The combat engine, deterministic simulation, data model and save format are the foundation. Add modes as separate orchestration layers around the same match rules.

## 3. Core player loop

### 3.1 Match loop

1. Select fighter.
2. Select or edit a legal 20-card deck.
3. Matchmaking or opponent selection.
4. Initialize fighters, health zones, stamina, momentum, draw piles and arena state.
5. Play three rounds of alternating activations.
6. Each activation: refresh action points, recover stamina, draw, play actions and allow one opponent reaction.
7. Resolve KO/TKO/submission immediately, otherwise score each round.
8. Show decision, fight statistics, card performance and combat log.
9. Award account XP, fighter mastery and mode-specific rewards.

### 3.2 Career Circuit loop

1. Select fighter and starting coach/perk.
2. Enter an 8-fight branching circuit.
3. Fight, then select a route node.
4. Draft a card, visit a shop, train, recover, trigger an event or face an elite/boss.
5. Modify the run deck, temporary upgrades, injury state and resources.
6. Defeat the final champion or lose the run.
7. Convert performance into persistent XP, mastery, unlock progress and records.
8. Unlock higher Ascension difficulty and new challenge modifiers.

### 3.3 Long-term loop

Play any mode → gain account XP and fighter mastery → complete challenges/achievements → unlock cosmetics, card variants, career options and profile customization → improve skill and try new builds → compete in seasons or higher Ascension levels.

---

# PART II — MATCH RULES

## 4. Match format and setup

### 4.1 Standard bout

- 1 versus 1.
- Three rounds.
- Each round contains **four activations per fighter** (eight activations total).
- Activations alternate: A, B, A, B, A, B, A, B.
- The first active fighter alternates at the start of each new round.
- No combat randomness after deck shuffle. Attacks and reactions resolve deterministically from card values, fighter stats and state modifiers.
- The match can end early by KO, TKO or submission.
- If no stoppage occurs, use three judges' scorecards.

**TUNING:** A standard bout has 24 total player activations (12 per fighter). If testing shows that matches are too long, reduce to three activations per fighter per round before changing the action economy.

### 4.2 Starting state

Each fighter begins with:

| State | Starting value |
|---|---:|
| Head health | 18 / 18 |
| Body health | 20 / 20 |
| Leg health | 16 / 16 |
| Stamina | 8 / 10 |
| Action points | 0 until activation begins |
| Momentum | 0 / 3 |
| Fatigue | 0 / 6 |
| Range | Mid |
| Arena edge | None (neither fighter is pinned) |
| Ground position | None |
| Clinch control | None |
| Hand | 5 cards |
| Draw pile | Remaining cards, shuffled |
| Discard / cooldown / exhaust | Empty |
| Reaction token | 0 until opponent begins an activation |
| Combo count | 0 |

### 4.3 First player

For local and online matches, randomly select the first activator using the match seed. The first activator changes each round. In a best-of-series tournament, the matchmaker must not permanently assign first action based on player identity.

### 4.4 Deck validation

A standard deck contains exactly 20 cards:

- 8 mandatory Core cards defined by the selected fighter's starter kit.
- 2 mandatory Signature cards defined by the fighter.
- 10 player-selected cards from the legal card pool.
- Maximum 2 copies of a non-signature card; signature cards are limited to 1 copy.
- The complete 20-card deck must contain at least 4 attack cards, at least 3 reaction/defense cards and at least 2 grappling, movement or positional cards. The mandatory Core cards already count toward these minimums.
- The deck may contain cards from the fighter's primary style, secondary style and neutral pool. At least 5 of the 10 flexible slots must match the fighter's primary or non-universal secondary style. Universal `MMA` and `NEUTRAL` tags do not count toward this threshold. Cards tagged only with `MMA`/`NEUTRAL` are treated as neutral for the style threshold.
- No card may be selected if its `allowed_fighters`, `style_tags` or `format_legal` fields disallow the chosen fighter/format.

**Roster and format baseline:** v1 uses one standardized weight class and original fictional fighters. All four initial fighters and all standard-format cards are available to every account from the start; future base fighters are also format-accessible to all players when added. **Ranked fairness rule:** all standard-format cards and all base fighters are available in ranked deck construction from the start. Collection unlocks and progression do not grant ranked statistical advantages. Future paid content must be format-accessible to all ranked players or excluded from ranked until the full competitive pool is available to everyone.

## 5. Turn, activation and reaction structure

### 5.1 Start of activation

At the beginning of a fighter's activation, execute these steps in order:

1. Set that fighter as `active_player_id`.
2. Set AP to 3.
3. Apply pending activation-start AP penalties from existing `STUNNED`/`GASSED` statuses (minimum 1 AP). Remove/mark a `STUNNED` status for consumption at end of this activation; GASSED stacks lose one stack at end of this activation.
4. Reduce all of that fighter's cooldown counters by 1. Move cards reaching 0 from Cooldown to Discard.
5. Recover stamina: `min(max_stamina, current_stamina + effective_stamina_recovery)`.
6. Draw 1 card. The initial 5-card opening hand is drawn before the first activation. If no card is available, apply the Empty Deck rule (Section 9.7). A GASSED stack created by this failed draw applies to the following activation, not the activation currently starting.
7. Reset that fighter's combo count to 0 and clear activation-scoped modifiers.
8. Give the opponent 1 Reaction Token. It expires at the end of the current activation.
9. Resolve `START_OF_ACTIVATION` triggers in the trigger-order rules.

### 5.2 Action phase

The active player may play legal Action, Attack, Movement, Setup, Recovery or Grapple cards while they have sufficient AP and stamina. Cards may be played in any order allowed by their requirements. A card cannot be played if its target, range, position, timing, resource or other requirements are invalid.

The active player may end the activation at any time. Remaining AP does not carry over. There is no penalty for ending with AP remaining.

### 5.3 Reaction window

When an action creates a reactable attack or control attempt:

1. The defender is offered a reaction window if they have a Reaction Token and at least one legal reaction card.
2. The defender may play **one** Reaction card or pass.
3. Playing a reaction consumes the Reaction Token immediately and pays the card's stamina cost.
4. A reaction cannot trigger another reaction. Counterattacks created by reactions are non-reactable.
5. If the defender passes, the attack resolves without a reaction.
6. The token expires at the end of the active fighter's activation if unused.

This limits defensive chains, prevents infinite counter loops and creates a real choice about when to spend the one reaction.

### 5.4 End of activation

1. Resolve `END_OF_ACTIVATION` triggers.
2. Expire temporary effects tagged `UNTIL_END_OF_ACTIVATION`.
3. Discard down to hand limit 7. The player chooses which cards to discard.
4. Clear unused AP and the opponent's unused Reaction Token.
5. Record activation statistics and proceed to the other fighter.

### 5.5 Round break

After both fighters have completed four activations:

1. Resolve `END_OF_ROUND` triggers.
2. Award each judge's round score.
3. Restore 3 stamina to each fighter (up to maximum).
4. Reduce Fatigue by 1 (minimum 0).
5. Remove temporary statuses marked `CLEARS_AT_ROUND_BREAK`.
6. Preserve damage, persistent injuries, Momentum and cards in deck zones.
7. Reduce Momentum by 1 (minimum 0).
8. Start the next round with the other fighter acting first.

No health is automatically restored between rounds.

### 5.6 Full match state machine

`PRE_MATCH → SETUP → START_ACTIVATION → ACTION ↔ REACTION/RESOLUTION → END_ACTIVATION → START_ACTIVATION` repeats until both fighters complete four activations. Then `ROUND_BREAK → START_ACTIVATION` for the next round. After round 3, resolve final triggers and judges, then enter `MATCH_OVER`. Any KO/TKO/tapout at a state-check point transitions directly to `MATCH_OVER`. A player command is legal only in the phase explicitly assigned to that command. The first player is determined from the match seed; the first player alternates each round.

### 5.7 Reaction and contest windows

There is at most one standard reaction window per action context. The defender may choose one legal reaction or pass. Once spent, the Reaction Token cannot be restored during that active activation. A card that is not compatible with the current attack tags/zone/position is not offered. A full success applies the reaction's full effect; partial success applies only the defined partial effect; failure applies the failure effect and the original action continues. For an attack with no reaction played, the attack proceeds normally. A counter produced by a reaction is resolved immediately, is unreactable and cannot open a new reaction window.

## 6. Action economy and resources

### 6.1 Action Points (AP)

- Each activation starts with 3 AP.
- AP is spent on the card's `ap_cost`.
- AP is not stored, transferred or converted to stamina.
- Reaction cards have `ap_cost = 0` and consume the Reaction Token instead. `FAST` and `SLOW` modify the defender's reaction score by -1 or +1 respectively, after other modifiers.
- A card that costs 0 AP must still have a deliberate limit (stamina, once-per-activation, once-per-round, cooldown or a required trigger).

### 6.2 Stamina

- Maximum stamina: 10.
- Starting stamina: 8.
- Recovery per activation: `1 + floor((Cardio - 1) / 2)`; result range 1–3.
- Round-break recovery: +3, then clamp to maximum.
- Card costs are paid before resolution. If payment fails, the card is not played and no effect is generated.
- Stamina cannot fall below 0.
- A player at 0 stamina may still play a legal zero-stamina card if AP and conditions permit.

### 6.3 Momentum

Momentum is a tactical resource from 0 to 3.

Gain 1 Momentum (maximum 3) when one of the following occurs, at most once per activation:
- An attack deals at least 3 post-mitigation damage.
- A takedown succeeds.
- A reaction successfully negates an attack and produces a counter or positional reversal.

Momentum is spent only by cards/effects that list a `momentum_cost`. It persists between rounds and loses 1 at each round break. It is not gained by repeated triggers from the same attack.

### 6.4 Fatigue

Fatigue ranges from 0 to 6.

- Gain 1 Fatigue when a fighter ends an activation at 0 stamina after having spent stamina during that activation.
- Certain body-damage and card effects can add Fatigue.
- At Fatigue 3–5, stamina recovery is reduced by 1.
- At Fatigue 6, stamina recovery is reduced by 2.
- Effective recovery is never below 0.
- Round break reduces Fatigue by 1. Specific recovery cards may reduce it further.
- Fatigue is not the same as a temporary `Winded` status. Both may apply; the stamina recovery penalty is calculated once from the combined rule, not stacked twice unless a card explicitly says it stacks.

`EffectiveStaminaRecovery = max(0, CardioRecovery - floor(Fatigue / 3) + sum(active stamina-recovery modifiers))`. WINDED contributes -1. A modifier is applied once; the same penalty must not be double-counted through both a status and a derived-stat cache.

## 7. Fighter attributes

All eight attributes use integer values from 1 to 5. A fighter's stats are fixed in competitive modes; progression does not increase them. All formulas below use integer arithmetic and floor division.

| Attribute | Mechanical role |
|---|---|
| Power | Modifies raw strike damage and some takedown impact |
| Speed | Improves evade/parry reactions and enables certain quick cards |
| Accuracy | Adds to strike attack score |
| Wrestling | Adds to clinch/takedown attack and defense scores |
| Grappling | Adds to positional control, submission and ground escape scores |
| Defense | Adds to block and defensive reaction scores |
| Cardio | Determines stamina recovery per activation |
| Composure | Reduces submission pressure and helps resist stun/off-balance effects |

### 7.1 Derived values

- `PowerMod = floor((Power - 3) / 2)`; range -1 to +1.
- `SpeedMod = floor((Speed - 3) / 2)`; range -1 to +1.
- `DefenseMod = floor((Defense - 3) / 2)`; range -1 to +1.
- `ComposureMod = floor((Composure - 3) / 2)`; range -1 to +1.
- `StrikeAttackScore = effect.attack_accuracy + Accuracy + SpeedMod + situational_modifiers`. Each attack effect supplies `attack_accuracy`; do not infer it from card rarity or name.
- `TakedownAttackScore = effect.control + Wrestling + PowerMod + situational_modifiers`.
- `GrappleAttackScore = effect.control + Grappling + ComposureMod + situational_modifiers`.
- `ReactionScore` is `reaction_strength + primary_attribute + secondary_modifier + situational_modifiers`. EVADE/PARRY use Speed + DefenseMod; SPRAWL/CLINCH_DEFENSE use Wrestling + DefenseMod; GROUND_ESCAPE uses Grappling + ComposureMod. `DodgeScore` is the EVADE specialization of this formula.
- `SprawlScore = card.reaction_strength + Wrestling + DefenseMod + situational_modifiers`.
- `GroundEscapeScore = reaction.reaction_strength + Grappling + ComposureMod + situational_modifiers`.
- `BlockReduction = card.block_value + max(0, floor((Defense - 1) / 2))`.

### 7.2 Cardio recovery table

| Cardio | Base recovery each activation |
|---:|---:|
| 1 | 1 |
| 2 | 1 |
| 3 | 2 |
| 4 | 2 |
| 5 | 3 |

## 8. Arena, range and positions

### 8.1 Standing range

The fighters share one range state:

- `LONG`
- `MID`
- `CLOSE`

Movement cards change range by one step unless specified. `LONG` and `CLOSE` are the endpoints. Cards have explicit `valid_ranges` arrays. A fighter cannot play a card outside its valid range.

### 8.2 Clinch

Clinch is a separate shared combat state. It is entered from `CLOSE` range. The state stores:
- `clinch_controller_id` (nullable)
- `clinch_advantage` (0–2)
- `clinch_type` (`NEUTRAL`, `UNDERHOOK`, `BODY_LOCK`, `WALL_CLINCH`)

Cards may strike, pummel, turn, break or attempt takedowns from clinch. A clinch entry can be defended by a reaction. If neither fighter controls the clinch, control begins at 0. Pummel control resolution: if no fighter controls the clinch, the actor becomes controller at advantage 1; if the actor controls it, advantage increases by 1 up to 2; if the opponent controls it, reduce their advantage by 1, and when it reaches 0 the actor becomes controller at advantage 1. Break Clinch is a contest; on success set range to CLOSE and clear clinch state.

### 8.3 Ground positions

Ground combat stores `top_fighter_id` and one `ground_position`:

| Position | Meaning | Typical top action |
|---|---|---|
| OPEN_GUARD | Bottom fighter has open guard; top has limited control | Pass, strike, disengage |
| CLOSED_GUARD | Bottom controls posture with legs | Posture, pass, sweep, submission |
| HALF_GUARD | Bottom traps one leg; top has partial control | Pass, strike, advance |
| SIDE_CONTROL | Top has chest-to-chest control | Strike, mount transition, submission |
| MOUNT | Top is mounted | Ground strikes, arm attack, advance |
| BACK_CONTROL | Top controls the back | Rear choke, hooks/control, escape defense |

`top_fighter_id` identifies the top combatant; the other is bottom. Position cards must declare which position transitions they support.

### 8.4 Position transition graph

- Standing → Clinch: successful Clinch Entry or tie-up.
- Standing → OPEN_GUARD: successful takedown; attacker becomes top.
- Clinch → OPEN_GUARD: successful takedown; takedown initiator becomes top.
- OPEN_GUARD → CLOSED_GUARD: successful bottom Close Guard action.
- OPEN_GUARD → HALF_GUARD: successful top Guard Pass.
- CLOSED_GUARD → HALF_GUARD: successful top Guard Pass.
- HALF_GUARD → SIDE_CONTROL: successful top Half-Guard Pass.
- SIDE_CONTROL → MOUNT: successful mount transition.
- SIDE_CONTROL → BACK_CONTROL: successful Back Take.
- Bottom OPEN_GUARD/CLOSED_GUARD/HALF_GUARD → Standing: successful technical stand-up or scramble.
- Bottom HALF_GUARD/SIDE_CONTROL/MOUNT/BACK_CONTROL → OPEN_GUARD or HALF_GUARD: successful Shrimp Escape.
- Bottom MOUNT → top HALF_GUARD: successful Bridge and Roll; swap `top_fighter_id`.
- Any other ground transition must explicitly define the destination position and whether `top_fighter_id` changes.

A transition that fails does not change `ground_position` or `top_fighter_id`, but may still apply printed partial effects.

### 8.5 Arena edge

The match stores one nullable `arena_edge_fighter_id`: null means neither fighter is pinned; otherwise it identifies the fighter currently backed to the cage. A card with `PUSH_TO_CAGE` sets the target ID; `CIRCLE_OUT` clears it when the acting fighter is the pinned fighter. While at the cage edge, wall-wrestling cards gain their printed bonus; movement and escape cards may cost +1 stamina if specified. The edge state must not create an unbreakable trap: every fighter has at least one legal route to circle out, reverse or reset range.

## 9. Attack, reaction and card resolution

### 9.1 General card-play procedure

Every card follows this exact sequence:

1. **Announce:** select card instance and target(s).
2. **Validate:** check zone, timing, range, position, target, once-per-turn limits and all other requirements.
3. **Calculate cost:** determine AP, stamina and Momentum costs after modifiers.
4. **Pay:** deduct costs. A failed payment cancels the play.
5. **Create action context:** snapshot source fighter, target fighter, card ID, tags, attack values and relevant modifiers.
6. **Trigger `ON_PLAY`:** resolve eligible pre-attack setup effects.
7. **Open reaction window:** only for cards marked `reactable = true`.
8. **Resolve attack/control contest:** evaluate reaction, then damage/position/submission effects.
9. **Trigger outcome events:** `ON_HIT`, `ON_MISS`, `ON_BLOCKED`, `ON_DEFENDED`, `ON_POSITION_CHANGE`, etc.
10. **Cleanup:** move played card to Discard, Cooldown or Exhaust as defined.
11. **State check:** check KO/TKO/submission and end the match immediately if necessary.
12. **Check triggers:** process queued effects to completion, then return priority to active player.

### 9.2 Strike damage

`RawStrikeDamage = max(0, effect.amount + PowerMod + accumulated_pre_damage_modifiers + combo_bonus)`.

- For a head/body/leg attack, subtract only card/reaction mitigation that applies to that target zone.
- Damage cannot be negative.
- Damage is applied to the selected health zone.
- Multi-hit cards specify each hit separately in `hit_sequence`; one reaction covers the card's whole sequence unless the reaction card explicitly says otherwise.
- A hit that deals 0 damage after mitigation still counts as a successful contact only if the card says `counts_as_hit_when_blocked = true`.

### 9.3 Attack and reaction contests

For reaction cards with an opposed score, first apply the attack timing tag: FAST gives the defender -1 reaction score; SLOW gives the defender +1 reaction score. Then calculate:

`margin = adjusted_reaction_score - attack_score`.

- `margin >= 2`: full reaction success.
- `margin = 0 or 1`: partial reaction success (use the card's partial effect).
- `margin < 0`: reaction fails; use its printed failure effect, usually no mitigation.

Block cards use `BlockReduction` and do not require a contest unless the card says so. Evasion/parry/sprawl/escape cards use an opposed score. There are no hidden dice rolls for combat results.

### 9.4 Contest score selection

The attacking effect supplies `attack_accuracy` for strikes or `control` for grappling actions. Calculate the contest as follows:
- Strike: `StrikeAttackScore` versus the selected reaction's `DodgeScore`/reaction score.
- Takedown: `TakedownAttackScore` versus `SprawlScore`.
- Clinch entry/control: `card.control + Wrestling + PowerMod` versus the reaction's `reaction_strength + Wrestling + DefenseMod`.
- Ground position transition: `card.control + Grappling + ComposureMod` versus the reaction's `reaction_strength + Grappling + ComposureMod`.
- Submission: `card.attack_control + Grappling + ComposureMod` versus the escape reaction's `reaction_strength + Grappling + ComposureMod`.

Where `ComposureMod = floor((Composure - 3) / 2)`. If the defender does not react, the action succeeds unless a card or status explicitly says otherwise. This is intentional: the defender's limited Reaction Token is the defensive resource being managed.

### 9.5 Reaction types

- `BLOCK`: reduce incoming damage by `block_value + Defense contribution`; cannot generate a further reaction. If a special block fully prevents the targeted hit, it may resolve an `on_damage_prevented_effects` counter payload.
- `EVADE`: cancel attack on full success; on partial success reduce damage by the printed partial value.
- `PARRY`: cancel a qualifying strike on full success and apply `OFF_BALANCE` to attacker; on partial success reduce damage.
- `SPRAWL`: contest a takedown; full success keeps the fight standing and may grant positional advantage.
- `CLINCH_DEFENSE`: prevent or reduce clinch entry/control.
- `GROUND_ESCAPE`: reduce or clear submission progress or change position.
- `COUNTER`: after successful defense, resolve one immediate non-reactable counter action.
- `CHECK_KICK`: a block reaction against KICK-tagged leg attacks; if its block prevents all damage from that attack, deal 1 unreactable leg damage to the kicker.

### 9.6 Combo system

Combo count resets to 0 at the start of every activation. It increases by 1 after each successful offensive action that deals at least 1 damage, wins a positional contest or creates submission progress. It is capped at 3.

- Combo count applies only to cards that explicitly reference it.
- A fully evaded/parried attack does not increase Combo count.
- A blocked attack increases Combo count only if it deals at least 1 damage after mitigation or says it counts as contact.
- Combo count ends with the active activation.
- A combo finisher may consume the count, but only if its data says `consume_combo = true`.

### 9.7 Deck zones and empty deck

Each card instance occupies exactly one zone:
- `DRAW`: hidden draw pile.
- `HAND`: playable cards.
- `DISCARD`: used cards available for reshuffle.
- `COOLDOWN`: used cards unavailable until their timer expires.
- `EXHAUST`: removed from this bout.
- `RESOLVING`: transient zone while a card is resolving.

When a draw is required and DRAW is empty:
1. If DISCARD contains cards, shuffle DISCARD into DRAW.
2. If DISCARD is empty, do not draw; COOLDOWN cards remain unavailable until their timer expires.
3. Whenever a required draw cannot be made because DRAW and DISCARD are both empty, gain 1 `GASSED` stack (maximum 3), even if cards remain in COOLDOWN or EXHAUST.

`GASSED` reduces the next activation's AP by 1 per stack, minimum 1 AP, then loses 1 stack at end of that activation. Combine STUNNED and GASSED penalties, then clamp final AP to at least 1. This creates a visible deck-exhaustion consequence without immediately dealing arbitrary damage.

### 9.8 Cooldowns

- A card with `cooldown = 0` goes to Discard after resolution.
- A card with `cooldown = N` goes to Cooldown with `remaining = N`.
- At the start of its owner's activation, decrement all their cooldowns by 1.
- Cards reaching 0 move to Discard before the draw step.
- Cooldowns are measured in the owner's activations, not global activations.
- Cooldown reduction cannot reduce below 0. When reduced to 0, move the card to Discard immediately after the resolving effect completes.

### 9.9 Recovery and card retrieval

Cards may draw, discard, retrieve or recycle only through typed effects. A card retrieved from Discard goes to Hand unless its effect names another zone. Its cooldown is reset to 0 unless the retrieval effect explicitly preserves the cooldown. A card in Exhaust cannot be retrieved unless the effect explicitly permits it.

### 9.10 Trigger ordering

Triggered effects are placed in a FIFO effect queue.
- Effects caused by the active player's action are queued in the order they are generated.
- If both players create simultaneous triggers, active-player triggers resolve first, then non-active-player triggers.
- Effects generated while resolving an effect are appended to the queue and resolve after already queued effects.
- A trigger cannot re-enter itself indefinitely: each trigger instance receives a unique event ID and may resolve once per originating event unless explicitly marked repeatable with a hard maximum. Stop processing and fail safely if more than 100 effect operations are generated by one command.
- State checks (KO/TKO/tapout) occur after each damage/position/submission effect and before the next queued effect.
- Reactions never open reaction windows.

## 10. Damage zones, conditions and stoppages

### 10.1 Health zones

| Zone | Max health | At zero |
|---|---:|---|
| Head | 18 | KO |
| Body | 20 | TKO |
| Legs | 16 | TKO |

Damage persists between rounds. It does not heal automatically during a normal bout.

### 10.2 Threshold conditions

| Condition | Trigger | Effect | Duration |
|---|---|---|---|
| RATTLED | Head health ≤ 6 | -1 StrikeAttackScore | Until head health rises above 6 (no standard bout healing) or special effect removes it |
| WINDED | Body health ≤ 10 | -1 stamina recovery | Until body health rises above 10 or special effect removes it |
| LIMPING | Leg health ≤ 8 | -1 DodgeScore; movement cards with `requires_explosive_footwork` cost +1 stamina | Until legs rise above 8 or special effect removes it |
| STUNNED | One head hit deals ≥ 5 post-mitigation damage | -1 AP on next activation, minimum 1 | Consumed after next activation; cannot be applied more than once per fighter per round |
| OFF_BALANCE | Successful parry/positioning effect | -1 to next relevant defensive contest | Until used or end of next activation |
| EXPOSED | Card effect | Next qualifying attack gets printed bonus | Until used or end of next activation |
| GASSED | No reusable cards available to draw | -1 AP per stack, minimum 1; lose 1 stack at end of activation | Up to 3 stacks |

The `WINDED` label is stored as enum `WINDED` in code. All statuses must be implemented through data definitions, not bespoke booleans scattered through UI code. Recalculate threshold statuses immediately after health changes. Status penalties feed the derived-stat modifier aggregator exactly once.

### 10.3 Knockdown

If a single head strike deals 5 or more post-mitigation damage:
- Add `KNOCKDOWN` event to the combat log.
- If combat is standing, transition to `OPEN_GUARD` with the striker as top fighter.
- If already on the ground, do not create a second ground transition; apply the event for scoring and any card triggers.
- Knockdown does not itself end the match unless Head health reaches 0.

### 10.4 Submission

A submission attempt creates one `SubmissionThreat` object:

```json
{
  "attacker_id": "fighter_a",
  "defender_id": "fighter_b",
  "submission_type": "REAR_NAKED_CHOKE",
  "progress": 1,
  "max_progress": 3,
  "source_card_instance_id": "..."
}
```

- Only one submission threat can be active at a time.
- A follow-up submission card may increase progress by 1 or more.
- The defender may use one eligible ground escape reaction in the current reaction window. The contest uses the same full/partial/failure margin table as other opposed actions.
- Full escape success reduces progress by the printed amount; if progress reaches 0, clear the threat.
- If progress reaches 3 after the reaction window and the threat remains, the defender taps out and the match ends.
- Some cards may reverse the threat or create a scramble; their effect definitions must say exactly how.

### 10.5 Win conditions

- **KO:** Head health reaches 0.
- **TKO:** Body or Leg health reaches 0, or a future referee-stoppage rule explicitly ends the match.
- **Submission:** Submission progress reaches 3 and is not escaped.
- **Decision:** Three rounds complete; judges' scorecards decide.
- **Draw:** If the judges split with no majority and tie-break rules do not resolve it, the match is a draw. Do not invent a sudden-death round in v1.
- **Forfeit/disconnect:** Online match policy decides whether a disconnected player forfeits after the reconnect window expires.

## 11. Judges and scoring

Track scoring events separately from raw animation/combat events. Each round has per-fighter values for:
- `effective_damage` (post-mitigation damage dealt to any zone)
- `knockdowns`
- `takedowns`
- `position_advances`
- `submission_progress`
- `dominant_control_activations` (maximum 2 countable per round)

Three judge profiles score each round independently:

| Event | Striker judge | Grappler judge | Balanced judge |
|---|---:|---:|---:|
| Effective damage | 1 | 1 | 1 |
| Knockdown | 5 | 4 | 5 |
| Takedown | 2 | 4 | 3 |
| Position advance | 1 | 2 | 1 |
| Submission progress | 2 | 4 | 3 |
| Dominant control activation | 1 | 2 | 1 |

`RoundPoints = sum(event_count × judge_weight)`. A `dominant_control_activation` is recorded when a fighter ends an activation as top in SIDE_CONTROL, MOUNT or BACK_CONTROL, or controls a clinch with advantage 2. A maximum of two such events per fighter per round may score.

For each judge:
- Higher score wins the round 10–9.
- If the difference is at least 8 **and** the winner scored at least one knockdown or at least 2 submission-progress events, score 10–8.
- Equal round points are 10–10.
- A judge's bout winner is the fighter with the higher total score across rounds.

The bout decision is the majority of the three judges. If each judge has a different result, or the judges' overall totals tie, the bout is a draw. The score breakdown must be shown in the post-fight UI.

**TUNING:** Judge weights and the 8-point 10–8 threshold are provisional. Log all scoring events so the weights can be changed without replaying matches.

---

# PART III — DECK, CARD AND FIGHTER SYSTEMS

## 12. Card model

### 12.1 Card families

- `STRIKE`: punches, elbows, knees and kicks.
- `GRAPPLE`: clinch entries, takedowns, throws, control and transitions.
- `SUBMISSION`: submission attempts and follow-ups.
- `REACTION`: block, evade, parry, sprawl, escape and counter.
- `MOVEMENT`: range changes, cage exits, pivots and stance changes.
- `SETUP`: feints, focus, reads and temporary modifiers.
- `RECOVERY`: stamina/fatigue management.
- `STANCE`: persistent or timed effects, if permitted by a card.

### 12.2 Card fields (required data contract)

| Field | Type | Meaning |
|---|---|---|
| id | string | Stable unique ID; never reuse an old ID for a different card |
| name | string | Display name, localized separately |
| type | enum | Card family |
| rarity | enum | COMMON, UNCOMMON, RARE, EPIC, SIGNATURE |
| style_tags | string[] | BOXING, KICKBOXING, WRESTLING, BJJ, MUAY_THAI, MMA, NEUTRAL |
| allowed_fighters | string[] or `*` | Legal fighter IDs |
| ap_cost | integer | AP cost |
| stamina_cost | integer | Stamina cost |
| momentum_cost | integer | Momentum cost |
| cooldown | integer | Owner activations before card returns to Discard |
| valid_ranges | enum[] | LONG, MID, CLOSE; omit for clinch/ground cards |
| valid_positions | enum[] | CLINCH, ground positions, standing |
| timing | enum[] | PLAY, REACTION, TRIGGERED |
| tags | string[] | Keywords used by rules and synergies |
| requirements | object | Minimum conditions and state checks |
| effects | object[] | Typed effects, resolved in order |
| reaction | object/null | Reaction type, contest and partial result |
| upgrade | object/null | Career-only upgraded definition |
| format_legal | string[] | STANDARD, CAREER, CHALLENGE, etc. |
| text_key | string | Localization key; the prototype data also carries `text_default` as an English fallback |

### 12.3 Effect types supported by v1 engine

The exact v1 core handlers and parameter contracts are defined in `data/effect_catalog.json`. The initial content pack uses: `DEAL_DAMAGE`, `DEAL_DAMAGE_SEQUENCE`, `CONDITIONAL_DAMAGE_BONUS`, `BAIT_REACTION_WINDOW`, `DISCARD_REACTION_CARD`, `ADD_STATUS`, `DRAW_CARDS`, `ADD_TEMP_MODIFIER`, `RESTORE_STAMINA`, `REMOVE_FATIGUE`, `CHANGE_RANGE`, `ENTER_CLINCH`, `CHANGE_CLINCH_CONTROL`, `BREAK_CLINCH`, `START_TAKEDOWN`, `CHANGE_GROUND_POSITION`, `SWAP_TOP_CONTROL`, `GROUND_ESCAPE`, `CREATE_SUBMISSION`, `STAND_UP`, `SET_ARENA_ZONE`, `CONSUME_COMBO`, `ADD_FATIGUE`, `REDUCE_DAMAGE`, `REDUCE_SUBMISSION_PROGRESS` and `GAIN_MOMENTUM`.

Other effect names from future design drafts are reserved and must not be accepted as active content until their contract and tests are added. Every active effect has explicit target and typed parameters. Reject unknown effect types at content-load time.

### 12.4 Card keywords

| Keyword | Rule |
|---|---|
| FAST | Defender receives -1 to their reaction score against this card; does not grant extra AP |
| SLOW | Defender receives +1 to their reaction score against this card; usually high impact and easier to read |
| REACTABLE | Defender may spend their Reaction Token |
| UNREACTABLE | No reaction window; must be balanced by cost/condition |
| COMBO | Receives printed benefits when Combo count is above 0 |
| FINISHER | Can consume combo count for bonus damage/effect |
| COUNTER | On full defensive success, resolve its printed counter effect immediately; the counter effect is unreactable |
| FEINT | Creates a setup effect without direct damage; may bait a reaction |
| WALL | Receives its printed bonus at CAGE_EDGE |
| TOP_ONLY | Requires the player to be top fighter |
| BOTTOM_ONLY | Requires the player to be bottom fighter |
| EXHAUST | Goes to Exhaust after resolution |
| SIGNATURE | One-copy fighter identity card |
| ONCE_PER_ACTIVATION | Cannot be played more than once during an activation |
| ONCE_PER_ROUND | Cannot be played again in that round |

Do not infer rules from card names. The engine reads the data fields and effects; keywords are identifiers with centralized definitions. A card-level `REACTABLE` tag opens exactly one standard reaction window for that card resolution; if a multi-hit card has that tag, one reaction applies to the complete hit sequence unless the reaction card explicitly narrows its scope. `BAIT_REACTION_WINDOW` opens a special feint window: the defender may spend their Reaction Token and discard one Reaction card from hand without resolving that card's normal defense effect; if they do, the attacker draws 1 card. If the defender passes, the attacker applies Exposed. A feint is not an attack and deals no damage.

## 13. Core fighter roster for initial vertical slice

All stats are 1–5. These four are starter archetypes, not final named licensed fighters.

| Fighter ID | Archetype | Power | Speed | Accuracy | Wrestling | Grappling | Defense | Cardio | Composure | Identity |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `fighter_pressure_boxer` | Pressure Boxer | 4 | 4 | 4 | 2 | 1 | 3 | 3 | 3 | Close-range combinations and body pressure |
| `fighter_kickboxer` | Range Kickboxer | 4 | 4 | 3 | 2 | 2 | 3 | 4 | 3 | Range control, kicks and anti-entry tools |
| `fighter_chain_wrestler` | Chain Wrestler | 3 | 3 | 3 | 5 | 3 | 4 | 4 | 3 | Takedown chains, top control and ground pressure |
| `fighter_bjj_technician` | BJJ Technician | 2 | 3 | 3 | 3 | 5 | 4 | 4 | 4 | Guard work, sweeps, submissions and escapes |

### 13.1 Signature ability examples

- Pressure Boxer — **Pressure Chain:** the first successful close-range strike each activation grants +1 Momentum if it deals at least 2 damage.
- Range Kickboxer — **Range Reader:** the first kick after changing from MID to LONG or LONG to MID each activation gains +1 StrikeAttackScore.
- Chain Wrestler — **Chain Wrestling:** after a failed takedown, the next takedown card this activation costs 1 less stamina (once per activation).
- BJJ Technician — **Submission Chain:** the first submission attempt from bottom guard each round costs 1 less stamina.

These are passive ability definitions with trigger IDs and limits; implement them through the same trigger engine as cards.

### 13.2 Roster expansion target

V1.0 roster target: 8 fighters. Add a Muay Thai clinch specialist, a counter striker, a judo/throw specialist and an all-round MMA fighter after the first four are balanced. Each added fighter requires a unique passive, two signature cards, a legal starter deck, tutorial notes and at least 20 matchup tests.

## 14. Starting deck and sample card library

### 14.1 Mandatory Core cards (8)

Each fighter's starter kit contains these cards unless a fighter-specific core replacement is explicitly listed:

- Jab ×2
- Cross ×1
- High Guard ×1
- Slip ×1
- Reset Distance ×1
- Sprawl ×1
- Recover Breath ×1

The fighter also receives 2 unique Signature cards. The player selects 10 flexible cards under Section 4.4. The eight Core cards count toward the deck family minimums.

### 14.2 Starter sample cards

The first playable card pool includes 50 data definitions. The following table describes the primary cards; the additional position/cage utilities are listed directly after the table. All values are provisional and must be represented in data files.

| ID | Name | Type | AP | Stamina | Primary rule |
|---|---|---|---:|---:|---|
| `jab` | Jab | STRIKE | 1 | 1 | MID/CLOSE; 2 head damage; fast; combo starter |
| `cross` | Cross | STRIKE | 1 | 2 | MID/CLOSE; 3 head damage; +1 if combo count ≥1 |
| `hook` | Lead Hook | STRIKE | 1 | 2 | CLOSE; 3 head or body damage; +1 vs EXPOSED |
| `body_jab` | Body Jab | STRIKE | 1 | 1 | MID/CLOSE; 2 body damage; applies WINDED threshold normally |
| `low_kick` | Low Kick | STRIKE | 1 | 2 | MID/CLOSE; 3 leg damage; REACTABLE |
| `roundhouse` | Roundhouse Kick | STRIKE | 2 | 3 | MID; 5 head or body damage; SLOW |
| `teep` | Teep | STRIKE | 1 | 2 | LONG/MID; 2 body damage; push target to LONG |
| `spinning_back_kick` | Spinning Back Kick | STRIKE | 2 | 4 | MID; 6 body damage; SLOW; cooldown 1 |
| `feint` | Shoulder Feint | SETUP | 1 | 1 | Gain EXPOSED on opponent if they pass on reaction; otherwise draw 1 |
| `high_guard` | High Guard | REACTION | 0 | 1 | BLOCK; reduce head damage by 3 plus Defense contribution |
| `slip` | Slip | REACTION | 0 | 1 | EVADE versus punch; opposed score; full success negates |
| `parry` | Lead-Hand Parry | REACTION | 0 | 1 | PARRY versus punch; full success negates and applies OFF_BALANCE |
| `check_kick` | Check Kick | REACTION | 0 | 2 | BLOCK vs kick; reduce leg damage by 3; if all damage is prevented, deal 1 unreactable leg damage to the kicker |
| `sprawl` | Sprawl | REACTION | 0 | 2 | SPRAWL versus takedown; full success keeps fight standing |
| `underhook` | Underhook Frame | REACTION | 0 | 2 | CLINCH_DEFENSE; reduce clinch control or break clinch |
| `hip_escape` | Hip Escape | REACTION | 0 | 1 | GROUND_ESCAPE; reduce submission progress by 1 or move from mount to half guard on full success |
| `reset_distance` | Reset Distance | MOVEMENT | 1 | 0 | Move one range step away while standing; cannot move farther than LONG |
| `pivot_in` | Step In | MOVEMENT | 1 | 0 | Move one range step closer while standing; cannot move past CLOSE |
| `clinch_entry` | Clinch Entry | GRAPPLE | 1 | 2 | CLOSE; enter neutral clinch; REACTABLE |
| `single_leg` | Single-Leg Shot | GRAPPLE | 2 | 3 | MID/CLOSE; takedown contest; on success enter OPEN_GUARD, user top |
| `double_leg` | Double-Leg Takedown | GRAPPLE | 2 | 4 | MID; stronger takedown score; SLOW; REACTABLE |
| `knee_clinch` | Clinch Knee | STRIKE | 1 | 2 | CLINCH; 3 body damage; REACTABLE |
| `dirty_boxing` | Dirty Boxing | STRIKE | 1 | 2 | CLINCH; 3 head damage; +1 if clinch controller |
| `guard_pass` | Guard Pass | GRAPPLE | 2 | 2 | TOP in OPEN/CLOSED_GUARD; advance to HALF_GUARD or SIDE_CONTROL on success |
| `side_control_advance` | Advance to Mount | GRAPPLE | 2 | 3 | TOP in SIDE_CONTROL; move to MOUNT on success |
| `ground_pound` | Ground and Pound | STRIKE | 1 | 2 | TOP in SIDE_CONTROL/MOUNT; 3 head damage; REACTABLE |
| `armbar` | Armbar Attempt | SUBMISSION | 2 | 3 | BOTTOM in CLOSED_GUARD or TOP in MOUNT; create/increase ARMBAR threat by 1 |
| `rear_naked_choke` | Rear Naked Choke | SUBMISSION | 2 | 3 | TOP in BACK_CONTROL; create/increase RNC threat by 1 |
| `bridge_escape` | Bridge and Roll | GRAPPLE | 2 | 2 | BOTTOM in MOUNT; contest; on success reverse to HALF_GUARD with user top |
| `technical_standup` | Technical Stand-Up | MOVEMENT | 2 | 2 | BOTTOM in OPEN/CLOSED_GUARD/HALF_GUARD; on success return to CLOSE standing |
| `recover_breath` | Recover Breath | RECOVERY | 1 | 0 | Restore 3 stamina and remove 1 Fatigue; once per activation |
| `focus` | Focus | SETUP | 1 | 1 | Next strike this activation gains +2 StrikeAttackScore; expires after use |
| `combo_flurry` | Combination Flurry | STRIKE | 2 | 3 | CLOSE; requires combo count ≥1; two hits of 2 head damage; SLOW |

The initial data package includes 50 card definitions (8 Core, 34 shared-pool/utility and 8 Signature). This includes Close Guard, Half-Guard Pass, Back Take, Shrimp Escape, Body-Lock Takedown, Pummel, Break Clinch and Circle Out to cover the position graph and ensure each disadvantaged state has an exit. The JSON starter card file must include legal requirements, effects, cooldowns and timing for every entry; this table is the human-readable summary. The extra eight utility cards are: Close Guard, Half-Guard Pass, Back Take, Shrimp Escape, Body-Lock Takedown, Pummel for Underhooks, Break the Clinch and Circle Out.

## 15. Card upgrades and run-only modifications

- Cards have base and upgraded definitions.
- In Career Circuit, a card can be upgraded at a Training node or by a reward. Upgrade effects may reduce cost, add damage, improve defense or add a new effect.
- Upgraded cards are saved in the current run only unless a future game feature explicitly introduces permanent cosmetic-only mastery variants.
- Ranked cards always use standard definitions. Career upgrades never transfer into ranked.
- Upgrades must be bounded: no more than 2 upgrade levels per card in one run; no effect may reduce stamina cost below 0 or AP below 0.

---

# PART IV — CAREER, PROGRESSION AND COLLECTION

## 16. Career Circuit (roguelite progression)

### 16.1 Run format

- One run contains 8 fights.
- Fight 4 is a mid-circuit elite/boss; Fight 8 is the championship boss.
- After most fights, the player selects one of up to three connected map nodes.
- A run uses a temporary deck state, temporary card upgrades, temporary coach perks and injury state.
- Losing a fight ends the run. The player retains account XP, fighter mastery, achievement progress and unlocked content.
- A completed run grants a larger reward and unlocks the next Ascension tier.

### 16.2 Map node types

| Node | Function |
|---|---|
| FIGHT | Standard opponent; card reward and currency |
| ELITE | Hard opponent; higher reward, more injury risk |
| BOSS | Special rules/deck; required at fights 4 and 8 |
| TRAINING | Choose one temporary stat-neutral technique perk or upgrade one card |
| SHOP | Spend run currency on card additions, upgrades, removals, coach items or recovery |
| MEDICAL | Heal a limited amount of one health zone or remove an injury |
| COACH | Choose one of three run-only passive modifiers |
| EVENT | Narrative choice with reward, penalty or fight modifier |
| REST | Recover stamina between fights and reduce Fatigue/injury severity |
| ELITE_GATE | Optional detour into an elite fight with elevated reward and injury risk |
| CARD_REMOVAL | Remove one non-Core card from the run deck; cannot remove Signature cards or fall below 16 cards |

### 16.3 Between-fight recovery

After a normal fight:
- Restore stamina to maximum.
- Reduce Fatigue to 0.
- Restore 20% of missing health in each zone (round down, minimum 1 if any damage was taken in that zone).
- Remove temporary fight statuses.
- Keep persistent injuries, run card upgrades, deck changes and coach perks.

After an elite/boss fight, restore stamina and Fatigue as above but only heal 10% of missing health. A Medical or Rest node can improve recovery.

### 16.4 Injuries (Career only)

Injuries are run modifiers, not permanent real-world medical simulations.

| Injury | Trigger | Effect | Treatment |
|---|---|---|---|
| Hand Bruise | At least 12 head-strike damage received | Punch cards cost +1 stamina (once per card) | Medical node or event |
| Rib Bruise | Body health ends below 50% | Stamina recovery -1 next fight | Medical node or Rest node |
| Leg Strain | Leg health ends below 50% | Movement/reposition cards cost +1 stamina | Medical node or Rest node |
| Concussion | Head health ends below 35% | Start next fight with 1 Fatigue | Medical node only |

Maximum two injuries at once. If a third would be added, increase severity of an existing injury instead. Injury values can be tuned; injuries clear at run end.

### 16.5 Rewards

After a standard fight, choose 1 of 3:
- Add a new card to the run deck.
- Upgrade a card.
- Gain run currency.

After elite/boss fights, choose 1 of 3 higher-rarity rewards, including a coach perk. Card rewards must respect fighter legality and deck size limits (maximum 24 cards in Career; no minimum 20 after removals, but never below 16).

### 16.6 Shops and run currency

Run currency is separate from persistent account currency. It resets at run end.
- Common card: 40
- Uncommon card: 65
- Rare card: 90
- Upgrade: 70
- Remove one non-core card: 80
- Medical service: 60
- Coach perk: 100

Prices are initial tuning values. Shops show exact cost and effect before purchase. No random purchase without confirmation.

### 16.7 Ascension difficulty

Unlock Ascension 1 after the first completed circuit. Each Ascension tier adds a transparent mutator; no hidden damage multipliers.

Examples:
- A1: opponents start with +1 Momentum.
- A2: elite opponents gain one additional card choice.
- A3: between-fight healing reduced by 5 percentage points.
- A4: boss decks add one signature card.
- A5: shops increase prices by 10%.
- A6+: mix and match existing mutators; add new ones only after testing.

Display the active modifiers before the player starts a run.

## 17. Persistent account progression

### 17.1 Account level

- Account level range at launch: 1–50.
- XP is awarded from completed matches, Career Circuit fights, daily/weekly challenges and achievements.
- XP rewards participation and completion; win bonuses are modest so losses do not feel wasted.
- Account level unlocks profile cosmetics, card backs, emotes, banners, additional tutorial challenges, career events and cosmetic variants.
- Account level never increases fighter combat stats.

Starter XP model (tune later):
- Complete a Quick Fight: 100 XP.
- Win: +40 XP.
- Complete a Career fight: 120 XP.
- Complete a Circuit: +500 XP.
- Daily challenge: +150 XP.
- Weekly challenge: +400 XP.

`XP_to_next_level(level) = 100 + 25 × (level - 1)` for levels 1–49. XP beyond level 50 converts to a small cosmetic-currency drip or a prestige counter; it never increases combat stats. At 100 XP per completed quick fight, the early level-up cadence is intentionally frequent. Tune the curve after retention testing, but keep the formula configurable.

### 17.2 Fighter mastery

- Each fighter has mastery level 1–10.
- `MasteryXP_to_next_level(level) = 50 + 15 × (level - 1)` for levels 1–9.
- Mastery XP is earned when using that fighter in completed matches.
- Mastery unlocks fighter title, portrait frame, card art variants, entrance pose, taunt/emote and profile badge.
- No stat boosts, extra AP, extra health or stronger competitive cards are unlocked through mastery.
- Show a fighter-specific mastery track and next reward.

### 17.3 Fight Camp progression (persistent PvE hub)

The player's Fight Camp is a long-term PvE progression layer. It provides goals and unlocks additional Career Circuit choices; it must not grant ranked combat bonuses. Camp reputation is earned from completed Career fights, bosses and challenges. Camp level unlocks cosmetic hub upgrades and additional PvE options.

Facilities and their initial effects:
- **Training Room:** unlocks additional card-upgrade choices at Training nodes.
- **Recovery Room:** unlocks one additional recovery option at selected Medical/Rest nodes.
- **Film Room:** reveals the opponent's broad archetype before selected Career fights; it never reveals hidden deck order.
- **Coaching Corner:** expands the number of coach-perk options offered before a run.
- **Sparring Area:** unlocks advanced tutorial drills and fixed-deck challenges.

Facility upgrades are horizontal progression: more choices, challenges and cosmetics, not permanent fighter stat increases. Facility levels and unlocks are saved to the account.

### 17.4 Card collection

- The Card Library records every card seen/unlocked, variants, mastery progress and deck usage. Card mastery is cosmetic-only, with use-count milestones at 10, 50 and 100 completed-match plays.
- Account level and Career achievements unlock additional Career-only draft choices and card variants; the complete Standard ranked pool remains open to all players.
- All standard core cards are available for ranked from the start.
- Career-only card variations and temporary upgrades remain in the Career content pool.
- Collection milestones grant cosmetics, card sleeves, lore entries and challenge modifiers, not ranked power.
- Duplicate rewards convert to a non-power cosmetic currency or card-art progress; avoid loot-box dependence.

### 17.5 Player profile

Profile stores:
- Account ID, display name, avatar/banner, region and privacy settings.
- Account level and XP.
- Career best, Ascension unlocked and run records.
- Fighter mastery levels.
- Total matches, wins, losses, draws, KO/TKO/submission/decision records.
- Ranked rating, division and season history.
- Achievements and titles.
- Owned cosmetics and selected loadout.

### 17.6 Currencies and economy

Initial earning baseline: complete a match = 20 FIGHT_CREDITS; win = +10; finish by KO/TKO/submission = +5; daily and weekly objectives may add credits. Award currency only after the server or local match state commits a valid result. Cosmetic prices are configurable and must be visible.

Recommended currencies:
- `FIGHT_CREDITS`: earned from matches/challenges; baseline is +20 for a completed standard match, +10 for a win and +5 for a KO/TKO/submission finish; buys direct cosmetics and cosmetic variants.
- `MASTERY_TOKENS`: earned from fighter mastery milestones; buys fighter-specific cosmetic items.
- `RUN_CURRENCY`: only exists during Career Circuit.

Do not sell card power, stat upgrades, stamina upgrades or ranked advantage. If premium purchases are introduced, sell direct cosmetics or an explicitly cosmetic season track. Avoid paid randomized card packs.

### 17.7 Achievements and challenges

Achievement categories:
- Learning: complete tutorial modules.
- Combat: win by each finish type, land a combo, defend a takedown, escape a submission.
- Mastery: use a fighter for 25/100/250 matches.
- Deckbuilding: win with card archetypes and themed decks.
- Career: clear circuits, bosses and Ascension tiers.
- Competitive: placements, ranked milestones and tournament participation.

Daily challenges rotate every 24 hours; weekly challenges rotate every 7 days. Challenge objectives must be measurable from match events, not vague narrative text. Rewards are XP/cosmetics/run modifiers.

### 17.8 Seasons and ranked progression

- Ranked season length: configurable, initial target 8 weeks.
- Placement: 5 matches.
- Rating: server-authoritative Elo/Glicko-style rating with visible division.
- Divisions: Rookie, Contender, Prospect, Challenger, Elite, Champion.
- Season reset is soft: preserve some rating, require placements again.
- Ranked rewards are cosmetics, titles and profile banners only.
- Matchmaking considers rating, latency/region, party restrictions and queue time.
- Disconnect grace period: 90 seconds to reconnect; after that, match is forfeited unless server outage policy applies.

---

# PART V — AI, ONLINE AND SOCIAL SYSTEMS

## 18. AI opponents

### 18.1 AI difficulty

- Rookie: makes legal but simple decisions; prioritizes basic attacks and obvious defense.
- Amateur: understands range, stamina and basic reactions.
- Contender: uses combos, counters, takedowns and matchup plans.
- Elite: plans around opponent archetype, reaction token, cooldowns, fatigue and scoring.
- Champion: evaluates future turns, deck probabilities and fight score; no hidden stat bonuses.

### 18.2 AI architecture

AI uses a candidate-action evaluator:
1. Generate all legal actions from current state.
2. Score each action using weighted factors: expected damage, stoppage chance, position value, stamina cost, AP cost, matchup value, defensive exposure, round score and card synergy.
3. Choose the highest-scoring action with a controlled tie-break seed.
4. Defender AI evaluates available reactions against expected damage and positional risk.
5. AI must never read hidden opponent deck order or hand contents beyond information the player could infer.

Weights are data-driven and difficulty-specific. Do not write one large chain of fighter-specific `if` statements.

### 18.3 Boss AI

Bosses may have explicit rule modifiers, signature cards, unique telegraphs and special rewards. Boss modifiers must be visible to the player before the fight. A boss cannot ignore core combat rules unless its rules text explicitly creates an exception.

## 19. Online multiplayer

### 19.1 Network model

Use an authoritative server for online matches. The server owns:
- Match seed and deck shuffles.
- Hidden draw order and hands.
- Legal-action validation.
- Costs, damage, triggers, score and match result.
- Timer, reconnect and forfeit state.

Clients send **commands**, not state mutations. The server validates and broadcasts accepted events/state deltas.

### 19.2 Match command examples

- `PLAY_CARD(card_instance_id, target_id, selected_mode)`
- `PLAY_REACTION(card_instance_id, selected_mode)`
- `PASS_REACTION`
- `END_ACTIVATION`
- `CONCEDE`
- `REQUEST_RECONNECT_STATE`

Every command contains `match_id`, `turn_index`, `command_id` and client sequence number. Reject stale, duplicate or illegal commands safely.

### 19.3 Reconnect and fairness

- Reconnect window: 90 seconds.
- Ranked online action-phase timer: 45 seconds per activation; reaction timer: 12 seconds. On action timeout, auto-end the activation; on reaction timeout, auto-pass. Three timeout strikes in one match cause a forfeit. These values are configurable and may be relaxed in Casual/Private lobbies.
- On reconnect, server sends authoritative visible state and private state for that player only.
- Opponent hand, draw order and private deck data are never sent.
- Server logs all command/response events for dispute review and replay.
- Ranked disconnect after grace period counts as forfeit, except confirmed server outage.

### 19.4 Social features

V1.0:
- Friend list, invite, private lobby, rematch, mute, block and report.
- Post-match shareable result card.
- No open text chat required for launch; quick emotes/phrases are safer and simpler.

LATER: spectator, tournaments, clubs and player-created challenges.

## 20. Replay and match history

Every match stores:
- Rules/content version.
- Match seed.
- Fighter IDs and deck lists (private/visible as permitted).
- Initial state.
- Ordered command and event log.
- Final state and judge scorecards.

A replay rebuilds the match using the exact rules version and seed. If content versions change, either retain versioned definitions or mark old replays as view-only with the recorded event stream.

---

# PART VI — UX, CONTENT AND TECHNICAL DESIGN

## 21. Required screens and UX flows

### 21.1 Main navigation

- Home / Play
- Fighters
- Deck Builder
- Career Circuit
- Training Lab
- Card Library
- Profile / Progression
- Store / Cosmetics (if applicable)
- Settings

### 21.2 Match screen

Must show at all times:
- Both fighters and current health in three zones.
- Stamina, AP (active player), Momentum and Fatigue.
- Current round, activation count and scorecards (scores can be hidden from player until round ends if desired; the rules must remain consistent).
- Range, arena zone, clinch or ground position.
- Player hand and card costs/requirements.
- Opponent reaction-token availability (token is public; hand is hidden).
- Current combo count and active statuses.
- Legal card highlight, disabled reason on hover/tap.
- Combat log with filter for damage, position, triggers and status events.
- End Activation / Pass / Concede controls as relevant.

### 21.3 Deck builder

- 20-card count and composition validation.
- Fighter identity and legal style pool.
- Filters by family, range, position, cost, tag, rarity and card ownership.
- Search and sort.
- Starter deck reset, save deck slots and duplicate warning.
- Explain illegal deck with specific reason, not generic error.
- Preview card upgrade only in Career context.

### 21.4 Post-match screen

- Result and finish type.
- Round-by-round judge cards.
- Damage dealt/received by zone.
- Successful strikes, blocks, evades, counters, takedowns, positional advances, submission attempts and escapes.
- Stamina spent/recovered, cards played and most valuable cards.
- XP/mastery/currency rewards and challenge progress.
- Rematch, deck edit, return to menu.

### 21.5 Accessibility

MUST:
- Remappable controls for keyboard/controller/touch.
- Scalable text and high-contrast UI.
- Colorblind-safe status icons and patterns (never rely on color alone).
- Reduce motion and disable screen shake.
- Adjustable animation speed and combat log text size.
- Clear tooltips for card costs, range, positions and keywords.
- Full keyboard navigation and controller focus state.
- Important audio cues have visual equivalents.

SHOULD:
- Screen-reader labels for menus and cards.
- Toggleable combat narration.
- Localization-ready strings; no hard-coded UI text in logic.

## 22. Audio, visuals and presentation

- Combat presentation should communicate impact, defense, range and position without obscuring card information.
- Card animations must not determine rules. The state changes first; animation visualizes the resolved event.
- All important combat events also appear in the combat log.
- Use readable silhouettes and distinct visual language for standing, clinch, top and bottom positions.
- Support animation skip/fast-forward in offline modes.
- Avoid using licensed real athlete likenesses, logos or promotion branding without rights. Use original fictional fighters and branding for the first release.

## 23. Technical architecture

Engine-agnostic, data-first architecture. A Godot implementation can map these services to Nodes/Resources; Unity can map them to ScriptableObjects/services; web can map them to TypeScript modules. Do not couple game rules to UI scenes.

### 23.1 Logical modules

1. `ContentRegistry` — loads and validates fighters, cards, effects, statuses, progression and mode configs.
2. `MatchState` — authoritative serializable state for a match.
3. `RulesEngine` — validates commands and applies game rules.
4. `ActionResolver` — performs card play, reactions, contests and effect queue processing.
5. `CombatMath` — all formulas in one testable module.
6. `DeckService` — shuffle, draw, discard, cooldown, exhaust and retrieval.
7. `ProgressionService` — account XP, mastery, achievements and rewards.
8. `CareerRunService` — map, nodes, run deck, injuries, shops and rewards.
9. `AIService` — legal-action enumeration and action scoring.
10. `Matchmaking/NetworkService` — online queue, authoritative match commands, reconnect and results.
11. `SaveService` — versioned persistence and migration.
12. `ReplayService` — command/event recording and deterministic playback.
13. `AnalyticsService` — gameplay metrics and balance telemetry.
14. `UI presentation` — reads state and emits commands; it never calculates combat results.

### 23.2 State ownership rule

The RulesEngine is the only module allowed to mutate MatchState. UI, AI and network adapters submit commands to it. Every accepted command generates events. UI animates those events and reads the resulting state.

### 23.3 Suggested repository structure

```text
/project
  /docs
    MASTER_DESIGN_SPEC.md
    COMBAT_RULES_REFERENCE.md
    IMPLEMENTATION_BACKLOG.md
  /data
    /fighters
    /cards
    /statuses
    /keywords
    /progression
    /modes
  /src
    /content
    /domain
      MatchState
      RulesEngine
      ActionResolver
      CombatMath
      DeckService
      TriggerQueue
    /career
    /progression
    /ai
    /network
    /save
    /replay
    /ui
  /tests
    /unit
    /integration
    /balance
    /fixtures
  /assets
  /localization
```

### 23.4 Command/event pattern

Commands express player intent. Events describe what happened after validation.

Example command:
```json
{
  "type": "PLAY_CARD",
  "match_id": "match_001",
  "command_id": "cmd_00041",
  "turn_index": 7,
  "card_instance_id": "inst_019",
  "target_id": "fighter_b",
  "mode": "HEAD"
}
```

Example events:
```json
[
  {"type":"CARD_PLAYED","actor_id":"fighter_a","card_id":"cross"},
  {"type":"STAMINA_CHANGED","fighter_id":"fighter_a","delta":-2,"reason":"CARD_COST"},
  {"type":"REACTION_WINDOW_OPENED","defender_id":"fighter_b"},
  {"type":"REACTION_PASSED","fighter_id":"fighter_b"},
  {"type":"DAMAGE_APPLIED","fighter_id":"fighter_b","zone":"HEAD","amount":3},
  {"type":"CARD_MOVED","card_instance_id":"inst_019","from":"RESOLVING","to":"DISCARD"}
]
```

The event list is append-only for that match. Replays use commands plus seed, while logs and analytics can consume events.

### 23.5 Determinism

- Combat formulas use integers only; avoid floating-point rounding in authoritative rules.
- Shuffle uses a seeded, documented PRNG.
- Sort effect/trigger resolution deterministically.
- Do not use wall-clock time, UI animation timing or client frame order in rule calculations.
- Same initial state + same commands + same seed + same rules version must produce identical events and final state.

### 23.6 Save data and migrations

Every persisted object has `schema_version`. Saves use stable IDs, not display names. On load, run sequential migrations. Unknown required fields or missing content IDs must produce a recoverable error and backup save rather than silently deleting progress.

## 24. Core state model

### 24.1 MatchState minimum fields

```json
{
  "schema_version": 1,
  "state_version": 1,
  "rules_version": "1.0.0",
  "content_version": "content_1.0.0",
  "match_id": "match_001",
  "seed": 431120,
  "rng_state": 431120,
  "round": 1,
  "activation_index": 0,
  "active_player_id": "fighter_a",
  "first_player_this_round": "fighter_a",
  "phase": "SETUP",
  "range": "MID",
  "arena_edge_fighter_id": null,
  "clinch": null,
  "ground": null,
  "submission_threat": null,
  "current_action_context": null,
  "pending_reaction": null,
  "fighters": {},
  "round_scores": {},
  "effect_queue": [],
  "event_log": []
}
```

### 24.2 FighterMatchState minimum fields

```json
{
  "fighter_id": "fighter_pressure_boxer",
  "owner_player_id": "player_a",
  "head_health": 18,
  "body_health": 20,
  "leg_health": 16,
  "stamina": 8,
  "max_stamina": 10,
  "action_points": 0,
  "momentum": 0,
  "fatigue": 0,
  "reaction_tokens": 0,
  "combo_count": 0,
  "statuses": [],
  "card_instances": [],
  "draw_pile_instance_ids": [],
  "hand_instance_ids": [],
  "discard_pile_instance_ids": [],
  "cooldown_pile_instance_ids": [],
  "exhaust_pile_instance_ids": [],
  "stats_this_round": {},
  "stats_this_match": {}
}
```

### 24.3 Phase enum

`PRE_MATCH`, `SETUP`, `START_ACTIVATION`, `ACTION`, `REACTION`, `RESOLUTION`, `END_ACTIVATION`, `ROUND_BREAK`, `MATCH_OVER`.

The engine controls phase transitions. The client cannot request arbitrary phase changes.

## 25. Rule-engine pseudocode

### 25.1 Activation

```text
begin_activation(active, defender):
    phase = START_ACTIVATION
    active.AP = 3
    tick_cooldowns(active)
    active.stamina += effective_stamina_recovery(active)
    draw_cards(active, 1)
    active.combo_count = 0
    clear_activation_modifiers(active)
    defender.reaction_tokens = 1
    resolve_triggers(START_OF_ACTIVATION)
    phase = ACTION
```

### 25.2 Play card

```text
play_card(actor, card_instance, target, mode):
    require phase == ACTION or valid REACTION window
    definition = ContentRegistry.card(card_instance.definition_id)
    validate_zone_and_timing(actor, card_instance, definition)
    validate_requirements(actor, target, definition, mode)
    costs = calculate_costs(actor, definition, active_modifiers)
    require actor.AP >= costs.AP
    require actor.stamina >= costs.stamina
    require actor.momentum >= costs.momentum
    pay_costs(actor, costs)
    move card to RESOLVING
    context = build_action_context(actor, target, definition, mode)
    queue ON_PLAY triggers
    if definition.reactable:
        open_single_reaction_window(defender)
    resolve_context(context)
    resolve_effect_queue()
    move_card_to_final_zone(card_instance, definition)
    check_stoppage()
    return accepted events
```

### 25.3 Contest

```text
resolve_contest(attack_score, reaction_score):
    margin = reaction_score - attack_score
    if margin >= 2: return FULL_SUCCESS
    if margin >= 0: return PARTIAL_SUCCESS
    return FAILURE
```

### 25.4 End activation

```text
end_activation(active, defender):
    resolve_triggers(END_OF_ACTIVATION)
    expire_activation_effects(active)
    discard_to_hand_limit(active, 7)
    active.AP = 0
    defender.reaction_tokens = 0
    if active.stamina == 0 and spent_stamina_this_activation:
        active.fatigue = min(6, active.fatigue + 1)
    advance_activation_order()
```

---

# PART VII — CONTENT, BALANCE AND QUALITY

## 26. Content authoring rules

- Every card has a unique immutable ID.
- Every status has a centralized definition with stack limit, duration and cleanup timing.
- Every keyword has a single rules definition.
- Every effect type is part of the engine whitelist.
- Card display text is generated from content fields or stored as a localization string; it must agree with the machine-readable effects.
- Content validation runs in CI and at game startup in development builds.
- No card may refer to a missing fighter, effect, status, keyword, localization key or target zone.
- No invalid combinations: reaction cards must have reaction definitions; strike cards must define target zone/damage; submission cards must define allowed positions and threat type.

## 27. Balance principles and telemetry

### 27.1 Balance targets (not guarantees)

- No fighter should remain above 55% win rate across a large, diverse ranked sample without a clear matchup explanation.
- No single card should appear in more than 70% of competitive decks unless it is a universal core card.
- No single archetype should have a positive matchup against every other archetype.
- Most standard fights should finish by decision or a late stoppage; early stoppage should be possible but not the only optimal strategy.
- Both striking-first and grappling-first decks must have viable routes to victory.
- Defensive play must be viable but cannot score indefinitely through passive avoidance.

### 27.2 Required telemetry

Record, by rules version and match mode:
- Fighter pick rate and win rate.
- Win rate by matchup and first-player position.
- Average match duration and round count.
- Finish type distribution.
- Damage by zone and damage per activation.
- Cards drawn, played, held, discarded and exhausted.
- Card play rate, win rate when played, and average value generated.
- AP/stamina spent and wasted.
- Reaction token use rate and successful defense rate.
- Takedown attempts/success, position transitions, submission attempts/escapes.
- Deck composition, card rarity and archetype.
- Career node path, reward choice and run completion by Ascension.

Do not balance from raw global win rate alone. Segment by player skill, matchup, deck, game mode and patch.

## 28. QA and test requirements

### 28.1 Unit tests

- Each derived stat formula and clamp.
- Stamina recovery with all Cardio/Fatigue combinations.
- AP/stamina/Momentum cost validation.
- Damage and block calculations.
- Reaction contest full/partial/failure boundaries.
- Cooldown ticking and card zone movement.
- Draw/shuffle/empty-deck and GASSED behavior.
- Combo count reset and increment conditions.
- Every ground position transition and invalid transition.
- Submission progress, escape and tapout.
- Each damage-zone threshold and stoppage condition.
- Trigger FIFO ordering and recursion guard.
- Every judge scoring profile and bout result.

### 28.2 Integration tests

- Full three-round fight ends in decision.
- KO occurs immediately when head health reaches zero.
- TKO occurs when body or legs reach zero.
- Submission ends after progress reaches three with no successful escape.
- One reaction maximum per opposing activation.
- Counterattack cannot open another reaction window.
- Cooldown card becomes available at correct owner's activation.
- Career fight reward modifies run deck but does not modify ranked deck.
- Save/load mid-career resumes exact run state.
- Same seed and command list produce identical replay.
- Online reconnect restores authoritative private state only.

### 28.3 Balance tests

- All fighter-v-fighter matchups, both starting orders.
- High-pressure strike deck versus defensive counter deck.
- Wrestling chain deck versus kickboxer range deck.
- BJJ submission deck versus anti-grappling deck.
- Low-card-draw and cooldown-heavy deck.
- Maximum Momentum combo.
- Empty-deck/GASSED stress test.
- Repeated defense/evade stall test.
- Repeated takedown denial test.
- Repeated submission attempt/escape loop test.

### 28.4 Definition of Done for any card

A card is not complete until:
- Data schema validates.
- Text matches effects.
- Legal timing, range, position and target are defined.
- Cost and cooldown are defined.
- Positive, negative, partial and no-target outcomes are tested.
- Interaction with reactions, triggers, combo and card zones is tested.
- It has a balance note and analytics event coverage.

## 29. Exploit and edge-case checklist

- Can a free card loop indefinitely? Add per-activation limits or trigger IDs.
- Can a player repeatedly retrieve and replay the same card? Cooldown/exhaust/once-per-round constraints must prevent unbounded loops.
- Can one reaction cancel every attack in a multi-attack chain? Define whether the reaction affects one card or one hit sequence; v1 affects the full card sequence only.
- Can a player be locked permanently in clinch or on bottom? Every state needs at least one legal escape route.
- Can a submission progress from 0 to 3 without giving the defender a reaction window? No; every progress action is reactable unless clearly flagged UNREACTABLE and very restricted.
- Can a fighter remain at zero stamina and still perform a zero-cost attack loop? Use AP, once-per-activation limits and no free damage-generating repeatable effects.
- Can triggers recursively generate unlimited triggers? Use unique event IDs, per-origin limits and a maximum effect-queue operation count (100 per command in development; fail safely if exceeded).
- Can score be farmed by repeated low-value actions? Score only effective damage and defined control events; each qualifying control activation is capped at 2 scoring events per round.
- Can a client spoof cards, costs or damage? Server validates every command.
- Can career upgrades leak into ranked? Mode-specific card definition layers must be isolated and tested.

## 30. Localization, privacy and live operations

- All visible text uses localization keys.
- Store no unnecessary personal data. Account identifiers should be opaque IDs.
- Provide privacy controls for profile, match history and friend requests.
- Report/block tools must be available from player profile and match result.
- Remote configuration may change balance values, but every match records the rules/config version used.
- Live balance patches require regression tests and replay-version policy.
- Server outages must not convert valid wins into losses; store authoritative result before showing success.

---

# PART VIII — IMPLEMENTATION PLAN

## 31. Build order

### Milestone 0 — project skeleton and content validation

Deliver:
- Repository layout.
- Content registry and schemas.
- Four fighter definitions, starter card pool and statuses.
- Automated content validation.

Gate: invalid content is rejected with a readable error; IDs are stable.

### Milestone 1 — deterministic combat kernel

Deliver:
- MatchState.
- Activation order and phase machine.
- AP, stamina, Momentum and Fatigue.
- Deck zones, shuffle and draw.
- Card validator and typed effect resolver.
- Damage zones, reactions and stoppages.
- Headless test runner.

Gate: automated tests can run a complete match without UI and reproduce the same result from the same seed/commands.

### Milestone 2 — MMA position system

Deliver:
- Range changes.
- Clinch entry/control/break.
- Takedowns and sprawl.
- Ground position graph.
- Top/bottom ownership.
- Submissions, escapes and stand-ups.
- Cage-edge state.

Gate: every position has legal offensive and defensive exits; no softlock in randomized action tests.

### Milestone 3 — playable local vertical slice

Deliver:
- Match screen, card hand, targeting, health zones, statuses, log and animations.
- Four fighters and legal deck builder.
- AI Rookie/Amateur.
- Decision scoring and post-match screen.

Gate: a new player can complete a full match and explain why it was won or lost.

### Milestone 4 — Career Circuit and progression

Deliver:
- Branching map and node types.
- Run rewards, upgrades, shop, injuries, recovery and bosses.
- Account XP, fighter mastery, achievements and save migrations.

Gate: complete a full 8-fight run; lose a run; save/load; prove no run-only changes modify ranked definitions.

### Milestone 5 — online and ranked

Deliver:
- Server-authoritative commands.
- Matchmaking, private lobbies, reconnect, forfeit and result persistence.
- Rating/divisions/seasons.
- Replay/event log and basic anti-cheat validation.

Gate: two clients complete 100 simulated matches with no state divergence; reconnect and timeout tests pass.

### Milestone 6 — content scale and launch readiness

Deliver:
- 8 fighters, 100+ cards, full tutorials, daily/weekly challenges, leaderboards, cosmetics, accessibility and localization pass.
- Balance dashboard and telemetry review.
- Performance, crash, save migration and security tests.

Gate: all critical QA cases pass; no known progression exploit or competitive pay-to-win issue.

## 32. Initial coding tasks (first sprint)

1. Create enums for phases, zones, card families, ranges, positions, statuses, trigger timings, effects and commands.
2. Implement `FighterDefinition`, `CardDefinition`, `StatusDefinition`, `MatchState` and `FighterMatchState` data classes.
3. Implement `ContentRegistry.load_and_validate()`.
4. Implement `CombatMath` pure functions and unit tests.
5. Implement `DeckService` zone operations and seeded shuffle.
6. Implement `RulesEngine.validate_command()` and `RulesEngine.apply_command()`.
7. Implement the action/reaction phase machine.
8. Implement typed effect queue and state checks.
9. Add headless simulation harness to execute scripted matches.
10. Only after the headless kernel passes, build the match UI.

## 33. Project acceptance checklist

The v1 implementation is ready for content production when all are true:

- [ ] A full match can run without UI.
- [ ] The same seed and commands produce identical output.
- [ ] All damage zones and stoppage conditions work.
- [ ] Reactions are limited to one per opponent activation.
- [ ] Range, clinch, takedowns, ground positions and submissions are playable.
- [ ] All card effects use the shared effect engine.
- [ ] No infinite trigger or card loop is possible in the starter pool.
- [ ] Three judges score a decision and display the scorecards.
- [ ] Four fighters have legal decks and distinct play patterns.
- [ ] Career progression and persistent progression are isolated.
- [ ] Save/load and replay are deterministic.
- [ ] Competitive card access is not gated by grind or payment.
- [ ] Analytics can identify dominant cards, fighters and strategies.

---

# APPENDIX A — RECOMMENDED DESIGN REFERENCES

These are study references for systems and documentation quality, not templates to copy. The implementation and card text in this specification are original design proposals.

- Flesh and Blood official Rules and Policy — structured comprehensive rules, priority and combat resolution: https://rules.fabtcg.com/en/ and https://rules.fabtcg.com/en/cr/07-combat/
- Yomi official rules and game overview — simultaneous decision-making, bluffing, character decks and combo structure: https://www.sirlingames.com/yomi and https://static1.squarespace.com/static/63eb28481245305647d5f325/t/63f758c505fc674a2d7e9c68/1677154509604/yomi_rulebook_v41-2.pdf
- Slay the Spire: The Board Game official rulebook — roguelike deck progression, card zones, rewards, map, unlocks and achievements: https://cdn.svc.asmodee.net/production-asmodeeca/uploads/2025/12/Slay_the_Spire_-_Rulebook_v2.30_Reprint_Web.pdf

---

# APPENDIX B — NON-NEGOTIABLE ENGINE RULES

1. Rules live in the domain layer, not UI.
2. Content is data; individual cards do not get bespoke code branches.
3. All combat resolution is deterministic and integer-based.
4. All commands are validated before mutation.
5. All effects enter a bounded, ordered queue.
6. All card instances occupy exactly one zone.
7. Every state transition has explicit legal entry and exit conditions.
8. All progression rewards are recorded in an auditable event/reward ledger.
9. Ranked rules are isolated from Career-only upgrades and modifiers.
10. Every balance-critical value is configurable and versioned.


# APPENDIX C — IMPLEMENTATION CONTRACTS AND COMPLETE PROGRESSION SCOPE

This appendix resolves data and engineering details that must not be left to guesswork during implementation. It supplements Parts I–VIII and is authoritative where more specific.

## C1. v1 launch feature map

The full product roadmap is divided into delivery gates. Do not treat every post-launch system as a blocker for the first playable build.

| System | MVP playable | v1.0 launch | Post-launch |
|---|---|---|---|
| Core 1v1 combat, all positions and win conditions | Yes | Yes | Balance and new cards |
| 4 starter fighters / 50-card initial library | Yes | Expand to 8 / 100+ | Expansions |
| Local AI, training lab and tutorial | Yes | Multiple AI tiers | Boss variants |
| 8-fight Career Circuit | Yes | More routes, events, Ascension | New circuits |
| Account XP and fighter mastery | Basic | Full 1–50 / 1–10 tracks | Prestige |
| Card collection and card mastery | Basic library | Full usage milestones and variants | Additional cosmetics |
| Fight Camp | First facilities | Five facilities and levels | Facility expansions |
| Achievements and daily/weekly challenges | Basic | Full rotation and reward ledger | Seasonal campaigns |
| Ranked rating and seasons | No | Yes | Tournaments |
| Friends, private lobbies, reporting | No | Yes | Clubs / teams |
| Spectator, bracket tournaments, draft | No | Limited if schedule permits | Yes |
| Cosmetic store and season track | No | Optional; cosmetic-only | Seasonal cosmetics |

## C2. Complete fighter progression model

Progression is layered so that players always have goals but competitive balance is not determined by playtime.

1. **Account level (1–50):** general XP from completing matches, challenges, Career fights and achievements. Milestones unlock profile cosmetics, tutorials, Career choices and hub options. No stats or ranked power.
2. **Prestige (after level 50):** optional ten-level cosmetic loop. Prestige XP does not reset collections, rating or mastery. No gameplay power.
3. **Fighter mastery (1–10 per fighter):** XP only when that fighter completes a match. Rewards fighter title, portrait frame, card-art variant, entrance pose, emote and profile badge. Mastery tokens may purchase fighter-specific cosmetic variants only.
4. **Card mastery:** record completed-match uses per card ID. Milestones at 10, 50 and 100 uses grant library badges or card-art variants; card text, stats and effects never improve from card mastery.
5. **Fight Camp:** Camp Reputation levels a hub and five facilities: Training Room, Recovery Room, Film Room, Coaching Corner and Sparring Area. Facilities add PvE choice variety, reveal broad opponent archetype, or unlock drills; no ranked bonuses.
6. **Career Ascension:** completed runs unlock transparent difficulty tiers with visible mutators. Ascension records best clear and unlocks cosmetic titles. Run upgrades reset when a run ends.
7. **Ranked rating and seasons:** rating/divisions are skill progression, separate from account XP. Five placements, seasonal soft reset and cosmetic-only rewards.
8. **Achievements and challenges:** event-driven achievements, daily objectives (24-hour rotation), weekly objectives (7-day rotation), fixed-seed daily circuit and weekend events. Objective progress must derive from immutable match events.
9. **Collection and cosmetics:** card library records seen/unlocked cards, variants and use counts. Standard ranked pool is open at launch. Career-only card additions are unlocked through Career/account progression but never create ranked advantage. Shop sells direct cosmetics, never gameplay power.
10. **Season track:** optional 50-level track with a free path; a paid path, if used, is cosmetics only. Season XP comes from ranked matches, daily/weekly challenges and events.

## C3. Currency economy and reward ledger

- `FIGHT_CREDITS`: persistent earnable currency. Baseline: +20 for completed standard match, +10 win bonus, +5 finish bonus; challenges and Career bosses add configured amounts.
- `MASTERY_TOKENS`: earned at selected fighter-mastery milestones; spend only on fighter-specific cosmetics.
- `RUN_CURRENCY`: Career-only currency; cleared at run end. Never exchange it for persistent credits.
- Every reward is committed once through an idempotent `RewardGranted` ledger entry with unique ID, source, mode, rules version, currency/item, amount and timestamp. Duplicate network delivery cannot duplicate a reward.
- A match that is abandoned or invalidated does not grant completion rewards. A valid loss does grant participation XP and mastery XP.
- No loot boxes, paid randomized packs or purchasable combat power.

## C4. Card upgrade overlay contract

Base card definitions are immutable. Career upgrades are run-only overlays stored on the card instance as `upgrade_level` (0–2). The overlay is applied when constructing the effective card definition, in numeric level order. It may modify only explicitly whitelisted paths: costs, effect amounts, reaction strength, block value, attack accuracy, control value or cooldown. Do not allow arbitrary script/code injection from content.

The initial `data/card_upgrades.json` includes two upgrade levels for selected cards. `data/card_pools.json` defines event reward pools such as `GROUND_ESCAPE` and `GROUND_CONTROL` by tags and card families; a card pool never bypasses fighter legality. An upgrade is unavailable for any card without a definition. All upgrades are discarded at Career run end. Ranked and casual Standard modes always load base definitions at level 0.

## C5. Effect handler contract

`data/effect_catalog.json` is the v1 effect handler contract. Effects are pure data interpreted by `EffectResolver`. All effects in one card's `effects` array resolve in order. If an effect opens a reaction window, the resolver pauses and resumes with the reaction outcome. Unknown types fail content loading.

Important shared conventions:
- `target`: `SELF`, `OPPONENT`, `SHARED`, `ATTACKER`, `DEFENDER` or an explicit fighter ID.
- `amount`: signed integer where the effect definition allows it. Positive and negative values are never inferred from card name.
- `duration` / `expires`: a declared trigger boundary; missing duration means immediate resolution.
- `reactable`: opens exactly one standard Reaction Token window for the action context, not one window per nested hit.
- `unreactable`: explicitly suppresses the reaction window for that effect; may only be used by a printed counter or reaction effect.
- Effect arrays are ordered. Status threshold recalculation and KO/TKO/submission checks occur after each state-changing damage/position/submission effect.
- Conditional bonuses are local to the current action context and are cleared if no eligible effect consumes them.

## C6. Match command contract

The authoritative command types are `PLAY_CARD`, `PLAY_REACTION`, `PASS_REACTION`, `END_ACTIVATION`, `CONCEDE`, `SET_READY` and `REQUEST_RECONNECT_STATE`. Every mutating command must carry `match_id`, `command_id`, `player_id`, `expected_state_version` and monotonic `client_sequence`. Reject duplicate command IDs, wrong owner, stale state versions, illegal phase and invalid card instance. A command either commits atomically and emits events or fails with a typed error and no partial mutation.

`PLAY_CARD` payload: `card_instance_id`, optional `target_id`, optional `selected_zone`, optional `selected_mode`. `PLAY_REACTION` payload: `card_instance_id` plus any required mode. `PASS_REACTION` has no card payload. `END_ACTIVATION` has no payload. Client input never includes calculated damage, contest result, deck order, RNG state or a requested outcome.

## C7. Match and card-instance state requirements

A card instance is `{instance_id, card_id, owner_id, zone, cooldown_remaining, upgrade_level, created_order}`. Each instance must exist in exactly one zone. Moving a card between zones is one atomic operation and emits one `CARD_MOVED` event. A `RESOLVING` card must leave that zone before command completion.

`MatchState` additionally requires:
- `state_version`, `rules_version`, `content_version`, `seed`, serializable PRNG state/counter and match ID.
- `round`, global activation index, first player this round, active player, phase and pending action ID.
- Shared `range`; `arena_edge_fighter_id` (nullable); `clinch` object (nullable); `ground` object (nullable); `submission_threat` object (nullable).
- Two `FighterMatchState` objects, judge scorecards, current action context, pending reaction, effect queue and append-only event log.
- `FighterMatchState` holds owner, fighter definition, head/body/leg health, stamina, AP, Momentum, Fatigue, reaction token, combo count, statuses, card-instance zones, per-activation flags and statistics. The cage edge is a shared matchup property, not a second independent range state; do not store contradictory `arena_zone` values on both fighters.
- `ground` is `{position, top_fighter_id}`. `clinch` is `{controller_id, advantage, type}`. `submission_threat` is `{attacker_id, defender_id, submission_type, progress, max_progress, source_card_instance_id}`.

## C8. Career map generation algorithm

The map is a directed acyclic graph generated from `run_seed`. It has eight mandatory combat encounter layers. Layers 4 and 8 are fixed bosses. Between encounter layers, generate one to three support-node columns with three branches where feasible. Create edges only to the next layer or support column; never create backward edges or dead ends. Each node has a stable run-local ID.

Generation order:
1. Initialize PRNG from saved `run_seed` and a documented generation-version constant.
2. Create fight layers 1–8; force BOSS at 4 and 8.
3. Generate support-node columns with weighted node types from `career_map_config.json`; remove types invalid for current run state (for example, CARD_REMOVAL when no removable card exists).
4. Connect each node to one or two nodes in the next layer while ensuring every route reaches the next fight.
5. Verify all branches reach fight 8, no route contains three identical support nodes consecutively, and at least one reachable MEDICAL or REST node exists before fights 4 and 8. If invalid, regenerate using the same PRNG stream with a bounded 10-attempt loop; after 10 failures, use a deterministic safe fallback map.
6. Persist the full graph and current node after every choice. Loading a run never regenerates the map.

## C9. AI action evaluation contract

AI must call the same `RulesEngine.get_legal_actions()` used by the UI. Candidate scoring is deterministic from visible/public state plus the AI's own hand. Baseline scoring factors: expected damage/zone value, KO/TKO probability, submission threat, position advancement, round score, stamina/AP cost, card opportunity cost, defensive exposure, remaining reaction token, range fit and archetype plan. Difficulty levels change evaluation depth and noise/tie-break behavior, never stats, hidden information or illegal-action access.

## C10. Initial content and release gates

The supplied data set is a vertical-slice content pack: 4 fighter definitions, 50 unique card definitions, 4 sample legal 20-card decks, 8 status definitions and initial Career/meta catalogs. This is intentionally smaller than the v1.0 content goal of 8 fighters and 100+ cards. The first implementation must validate and play this sample pack before adding more content.

## C11. Required first coding milestone

Before a UI build, complete a headless match runner that can: load/validate content; instantiate two fighters and 20-card decks; draw and move cards through zones; execute actions and reaction windows; resolve strike/takedown/ground/submission effects; handle all statuses and stoppages; score a decision; serialize/reload state; and reproduce identical events from the same seed and command list.

The companion `CODING_AGENT_HANDOFF.md` translates this specification into an implementation brief for a coding agent.
