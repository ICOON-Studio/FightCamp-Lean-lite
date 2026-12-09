// CAGE1: fighter v fighter win shares (both seats, a draw = half) from pairs row files. node cage1/fmat_c1.mjs <file.jsonl>[,<file2>]
import { readFileSync } from 'node:fs';
const DIR = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/CAGE1/rows';
const M = {}, T = {};
for (const f of process.argv[2].split(',')) for (const l of readFileSync(DIR + '/' + f, 'utf8').split('\n')) {
  if (!l) continue;
  const r = JSON.parse(l), a = r.fa.replace('fighter_', ''), b = r.fb.replace('fighter_', '');
  if (a === b) continue;
  for (const [me, vs, i] of [[a, b, 0], [b, a, 1]]) { const k = me + ' v ' + vs; M[k] = (M[k] || 0) + (r.winner === i ? 1 : r.winner < 0 ? 0.5 : 0); T[k] = (T[k] || 0) + 1; }
}
const F = ['pressure_boxer', 'kickboxer', 'chain_wrestler', 'bjj_technician'];
for (const me of F) console.log(me + ': ' + F.filter((x) => x !== me).map((vs) => 'v ' + vs + ' ' + (100 * M[me + ' v ' + vs] / T[me + ' v ' + vs]).toFixed(1) + ' (' + T[me + ' v ' + vs] + ')').join(', ') + (F.filter((x) => x !== me).every((vs) => M[me + ' v ' + vs] / T[me + ' v ' + vs] > 0.5) ? '  BEATS ALL THREE' : ''));
