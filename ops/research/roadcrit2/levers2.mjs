import { odds } from './road2.mjs';
const O = { silk: ['iron', 'ghost'], iron: ['silk', 'ghost'], ghost: ['silk', 'iron'] }, L1 = { silk: ['over'], iron: ['chn'], ghost: ['pow'] }, L2 = { silk: ['rhook'], iron: [], ghost: ['over'] };
for (const y of ['silk', 'iron', 'ghost']) for (const h of O[y]) { const b = (lvl, got, dr, hd, sp) => 100 * odds(y, h, lvl, got, dr, hd, sp); const B = b(0, [], 0, 1, 0);
  console.log(y, 'v', h, 'base', B.toFixed(0), 'rung', (b(1, [], 0, 1, 0) - B).toFixed(1), 'h90', (b(0, [], 0, 0.9, 0) - B).toFixed(1), 'h80', (b(0, [], 0, 0.8, 0) - B).toFixed(1), 'L1', (b(0, L1[y], 0, 1, 0) - B).toFixed(1), 'L2', L2[y].length ? (b(0, L2[y], 0, 1, 0) - B).toFixed(1) : '-', 'spar', (b(0, [], 0, 1, 1) - B).toFixed(1));
}