// PROGRESS5: adds up docs/progress5/probe.jsonl -> the baseline row first (each man's level v the field, early endings), then each row's
// share with its 95% range, early endings v the baseline row, rounds, cards, the stamina Engine / the jab gave, per-man DELTA v the baseline
// with its range (a style-fit is claimed only when the delta's 95% range leaves 0), and the bar verdicts (EDGE = within 1.5 of a bar edge: repeat).
//   node proto/twohands/tools/progress5/progress5_agg.mjs [docs/progress5/probe.jsonl]
import fs from 'node:fs';
const rows = fs.readFileSync(process.argv[2] || 'docs/progress5/probe.jsonl', 'utf8').split('\n').filter((l) => l.startsWith('ONE ')).map((l) => JSON.parse(l.slice(4)));
const IDS = ['silk', 'iron', 'ghost'], ci = (p, n) => 1.96 * Math.sqrt((p * (1 - p)) / n), f1 = (v) => v.toFixed(1), sg = (v) => (v >= 0 ? '+' : '') + f1(v);
const sum = (rs, k) => rs.reduce((t, r) => t + r[k], 0);
const B = rows.filter((r) => r.nomirror && r.x === 'usable' && r.y === 'usable');
if (!B.length) { console.log('no baseline row yet'); process.exit(0); }
const bn = sum(B, 'n'), base = (100 * sum(B, 'early')) / bn, bm = {};
for (const r of B) for (const [m, o] of Object.entries(r.byMan)) { (bm[m] ||= { w: 0, n: 0 }); bm[m].w += o.w; bm[m].n += o.n; }
console.log(`BASELINE usable v usable, different men only (n=${bn}, ${B.length} seeds, N=${B[0].N}): each man v the field ${IDS.map((m) => `${m} ${f1(100 * bm[m].w / bm[m].n)} +/- ${f1(100 * ci(bm[m].w / bm[m].n, bm[m].n))} (n=${bm[m].n})`).join(' / ')}; early endings ${f1(base)}%; rounds a bout ${(sum(B, 'rds') / bn).toFixed(2)}; cards a bout ${(sum(B, 'cards') / bn).toFixed(1)}`);
const FAM = /^(sting|jabpay|heavy2c|heavyh|engine)/;
const bar = (x, y) => (x === 'pickOver' ? [45, 55, 'CONTROL Overhand / Right Hook pick (51.2 in PROGRESS2 / 3 / 4)'] : FAM.test(x) && y === 'usable' ? [53, 60, 'family v no family'] : [45, 55, 'family v family']);
const G = {}; for (const r of rows) if (r !== B.find((b) => b === r) && !r.nomirror) (G[r.x + ' v ' + r.y + (r.N !== 20 ? ' @N=' + r.N : '')] ||= []).push(r);
for (const [k, rs] of Object.entries(G)) { const n = sum(rs, 'n'), p = sum(rs, 'w') / n, v = 100 * p, [lo, hi, what] = bar(rs[0].x, rs[0].y);
  const per = rs.sort((a, b) => a.seed - b.seed).map((r) => f1(100 * r.w / r.n)), ear = (100 * sum(rs, 'early')) / n, rds = sum(rs, 'rds') / n;
  const thr = {}; for (const r of rs) for (const [id, c] of Object.entries(r.thrown)) thr[id] = (thr[id] || 0) + c;
  const top = Object.entries(thr).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([id, c]) => id + ' ' + (c / n).toFixed(1)).join(', ');
  const man = IDS.map((m) => { let w = 0, nn = 0; for (const r of rs) for (const [pk, o] of Object.entries(r.byPair)) { const [a, b] = pk.split('|'); if (a === m && b !== m) { w += o.w; nn += o.n; } }
    const pr = w / nn, pb = bm[m].w / bm[m].n, d = 100 * (pr - pb), r95 = 196 * Math.sqrt((pr * (1 - pr)) / nn + (pb * (1 - pb)) / bm[m].n);
    return { m, txt: `${m} ${f1(100 * pr)} (${sg(d)} +/- ${f1(r95)}, n=${nn})`, fit: Math.abs(d) > r95 ? `${m} ${d > 0 ? 'gains' : 'loses'} ${f1(Math.abs(d))}` : '' }; });
  const ep = rs.every((r) => r.earlyPair) ? (() => { let e = 0, nn = 0; for (const r of rs) for (const [pk, o] of Object.entries(r.byPair)) { const [a, b] = pk.split('|'); if (a !== b) { nn += o.n; e += r.earlyPair[pk] || 0; } } return `; early on different men only ${f1(100 * e / nn)}% (${sg(100 * e / nn - base)})`; })() : '';
  const fits = man.filter((x) => x.fit).map((x) => x.fit), pass = v >= lo && v <= hi, edge = Math.min(Math.abs(v - lo), Math.abs(v - hi)) <= 1.5;
  const earlyBar = /^(heavy|sting)/.test(rs[0].x) && rs[0].y === 'usable' ? (ear - base <= 5 ? '; early bar PASS' : '; early bar FAIL (more than +5)') : '';
  const ctl = what.startsWith('CONTROL') ? (Math.abs(v - 51.2) <= 100 * ci(p, n) ? '; reproduces 51.2' : '; DOES NOT reproduce 51.2') : '';
  console.log(`RESULT ${k}: ${f1(v)}% +/- ${f1(100 * ci(p, n))} (n=${n}, N=${rs[0].N}; seeds ${per.join(' / ')}); early ${f1(ear)}% (${sg(ear - base)} v baseline)${ep}${earlyBar}; rounds a bout ${rds.toFixed(2)}; x's cards a bout ${(sum(rs, 'cards') / n).toFixed(1)}, a round ${(sum(rs, 'cards') / sum(rs, 'rds')).toFixed(1)}${sum(rs, 'engX') ? '; engine gave ' + (sum(rs, 'engX') / n).toFixed(2) + ' a bout' : ''}${sum(rs, 'payX') ? '; the jab paid ' + (sum(rs, 'payX') / n).toFixed(2) + ' a bout' : ''}; per man v baseline (different men only) ${man.map((x) => x.txt).join(' / ')}${fits.length ? ' [style-fit: ' + fits.join(', ') + ']' : ' [no style-fit outside the noise]'}; bar ${what} ${lo}-${hi}: ${pass ? 'PASS' : 'FAIL'}${edge ? ' EDGE' : ''}${ctl}${rs.length % 4 ? ' (partial ' + rs.length + ' seeds)' : ''}; x throws ${top}`); }
