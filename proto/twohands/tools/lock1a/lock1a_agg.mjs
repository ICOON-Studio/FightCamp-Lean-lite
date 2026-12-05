// LOCK1A aggregator: node lock1a_agg.mjs [docs/lock1a/probe.jsonl] [cfg,cfg,...] -> one table, seeds pooled (rows of the same cfg + name).
import fs from 'node:fs';
const file = process.argv[2] || 'docs/lock1a/probe.jsonl', only = process.argv[3] ? process.argv[3].split(',') : null;
const rows = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const P = {}; for (const r of rows) { if (only && !only.includes(r.cfg)) continue; const k = r.cfg + '|' + r.name; const p = (P[k] ||= { cfg: r.cfg, name: r.name, tune: r.tune, seeds: [], bouts: 0, hw: 0, early: 0, critEnd: 0, kdJudge: 0, W: {}, PR: {}, PE: {}, ans: {}, ansT: 0, c: {} });
  p.seeds.push(r.seed); for (const x of ['bouts', 'hw', 'early', 'critEnd', 'kdJudge', 'ansT']) p[x] += r[x];
  for (const [id, v] of Object.entries(r.W)) { p.W[id] ||= [0, 0]; p.W[id][0] += v[0]; p.W[id][1] += v[1]; }
  for (const [id, v] of Object.entries(r.PR)) { p.PR[id] ||= [0, 0]; p.PR[id][0] += v[0]; p.PR[id][1] += v[1]; p.PE[id] = (p.PE[id] || 0) + (r.PE[id] || 0); }
  for (const [a, v] of Object.entries(r.ans)) p.ans[a] = (p.ans[a] || 0) + v; for (const [a, v] of Object.entries(r.c)) p.c[a] = (p.c[a] || 0) + v; }
const pc = (a, b) => (b ? (100 * a) / b : NaN), f1 = (x) => (Number.isFinite(x) ? x.toFixed(1) : '-'), ci = (p, n) => 1.96 * Math.sqrt((p / 100) * (1 - p / 100) / n) * 100;
const cfgs = [...new Set(Object.values(P).map((p) => p.cfg))], get = (c, n) => P[c + '|' + n];
const out = ['Population: Silk (out-boxer), Iron (pressure), Ghost (counter) - all six ordered pairings, corners alternate; seeds pooled. +/- = 95%.', '',
  '| cfg | tune | bot | bouts | Silk / Iron / Ghost | pairs S-I / S-G / I-G | early % (pairs) | crit-decided % (stop crit + kd on cards) | on the cards % | clinch % of answers | bot st<=1 % | lone jab v st<3 /bout | exch a round |', '|---|---|---|---|---|---|---|---|---|---|---|---|---|'];
for (const c of cfgs) for (const lvl of ['one', 'two']) { const p = get(c, lvl); if (!p) continue; const W = (id) => f1(pc(p.W[id][0], p.W[id][1])), pr = ['silk v iron', 'silk v ghost', 'iron v ghost'];
  out.push('| ' + c + ' | ' + p.tune + ' | ' + (lvl === 'one' ? 'one-step' : 'two-step') + ' | ' + p.bouts + ' (' + p.seeds.length + ' seeds) | ' + ['silk', 'iron', 'ghost'].map(W).join(' / ') + ' +/-' + f1(ci(50, p.W.silk[1])) + ' | ' + pr.map((k) => f1(pc(p.PR[k][0], p.PR[k][1]))).join(' / ') + ' | ' + f1(pc(p.early, p.bouts)) + ' (' + pr.map((k) => f1(pc(p.PE[k], p.PR[k][1]))).join(' / ') + ') | ' + f1(pc(p.critEnd + p.kdJudge, p.bouts)) + ' (' + f1(pc(p.critEnd, p.bouts)) + ' + ' + f1(pc(p.kdJudge, p.bouts)) + ') | ' + f1(pc(p.bouts - p.early, p.bouts)) + ' | ' + f1(pc(p.ans.clinch || 0, p.ansT)) + ' | ' + f1(pc(p.c.st1, p.c.stN)) + ' | ' + (p.c.lone / p.bouts).toFixed(2) + ' | ' + (p.c.exch / p.c.rounds).toFixed(2) + ' |'); }
out.push('', '| cfg | budgeted clinch (2+ card leads, free holds) v level-1 (bar <=45) | reader of the last two v it | reader of the last one v it | level-1 v it | gain two / one (bar +3) |', '|---|---|---|---|---|---|');
for (const c of cfgs) { const h = (n) => { const p = get(c, n); return p ? [pc(p.hw, p.bouts), p.bouts] : null; }, s = (x) => (x ? f1(x[0]) + ' +/-' + f1(ci(x[0], x[1])) + ' (' + x[1] + ')' : '-'), g = (x, b) => (x ? (x[0] - b >= 0 ? '+' : '') + f1(x[0] - b) : '-');
  const cs = h('clSmart@one'); if (!cs) continue; const u2 = h('upRead@clSmart'), u1 = h('upRead1@clSmart'), lv = 100 - cs[0];
  out.push('| ' + c + ' | ' + s(cs) + ' | ' + s(u2) + ' | ' + s(u1) + ' | ' + f1(lv) + ' | ' + g(u2, lv) + ' / ' + g(u1, lv) + ' |'); }
const fx = ['fxHigh', 'fxLow', 'fxFirst', 'fxRead', 'fxBack', 'fxNone', 'clAll', 'clSmart', 'trTired']; if (cfgs.some((c) => fx.some((x) => get(c, x + '@one')) && get(c, 'fxHigh@one'))) { out.push('', '| cfg | ' + fx.join(' | ') + ' | best fixed |', '|---|' + fx.map(() => '---|').join('') + '---|');
  for (const c of cfgs) { if (!get(c, 'fxHigh@one')) continue; const v = fx.map((x) => { const p = get(c, x + '@one'); return p ? pc(p.hw, p.bouts) : NaN; }); const b = Math.max(...v.filter(Number.isFinite)); out.push('| ' + c + ' | ' + v.map(f1).join(' | ') + ' | ' + fx[v.indexOf(b)] + ' ' + f1(b) + ' |'); } }
out.push('', '| cfg | always-clinch v level-1 (bar <=45) | upper-reader v always-clinch | level-1 v always-clinch | reader gain (bar +3) | trade-v-tired v level-1 (bar <=52) | thinking premium two-step v one-step |', '|---|---|---|---|---|---|---|');
for (const c of cfgs) { const h = (n) => { const p = get(c, n); return p ? [pc(p.hw, p.bouts), p.bouts] : null; }, s = (x) => (x ? f1(x[0]) + ' +/-' + f1(ci(x[0], x[1])) + ' (' + x[1] + ')' : '-');
  const cl = h('clAll@one'), up = h('upRead@clAll'), tt = h('trTired@one'), tp = h('two@one'), lv = cl ? 100 - cl[0] : NaN;
  out.push('| ' + c + ' | ' + s(cl) + ' | ' + s(up) + ' | ' + (cl ? f1(lv) : '-') + ' | ' + (up && cl ? (up[0] - lv >= 0 ? '+' : '') + f1(up[0] - lv) : '-') + ' | ' + s(tt) + ' | ' + s(tp) + ' |'); }
console.log(out.join('\n'));
