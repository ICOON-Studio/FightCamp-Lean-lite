// COMEBACK2 arms: the base ruleset (rules_v14.json / rules_v15.json) + the owner's rulings as the page plays today (rulings.json:
// slots 3, a Read earns a second answer, the Boxer fix) + the arm's keys. Names: CTL, or the parts joined by '+'
// (B = KDB the count costs, R = KDR rattled for real, M = KDM momentum swings, T = KD3 three knockdowns), and '+CB' adds
// COMEBACK1's puncher's chance (CBKA: 9 points behind, once a bout). Examples: B, R+M, B+R+M+T+CB, CTL+CB.
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
export const RULINGS = JSON.parse(readFileSync(join(here, '..', 'rulings.json'), 'utf8')).rules;
export const PARTS = {
  B: { kdBreath: 2, kdPlaces: 2 }, // KDB: up with 2 less breath, his next strip 2 places not 3
  R: { kdRattle: 1, kdReadLoss: 1 }, // KDR: +1 on every head hit until the bell, he loses 1 Read
  M: { kdMomGain: 2, kdReadGain: 1, kdMomWipe: 1 }, // KDM: the scorer +2 Momentum and a Read, the downed man's Momentum gone
  T: { kdTkoRound: 3, kdTkoBout: 4 }, // KD3: three in a round or four in a bout = TKO
  CB: { comeback: 'kd', comebackBehind: 9, comebackUses: 1 }, // COMEBACK1 CBKA
};
export const LONG = { B: 'KDB', R: 'KDR', M: 'KDM', T: 'KD3', CB: 'CBKA' };
export function armKeys(name) {
  if (name === 'CTL') return {};
  const out = {};
  for (const p of name.split('+')) { if (p === 'CTL') continue; if (!PARTS[p]) throw new Error('no COMEBACK2 part ' + p); Object.assign(out, PARTS[p]); }
  return out;
}
export const armRules = (name) => ({ ...RULINGS, ...armKeys(name) });
export const hasCB = (name) => name.split('+').includes('CB');
// every subset of B R M T, without and with the chance (the screen grid)
export function allArms() {
  const P = ['B', 'R', 'M', 'T'], out = [];
  for (let m = 0; m < 16; m++) { const s = P.filter((_, i) => m & (1 << i)); const nm = s.length ? s.join('+') : 'CTL'; out.push(nm, nm + '+CB'); }
  return out;
}
