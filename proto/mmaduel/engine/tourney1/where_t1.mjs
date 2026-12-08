// TOURNEY1: where the dead turns are (from a quick pairs run): node tourney1/where_t1.mjs <arm> [n]
import { runMatch } from '../v12/turn.mjs';
import { makeLookahead } from '../v12/bots.mjs';
import { hashSeed } from '../rng.mjs';
import { loadT1 } from './load_t1.mjs';
import { newDt, counted } from './dead_t1.mjs';
const arm = process.argv[2] || 'CTL', n = +(process.argv[3] || 20), base = process.argv[4] || 'v15';
const C = loadT1(base, arm), F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const W = {}; let T = 0, D = 0;
for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
  const dt = newDt(), s = hashSeed('whereT1', fa, fb, i);
  runMatch(C, fa, fb, counted(makeLookahead(hashSeed(s, 'a')), dt), counted(makeLookahead(hashSeed(s, 'b')), dt), s, {});
  for (const [k, [t, d]] of Object.entries(dt.where)) { const w = W[k] || (W[k] = [0, 0]); w[0] += t; w[1] += d; T += t; D += d; }
}
console.log(base + ' ' + arm + ' dead ' + (100 * D / T).toFixed(1) + '% of ' + T + ' turns');
const by = {}; for (const [k, [t, d]] of Object.entries(W)) { const f = k.split('|')[0]; by[f] = by[f] || [0, 0]; by[f][0] += t; by[f][1] += d; }
console.log(Object.entries(by).map(([f, [t, d]]) => f + ' ' + (100 * d / t).toFixed(0) + '%').join(', '));
for (const [k, [t, d]] of Object.entries(W).sort((a, b) => b[1][1] - a[1][1]).slice(0, 22)) console.log(String(d).padStart(5), '/', String(t).padStart(5), (100 * d / t).toFixed(0).padStart(4) + '%', k);
