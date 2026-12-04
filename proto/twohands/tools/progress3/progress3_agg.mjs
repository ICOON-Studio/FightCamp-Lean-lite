// PROGRESS3: adds up docs/progress3/probe.jsonl -> each row's share with its 95% range and the bar verdicts.
//   node proto/twohands/tools/progress3/progress3_agg.mjs [docs/progress3/probe.jsonl]
import fs from 'node:fs';
const rows = fs.readFileSync(process.argv[2] || 'docs/progress3/probe.jsonl', 'utf8').split('\n').filter((l) => l.startsWith('ONE ')).map((l) => JSON.parse(l.slice(4)));
const G = {}; for (const r of rows) (G[r.x + ' v ' + r.y] ||= []).push(r);
const bar = (k) => (/ v usable$/.test(k) ? [52, 58, 'step v Usable'] : /^cheap_/.test(k) ? [45, 55, 'cheaper v sharp'] : [45, 55, 'Overhand / Right Hook pick']);
for (const [k, rs] of Object.entries(G)) { const w = rs.reduce((t, r) => t + r.w, 0), n = rs.reduce((t, r) => t + r.n, 0), e = rs.reduce((t, r) => t + r.early, 0), p = w / n, ci = 1.96 * Math.sqrt((p * (1 - p)) / n);
  const per = rs.sort((a, b) => a.seed - b.seed).map((r) => (100 * r.w / r.n).toFixed(1)), [lo, hi, what] = bar(k), v = 100 * p;
  const thr = {}; for (const r of rs) for (const [id, c] of Object.entries(r.thrown)) thr[id] = (thr[id] || 0) + c;
  const top = Object.entries(thr).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([id, c]) => id + ' ' + (c / n).toFixed(1)).join(', ');
  console.log(`${k}: ${v.toFixed(1)}% +/- ${(100 * ci).toFixed(1)} (n=${n}, N=${rs[0].N}; seeds ${per.join(' / ')}); early ${(100 * e / n).toFixed(1)}%; bar ${what} ${lo}-${hi}: ${v >= lo && v <= hi ? 'PASS' : 'FAIL'}${rs.length < 4 ? ' (partial)' : ''}; x throws ${top}`); }
