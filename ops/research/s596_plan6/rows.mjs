// PLANWATCH6: the same plans' row means (v his meta + the answers) in two worlds: spread (SD of the 10 meta rows), meta - random gap, rank correlation
// node ops/research/s596_plan6/rows.mjs <dirA> <dirB> <seeds>
import fs from 'node:fs'; const [A, B, ss] = process.argv.slice(2), R = 'ops/research/s596_plan6/', seeds = ss.split(',');
const mean = (x) => x.reduce((p, q) => p + q, 0) / x.length, sd = (x) => Math.sqrt(mean(x.map((v) => (v - mean(x)) ** 2))), pc = (x) => (100 * x).toFixed(1);
const rowsOf = (d, me) => { const out = []; for (const s of seeds) { const t = JSON.parse(fs.readFileSync(R + d + '/table_' + me + '_s' + s + '.json')), a = JSON.parse(fs.readFileSync(R + d + '/table_ans_climb_' + me + '_s' + s + '.json'));
  out.push(t.rows.map((_, i) => mean(Object.keys(t.T).map((v) => mean([...t.T[v][i], ...a.T[v][i]]))))); } return { M: JSON.parse(fs.readFileSync(R + d + '/table_' + me + '_s' + seeds[0] + '.json')).meta, r: out[0].map((_, i) => mean(out.map((o) => o[i]))) }; };
const rank = (x) => { const o = x.map((v, i) => [v, i]).sort((p, q) => p[0] - q[0]), r = []; o.forEach(([, i], k) => (r[i] = k)); return r; };
const corr = (x, y) => { const mx = mean(x), my = mean(y); return x.reduce((t, v, i) => t + (v - mx) * (y[i] - my), 0) / (x.length * sd(x) * sd(y)); };
for (const me of ['silk', 'iron', 'ghost']) { const a = rowsOf(A, me), b = rowsOf(B, me), M = a.M;
  const line = (n, w) => n + ': meta mean ' + pc(mean(w.r.slice(0, M))) + ' SD ' + pc(sd(w.r.slice(0, M))) + ' best ' + pc(Math.max(...w.r.slice(0, M))) + ' | random mean ' + pc(mean(w.r.slice(M))) + ' | gap ' + pc(mean(w.r.slice(0, M)) - mean(w.r.slice(M)));
  console.log(me + '\n  ' + line(A, a) + '\n  ' + line(B, b) + '\n  rank corr (meta rows) ' + corr(rank(a.r.slice(0, M)), rank(b.r.slice(0, M))).toFixed(2) + ', all rows ' + corr(rank(a.r), rank(b.r)).toFixed(2)); }
