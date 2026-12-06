// LOCK2 aggregate: node lock2_agg.mjs [docs/lock2/probe.jsonl] - one line per (cfg, row) summed over its seeds
import fs from 'node:fs';
const f = process.argv[2] || 'docs/lock2/probe.jsonl', only = process.argv[3] ? new RegExp(process.argv[3]) : null;
const R = new Map();
for (const l of fs.readFileSync(f, 'utf8').split('\n').filter(Boolean)) { const o = JSON.parse(l), k = o.cfg + '|' + o.name; if (only && !only.test(k)) continue; const a = R.get(k) || { cfg: o.cfg, name: o.name, tune: o.tune, seeds: [], bouts: 0, W: {}, PR: {}, PE: {}, early: 0, hw: 0, critEnd: 0, kdJudge: 0, ansT: 0, ans: {}, why: {}, c: {} };
  a.seeds.push(o.seed); a.bouts += o.bouts; a.early += o.early; a.hw += o.hw; a.critEnd += o.critEnd; a.kdJudge += o.kdJudge; a.ansT += o.ansT;
  for (const [x, v] of Object.entries(o.W)) { a.W[x] ||= [0, 0]; a.W[x][0] += v[0]; a.W[x][1] += v[1]; }
  for (const [x, v] of Object.entries(o.PR)) { a.PR[x] ||= [0, 0]; a.PR[x][0] += v[0]; a.PR[x][1] += v[1]; }
  for (const [x, v] of Object.entries(o.PE)) a.PE[x] = (a.PE[x] || 0) + v;
  for (const g of ['ans', 'why', 'c']) for (const [x, v] of Object.entries(o[g])) a[g][x] = (a[g][x] || 0) + v;
  R.set(k, a); }
const p = (x, y) => (y ? ((100 * x) / y).toFixed(1) : '-');
const rows = [...R.values()].sort((x, y) => (x.cfg + x.name).localeCompare(y.cfg + y.name));
console.log('cfg | row | bouts | Silk/Iron/Ghost | S-I/S-G/I-G | early (S-I/S-G/I-G) | lead chg/rnd | longest run/rnd | habit win | clinch% | st<=1% | crit-decided | dmg-man wins rnd / loses | kept-by-light');
for (const a of rows) { const pr = a.PR, pe = a.PE, kp = Object.entries(a.why).filter(([w]) => w.startsWith('keep:')), kt = kp.reduce((t, x) => t + x[1], 0), cl = a.why['keep: a clean punch landed'] || 0;
  console.log([a.cfg, a.name, a.bouts + ' (' + a.seeds.length + 's)', ['silk', 'iron', 'ghost'].map((i) => p(...a.W[i])).join(' / '), ['silk v iron', 'silk v ghost', 'iron v ghost'].map((x) => p(...(pr[x] || [0, 0]))).join(' / '),
    p(a.early, a.bouts) + ' (' + ['silk v iron', 'silk v ghost', 'iron v ghost'].map((x) => p(pe[x] || 0, (pr[x] || [0, 0])[1])).join(' / ') + ')', (a.c.leadChange / a.c.rounds).toFixed(2), (a.c.runMax / a.c.runRounds).toFixed(2), p(a.hw, a.bouts),
    p(a.ans.clinch || 0, a.ansT), p(a.c.st1, a.c.stN), p(a.critEnd + a.kdJudge, a.bouts), p(a.c.jDmgWin, a.c.jR) + ' / ' + p(a.c.jDmgLose, a.c.jR), p(cl, a.c.exch)].join(' | ')); }
if (process.argv.includes('why')) for (const a of rows) console.log(a.cfg + '|' + a.name + ' WHY ' + Object.entries(a.why).sort((x, y) => y[1] - x[1]).map(([w, v]) => w + ' ' + p(v, a.c.exch)).join('; '));
