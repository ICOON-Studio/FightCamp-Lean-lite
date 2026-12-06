#!/usr/bin/env python3
"""Dependency-light integrity validator for the MMA Duel starter content pack."""
from __future__ import annotations
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
SCHEMAS = ROOT / "schemas"
errors: list[str] = []

def read_json(path: Path):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception as exc:
        errors.append(f"{path.relative_to(ROOT)}: invalid JSON: {exc}")
        return None

def require(condition: bool, message: str):
    if not condition:
        errors.append(message)

# Parse all JSON files first.
json_files = sorted(ROOT.rglob("*.json"))
parsed = {p: read_json(p) for p in json_files}

def get(name: str):
    return read_json(DATA / name)

cards_data = get("cards.json") or {}
fighters_data = get("fighters.json") or {}
decks_data = get("starter_decks.json") or {}
effects_data = get("effect_catalog.json") or {}
upgrades_data = get("card_upgrades.json") or {}
achievements_data = get("achievement_catalog.json") or {}
cosmetics_data = get("cosmetic_catalog.json") or {}

def walk_effects(value):
    if isinstance(value, dict):
        if isinstance(value.get("type"), str):
            yield value["type"]
        for child in value.values():
            yield from walk_effects(child)
    elif isinstance(value, list):
        for child in value:
            yield from walk_effects(child)

cards = cards_data.get("cards", [])
fighters = fighters_data.get("fighters", [])
decks = decks_data.get("decks", [])
card_map = {c.get("id"): c for c in cards}
fighter_map = {f.get("id"): f for f in fighters}
require(len(card_map) == len(cards), "cards.json: duplicate or missing card IDs")
require(len(fighter_map) == len(fighters), "fighters.json: duplicate or missing fighter IDs")
require(len(cards) >= 1, "cards.json: no cards found")

contracts = {x["type"] for x in effects_data.get("effect_contracts", [])}
for card in cards:
    cid = card.get("id", "<missing-id>")
    for effect_type in walk_effects(card.get("effects", [])):
        require(effect_type in contracts, f"Card {cid}: effect type {effect_type} has no effect contract")
    reaction = card.get("reaction")
    if reaction:
        for effect_type in walk_effects(reaction):
            require(effect_type in contracts, f"Card {cid}: reaction effect type {effect_type} has no effect contract")
    if card.get("type") == "REACTION":
        require(reaction is not None, f"Card {cid}: REACTION card has no reaction definition")
    if card.get("type") != "REACTION":
        require(reaction is None, f"Card {cid}: non-REACTION card has a reaction definition")

# Fighter content references and stat bounds.
for fighter in fighters:
    fid = fighter.get("id", "<missing-id>")
    for stat, value in fighter.get("stats", {}).items():
        require(isinstance(value, int) and 1 <= value <= 5, f"Fighter {fid}: stat {stat} must be integer 1..5")
    require(len(fighter.get("core_deck_ids", [])) == 8, f"Fighter {fid}: must define exactly 8 Core card instances")
    require(len(fighter.get("signature_card_ids", [])) == 2, f"Fighter {fid}: must define exactly 2 Signature cards")
    require(len(fighter.get("recommended_flex_cards", [])) == 10, f"Fighter {fid}: must define exactly 10 recommended flex cards")
    for card_id in fighter.get("core_deck_ids", []) + fighter.get("signature_card_ids", []) + fighter.get("recommended_flex_cards", []):
        require(card_id in card_map, f"Fighter {fid}: unknown card reference {card_id}")
    for card_id in fighter.get("signature_card_ids", []):
        if card_id in card_map:
            require("SIGNATURE" in card_map[card_id].get("tags", []), f"Fighter {fid}: {card_id} is not tagged SIGNATURE")
            allowed = card_map[card_id].get("allowed_fighters", "*")
            require(allowed == "*" or fid in allowed, f"Fighter {fid}: signature {card_id} is not allowed for fighter")

