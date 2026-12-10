// CLINCH1 loader: TEST 2.1 (KD20's loader, arm BRM+SND+FLS+BRE = rules_v19 + rulings + kd_test.json + test21.json, NWGREY2's
// reading) + content_clinch1.json. node only. Arms:
//   OFF       TEST 2.1 as it is (the control; no clinch1 key)
//   ON        + the clinch1 key, the 18 cards, every deck swap, the kits and the two break basics
//   NONE      + the key, the kits and basics, NO deck swap (the swing baseline)
//   ONLY:<fighter short>:<card>   NONE + that one swap (the solo swing of one card for its owner)
//   MINUS:<fighter short>:<card>  ON less that one swap (the leave-one-out swing: what the card is worth inside the whole set)
// o.keys: clinch1 keys over the file's (a design round); o.swaps: replace the swap table.
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadK20 } from '../kd20/load_k20.mjs';
const HERE = dirname(fileURLToPath(import.meta.url));
export const T21 = 'BRM+SND+FLS+BRE';
export const X = JSON.parse(readFileSync(process.env.CL_CONTENT || join(HERE, '..', 'content_clinch1.json'), 'utf8')); // CL_CONTENT: a design round's file before it replaces the main one
export const SHORT = { boxer: 'fighter_pressure_boxer', kickboxer: 'fighter_kickboxer', wrestler: 'fighter_chain_wrestler', bjj: 'fighter_bjj_technician' };
const DEF = { mom: 0, dmg: 0, hit_bonus: 0, crit_bonus: 0, cd: 0, zones: [], ranges: [], requires_status: [], applies_status: [], response_tags: [], tags: [], effect_id: null,
  destination_position_on_success: 'no_change', destination_position_on_failure: 'no_change', attack_family: null, rarity: 'COMMON' };
export function cardOf(raw) {
  const c = { ...DEF, ...raw, src: 'content_clinch1' };
  c.cost_ap = c.ap; c.cost_stamina = c.sta; c.cost_momentum = c.mom; c.legal_ranges = c.ranges; c.type = c.kind;
  return c;
}
export function swapsFor(arm, o = {}) {
  const S = o.swaps || X.swaps;
  if (arm === 'NONE') return {};
  if (arm.startsWith('MINUS:')) { const [, f, card] = arm.split(':'), fid = SHORT[f] || f; return { ...S, [fid]: S[fid].filter(([, i]) => i !== card) }; }
  if (arm.startsWith('ONLY:')) { const [, f, card] = arm.split(':'), fid = SHORT[f] || f; return { [fid]: S[fid].filter(([, i]) => i === card) }; }
  return S;
}
export function loadCL(arm = 'ON', o = {}) {
  const C = loadK20(T21);
  if (arm === 'OFF') return C;
  C.rules = { ...C.rules, clinch1: { ...X.rules.clinch1, ...(o.keys || {}) } };
  C.cards = { ...C.cards };
  for (const raw of X.cards) C.cards[raw.id] = cardOf(raw);
  for (const [id, p] of Object.entries(X.cardPatch || {})) C.cards[id] = { ...C.cards[id], ...p }; // e.g. Step Back stays a standing step
  const bc = C.cards.basic_cover, add = Object.fromEntries(X.coverAdds.map((k) => [k, 0]));
  C.cards.basic_cover = { ...bc, reaction: { ...bc.reaction, answers: { ...bc.reaction.answers, ...add } } };
  C.fighters = Object.fromEntries(Object.entries(C.fighters).map(([id, f]) => [id, { ...f, stats: { ...f.stats, ...(X.fighters[id] || {}) } }]));
  C.basics = C.basics.concat(X.basics);
  C.rules.kit = { ...C.rules.kit };
  for (const [id, k] of Object.entries(X.kit)) C.rules.kit[id] = (C.rules.kit[id] || []).concat(k);
  C.decks = { ...C.decks };
  for (const [fid, list] of Object.entries(swapsFor(arm, o))) {
    const d = C.decks[fid].slice();
    for (const [out, inn] of list) { const i = d.indexOf(out); if (i < 0) throw new Error('CLINCH1 swap: ' + fid + ' has no ' + out); d[i] = inn; }
    C.decks[fid] = d;
  }
  return C;
}
