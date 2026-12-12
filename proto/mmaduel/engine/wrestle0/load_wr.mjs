// WRESTLE0 loader: TEST 2.1 (LIVE 1.9 + rulings + kd_test + test21, the page's TEST row) + the WRESTLE0 arm keys.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ENGINE } from '../v13/content13.mjs';
import { readJson } from '../v14/content14.mjs';
import { loadRulesV15, contentV15From } from '../v15/content15.mjs';
import { rulingsOn } from '../deadturn2/load_d2.mjs';

const KD = JSON.parse(readFileSync(join(ENGINE, 'kd_test.json'), 'utf8')).rules;
const T21 = JSON.parse(readFileSync(join(ENGINE, 'test21.json'), 'utf8')).rules;

// S616: test21.json now carries the grip rule (wr_ keys, his yes on Q-S294-469). This instrument's base stays TEST 2.1 WITHOUT
// them, so CTL is the control WRESTLE0 / WRESTLE0B were measured against and every arm adds its own wr_ keys.
const noWr = (o) => Object.fromEntries(Object.entries(o).filter(([k]) => !k.startsWith('wr_')));
export const BASE_KEYS = noWr({ ...KD, ...T21 }); // TEST 2.1 as the page played it before the grip rule

export const ARMS = {
  CTL: {},
  A: { wr_pullNeedsGrip: 1 },
  B: { wr_pullAnswered: 1 },
  C: { wr_pullPrice: 1 },
  C2: { wr_pullPrice: 2 }, // second size: off-balance, not sitting
  ABC: { wr_pullNeedsGrip: 1, wr_pullAnswered: 1, wr_pullPrice: 1 },
  ABC2: { wr_pullNeedsGrip: 1, wr_pullAnswered: 1, wr_pullPrice: 2 },
  // GRIP2 (S617): Pull Guard ONLY from the clinch. G2 = the rule alone (with B and the off-balance price); + a compensation:
  //   D1 = the BJJ man's deck swaps one of his two Pull Guards for a second Clinch Entry; D2 = his Single Leg for it
  //   E = Clinch Entry costs 1 breath (WRESTLE0's named next compensation)
  G2: { wr_pullNeedsGrip: 2, wr_pullAnswered: 1, wr_pullPrice: 2 },
  D1: { x_swap: 'pull_guard' },
  D2: { x_swap: 'single_leg' },
  E: { x_entrySta: 1 },
};

export function armKeys(name) {
  const out = {};
  for (const p of name.split('+')) { if (!ARMS[p]) throw new Error('no WRESTLE0 arm ' + p); Object.assign(out, ARMS[p]); }
  return out;
}

export function loadWR(name = 'CTL') {
  const j = loadRulesV15(join(ENGINE, 'rules_v19.json'));
  const raw = readJson(j.content.file);
  const keys = armKeys(name), x = { swap: keys.x_swap, sta: keys.x_entrySta };
  delete keys.x_swap; delete keys.x_entrySta;
  const C = contentV15From(raw, { ...rulingsOn(j.rules), ...BASE_KEYS, ...keys }, j.content.decks);
  if (x.swap) { const d = [...C.decks.fighter_bjj_technician]; d[d.indexOf(x.swap)] = 'clinch_entry'; C.decks.fighter_bjj_technician = d; }
  if (x.sta) C.cards.clinch_entry = { ...C.cards.clinch_entry, sta: x.sta, cost_stamina: x.sta };
  // breathe basic (test21.breathe = 2) - same as kd20 loader's BRE
  const rb = Object.values(C.cards).find((c) => c.kind === 'RECOVERY');
  if (rb && !C.cards.breathe_basic) {
    C.cards.breathe_basic = { ...rb, id: 'breathe_basic', name: 'Breathe', basic: true, amount: 2 };
    C.basics = C.basics.concat(['breathe_basic']);
  }
  return C;
}
