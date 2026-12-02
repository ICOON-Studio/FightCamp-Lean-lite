// RUNDESIGN2: the numbers the week cards print - next-bout win % from the fitted cells, per style and rung (average of his two opponents)
import { odds, RULE } from './road2.mjs';
const R = { club: -1, regional: 0, national: 1, title: 1 }, opp = { silk: ['iron', 'ghost'], iron: ['silk', 'ghost'], ghost: ['silk', 'iron'] }, L1 = { silk: ['over'], iron: ['chn'], ghost: ['pow'] };
const pc = (f) => (r) => Math.round(100 * (opp[r.you].reduce((t, h) => t + f(r.you, h, r.lvl), 0) / 2));
console.log('| you | rung | base | his camp on | head 90% | head 80% | + LEARN (' + 'over / chin / power) | + SPAR | danger (+1) | tune-up (-1) |'); console.log('|---|---|---|---|---|---|---|---|---|---|');
for (const you of ['silk', 'iron', 'ghost']) for (const [rn, lvl] of Object.entries(R)) { if (rn === 'title') continue; const r = { you, lvl };
  console.log('| ' + [you, rn, pc((y, h, l) => odds(y, h, l, [], 0, 1))(r), pc((y, h, l) => odds(y, h, l, [], 1, 1))(r), pc((y, h, l) => odds(y, h, l, [], 1, 0.9))(r), pc((y, h, l) => odds(y, h, l, [], 1, 0.8))(r),
    pc((y, h, l) => odds(y, h, l, L1[y], 1, 1))(r), pc((y, h, l) => odds(y, h, l, [], 1, 1, 1))(r), pc((y, h, l) => odds(y, h, l + 1, [], 1, 1))(r), pc((y, h, l) => odds(y, h, l - 1, [], 1, 1))(r)].join(' | ') + ' |'); }
