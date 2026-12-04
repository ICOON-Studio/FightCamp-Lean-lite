// MATCH32: read the probe logs (RESULT lines) and print one block a variant (B2, 0, F, T), pooled over seeds, with 95% intervals.
//   node proto/twohands/tools/match32/summarize.mjs E:/FightCamp/wt_tmp/MATCH32 [prefixes=ctl_,fin_]
import fs from 'node:fs';
const dir = process.argv[2], pres = (process.argv[3] || 'ctl_,fin_').split(','), R = [];
for (const f of fs.readdirSync(dir)) if (pres.some((p) => f.startsWith(p)) && f.endsWith('.log')) for (const l of fs.readFileSync(dir + '/' + f, 'utf8').split(/\r?\n/)) if (l.startsWith('RESULT ')) R.push({ ...JSON.parse(l.slice(7)), file: f });
const wil = (x, n) => { if (!n) return [0, 0]; const z = 1.96, p = x / n, d = 1 + z * z / n, c = (p + z * z / (2 * n)) / d, h = (z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n))) / d; return [100 * (c - h), 100 * (c + h)]; };
const pc = (x, n) => { const [a, b] = wil(x, n); return (100 * x / Math.max(1, n)).toFixed(1) + ' [' + a.toFixed(0) + '-' + b.toFixed(0) + ']'; };
const sum = (rs, f) => rs.reduce((t, r) => t + (typeof f === 'function' ? f(r) : r[f] || 0), 0);
const gk = (r) => r.v + (r.tune ? ' ' + r.tune : ''), groups = {}; for (const r of R) { (groups[gk(r)] ||= {})[r.arm] ||= []; groups[gk(r)][r.arm].push(r); }
const prem = {}; for (const [v, g] of Object.entries(groups)) if (g.B) { const w = sum(g.B, 'win'), n = sum(g.B, 'bouts'); prem[v] = { p: 50 - 100 * w / n, w, n }; }
const out = {};
for (const [v, g] of Object.entries(groups)) { const Rr = g.R || [], b = sum(Rr, 'bouts'), st = (x) => sum(Rr, (r) => r.st[x] || 0), combos = st('combos'), stands = st('stand');
  const pair = {}; for (const r of Rr) for (const [k, [x, n]] of Object.entries(r.pair || {})) { pair[k] ||= [0, 0]; pair[k][0] += x; pair[k][1] += n; }
  const sty = [...new Set(Object.keys(pair).flatMap((k) => k.split('-')))], vs = (s, t) => { const a = pair[s + '-' + t] || [0, 0], c = pair[t + '-' + s] || [0, 0]; return [a[0] + c[1] - c[0], a[1] + c[1]]; };
  const styles = Object.fromEntries(sty.map((s) => { let x = 0, n = 0; for (const t of sty) if (t !== s) { const [a, m] = vs(s, t); x += a; n += m; } return [s, pc(x, n)]; }));
  const pairs = {}; let worst = ['-', 50]; for (const s of sty) for (const t of sty) if (s < t) { const [x, n] = vs(s, t), p = 100 * x / n; pairs[s + ' v ' + t] = pc(x, n); if (Math.abs(p - 50) > Math.abs(worst[1] - 50)) worst = [s + ' v ' + t, p]; }
  const lead = {}; for (const r of Rr) for (const [id, n] of Object.entries(r.lead || {})) lead[id] = (lead[id] || 0) + n; const leads = sum(Rr, 'leads'), top = Object.entries(lead).sort((x, y) => y[1] - x[1])[0] || ['-', 0];
  const arm = (a) => { const rs = g[a] || []; return rs.length ? pc(sum(rs, 'win'), sum(rs, 'bouts')) + ' (' + sum(rs, 'bouts') + ' bouts)' : '-'; };
  const Mm = g.M || [], mt = sum(Mm, 'mTurns'), mw = sum(Mm, 'mWin'), mwr = sum(Mm, 'mWinR');
  out[v] = { seeds: Rr.length, bouts: b,
    premium: prem[v] ? prem[v].p.toFixed(1) + ' (blind answerer ' + pc(prem[v].w, prem[v].n) + ')' : '-',
    premiumOverF: prem[v] && prem.F ? (prem[v].p - prem.F.p).toFixed(1) : '-', premiumOverT: prem[v] && prem.T ? (prem[v].p - prem.T.p).toFixed(1) : '-', premiumOverToday: prem[v] && prem['0'] ? (prem[v].p - prem['0'].p).toFixed(1) : '-',
    styles, pairs, worstPairing: worst[0] + ' ' + worst[1].toFixed(1), early: pc(sum(Rr, 'early'), b), kdPerBout: (st('kd') / Math.max(1, b)).toFixed(2),
    leaderKeeps: pc(sum(Rr, 'kept'), sum(Rr, 'ex')), topLead: top[0] + ' ' + pc(top[1], leads),
    busts: combos ? pc(st('bust'), combos) : '-', stands: pc(stands, combos), standSlot: [1, 2, 3, 4].map((i) => 's' + i + ' ' + pc(st('stand_s' + i), combos) + ' (' + (100 * st('stand_s' + i) / Math.max(1, stands)).toFixed(0) + '% of stands)').join(' | '),
    band: pc(st('standBand'), combos) + ' (' + (100 * st('standBand') / Math.max(1, stands)).toFixed(0) + '% of stands)', goOn: st('goOn'), swaps: st('goSwap'), adds: st('goAdd'),
    gapBot: sum(Rr, 'gwin') ? pc(sum(Rr, 'gap'), sum(Rr, 'gwin')) + ' of ' + sum(Rr, 'gwin') + ' windows (bot values, 6 look-aheads)' : '-',
    longestD: arm('D'), alwaysGoG: arm('G'), stopAt: Object.fromEntries(Object.keys(g).filter((a) => /^S\d+$/.test(a)).sort((x, y) => +x.slice(1) - +y.slice(1)).map((a) => [a, arm(a)])),
    meter: mt ? { turns: mt, realChoices: (sum(Mm, 'mReal') / mt).toFixed(2), moreThan2: pc(sum(Mm, 'mReal3'), mt), twoPlus: pc(sum(Mm, 'mReal2'), mt), seDiff: (sum(Mm, 'mSe') / mt).toFixed(2), seMax: Math.max(...Mm.map((r) => r.mSeMax)).toFixed(2),
      windows: mw, gapUnder2: mw ? pc(sum(Mm, 'mGap'), mw) : '-', riskyWindows: mwr, gapUnder2Risky: mwr ? pc(sum(Mm, 'mGapR'), mwr) : '-', seWindow: mw ? (sum(Mm, 'mWinSe') / mw).toFixed(2) : '-' } : '-' }; }
console.log(JSON.stringify(out, null, 1));
