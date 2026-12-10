// NWGREY2: the top builds against each other (round robin from the field rows, self-pairs out). node nwgrey2/rr2.mjs <rows dir> <prefix>
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const [dir, pre] = process.argv.slice(2), o = {};
for (const f of readdirSync(dir).filter((f) => f.startsWith(pre))) for (const l of readFileSync(join(dir, f), 'utf8').split('\n')) if (l) { const r = JSON.parse(l); if (r.b !== r.o) (o[r.b] = o[r.b] || []).push(r.w); }
const R = Object.entries(o).map(([id, l]) => [id, 100 * l.reduce((p, q) => p + q, 0) / l.length, l.length]).sort((p, q) => q[1] - p[1]);
const art = {}; for (const [id, w] of R) (art[id.split('_')[1]] = art[id.split('_')[1]] || []).push(w);
console.log(R.map(([id, w, n]) => id.replace('nw2_', '') + ' ' + w.toFixed(1)).join('\n'));
console.log('RESULT: round robin ' + pre + ' -> best ' + R[0][1].toFixed(1) + '%, above 58: ' + R.filter((x) => x[1] > 58).length + ' of ' + R.length + '; by art ' + Object.entries(art).map(([a, l]) => a + ' ' + l.length + ' builds ' + (l.reduce((p, q) => p + q, 0) / l.length).toFixed(1)).join(', '));
