// MATCH31: read the probe logs (RESULT lines) and print one table row a variant, pooled over seeds, with 95% intervals.
//   node proto/twohands/tools/match31/summarize.mjs <dir> [prefix=fin_]
import fs from 'node:fs';
const dir = process.argv[2], pre = process.argv[3] || 'fin_', R = [];
for (const f of fs.readdirSync(dir)) if (f.startsWith(pre) && f.endsWith('.log')) for (const l of fs.readFileSync(dir + '/' + f, 'utf8').split(/\r?\n/)) if (l.startsWith('RESULT ')) R.push({ ...JSON.parse(l.slice(7)), file: f });
const wil = (x, n) => { if (!n) return [0, 0]; const z = 1.96, p = x / n, d = 1 + z * z / n, c = (p + z * z / (2 * n)) / d, h = (z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n))) / d; return [100 * (c - h), 100 * (c + h)]; };
const pc = (x, n) => { const [a, b] = wil(x, n); return (100 * x / Math.max(1, n)).toFixed(1) + ' [' + a.toFixed(0) + '-' + b.toFixed(0) + ']'; };
const key = (r) => r.v + (r.tune ? ' ' + r.tune : '');
const groups = {}; for (const r of R) { (groups[key(r)] ||= {})[r.arm] ||= []; groups[key(r)][r.arm].push(r); }
const sum = (rs, f) => rs.reduce((t, r) => t + (typeof f === 'function' ? f(r) : r[f] || 0), 0);
const out = [];
for (const [k, g] of Object.entries(groups)) { const Rr = g.R || [], b = sum(Rr, 'bouts'), st = (x) => sum(Rr, (r) => r.st[x] || 0), turns = sum(Rr, 'turns'), leads = sum(Rr, 'leads'), lead = {};
  for (const r of Rr) for (const [id, n] of Object.entries(r.lead)) lead[id] = (lead[id] || 0) + n;
  const top = Object.entries(lead).sort((x, y) => y[1] - x[1])[0] || ['-', 0], ans = {}; for (const r of Rr) for (const [a, n] of Object.entries(r.ans)) ans[a] = (ans[a] || 0) + n; const ansN = sum(Rr, 'ansN'), topA = Object.entries(ans).sort((x, y) => y[1] - x[1])[0] || ['-', 0];
  const arm = (a) => { const rs = g[a] || []; return rs.length ? { w: sum(rs, 'win'), n: sum(rs, 'bouts'), seeds: rs.map((r) => +(100 * r.win / r.bouts).toFixed(1)) } : null; };
  const B = arm('B'), D2 = arm('D'), S = arm('S'), ex = st('exch');
  const row = { variant: k, seeds: Rr.length, bouts: b,
    premium: B ? (50 - 100 * B.w / B.n).toFixed(1) + ' (blind ' + pc(B.w, B.n) + '; seeds ' + B.seeds.join('/') + ')' : '-',
    realChoices: (sum(Rr, 'real') / Math.max(1, turns)).toFixed(2), real3: pc(sum(Rr, 'real3'), turns), real2: pc(sum(Rr, 'real2'), turns), real3m4: Rr[0] && Rr[0].real3m4 !== undefined ? pc(sum(Rr, 'real3m4'), turns) : '-', openers: (sum(Rr, 'open') / Math.max(1, turns)).toFixed(1), pass: pc(sum(Rr, 'pass'), turns),
    topLead: top[0] + ' ' + pc(top[1], leads), topAnswer: topA[0] + ' ' + pc(topA[1], ansN), leaderKeeps: pc(sum(Rr, 'kept'), sum(Rr, 'ex')), ledMoreWins: pc(sum(Rr, 'ledWon'), sum(Rr, 'ledMore')), early: pc(sum(Rr, 'early'), b),
    bust: st('combos') ? pc(st('bust'), st('combos')) : '-', cleanPerBout: (st('cleanCtr') / Math.max(1, b)).toFixed(2), sp7: pc(st('sp7'), ex), sp8: pc(st('sp8'), ex), sp9: pc(st('sp9'), ex), open8: (st('open8') / Math.max(1, b)).toFixed(2), kdPerBout: (st('kd') / Math.max(1, b)).toFixed(2),
    longest: D2 ? pc(D2.w, D2.n) : '-', atLine: S ? pc(S.w, S.n) : '-', len: (() => { const L = {}; for (const r of Rr) for (const [n, c] of Object.entries(r.len || {})) L[n] = (L[n] || 0) + c; return Object.entries(L).map(([n, c]) => n + ':' + (100 * c / Math.max(1, leads)).toFixed(0) + '%').join(' '); })(),
    avgLoad: st('combos') && Rr[0].load ? (sum(Rr, 'load') / Math.max(1, leads)).toFixed(1) : '-' };
  out.push(row); }
console.log(JSON.stringify(out, null, 1));
