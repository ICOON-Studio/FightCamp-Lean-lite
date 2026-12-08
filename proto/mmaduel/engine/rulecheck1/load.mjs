// RULECHECK1: Rules 1.6 LIVE exactly as the page loads it (web/loader.mjs: rules_v16 + content_v16 + rulings.json), and the
// shared helpers. mutate(contentJson, rulesJson) plants a bug in a COPY - no file is ever written.
import { readFileSync } from 'node:fs';
import { buildContent, applyRulings } from '../../web/loader.mjs';
import { hashSeed, makeRng } from '../rng.mjs';

const json = (f) => JSON.parse(readFileSync(new URL('../' + f, import.meta.url), 'utf8'));
export function live(mutate = null) {
  const rules = json('rules_v16.json'), content = json(rules.content.file), rulings = json('rulings.json');
  if (mutate) mutate(content, rules, rulings);
  return applyRulings(buildContent(rules, content), rulings);
}
export const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
export const short = (f) => f.replace('fighter_', '');
export const pairing = (i) => [F[i % 4], F[(i >> 2) % 4]];
export const seedOf = (tag, i) => hashSeed('rulecheck1', tag, i);
export { hashSeed, makeRng };
// a finding list that merges repeats: one row a (finding, ids), with the number of cases and of bouts
export function findings() {
  const m = new Map();
  return {
    add(finding, ids, how, bout = null) {
      const k = finding + '|' + ids;
      let r = m.get(k);
      if (!r) m.set(k, r = { finding, ids, how, n: 0, bouts: new Set() });
      r.n++; if (bout != null) r.bouts.add(bout);
    },
    list: () => [...m.values()].map((r) => ({ ...r, bouts: r.bouts.size })),
  };
}
