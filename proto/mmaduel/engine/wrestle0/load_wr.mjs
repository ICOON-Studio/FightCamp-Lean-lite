// WRESTLE0 loader: TEST 2.1 (LIVE 1.9 + rulings + kd_test + test21, the page's TEST row) + the WRESTLE0 arm keys.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ENGINE } from '../v13/content13.mjs';
import { readJson } from '../v14/content14.mjs';
import { loadRulesV15, contentV15From } from '../v15/content15.mjs';
import { rulingsOn } from '../deadturn2/load_d2.mjs';

const KD = JSON.parse(readFileSync(join(ENGINE, 'kd_test.json'), 'utf8')).rules;
const T21 = JSON.parse(readFileSync(join(ENGINE, 'test21.json'), 'utf8')).rules;

export const BASE_KEYS = { ...KD, ...T21 }; // TEST 2.1 as the page plays it

export const ARMS = {
  CTL: {},
  A: { wr_pullNeedsGrip: 1 },
  B: { wr_pullAnswered: 1 },
  C: { wr_pullPrice: 1 },
  C2: { wr_pullPrice: 2 }, // second size: off-balance, not sitting
  ABC: { wr_pullNeedsGrip: 1, wr_pullAnswered: 1, wr_pullPrice: 1 },
  ABC2: { wr_pullNeedsGrip: 1, wr_pullAnswered: 1, wr_pullPrice: 2 },
};

export function armKeys(name) {
  const out = {};
  for (const p of name.split('+')) { if (!ARMS[p]) throw new Error('no WRESTLE0 arm ' + p); Object.assign(out, ARMS[p]); }
  return out;
}

export function loadWR(name = 'CTL') {
  const j = loadRulesV15(join(ENGINE, 'rules_v19.json'));
  const raw = readJson(j.content.file);
  const C = contentV15From(raw, { ...rulingsOn(j.rules), ...BASE_KEYS, ...armKeys(name) }, j.content.decks);
  // breathe basic (test21.breathe = 2) - same as kd20 loader's BRE
  const rb = Object.values(C.cards).find((c) => c.kind === 'RECOVERY');
  if (rb && !C.cards.breathe_basic) {
    C.cards.breathe_basic = { ...rb, id: 'breathe_basic', name: 'Breathe', basic: true, amount: 2 };
    C.basics = C.basics.concat(['breathe_basic']);
  }
  return C;
}
