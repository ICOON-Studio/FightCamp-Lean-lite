// RULEIDEAS1 loader: TEST 2.1 (CLINCH1's loader arm OFF = KD20 arm BRM+SND+FLS+BRE: rules_v19 + rulings + kd_test.json + test21.json)
// + the four keys. node only. Arm = parts joined by '+':
//   OFF  TEST 2.1 as it is (the control)            A0  the four counter cards in the decks (content_ri.json swapsA), key off (today)
//   A    swapsA + keptCounters                       B   swapsB (one pair card a fighter) + pairReturns;  B:<boxer|kickboxer|wrestler|bjj> = one only
//   C    corner                                      D   seenIt
// o.keys: rule keys merged last (the re-sizing rounds, e.g. {"keptCounters":{"pw":3}}). Every arm carries riTally (counting only).
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCL, SHORT } from '../clinch1/load_cl.mjs';
const HERE = dirname(fileURLToPath(import.meta.url));
export const X = JSON.parse(readFileSync(join(HERE, 'content_ri.json'), 'utf8'));
export { SHORT };
function swap(C, table) {
  for (const [fid, list] of Object.entries(table)) {
    const d = C.decks[fid].slice();
    for (const [out, inn] of list) { const i = d.indexOf(out); if (i < 0) throw new Error('RULEIDEAS1 swap: ' + fid + ' has no ' + out); if (!C.cards[inn]) throw new Error('RULEIDEAS1: no card ' + inn); d[i] = inn; }
    C.decks[fid] = d;
  }
}
export function loadRI(arm = 'OFF', o = {}) {
  const C = loadCL('OFF');
  C.rules = { ...C.rules, riTally: 1 };
  C.cards = { ...C.cards };
  C.decks = { ...C.decks };
  for (const raw of X.cards) C.cards[raw.id] = { ...C.cards.read_the_tape, ...raw, cost_ap: raw.ap, cost_stamina: raw.sta };
  for (const p of arm.split('+')) {
    if (p === 'OFF') continue;
    else if (p === 'A0') swap(C, X.swapsA);
    else if (p === 'A') { swap(C, X.swapsA); C.rules.keptCounters = true; }
    else if (p === 'B') { swap(C, X.swapsB); C.rules.pairReturns = 1; }
    else if (p.startsWith('B:')) { const fid = SHORT[p.slice(2)]; swap(C, { [fid]: X.swapsB[fid] }); C.rules.pairReturns = 1; }
    else if (p === 'C') C.rules.corner = true;
    else if (p === 'D') C.rules.seenIt = 1;
    else throw new Error('no RULEIDEAS1 arm part ' + p);
  }
  Object.assign(C.rules, o.keys || {});
  // pairSta (re-size rounds of B): the breath cost of a pair card, by card id
  if (C.rules.pairSta) for (const [id, s] of Object.entries(C.rules.pairSta)) C.cards[id] = { ...C.cards[id], sta: s, cost_stamina: s };
  return C;
}
