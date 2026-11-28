// GRID_SIM (S578 spike): every pool fighter v every other, both corners, grid bots (grid_rules.mjs botTurn).
//   node proto/twohands/tools/grid_sim.mjs [n=40] [seed=7]
import { newGame, botTurn, POOL } from '../grid_rules.mjs';
import { TUNE } from '../grid_rules.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => x.split('=')));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); TUNE[k] = +v; }   /* tune=speedCounter:0,speedStepJab:1 */
const _a = arg, N = +(arg.n || 40);
let seed = +(arg.seed || 7); const r = () => { seed ^= seed << 13; seed >>>= 0; seed ^= seed >> 17; seed ^= seed << 5; seed >>>= 0; return seed / 4294967296; }; Math.random = r;   /* S579: the intent planner draws from Math.random - seed it too, or the same seed reads +-5% */
const ids = Object.keys(POOL), W = Object.fromEntries(ids.map((id) => [id, [0, 0]])), how = {}, M = {}; let bouts = 0, halves = 0, stuck = 0;
for (const a of ids) for (const b of ids) { if (a === b) continue; for (let i = 0; i < N; i++) { const G = newGame(a, b); let h = 0;
  while (!G.over && h++ < 200) botTurn(G, r); if (!G.over) { stuck++; continue; } bouts++; halves += h; how[G.how] = (how[G.how] || 0) + 1;
  const key = [a, b].sort().join(' v '); M[key] = M[key] || {}; for (const [k, id] of [[0, a], [1, b]]) { W[id][1]++; if (G.winner === k) { W[id][0]++; M[key][id] = (M[key][id] || 0) + 1; } else if (G.winner < 0) W[id][0] += 0.5; } } }
console.log(`GRID_SIM ${bouts} bouts, ${(halves / bouts).toFixed(1)} turns a bout, endings ${Object.entries(how).map(([k, v]) => `${k} ${Math.round((100 * v) / bouts)}%`).join(', ')}, stuck ${stuck}`);
for (const [id, [w, n]] of Object.entries(W).sort((x, y) => y[1][0] / y[1][1] - x[1][0] / x[1][1])) console.log(`  ${id.padEnd(10)} ${Math.round((100 * w) / n)}%  (${POOL[id].style})`);
const worst = Object.entries(M).map(([k, v]) => { const [p, q] = k.split(' v '), tot = 2 * N; return [k, Math.round((100 * Math.max(v[p] || 0, v[q] || 0)) / tot)]; }).sort((x, y) => y[1] - x[1]).slice(0, 3);
console.log(`  most one-sided: ${worst.map(([k, v]) => `${k} ${v}%`).join(', ')}`);
