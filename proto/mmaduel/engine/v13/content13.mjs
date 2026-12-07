// MMACORE4 loader: the v1.2 content contract (v12/content.mjs checks) from any content file and deck key, rules from a
// named arm (v13/arms.mjs) or from rules_v13.json (the final ruleset as data, the keys MMAPORT1 reads).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import { checkCard, validateDeck, RULES_V12 } from '../v12/content.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
export const ENGINE = join(HERE, '..');
export const RULES_FILE = join(ENGINE, 'rules_v13.json');

export function loadContent(file, deckKey, rules) {
  const raw = JSON.parse(readFileSync(resolve(ENGINE, file), 'utf8'));
  const cards = {}, basics = [];
  for (const c0 of raw.cards) {
    const err = checkCard(c0);
    if (err.length) throw new Error(c0.id + ': ' + err.join(', '));
    if (cards[c0.id]) throw new Error('duplicate id ' + c0.id);
    const c = { ...c0, ap: c0.cost_ap, sta: c0.cost_stamina, mom: c0.cost_momentum, ranges: c0.legal_ranges, zones: c0.zones || [] };
    cards[c.id] = c;
    if (c.basic && c.kind !== 'REACTION') basics.push(c.id);
  }
  if (cards.basic_cover) basics.push('basic_cover');
  if (!raw.decks[deckKey]) throw new Error('no deck set ' + deckKey + ' in ' + file);
  const content = { name: deckKey, cards, basics, fighters: raw.fighters, decks: JSON.parse(JSON.stringify(raw.decks[deckKey])), rules: { ...RULES_V12, ...rules } };
  for (const [f, ids] of Object.entries(content.decks)) { const e = validateDeck(content, ids); if (e.length) throw new Error('deck ' + f + ': ' + e.join(', ')); }
  return content;
}
// rules_v13.json: { rules_version, base: "v12", content: {file, decks}, rules: {every v12 number + every lever flag} }
export function loadRulesV13(file = RULES_FILE) {
  const j = JSON.parse(readFileSync(file, 'utf8'));
  for (const k of Object.keys(RULES_V12)) if (!(k in j.rules)) throw new Error('rules_v13.json misses ' + k);
  return j;
}
export function loadV13(file = RULES_FILE) {
  const j = loadRulesV13(file);
  return loadContent(j.content.file, j.content.decks, j.rules);
}
