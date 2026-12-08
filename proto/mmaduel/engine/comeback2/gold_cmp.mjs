import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { engineAt, goldBouts, h } from '../comeback1/golden_cb.mjs';
import { GOLD_SETS, GOLD } from './golden_k2.mjs';
const here = dirname(fileURLToPath(import.meta.url));
export async function goldCompare(extra = {}) {
  const M = await engineAt(join(here, '..')), G = JSON.parse(readFileSync(GOLD, 'utf8')).logs;
  let ok = 0, bad = 0;
  for (const [k, f] of Object.entries(GOLD_SETS(M))) {
    const base = f(); const C = { ...base, rules: { ...base.rules, ...extra } };
    goldBouts(M, C).forEach((s, i) => { if (h(s.log) === G[k][i]) ok++; else bad++; });
  }
  return { ok, bad };
}
if (process.argv[1] && process.argv[1].endsWith('gold_cmp.mjs')) console.log(JSON.stringify(await goldCompare()));
