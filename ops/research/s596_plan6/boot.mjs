// PLANWATCH6: the career instrument's own noise. Resample every cell of a world's tables (binomial, the cell's nT bouts) as if
// measured again, write the copy to s596_plan6/boot/<world>_b<k>/; mode=career on the copies gives the spread of the premium a re-measure would show.
// node ops/research/s596_plan6/boot.mjs <world> <seeds> <k>
import fs from 'node:fs'; const [W, ss, K] = process.argv.slice(2), R = 'ops/research/s596_plan6/';
let x = 1234567 + +K * 7919; const rnd = () => ((x = (x * 1103515245 + 12345) % 2147483648) / 2147483648);
const bin = (n, p) => { let w = 0; for (let i = 0; i < n; i++) w += rnd() < p ? 1 : 0; return w / n; };
const out = R + 'boot/' + W + '_b' + K + '/'; fs.mkdirSync(out, { recursive: true });
for (const s of ss.split(',')) for (const me of ['silk', 'iron', 'ghost']) for (const f of ['table_' + me + '_s' + s + '.json', 'table_ans_climb_' + me + '_s' + s + '.json']) {
  const t = JSON.parse(fs.readFileSync(R + W + '/' + f)), n = t.nT * 2;   /* half-points (draws): 2 x nT trials */
  for (const vs of Object.keys(t.T)) t.T[vs] = t.T[vs].map((rw) => rw.map((p) => bin(n, Math.min(1, Math.max(0, p)))));
  fs.writeFileSync(out + f, JSON.stringify(t)); }
console.log('BOOT ' + W + ' b' + K + ' -> ' + out);
