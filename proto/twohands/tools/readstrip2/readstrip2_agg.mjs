// READSTRIP2 aggregate: node readstrip2_agg.mjs [probe.jsonl ...] - pools each (cfg, row) over its seeds: win % +/- 95%, early, landed, clinch, strip counts.
import fs from 'node:fs';
const files = process.argv.slice(2).length ? process.argv.slice(2) : ['docs/readstrip2/probe.jsonl'];
const rows = files.flatMap((f) => fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)));
const G = new Map();
for (const r of rows) { const k = r.cfg + '|' + r.name; const g = G.get(k) || { cfg: r.cfg, name: r.name, arm: r.arm, seeds: [], b: 0, w: 0, e: 0, land: 0, cl: 0, rs: {}, VS: {}, W: {}, fx: [], sw: [] }; G.set(k, g);
  g.seeds.push(r.seed); g.b += r.bouts; g.w += (r.win * r.bouts) / 100; g.e += (r.early * r.bouts) / 100; g.land += r.landed * r.bouts; g.cl += r.clinch * r.bouts; g.sw.push(r.win); if (r.fx !== null) g.fx.push(r.fx);
  for (const [k2, v] of Object.entries(r.rs || {})) g.rs[k2] = (g.rs[k2] || 0) + v * r.bouts;
  for (const [id, [a, b]] of Object.entries(r.VS || {})) { g.VS[id] ||= [0, 0]; g.VS[id][0] += a; g.VS[id][1] += b; }
  for (const [id, [a, b]] of Object.entries(r.W || {})) { g.W[id] ||= [0, 0]; g.W[id][0] += a; g.W[id][1] += b; } }
const f1 = (x) => x.toFixed(1), pc = (a, b) => f1((100 * a) / Math.max(1, b));
console.log('| cfg | row | bouts | win % +/- 95% | seeds | early | landed | clinch % | hidden slots up / named a bout | house answers a bout | looks a bout | as silk / iron / ghost | v silk / iron / ghost |');
console.log('|---|---|---|---|---|---|---|---|---|---|---|---|---|');
for (const g of [...G.values()].sort((a, b) => (a.cfg + a.name).localeCompare(b.cfg + b.name))) { const p = g.w / g.b, ci = 196 * Math.sqrt((p * (1 - p)) / g.b);
  const rs = (k) => f1((g.rs[k] || 0) / g.b);
  console.log('| ' + g.cfg + ' | ' + g.name + ' | ' + g.b + ' | **' + f1(100 * p) + '** +/-' + f1(ci) + ' | ' + g.sw.map(f1).join(' / ') + ' | ' + pc(g.e, g.b) + ' | ' + f1(g.land / g.b) + ' | ' + (g.cl / g.b).toFixed(2) + ' | ' + rs('upSlots') + ' of ' + rs('hidSlots') + ' / ' + rs('named') + ' | ' + rs('houseAns') + ' | ' + rs('look') + ' | ' +
    ['silk', 'iron', 'ghost'].map((id) => (g.W[id] ? pc(...g.W[id]) : '-')).join(' / ') + ' | ' + ['silk', 'iron', 'ghost'].map((id) => (g.VS[id] ? pc(...g.VS[id]) : '-')).join(' / ') + ' |'); }
