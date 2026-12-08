// COMEBACK1 golden cut: node comeback1/golden_cb.mjs <engine dir of an untouched base tree>  (writes docs/comeback1/golden_logs.json)
// 12 bouts per ruleset (v14, v15) with the owner's slots 3: LOOKAHEAD v LOOKAHEAD (8) and LOOKAHEAD v GREEDY (4). Run once on the
// branch base before any COMEBACK1 edit; check_comeback.mjs C1 compares today's engine against it.
import { writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { hashSeed } from '../rng.mjs';

export const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
export const h = (x) => createHash('sha256').update(JSON.stringify(x)).digest('hex').slice(0, 16);
export async function engineAt(dir) {
  const u = (p) => pathToFileURL(join(dir, p)).href;
  const [turn, bots, c14, c15] = await Promise.all([import(u('v12/turn.mjs')), import(u('v12/bots.mjs')), import(u('v14/content14.mjs')), import(u('v15/content15.mjs'))]);
  return { runMatch: turn.runMatch, makeLookahead: bots.makeLookahead, makeGreedy: bots.makeGreedy, loadV14: c14.loadV14, loadV15: c15.loadV15 };
}
export function goldBouts(M, C, n = 12) {
  return Array.from({ length: n }, (_, i) => {
    const seed = hashSeed('comeback1gold', i), fa = F[i % 4], fb = F[(i >> 2) % 4];
    const b = i < 8 ? M.makeLookahead(hashSeed(seed, 'b')) : M.makeGreedy();
    return M.runMatch(C, fa, fb, M.makeLookahead(hashSeed(seed, 'a')), b, seed, {}).st;
  });
}
export const SETS = (M, over = {}) => ({ v14: () => M.loadV14(undefined, { slots: 3, ...over }), v15: () => M.loadV15(undefined, { slots: 3, ...over }) });
if (process.argv[1] && process.argv[1].endsWith('golden_cb.mjs')) {
  const dir = resolve(process.argv[2]);
  const M = await engineAt(dir), out = { engine: dir, note: 'sha256 (16 hex) of each bout log, 12 bouts per ruleset with slots 3 (goldBouts); cut from the base engine (origin/main at 25c4b0829) before any COMEBACK1 edit', logs: {} };
  for (const [k, f] of Object.entries(SETS(M))) out.logs[k] = goldBouts(M, f()).map((s) => h(s.log));
  const GOLD = join(dir, '..', '..', '..', 'docs', 'comeback1', 'golden_logs.json');
  writeFileSync(GOLD, JSON.stringify(out, null, 1) + '\n');
  console.log('wrote', GOLD);
}
