// RUNPROBE1 tables: node runprobe1/table.mjs <rows dir>  -> the bars as JSON (stdout) from the rows files in the dir
//   rows_<BOT>.jsonl (main bots), rows_without_<kind>.jsonl (READER without one kind), rows_14.jsonl, rows_CASHMAX.jsonl, plain.jsonl
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const dir = process.argv[2];
const load = (f) => (existsSync(join(dir, f)) ? readFileSync(join(dir, f), 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse) : []);
const mean = (a) => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length);
const sd = (a) => { const m = mean(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / Math.max(1, a.length - 1)); };
const ci = (a) => 1.96 * sd(a) / Math.sqrt(Math.max(1, a.length));
const r1 = (x) => Math.round(x * 10) / 10;
export function summary(rows) {
  const ch = rows.map((r) => 100 * r.champ);
  return { n: rows.length, champ: r1(mean(ch)), champCI: r1(ci(ch)), champWon: r1(100 * mean(rows.map((r) => (r.champWon ? 1 : 0)))), wins: r1(mean(rows.map((r) => r.wins)) * 10) / 10,
    floorBy6: r1(100 * mean(rows.map((r) => (r.floorAt != null && r.floorAt <= 6 ? 1 : 0)))), floorAny: r1(100 * mean(rows.map((r) => (r.floorAt != null ? 1 : 0)))),
    champAtFloor: r1(100 * mean(rows.map((r) => (r.hs[r.hs.length - 1] <= 0.7501 ? 1 : 0)))), hChamp: r1(100 * mean(rows.map((r) => r.hs[r.hs.length - 1]))) / 100,
    cash: r1(mean(rows.map((r) => r.cash))), cuts: r1(mean(rows.map((r) => r.cuts)) * 10) / 10, art: r1(mean(rows.map((r) => r.art)) * 10) / 10,
    artPlacesMax: Math.max(...rows.map((r) => r.artPlaces)), items: r1(mean(rows.map((r) => r.items.length)) * 10) / 10,
    byFighter: Object.fromEntries([...new Set(rows.map((r) => r.fid))].map((f) => [f.replace('fighter_', ''), r1(mean(rows.filter((r) => r.fid === f).map((r) => 100 * r.champ)))])) };
}
// paired difference a - b on the same run index k
export function paired(a, b) {
  const B = new Map(b.map((r) => [r.k, r])), d = a.filter((r) => B.has(r.k)).map((r) => 100 * (r.champ - B.get(r.k).champ));
  return { n: d.length, d: r1(mean(d)), ci: r1(ci(d)) };
}
// how often each stop kind is taken when it is offered at a fork (the offered strings: kinds, the taken one marked *)
export function picks(rows) {
  const off = {}, took = {};
  for (const r of rows) for (const f of r.offered.concat(r.placeOff || [])) {
    const parts = f.split('/'), kinds = new Set(parts.map((p) => p.replace('*', '')));
    for (const k of kinds) off[k] = (off[k] || 0) + 1;
    const t = parts.find((p) => p.endsWith('*')).replace('*', ''); took[t] = (took[t] || 0) + 1;
  }
  return Object.fromEntries(Object.keys(off).map((k) => [k, { offered: off[k], taken: took[k] || 0, share: r1(100 * (took[k] || 0) / off[k]) }]));
}
if (dir) {
  const files = readdirSync(dir).filter((f) => f.endsWith('.jsonl'));
  const out = {};
  for (const f of files) { const rows = load(f); if (rows.length && rows[0].champ !== undefined) out[f] = { ...summary(rows), picks: picks(rows) }; }
  console.log(JSON.stringify(out, null, 1));
}
