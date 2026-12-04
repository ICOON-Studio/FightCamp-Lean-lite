// PLANWATCH6 one-rep trial read: one fighter's table (meta + answer columns) at round 5's tilt v the new tilt.
// node ops/research/s596_plan6/trialcmp.mjs <old dir> <new dir> <me> <seed>
import fs from 'node:fs';
const [od, nd, me, s] = process.argv.slice(2), R = 'ops/research/';
const load = (d) => { const t = JSON.parse(fs.readFileSync(R + d + '/table_' + me + '_s' + s + '.json')), a = JSON.parse(fs.readFileSync(R + d + '/table_ans_climb_' + me + '_s' + s + '.json')); return { t, a }; };
const pc = (x) => (100 * x).toFixed(1), mean = (xs) => xs.reduce((p, q) => p + q, 0) / xs.length;
for (const d of [od, nd]) { const { t, a } = load(d), M = t.meta, out = [];
  for (const vs of Object.keys(t.T)) { const row = (i, T) => mean(T[vs][i]); const metaG = mean([...Array(M).keys()].map((i) => row(i, t.T))), rndG = mean(t.rows.slice(M).map((_, k) => row(M + k, t.T)));
    const metaA = mean([...Array(M).keys()].map((i) => row(i, a.T))), rndA = mean(t.rows.slice(M).map((_, k) => row(M + k, a.T)));
    const own = mean([...Array(M).keys()].map((i) => a.T[vs][i][i])), oth = mean([...Array(M).keys()].map((i) => mean(a.T[vs][i].filter((_, j) => j !== i && j < M))));
    out.push(vs + ': meta v his meta ' + pc(metaG) + ' random ' + pc(rndG) + ' (gap ' + pc(metaG - rndG) + ') | v answers: meta ' + pc(metaA) + ' random ' + pc(rndA) + ' (gap ' + pc(metaA - rndA) + ') | my plan v the answer written to it ' + pc(own) + ' v answers written to others ' + pc(oth)); }
  console.log('== ' + d + ' (skill ' + t.skill + ', nT ' + t.nT + ')\n  ' + out.join('\n  ')); }
