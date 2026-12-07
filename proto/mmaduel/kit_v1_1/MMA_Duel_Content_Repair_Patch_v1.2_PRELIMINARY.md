# MMA Duel — Content Repair Patch v1.2 (Preliminary)

**Status:** Proposed content/rules completeness patch. Not a balance result. This document is based on the v1.0 failure report supplied by the owner and an audit of the previously delivered v1.1 design/data package. The referenced `docs/MMACORE1_RESULT.md` was not present among the files available in this chat; the 18 detailed rule holes still need line-by-line reconciliation.

## 0. Decision: freeze global tuning

Do not change these six global levers during the first content-repair pass:

- AP / activations per round
- Head health
- Stamina recovery formula
- Read / reaction token counts
- Judge weights
- Momentum cap/generation

Create a content-only branch and hold combat constants fixed. A later balance branch may change one numerical variable at a time after the content gates pass.

The prior assistant reference-simulator matchup percentages are withdrawn as evidence for production balance. That simulator did not reproduce the owner's production resolver and did not model the exact same card legality, bots, and rule interpretations. Use the owner's 176,000-bout v1.0 run as the production baseline.

## 1. Required content completeness contract

A card library is not complete because every card parses. It is complete only when each starter can act, attack, defend, escape, and pursue a finish through reachable state paths.

### 1.1 Always-available fallback actions

Provide these as rules-level actions, not cards drawn from the deck. Specialist cards improve them; the player must never depend on drawing a specific card just to re-enter combat.

| Action | Legal state | Effect | Cost |
|---|---|---|---|
| Step In | Standing at LONG | Move to MID | 1 AP, 0 stamina |
| Close Distance | Standing at MID | Move to CLOSE | 1 AP, 1 stamina |
| Technical Stand-Up | KNOCKDOWN or any BOTTOM ground position | Attempt a contested stand-up; on success return to standing at CLOSE | 1 AP, 1 stamina |
| Hip Escape | Any BOTTOM ground position | Attempt one legal escape edge toward OPEN_GUARD or HALF_GUARD | 1 AP, 1 stamina |
| Basic Ground Strike | Any TOP ground position | Low-damage ground strike; must be answered by ground defence | 1 AP, 1 stamina |
| Basic Cover | Any position where a reaction is legal | Universal weak defensive response to a compatible attack family | Reaction token; no AP |

These fallbacks are always visible in a separate Basic Actions/Reaction panel. They are not shuffled, drawn, discarded, copied, or upgraded. They cannot create loops or infinite resources.

### 1.2 Activation legality invariant

For every reachable `(range, position, status)` state, each fighter must have at least one legal, meaningful action even with an empty hand. A state may be tactically undesirable; it must not be a soft-lock.

Define and report separately:

- `forced_idle_activation`: no legal card AND no legal basic action;
- `voluntary_pass`: player had legal actions and chose not to use them;
- `no_attack_activation`: attacks were unavailable, but movement/defence/recovery was possible.

Acceptance: `forced_idle_activation == 0` in all reachable non-terminal states. Do not treat every activation without a card as a failure; some can be deliberate defensive or positional turns.

## 2. Explicit position graph — no generic TOP/BOTTOM/GROUND as card requirements

The card data model must encode exact source and destination positions. `TOP`, `BOTTOM`, and `GROUND` may remain display/group tags, but they are insufficient legality fields.

Required per-card fields:

- `source_positions[]`
- `destination_position_on_success`
- `destination_position_on_failure` (or explicit `no_change`)
- `control_side` (`TOP`, `BOTTOM`, `EITHER`, `STANDING`)
- `legal_ranges[]`
- `attack_family` / `response_tags[]`
- `requires_status[]` / `applies_status[]`
- `effect_id` (required for any non-basic effect)
- `cost_ap`, `cost_stamina`, `cost_momentum`

### 2.1 Required ground graph

Use named paired states, not one ambiguous `GROUND` state:

