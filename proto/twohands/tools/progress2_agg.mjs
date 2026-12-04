// PROGRESS2 (S597): adds up docs/progress2/probe.jsonl (one row a seed) -> a duel's share with its 95% range, the seeds, the
// stoppages and the throws a bout for each card.   node proto/twohands/tools/progress2_agg.mjs docs/progress2/probe.jsonl
import fs from 'node:fs';
const rows = fs.readFileSync(process.argv[2] || 'docs/progress2/probe.jsonl', 'utf8').split('\n').filter((l) => l.startsWith('ONE ')).map((l) => JSON.parse(l.slice(4)));
const G = {};
for (const r of rows) { const k = `${r.x} v ${r.y} (${r.rounds} rounds)`; (G[k] ||= []).push(r); }
for (const [k, rs] of Object.entries(G)) { const w = rs.reduce((t, r) => t + r.w, 0), n = rs.reduce((t, r) => t + r.n, 0), e = rs.reduce((t, r) => t + r.early, 0), p = w / n, ci = 1.96 * Math.sqrt((p * (1 - p)) / n);
  const thr = {}; for (const r of rs) for (const [id, c] of Object.entries(r.thrown)) thr[id] = (thr[id] || 0) + c;
  const per = rs.sort((a, b) => a.seed - b.seed).map((r) => (100 * r.w / r.n).toFixed(1));
  console.log(`${k}: x wins ${(100 * p).toFixed(1)}% +/- ${(100 * ci).toFixed(1)} (n=${n}; seeds ${per.join(' / ')}); stopped early ${(100 * e / n).toFixed(1)}%; x's throws a bout ${Object.entries(thr).sort((a, b) => b[1] - a[1]).map(([id, c]) => id + ' ' + (c / n).toFixed(1)).join(', ')}`); }
