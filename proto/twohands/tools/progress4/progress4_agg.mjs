// PROGRESS4: adds up docs/progress4/probe.jsonl -> each row's share with its 95% range, by style, bout length, the bar verdicts.
//   node proto/twohands/tools/progress4/progress4_agg.mjs [docs/progress4/probe.jsonl]
import fs from 'node:fs';
const rd = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter((l) => l.startsWith('ONE ')).map((l) => JSON.parse(l.slice(4))) : []);
const rows = rd(process.argv[2] || 'docs/progress4/probe.jsonl');
// the no-family baseline for early endings: PROGRESS3's one-card rows v Usable (same population, N=20) - a mirror usable v usable is not run (two identical men).
const p3 = rd('docs/progress3/probe.jsonl').filter((r) => r.y === 'usable'), base = p3.length ? (100 * p3.reduce((t, r) => t + r.early, 0)) / p3.reduce((t, r) => t + r.n, 0) : NaN;
console.log(`baseline early endings (PROGRESS3 one-card rows v Usable, n=${p3.reduce((t, r) => t + r.n, 0)}): ${base.toFixed(1)}%`);
const FAM = /^(sharp|heavy|engine)\d+$/;
const bar = (x, y) => (/^cheap/.test(x) && y === 'usable' ? [52, 58, 'stamina step v plain'] : FAM.test(x) && y === 'usable' ? [53, 60, 'family v no family'] : FAM.test(x) && FAM.test(y) ? [45, 55, 'family v family'] : [45, 55, 'CONTROL Overhand / Right Hook pick (51.2 in PROGRESS2 / 3)']);
const G = {}; for (const r of rows) (G[r.x + ' v ' + r.y + (r.N !== 20 ? ' @N=' + r.N : '')] ||= []).push(r);
for (const [k, rs] of Object.entries(G)) { const w = rs.reduce((t, r) => t + r.w, 0), n = rs.reduce((t, r) => t + r.n, 0), e = rs.reduce((t, r) => t + r.early, 0), p = w / n, ci = 1.96 * Math.sqrt((p * (1 - p)) / n);
  const per = rs.sort((a, b) => a.seed - b.seed).map((r) => (100 * r.w / r.n).toFixed(1)), [lo, hi, what] = bar(rs[0].x, rs[0].y), v = 100 * p;
  const thr = {}; for (const r of rs) for (const [id, c] of Object.entries(r.thrown)) thr[id] = (thr[id] || 0) + c;
  const top = Object.entries(thr).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([id, c]) => id + ' ' + (c / n).toFixed(1)).join(', ');
  const sty = {}; for (const r of rs) for (const [s, o] of Object.entries(r.byStyle)) { (sty[s] ||= { w: 0, n: 0 }); sty[s].w += o.w; sty[s].n += o.n; }
  const st = ['silk', 'iron', 'ghost'].map((s) => `${s} ${sty[s] ? (100 * sty[s].w / sty[s].n).toFixed(1) : '-'}`).join(' / ');
  const rds = rs.reduce((t, r) => t + r.rds, 0) / n, eng = rs.reduce((t, r) => t + r.engX, 0) / n, ear = 100 * e / n;
  const flag = what === 'family v family' ? ['silk', 'iron', 'ghost'].filter((s) => sty[s] && (100 * sty[s].w / sty[s].n >= 60 || 100 * sty[s].w / sty[s].n <= 40)).map((s) => s + ' style-fit') : [];
  console.log(`RESULT ${k}: ${v.toFixed(1)}% +/- ${(100 * ci).toFixed(1)} (n=${n}, N=${rs[0].N}; seeds ${per.join(' / ')}); by x's man ${st}; early ${ear.toFixed(1)}% (${ear - base >= 0 ? '+' : ''}${(ear - base).toFixed(1)} v baseline); rounds a bout ${rds.toFixed(2)}${eng ? '; engine gave ' + eng.toFixed(2) + ' a bout' : ''}; bar ${what} ${lo}-${hi}: ${v >= lo && v <= hi ? 'PASS' : 'FAIL'}${flag.length ? ' [' + flag.join(', ') + ']' : ''}${rs.length < 4 ? ' (partial ' + rs.length + '/4)' : ''}; x throws ${top}`); }