- `OPEN_GUARD_TOP` / `OPEN_GUARD_BOTTOM`
- `CLOSED_GUARD_TOP` / `CLOSED_GUARD_BOTTOM`
- `HALF_GUARD_TOP` / `HALF_GUARD_BOTTOM`
- `SIDE_CONTROL_TOP` / `SIDE_CONTROL_BOTTOM`
- `MOUNT_TOP` / `MOUNT_BOTTOM`
- `BACK_CONTROL_TOP` / `BACK_CONTROL_BOTTOM`

Required top progression path:

`OPEN_GUARD_TOP -> HALF_GUARD_TOP -> SIDE_CONTROL_TOP -> MOUNT_TOP -> BACK_CONTROL_TOP`

Each edge requires a named pass/advance action and is contested. No position jump is implicit.

Required bottom recovery paths:

- `OPEN_GUARD_BOTTOM -> CLOSED_GUARD_BOTTOM` or stand-up
- `CLOSED_GUARD_BOTTOM -> OPEN_GUARD_BOTTOM` or sweep/stand-up
- `HALF_GUARD_BOTTOM -> OPEN_GUARD_BOTTOM` or stand-up
- `SIDE_CONTROL_BOTTOM -> HALF_GUARD_BOTTOM` or stand-up
- `MOUNT_BOTTOM -> HALF_GUARD_BOTTOM` or stand-up
- `BACK_CONTROL_BOTTOM -> SIDE_CONTROL_BOTTOM` or stand-up

Every bottom node must have at least one legal exit action. Every top node must have at least one legal advance, ground strike, or deliberate disengage action.

### 2.2 Submission path requirements

Submission card position requirements must be exact:

- Triangle Choke: `CLOSED_GUARD_BOTTOM` (or a separately authored, explicitly legal `OPEN_GUARD_BOTTOM` variant).
- Armbar: `MOUNT_TOP` and/or `CLOSED_GUARD_BOTTOM`, depending on the intended card. Do not write generic `GROUND`.
- Rear Naked Choke: `BACK_CONTROL_TOP` only.
- Leg locks: exact named source positions, e.g. `OPEN_GUARD_BOTTOM` or `HALF_GUARD_BOTTOM`, as authored.

The submission route must be reachable from the fighter's legal standing/guard entry route. Every submission must have a valid defence and escape route. A position label alone must never imply access to a submission.

### 2.3 Starter-specific route additions

- **Chain Wrestler:** add a distinct `Half-Guard Pass` from `HALF_GUARD_TOP -> SIDE_CONTROL_TOP`; add `Mount Advance` from `SIDE_CONTROL_TOP -> MOUNT_TOP`; include an actual top damage action and a legal disengage/stand-up choice.
- **BJJ Technician:** `Pull Guard` must explicitly enter `CLOSED_GUARD_BOTTOM` (not unspecified ground); add a sweep or guard transition that lets BJJ reach a top route; keep Armbar and Triangle reachable from their exact source positions; add a back-take edge before RNC is considered playable.
- **Boxer/Kickboxer:** retain their standing identity, but the universal basic ground actions must prevent soft-locks after a takedown/follow-down. They do not need specialist submission cards.

## 3. Standing range coverage

Every starter receives the basic Step In fallback, regardless of drawn cards. Each starter deck must also contain at least:

- 2 standing attacks usable at MID or CLOSE;
- 1 action that can threaten or safely transition from LONG (attack, intercept, or movement);
- 1 legal anti-entry response to a clinch/takedown threat;
- 1 card that changes range or denies an opponent's range change.

A player at LONG with no attack in hand can always Step In. A fighter must not be locked out of attacking because a single movement card is at the bottom of the draw pile.

## 4. Reaction coverage matrix

Do not rely on generic `BLOCK` alone. Every attack must declare a family and target. Every reaction must declare the families/zones it answers and the type of contest it performs.

Minimum attack families and response coverage:

| Attack family | Minimum legal response |
|---|---|
| High punch / head hand strike | High Cover, Slip, or Parry |
| Body punch | Body Shell / Elbow Frame |
| Body kick | Body Shell / Elbow Frame / Step-Out |
| Low kick | Check Kick / Withdraw |
| High kick | High Cover / Evade / Catch (if authored) |
| Takedown | Sprawl / Underhook / Frame |
| Clinch entry / throw | Pummel / Underhook / Frame |
| Ground strike | Ground Cover / Bridge / Hip Escape (as appropriate) |
| Arm submission | Arm-specific defence or universal posture defence with lower efficacy |
| Neck submission | Neck/posture defence |
| Leg submission | Leg-lock defence / positional escape |

