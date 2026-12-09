// NWGREY1 step 1: find today's four fighters as builds - the same bar total each, every engine stat within 1 of today's, least
// squared error; prints the table. node nwgrey1/refit.mjs [content.json]   (run from proto/mmaduel/engine)
import { readFileSync } from 'node:fs';
import { BARS, ARTS, START, CAP, FIX_P, FIX_S, statsOf, STATS, total } from './build.mjs';
const C = JSON.parse(readFileSync(new URL('../content_v19.json', import.meta.url), 'utf8'));
export function bestFor(art, target, B) {
  const A = ARTS[art]; let best = null;
  const lo = (k) => START + (k === A.p ? FIX_P : 0) + (k === A.s ? FIX_S : 0);
  const rec = (i, b, left) => {
    if (i === BARS.length) {
      if (left) return;
      const s = statsOf(b); let sq = 0, mx = 0;
      for (const k of STATS) { const d = s[k] - target[k]; sq += d * d; mx = Math.max(mx, Math.abs(d)); }
      if (mx <= 1 && (!best || sq < best.sq)) best = { b: { ...b }, s, sq, mx };
      return;
    }
    const k = BARS[i];
    for (let v = lo(k); v <= CAP && v - lo(k) <= left; v++) { b[k] = v; rec(i + 1, b, left - (v - lo(k))); }
  };
  rec(0, {}, B - BARS.reduce((n, k) => n + lo(k), 0));
  return best;
}
export function refit(Bs = Array.from({ length: 31 }, (_, i) => 20 + i)) {
  const rows = [];
  for (const B of Bs) {
    const per = Object.entries(ARTS).map(([art, A]) => [art, bestFor(art, C.fighters[A.base].stats, B)]);
    if (per.every(([, r]) => r)) rows.push({ B, sq: per.reduce((n, [, r]) => n + r.sq, 0), per });
  }
  return rows;
}
if (process.argv[1] && process.argv[1].endsWith('refit.mjs')) {
  const rows = refit();
  for (const r of rows) console.log('B ' + r.B + ' total sq ' + r.sq + ' | ' + r.per.map(([a, x]) => a + ' ' + BARS.map((k) => x.b[k]).join('-') + ' sq' + x.sq).join(' | '));
  const best = rows.sort((a, b) => a.sq - b.sq || a.B - b.B)[0];
  console.log('BEST B ' + best.B);
  for (const [a, x] of best.per) console.log(a, JSON.stringify(x.b), JSON.stringify(x.s), 'today', JSON.stringify(C.fighters[ARTS[a].base].stats));
}
