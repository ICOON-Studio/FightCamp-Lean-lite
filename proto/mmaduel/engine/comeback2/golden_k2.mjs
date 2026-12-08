// COMEBACK2 golden cut: node comeback2/golden_k2.mjs  (writes docs/comeback2/golden_logs.json)
// Run once on the branch base (origin/main 2de794748) before any COMEBACK2 edit; check_comeback2.mjs K1 compares today's engine to it.
// 12 bouts per set: v14 / v15 with the owner's rulings (rulings.json), and the same with COMEBACK1's chance on (CBKA keys).
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { engineAt, goldBouts, h } from '../comeback1/golden_cb.mjs';

const here = dirname(fileURLToPath(import.meta.url));
export const RULINGS = JSON.parse(readFileSync(join(here, '..', 'rulings.json'), 'utf8')).rules;
export const CBKA = { comeback: 'kd', comebackBehind: 9, comebackUses: 1 };
export const GOLD_SETS = (M) => ({
  v14: () => M.loadV14(undefined, { ...RULINGS }), v15: () => M.loadV15(undefined, { ...RULINGS }),
  v14_cbka: () => M.loadV14(undefined, { ...RULINGS, ...CBKA }), v15_cbka: () => M.loadV15(undefined, { ...RULINGS, ...CBKA }),
});
export const GOLD = join(here, '..', '..', '..', '..', 'docs', 'comeback2', 'golden_logs.json');
if (process.argv[1] && process.argv[1].endsWith('golden_k2.mjs')) {
  const M = await engineAt(join(here, '..'));
  const out = { note: 'sha256 (16 hex) of each bout log (comeback1 goldBouts, 12 a set) with rulings.json; cut on origin/main 2de794748 before any COMEBACK2 edit', rulings: RULINGS, logs: {} };
  for (const [k, f] of Object.entries(GOLD_SETS(M))) out.logs[k] = goldBouts(M, f()).map((s) => h(s.log));
  writeFileSync(GOLD, JSON.stringify(out, null, 1) + '\n');
  console.log('wrote', GOLD);
}
