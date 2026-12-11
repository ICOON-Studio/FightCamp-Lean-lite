// RUNPROBE2 tables: node runprobe2/table2.mjs <rows dir>   -> one JSON object of every rows_*.jsonl in the dir
// (the summary, the picks and the paired differences the bars are read from). Rows stay in the temp dir; the tables go
// into docs/runprobe2/.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const mean = (a) => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length);
const sd = (a) => { const m = mean(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / Math.max(1, a.length - 1)); };
export const ci = (a) => 1.96 * sd(a) / Math.sqrt(Math.max(1, a.length));
const r1 = (x) => Math.round(x * 10) / 10;
export function summary(rows) {
  const ch = rows.map((r) => 100 * r.champ);
  return { n: rows.length, champ: r1(mean(ch)), champCI: r1(ci(ch)), champWon: r1(100 * mean(rows.map((r) => (r.champWon ? 1 : 0)))), wins: r1(10 * mean(rows.map((r) => r.wins))),
    floorBy6: r1(100 * mean(rows.map((r) => (r.floorAt != null && r.floorAt <= 6 ? 1 : 0)))), floorAny: r1(100 * mean(rows.map((r) => (r.floorAt != null ? 1 : 0)))),
    champAtFloor: r1(100 * mean(rows.map((r) => (r.hs[r.hs.length - 1] <= 0.7501 ? 1 : 0)))), hChamp: r1(100 * mean(rows.map((r) => r.hs[r.hs.length - 1]))) / 100,
    cash: r1(mean(rows.map((r) => r.cash))), cuts: r1(mean(rows.map((r) => r.cuts)) * 10) / 10, art: r1(mean(rows.map((r) => r.art)) * 10) / 10,
    artPlaces: r1(mean(rows.map((r) => r.artPlaces)) * 10) / 10, artPlacesMax: Math.max(...rows.map((r) => r.artPlaces)), items: r1(mean(rows.map((r) => r.items.length)) * 10) / 10,
    tEntered: r1(100 * mean(rows.map((r) => (r.path.includes('tourney') ? 1 : 0)))), tFinal: r1(100 * mean(rows.map((r) => (r.tFinal ? 1 : 0)))),
    outsideMax: Math.max(...rows.map((r) => r.led.outside)), breaches: rows.filter((r) => r.led.breach && r.led.breach.length).length,
    byFighter: Object.fromEntries([...new Set(rows.map((r) => r.fid))].map((f) => [f.replace('fighter_', ''), r1(mean(rows.filter((r) => r.fid === f).map((r) => 100 * r.champ)))])) };
}
// paired difference a - b on the same run index k
export function paired(a, b) {
  const B = new Map(b.map((r) => [r.k, r])), d = a.filter((r) => B.has(r.k)).map((r) => 100 * (r.champ - B.get(r.k).champ));
  if (!d.length) return { n: 0, d: 0, ci: 0 };
  return { n: d.length, d: r1(mean(d)), ci: r1(ci(d)), t: r1(mean(d) / (sd(d) / Math.sqrt(d.length)) || 0) };
}
// how often each stop kind is taken when it is offered at a fork (kinds, the taken one marked *)
export function picks(rows) {
  const off = {}, took = {};
  for (const r of rows) for (const f of (r.offered || []).concat(r.placeOff || [])) {
    const parts = f.split('/'), kinds = new Set(parts.map((p) => p.replace('*', '')));
    for (const k of kinds) off[k] = (off[k] || 0) + 1;
    const t = parts.find((p) => p.endsWith('*'));
    if (t) took[t.replace('*', '')] = (took[t.replace('*', '')] || 0) + 1;
  }
  return Object.fromEntries(Object.keys(off).sort().map((k) => [k, { offered: off[k], taken: took[k] || 0, share: r1(100 * (took[k] || 0) / off[k]) }]));
}
export const load = (f) => (existsSync(f) ? readFileSync(f, 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse) : []);
const dir = process.argv[2];
if (dir) {
  const out = {};
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.jsonl')).sort()) {
    const rows = load(join(dir, f));
    if (!rows.length || rows[0].champ === undefined) continue;
    out[f.replace(/\.jsonl$/, '')] = { ...summary(rows), picks: picks(rows) };
  }
  console.log(JSON.stringify(out, null, 1));
}
