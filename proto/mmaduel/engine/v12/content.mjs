// MMA Duel v1.2 content loader (MMACORE3). Reads content_v12.json; rejects unknown kinds / effect ids / positions /
// families, cards missing a patch-2 field, and illegal decks. The six global numbers are v11's, frozen (patch 0).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { RULES_V11 } from '../v11/content.mjs';
import { GROUND } from './state.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
export const CONTENT_FILE = join(HERE, '..', 'content_v12.json');
export const KINDS = ['STRIKE', 'FEINT', 'SETUP', 'MOVE', 'RECOVERY', 'REACTION', 'TAKEDOWN', 'CLINCH', 'PULL_GUARD', 'GROUND', 'SUB',
  'FOLLOW', 'ESCAPE', 'STANDUP', 'SPECIAL', 'CAGE', 'MOMENTUM', 'DISENGAGE'];
export const EFFECTS = ['FOCUS', 'RECYCLE', 'TAPE', 'SURE_CRIT', 'PRESSURE_WAVE', 'PERFECT_READ', 'LONGLINE', 'RIB_TAX', 'RIDE_CLOCK',
  'CHAIN_LOCK', 'CHOP_DOWN', 'SWITCH_STANCE', 'PRESSURE_BURST', 'CHAIN_DRIVE', 'PIVOT_OUT'];
export const POSITIONS = ['STANDING', 'CLINCH', 'KNOCKED_DOWN', 'OVER_DOWNED', ...GROUND.flatMap((g) => [g + '_TOP', g + '_BOTTOM'])];
export const FAMILIES = ['HIGH_PUNCH', 'BODY_PUNCH', 'HIGH_KICK', 'BODY_KICK', 'LOW_KICK', 'TAKEDOWN', 'CLINCH_ENTRY', 'PUSH',
  'GROUND_STRIKE', 'POSITION_ADVANCE', 'ARM_SUB', 'NECK_SUB', 'LEG_SUB', 'FEINT'];
export const STATUSES = ['RATTLED', 'WINDED', 'LIMPING', 'EXPOSED', 'OFF_BALANCE', 'GASSED', 'CAGE_PRESSURE', 'KNOCKED_DOWN'];
const FIELDS = ['source_positions', 'legal_ranges', 'control_side', 'destination_position_on_success', 'destination_position_on_failure',
  'attack_family', 'response_tags', 'requires_status', 'applies_status', 'effect_id', 'cost_ap', 'cost_stamina', 'cost_momentum'];

export const RULES_V12 = {
  ...RULES_V11,
  basics: true, cage: true, edgeFarm: true, exactPositions: true,
  // arms (patch 0: numbers only after the content gates; each is labelled in the result)
  narrow: false, subMax: RULES_V11.subMax,
};
export const RULESETS = { v12: { deck: 'v12', rules: {} } };

export function validateDeck(content, ids) {
  const errs = [], n = {};
  if (ids.length < 16 || ids.length > 24) errs.push('DECK_SIZE ' + ids.length);
  for (const id of ids) {
    const c = content.cards[id];
    if (!c) { errs.push('UNKNOWN ' + id); continue; }
    if (c.basic) errs.push('BASIC_IN_DECK ' + id);
    n[id] = (n[id] || 0) + 1;
    if (n[id] > 2) errs.push('COPIES ' + id + ' x' + n[id]);
  }
  return errs;
}
export function checkCard(c) {
  const e = [];
  if (!KINDS.includes(c.kind)) e.push('unknown kind ' + c.kind);
  if (c.effect_id && !EFFECTS.includes(c.effect_id)) e.push('unknown effect ' + c.effect_id);
  for (const f of FIELDS) if (!(f in c)) e.push('missing ' + f);
  for (const p of c.source_positions || []) if (!POSITIONS.includes(p)) e.push('unknown position ' + p);
  if (!(c.source_positions || []).length) e.push('no source position');
  for (const d of [c.destination_position_on_success, c.destination_position_on_failure]) {
    const list = d && typeof d === 'object' ? Object.entries(d).flat() : [d];
    for (const p of list) if (p !== 'no_change' && !POSITIONS.includes(p)) e.push('unknown destination ' + p);
  }
  const fams = c.attack_family && typeof c.attack_family === 'object' ? Object.values(c.attack_family) : c.attack_family ? [c.attack_family] : [];
  for (const f of fams.concat(c.response_tags || [])) if (!FAMILIES.includes(f)) e.push('unknown family ' + f);
  if (c.tell === 'ATTACK' && !fams.length) e.push('attack without a family');
  if (c.kind === 'REACTION' && !(c.response_tags || []).length) e.push('reaction answers nothing');
  for (const s of (c.requires_status || []).concat(c.applies_status || [])) if (!STATUSES.includes(s)) e.push('unknown status ' + s);
  return e;
}

export function loadV12(name = 'v12', over = {}, file = CONTENT_FILE) {
  const raw = JSON.parse(readFileSync(file, 'utf8'));
  const rs = RULESETS[name];
  if (!rs) throw new Error('unknown ruleset ' + name);
  const cards = {}, basics = [];
  for (const c0 of raw.cards) {
    const err = checkCard(c0);
    if (err.length) throw new Error(c0.id + ': ' + err.join(', '));
    if (cards[c0.id]) throw new Error('duplicate id ' + c0.id);
    // engine short names (the v11 engine's) for the patch's cost fields
    const c = { ...c0, ap: c0.cost_ap, sta: c0.cost_stamina, mom: c0.cost_momentum, ranges: c0.legal_ranges, zones: c0.zones || [] };
    cards[c.id] = c;
    if (c.basic && c.kind !== 'REACTION') basics.push(c.id);
  }
  if (cards.basic_cover) basics.push('basic_cover');
  const content = { name, cards, basics, fighters: raw.fighters, decks: JSON.parse(JSON.stringify(raw.decks[rs.deck])), rules: { ...RULES_V12, ...rs.rules, ...over } };
  for (const [f, ids] of Object.entries(content.decks)) {
    const e = validateDeck(content, ids);
    if (e.length) throw new Error('deck ' + f + ': ' + e.join(', '));
  }
  return content;
}