Rules:

1. `Basic Cover` is always available as a weak universal reaction to compatible strikes. It is not a guaranteed block.
2. Specialist reaction cards have better expected prevention or a useful counter, but they must still be contested.
3. A reaction must explicitly state whether it answers the attack family, target zone, and current position.
4. A wrong-family reaction may be illegal or deliberately weak; it must not silently become full immunity.
5. A reaction card's stamina cost must match the global rules. The prior v1.1 prose says reactions cost 0 stamina while several data definitions assign costs of 1–2. Resolve this contradiction in one authoritative field before implementation.

Add a content validator that enumerates all starter decks and all attack families they can face. Report `unanswered_attack_cases` by fighter, family, target, range, and position. Target: zero unanswered cases where the universal basic reaction is legal; specialist coverage should be measured separately.

## 5. Blocks must be contested

No guard card may erase an attack solely because it matches a broad tag. Every reaction contest resolves to `FULL`, `PARTIAL`, or `FAIL` using the published contest odds. High Guard should be strongest against high head strikes, weaker against body/leg attacks, and never an unconditional stop.

The UI must show the exact contest odds after a Read and the documented blind estimate before a Read. The resolver and UI must call the same pure probability function.

## 6. Finish routes and status wiring

Each starter must have at least one reliable, multi-action finish route in the content graph:

- **Pressure Boxer:** pressure/combination route to head KO or body TKO; at least one body-pressure card and one setup/reward card.
- **Range Kickboxer:** kick sequence to leg impairment or body/head finish; body kicks need explicit defensive answers.
- **Chain Wrestler:** takedown -> half-guard pass -> side control/mount -> ground-and-pound TKO route.
- **BJJ Technician:** guard entry/sweep or positional advance -> exact arm/neck/leg submission route.

Required content checks:

- Every finish card has a reachable source state in its own starter deck or an available basic action chain.
- Every status referenced by a card/effect has an active consumer or a clearly defined rule effect.
- Every effect handler used by a system is referenced by at least one legal card, fighter passive, boss rule, or basic action.
- Every card that displays a status flag must actually apply it in the resolver.

### 6.1 LIMPING

Make `LIMPING` a real state with a trigger and effects, not an unused string. Recommended deterministic trigger: leg health at or below 50% sets `LIMPING`; healing above 50% clears it. LIMPING should affect at least one meaningful rule (e.g. retreat/evade becomes less effective or costs +1 AP). Low-kick cards should be the content route that can cause it. Do not add a flag to a card unless the effect is implemented and tested.

### 6.2 KO/TKO/submission routes

- Head health reaching 0: KO.
- Body or leg health reaching 0: TKO.
- Submission progress reaching its threshold: submission win.
- Knockdown alone is not a finish; add a follow-down decision and a legal recovery response.

A submission attempt must be reachable and repeatable only within the defined progress/cost/escape rules. Do not tune submission thresholds until the path reachability tests pass.

## 7. Momentum, cage pressure, and other named systems must be used

A declared resource/effect that no legal content can spend is not a functioning system.

Add at least two meaningful momentum spenders to the initial content pool:

- `Pressure Burst`: spend 1 Momentum; next strike gets a printed hit-score bonus, once.
- `Chain Drive`: spend 1 Momentum; next takedown or positional advance gets a printed control bonus, once.

A third possible spender, `Second Wind`, may spend 2 Momentum for 2 stamina once per activation, with no recursion from the same effect chain.

Add `CAGE_PRESSURE` as a small 0–3 ring-position track, not a separate tactical grid:

- successful push/teep/cage-cut effects increase pressure;
- at pressure 3, retreat options are restricted until the defender uses a cage escape/pivot action;
- cage pressure cannot increase from a blocked or failed push;
- each fighter has at least one escape response.

