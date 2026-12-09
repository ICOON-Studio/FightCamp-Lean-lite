// CAGE1 diag: the striker mirror's no-attack turns by fighter and place (pairs rows), arm v arm. node cage1/diag_c1.mjs c1_CTL,c1_A1-L1
import { readFileSync } from 'node:fs';
const DIR = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/CAGE1/rows';
for (const nm of process.argv[2].split(',')) {
  const by = {};
  for (const l of readFileSync(DIR + '/pairs_' + nm + '.jsonl', 'utf8').split('\n')) {
    if (!l) continue;
    const r = JSON.parse(l), fs = [r.fa, r.fb].map((f) => f.replace('fighter_', ''));
    if (!(fs.includes('kickboxer') && fs.includes('pressure_boxer'))) continue;
    for (const [k, v] of Object.entries(r.t2.k)) {
      const [f, , pl] = k.split('|'), key = f + ' ' + pl, x = by[key] || (by[key] = [0, 0]);
      x[0] += v[0] + v[1]; x[1] += v.reduce((a, b) => a + b, 0);
    }
  }
  console.log(nm + ': ' + Object.entries(by).sort((a, b) => b[1][1] - a[1][1]).map(([k, x]) => k + ' ' + x[1] + ' turns, no-attack ' + (100 * x[0] / x[1]).toFixed(1)).join('; '));
}