# Starter deck legality, counts and style constraints.
require(len(decks) == len(fighters), "starter_decks.json: expected one starter deck per fighter")
for deck in decks:
    did = deck.get("id", "<missing-deck-id>")
    fid = deck.get("fighter_id")
    fighter = fighter_map.get(fid)
    ids = deck.get("card_ids", [])
    require(fighter is not None, f"Deck {did}: unknown fighter {fid}")
    require(len(ids) == 20, f"Deck {did}: must contain exactly 20 card instances")
    if not fighter:
        continue
    required = list(fighter["core_deck_ids"]) + list(fighter["signature_card_ids"])
    for card_id in required:
        require(ids.count(card_id) >= required.count(card_id), f"Deck {did}: missing required Core/Signature card {card_id}")
    counts = {}
    for card_id in ids:
        counts[card_id] = counts.get(card_id, 0) + 1
        card = card_map.get(card_id)
        require(card is not None, f"Deck {did}: unknown card {card_id}")
        if card:
            limit = 1 if card_id in fighter["signature_card_ids"] else 2
            require(counts[card_id] <= limit, f"Deck {did}: copy limit exceeded for {card_id}")
            allowed = card.get("allowed_fighters", "*")
            require(allowed == "*" or fid in allowed, f"Deck {did}: {card_id} not legal for {fid}")
    universal = {"MMA", "NEUTRAL"}
    fighter_styles = {fighter.get("primary_style")} | {s for s in fighter.get("secondary_styles", []) if s not in universal}
    flex_ids = [cid for cid in ids if cid not in fighter["core_deck_ids"] and cid not in fighter["signature_card_ids"]]
    matching = sum(1 for cid in flex_ids if cid in card_map and (set(card_map[cid].get("style_tags", [])) - universal) & fighter_styles)
    require(len(flex_ids) == 10, f"Deck {did}: must contain 10 flex slots")
    require(matching >= 5, f"Deck {did}: only {matching}/10 flex slots match fighter style (minimum 5)")
    attacks = sum(1 for cid in ids if cid in card_map and card_map[cid].get("type") in ("STRIKE", "SUBMISSION"))
    reactions = sum(1 for cid in ids if cid in card_map and card_map[cid].get("type") == "REACTION")
    position_cards = sum(1 for cid in ids if cid in card_map and card_map[cid].get("type") in ("GRAPPLE", "MOVEMENT"))
    require(attacks >= 4, f"Deck {did}: requires at least 4 attack/submission cards; found {attacks}")
    require(reactions >= 3, f"Deck {did}: requires at least 3 reaction cards; found {reactions}")
    require(position_cards >= 2, f"Deck {did}: requires at least 2 grapple/movement cards; found {position_cards}")

# Validate upgrade overlays refer to existing cards and numeric paths.
upgrade_ids = set()
for item in upgrades_data.get("upgrades", []):
    cid = item.get("card_id")
    require(cid in card_map, f"card_upgrades.json: unknown card {cid}")
    require(cid not in upgrade_ids, f"card_upgrades.json: duplicate upgrade entry for {cid}")
    upgrade_ids.add(cid)
    if cid in card_map:
        require(card_map[cid].get("upgrade") is not None, f"card_upgrades.json: {cid} missing embedded upgrade definition")

# Validate cosmetic IDs referenced by achievements.
cosmetic_ids = {x.get("id") for x in cosmetics_data.get("items", [])}
for achievement in achievements_data.get("achievements", []):
    cosmetic_id = achievement.get("reward", {}).get("cosmetic")
    if cosmetic_id:
        require(cosmetic_id in cosmetic_ids, f"Achievement {achievement.get('id')}: unknown cosmetic reward {cosmetic_id}")


# Validate Career, AI, event and pool cross-references.
card_pools_data = get("card_pools.json") or {}
coach_data = get("coach_perks.json") or {}
opponents_data = get("opponents.json") or {}
career_events_data = get("career_events.json") or {}
ai_data = get("ai_config.json") or {}
career_effect_data = get("career_effect_catalog.json") or {}
career_node_types = set((get("progression.json") or {}).get("career", {}).get("map_node_types", []))
pool_ids = {x.get("id") for x in card_pools_data.get("pools", [])}
coach_ids = {x.get("id") for x in coach_data.get("coach_perks", [])}
ai_profiles = set((ai_data.get("difficulty_profiles") or {}).keys())
strategy_ids = {x.get("id") for x in ai_data.get("strategy_profiles", [])}
deck_ids = {x.get("id") for x in decks}
career_effect_types = {x.get("type") for x in career_effect_data.get("career_event_effects", [])}
coach_effect_types = {x.get("type") for x in career_effect_data.get("coach_perk_hooks", [])}
opponent_modifier_types = {x.get("type") for x in career_effect_data.get("opponent_modifiers", [])}
for opponent in opponents_data.get("opponents", []):
    oid = opponent.get("id")
    require(opponent.get("fighter_id") in fighter_map, f"Opponent {oid}: unknown fighter reference")
    require(opponent.get("deck_id") in deck_ids, f"Opponent {oid}: unknown deck reference")
    require(opponent.get("ai_profile") in ai_profiles, f"Opponent {oid}: unknown AI profile")
    require(opponent.get("strategy_profile") in strategy_ids, f"Opponent {oid}: unknown strategy profile")
    for mod in opponent.get("career_only_modifiers", []):
        require(mod.get("type") in opponent_modifier_types, f"Opponent {oid}: unknown modifier {mod.get('type')}")
        if mod.get("type") == "SIGNATURE_COACH_PERK":
            require(mod.get("perk_id") in coach_ids, f"Opponent {oid}: unknown coach perk {mod.get('perk_id')}")
