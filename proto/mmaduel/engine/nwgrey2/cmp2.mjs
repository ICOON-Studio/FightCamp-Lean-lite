// NWGREY2: the same builds under two row sets (e.g. thresholds all v none). node nwgrey2/cmp2.mjs <rows dir> <prefixA> <prefixB> [ids...]
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const [dir, A, B] = process.argv.slice(2);
const read = (pre) => { const o = {}; for (const f of readdirSync(dir).filter((f) => f.startsWith(pre))) for (const l of readFileSync(join(dir, f), 'utf8').split('\n')) if (l) { const r = JSON.parse(l); (o[r.b] = o[r.b] || []).push(r); } return o; };
const a = read(A), b = read(B), w = (l) => l ? (100 * l.reduce((p, r) => p + r.w, 0) / l.length).toFixed(1) + '(' + l.length + ')' : '-';
const art = (id) => id.split('_')[1], m = {};
for (const id of Object.keys(a)) if (b[id]) { const k = art(id); (m[k] = m[k] || { a: 0, b: 0, n: 0 }); m[k].a += a[id].reduce((p, r) => p + r.w, 0) / a[id].length; m[k].b += b[id].reduce((p, r) => p + r.w, 0) / b[id].length; m[k].n++; }
console.log('by art ' + A + ' -> ' + B + ': ' + Object.entries(m).map(([k, v]) => k + ' ' + (100 * v.a / v.n).toFixed(1) + ' -> ' + (100 * v.b / v.n).toFixed(1)).join(' | '));
const ids = Object.keys(a).filter((id) => b[id]).sort((p, q) => b[q].reduce((s, r) => s + r.w, 0) / b[q].length - b[p].reduce((s, r) => s + r.w, 0) / b[p].length).slice(0, 12);
for (const id of ids) console.log(id + ' ' + A + ' ' + w(a[id]) + ' ' + B + ' ' + w(b[id]));
// per field opponent: how the field's own fighters fare (field rows are opponents: o)
const fo = (rows) => { const o = {}; for (const l of Object.values(rows)) for (const r of l) { (o[r.o] = o[r.o] || []).push(1 - r.w); } return o; };
const fa = fo(a), fb = fo(b);
console.log('field opponents (their win % v the sample): ' + Object.keys(fa).map((id) => id.replace('nw2_', '') + ' ' + w(fa[id]).split('(')[0] + '->' + w(fb[id]).split('(')[0]).join(', '));
