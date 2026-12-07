// Content loader: reads the starter kit's data files as delivered (never edits them) and rejects
// unknown effect types at load time (spec 12.3).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
export const KIT_DATA = join(HERE, '..', 'kit', 'data');
const read = (f) => JSON.parse(readFileSync(join(KIT_DATA, f), 'utf8'));

// Effect types nested inside other effects (BAIT_REACTION_WINDOW on_play / on_pass, reaction payloads).
function* allEffects(card) {
  const walk = function* (list) {
    for (const e of list || []) {
      yield e;
      if (e.on_play) yield* walk(e.on_play);
      if (e.on_pass) yield* walk(e.on_pass);
    }
  };
  yield* walk(card.effects);
  if (card.reaction) {
    if (card.reaction.partial_effect) yield* walk([card.reaction.partial_effect]);
    yield* walk(card.reaction.on_full_success_effects);
    yield* walk(card.reaction.on_damage_prevented_effects);
  }
}

export function validateCards(cardList, catalog) {
  const known = new Map(catalog.effect_contracts.map((c) => [c.type, c]));
  const errors = [], warnings = [];
  for (const card of cardList) {
    for (const e of allEffects(card)) {
      const c = known.get(e.type);
      if (!c) { errors.push(card.id + ': unknown effect type ' + e.type); continue; }
      for (const req of c.required) if (!(req in e)) warnings.push(card.id + ': ' + e.type + ' missing ' + req);
    }
  }
  return { errors, warnings };
}

export function loadContent() {
  const cards = read('cards.json').cards;
  const catalog = read('effect_catalog.json');
  const { errors, warnings } = validateCards(cards, catalog);
  if (errors.length) throw new Error('content rejected:\n' + errors.join('\n'));
  const fighters = read('fighters.json').fighters;
  const decks = read('starter_decks.json').decks;
  const config = read('game_config.json');
  const byId = Object.fromEntries(cards.map((c) => [c.id, c]));
  for (const d of decks) for (const id of d.card_ids) if (!byId[id]) throw new Error('deck ' + d.id + ' names unknown card ' + id);
  return {
    cards: byId, catalog, config, warnings, // warnings: missing contract params (Spec hole H2), not fatal
    fighters: Object.fromEntries(fighters.map((f) => [f.id, f])),
    decks: Object.fromEntries(decks.map((d) => [d.fighter_id, d])),
    // The fighter passives use ADD_TEMP_COST_MODIFIER, which the effect catalog does not list (Spec hole H1).
    passiveEffectTypesOutsideCatalog: [...new Set(fighters.flatMap((f) => f.passive_ability.effects.map((e) => e.type))
      .filter((t) => !catalog.effect_contracts.some((c) => c.type === t)))],
  };
}

// Deck validation (spec 4.4) - used by the checks; the starter decks must pass.
const UNIVERSAL = ['MMA', 'NEUTRAL'];
export function validateDeck(content, fighterId, ids) {
  const f = content.fighters[fighterId];
  const errs = [];
  if (ids.length !== 20) errs.push('DECK_SIZE: ' + ids.length + ' cards, needs 20');
  const counts = {};
  for (const id of ids) counts[id] = (counts[id] || 0) + 1;
  for (const [id, n] of Object.entries(counts)) {
    const c = content.cards[id];
    if (!c) { errs.push('UNKNOWN_CARD: ' + id); continue; }
    const max = c.tags.includes('SIGNATURE') ? 1 : 2;
    if (n > max) errs.push('COPIES: ' + id + ' x' + n);
    if (c.allowed_fighters !== '*' && !c.allowed_fighters.includes(fighterId)) errs.push('NOT_ALLOWED: ' + id);
  }
  const core = [...f.core_deck_ids], sig = [...f.signature_card_ids];
  const flex = [];
  for (const id of ids) {
    const ci = core.indexOf(id); if (ci >= 0) { core.splice(ci, 1); continue; }
    const si = sig.indexOf(id); if (si >= 0) { sig.splice(si, 1); continue; }
    flex.push(id);
  }
  if (core.length) errs.push('CORE_MISSING: ' + core.join(','));
  if (sig.length) errs.push('SIGNATURE_MISSING: ' + sig.join(','));
  const styles = [f.primary_style, ...f.secondary_styles].filter((s) => !UNIVERSAL.includes(s));
  const matching = flex.filter((id) => (content.cards[id]?.style_tags || []).some((s) => styles.includes(s))).length;
  if (matching < 5) errs.push('STYLE_AFFINITY: ' + matching + ' of 10 flex cards match the fighter style, needs 5');
  const defs = ids.map((id) => content.cards[id]).filter(Boolean);
  const attacks = defs.filter((c) => c.type === 'STRIKE' || c.type === 'SUBMISSION').length;
  const defence = defs.filter((c) => c.type === 'REACTION').length;
  const pos = defs.filter((c) => ['GRAPPLE', 'MOVEMENT'].includes(c.type)).length;
  if (attacks < 4) errs.push('MIN_ATTACK: ' + attacks);
  if (defence < 3) errs.push('MIN_DEFENSE: ' + defence);
  if (pos < 2) errs.push('MIN_POSITIONAL: ' + pos);
  return errs;
}