for event in career_events_data.get("events", []):
    for choice in event.get("choices", []):
        for effect in choice.get("effects", []):
            etype = effect.get("type")
            require(etype in career_effect_types, f"Career event {event.get('id')}: unknown effect type {etype}")
            if etype == "ADD_CARD_TO_RUN_DECK":
                require(effect.get("card_pool") in pool_ids, f"Career event {event.get('id')}: unknown card pool {effect.get('card_pool')}")
for perk in coach_data.get("coach_perks", []):
    for effect in perk.get("effects", []):
        require(effect.get("type") in coach_effect_types, f"Coach perk {perk.get('id')}: unknown hook {effect.get('type')}")
for pool in card_pools_data.get("pools", []):
    for tag in pool.get("filters", {}).get("tags_any", []):
        all_tags = {t for c in cards for t in c.get("tags", [])}
        require(tag in all_tags, f"Card pool {pool.get('id')}: filter tag {tag} does not exist in card content")
map_config = get("career_map_config.json") or {}
for node_type in map_config.get("generation", {}).get("support_node_weights", {}):
    require(node_type in career_node_types, f"Career map: node type {node_type} missing from progression node catalog")

# Check the sample match snapshot has exactly one zone per instantiated card.
match_example = get("match_state.example.json") or {}
for actor_id, actor in match_example.get("fighters", {}).items():
    zone_lists = {
        "HAND": actor.get("hand_instance_ids", []),
        "DRAW": actor.get("draw_pile_instance_ids", []),
        "DISCARD": actor.get("discard_pile_instance_ids", []),
        "COOLDOWN": actor.get("cooldown_pile_instance_ids", []),
        "EXHAUST": actor.get("exhaust_pile_instance_ids", []),
    }
    instance_map = {x.get("instance_id"): x for x in actor.get("card_instances", [])}
    seen = []
    for zone, ids in zone_lists.items():
        for iid in ids:
            seen.append(iid)
            require(iid in instance_map, f"Match sample {actor_id}: zone contains missing instance {iid}")
            if iid in instance_map:
                require(instance_map[iid].get("zone") == zone, f"Match sample {actor_id}: {iid} zone mismatch")
    require(len(seen) == len(set(seen)), f"Match sample {actor_id}: card instance appears in multiple zones")
    require(set(seen) == set(instance_map), f"Match sample {actor_id}: some instances are not represented in a zone")

# Optional JSON Schema validation if jsonschema is installed.
try:
    import jsonschema
    schema_pairs = [
        (DATA / "cards.json", SCHEMAS / "card.schema.json", "cards"),
        (DATA / "fighters.json", SCHEMAS / "fighter.schema.json", "fighters"),
        (DATA / "statuses.json", SCHEMAS / "status.schema.json", "statuses"),
    ]
    for source, schema_path, collection in schema_pairs:
        source_obj = read_json(source) or {}
        schema = read_json(schema_path)
        if schema:
            for i, item in enumerate(source_obj.get(collection, [])):
                try:
                    jsonschema.validate(item, schema)
                except Exception as exc:
                    errors.append(f"{source.name}[{i}]: schema validation failed: {exc.message if hasattr(exc, 'message') else exc}")
    for source_name, schema_name in [("match_state.example.json", "match_state.schema.json"), ("player_profile.example.json", "player_profile.schema.json"), ("career_run_state.example.json", "career_run.schema.json")]:
        try:
            jsonschema.validate(get(source_name), read_json(SCHEMAS / schema_name))
        except Exception as exc:
            errors.append(f"{source_name}: schema validation failed: {exc.message if hasattr(exc, 'message') else exc}")
except ImportError:
    pass

if errors:
    print(f"FAIL: {len(errors)} content issue(s)")
    for error in errors:
        print(f" - {error}")
    sys.exit(1)

print("PASS: JSON parses; card/fighter references resolve; effect handlers exist; starter decks are legal; upgrade and cosmetic reward references resolve.")
print(f"Cards: {len(cards)} | Fighters: {len(fighters)} | Starter decks: {len(decks)} | Active effect handlers: {len(contracts)}")
