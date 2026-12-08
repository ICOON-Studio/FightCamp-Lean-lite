// READCARD1 loader: content_v14 candidates built in memory from content_v13.json + named patches (v14/make_content14.mjs),
// rules from a named arm (v14/arms14.mjs) or from rules_v14.json (the final ruleset as data: the keys MMAPORT and the web page read).
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { checkCard, validateDeck, RULES_V12 } from '../v12/content.mjs';
import { ENGINE } from '../v13/content13.mjs';

export const RULES_FILE14 = join(ENGINE, 'rules_v14.json');
// v14 adds one effect id (STUDY: the Read card); v12's checkCard knows the others.
const NEW_EFFECTS = ['STUDY'];
const check14 = (c) => checkCard(c).filter((e) => !NEW_EFFECTS.some((x) => e === 'unknown effect ' + x));

export function contentFrom(raw, deckKey, rules) {
  const cards = {}, basics = [];
  for (const c0 of raw.cards) {
    const err = check14(c0);
    if (err.length) throw new Error(c0.id + ': ' + err.join(', '));
    if (cards[c0.id]) throw new Error('duplicate id ' + c0.id);
    const c = { ...c0, ap: c0.cost_ap, sta: c0.cost_stamina, mom: c0.cost_momentum, ranges: c0.legal_ranges, zones: c0.zones || [] };
    cards[c.id] = c;
    if (c.basic && !c.kit && c.kind !== 'REACTION') basics.push(c.id); // TOURNEY1: a kit card is one fighter's (rules.kit)
  }
  if (cards.basic_cover) basics.push('basic_cover');
  if (!raw.decks[deckKey]) throw new Error('no deck set ' + deckKey);
  const content = { name: deckKey, cards, basics, fighters: raw.fighters, decks: JSON.parse(JSON.stringify(raw.decks[deckKey])), rules: { ...RULES_V12, ...rules } };
  for (const [f, ids] of Object.entries(content.decks)) { const e = validateDeck(content, ids); if (e.length) throw new Error('deck ' + f + ': ' + e.join(', ')); }
  return content;
}
export const readJson = (f) => JSON.parse(readFileSync(resolve(ENGINE, f), 'utf8'));
export function loadRulesV14(file = RULES_FILE14) {
  const j = JSON.parse(readFileSync(file, 'utf8'));
  for (const k of Object.keys(RULES_V12)) if (!(k in j.rules)) throw new Error('rules_v14.json misses ' + k);
  for (const k of Object.keys(j.rules)) if (!(k in j.keys)) throw new Error('rules_v14.json: key without a description ' + k);
  return j;
}
// The final v14 ruleset, the way loadV13 works: rules_v14.json names its content file and deck set.
export function loadV14(file = RULES_FILE14, over = {}) {
  const j = loadRulesV14(file);
  return contentFrom(readJson(j.content.file), j.content.decks, { ...j.rules, ...over });
}