Content validator must fail if `spend_momentum`, `CAGE_PRESSURE`, or `LIMPING` is defined but unused by any legal content or basic rule.

## 8. Anti-stall and anti-loop contract

Referee stand-up occurs after two consecutive top-fighter activations with no successful meaningful ground progress.

A meaningful event is exactly one of:

- successful advance to a new, more dominant node;
- ground strike dealing at least 1 effective damage;
- submission progress increasing;
- successful transition to back control.

The following do not reset the stall counter:

- attempted but failed advances;
- repeating an already-scored edge in reverse and re-taking it;
- card draw, feint, guard hold, or resource generation alone;
- passive control.

Track scored transitions in the current ground sequence so the same edge cannot be farmed repeatedly for judge points. Ref stand-up returns both fighters to CLOSE, clears submission progress and gives the former bottom fighter the specified compensation. Re-test takedown-repeat loops after this rule is implemented.

## 9. Bot skill and information parity

All bots must obey the same information contract as the player:

- no hidden card IDs;
- no hidden target zones;
- no opponent hand/deck order;
- no future RNG values;
- no unearned Reads.

Test at least four policies with matched seeds:

1. fixed dumb plan (attack one zone, no reaction);
2. greedy legal-action bot;
3. reactive bot (uses only public tell/history and one reaction token);
4. thinking bot (uses Reads, deck identity, position graph, stamina, finish routes, and opponent history).

Report both win rates and action quality: legal-card availability, reaction opportunity, position progress, finish attempts, wasted AP, and resource state. The goal is not merely to make the thinking bot win more; it must choose meaningfully different actions because it values information, defense, position, and finish setup.

## 10. Required machine-checkable gates before new balance tuning

| Gate | Required result |
|---|---|
| Soft-lock | 0 reachable non-terminal states without a legal basic action |
| Starter range coverage | Every starter has a legal Step In fallback and standing attacks at MID/CLOSE |
| Ground escape | Every BOTTOM node has at least one legal escape/stand-up edge |
| Ground offense | Every TOP node has at least one legal strike or advance edge |
| Position reachability | Every submission source state is reachable by its intended starter |
| Finish reachability | Each starter has at least one legal KO/TKO/submission route |
| Reaction coverage | Zero attack cases with no legal universal response when a reaction token is available |
| Block contest | No broad block gives unconditional immunity |
| Inert systems | No declared status/resource/effect is unused |
| Stall exploit | Repeated passive top-control plan cannot score/freeze the fight |
| Bot fairness | All policies use only public information plus earned Reads |

After these pass, rerun the owner's existing 176k-bout test harness with the same seeds/policies where possible. Publish the exact card data revision and rules commit for each run. Only then change numerical balance levers, one at a time.

## 11. Known issues found in the prior v1.1 pack

The prior v1.1 data/spec is useful as a starting point, but it contains ambiguities that directly explain the reported dead ends:

- Several card definitions use broad `GROUND`, `TOP`, or `BOTTOM` legality rather than exact named source positions and destination edges. For example, Armbar/Triangle are broadly `GROUND`, Rear Naked Choke is broadly `TOP`, Guard Pass is broadly `TOP`, and Hip Escape is broadly `BOTTOM`.
- `Pull Guard` does not encode the exact destination guard state.
- The prior prose says reactions cost 0 stamina, while several reaction card records assign 1–2 stamina.
- `spend_momentum` exists as an effect handler, but no starter card in the previous starter deck data actually spends Momentum.
- `CAGE_PRESSURE`/push-to-cage is not implemented as a concrete card/state interaction in the initial card data.
- `LIMPING` is not wired to an active starter-card or threshold effect in the previous content pack.

These are data-contract and rules-completeness defects, not evidence that Head health or judge weights are wrong.

## 12. Next review input

Before finalizing this patch, reconcile every numbered issue in the owner's `docs/MMACORE1_RESULT.md` against the proposed rules and record:

- chosen interpretation;
- exact code/data location;
- failing example;
- corrected rule;
- regression test ID.

Do not claim all 18 holes are closed until that table exists and every case has a passing regression test.
