// DEFENCE4 (from def3_agg.mjs): pool the seeds of each (config, run) row and print every bar with its 95% range.  node def3_agg.mjs rows.jsonl [trial.jsonl]
import fs from 'node:fs';
const rows = process.argv.slice(2).flatMap((f) => fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []);
const G = new Map(); for (const o of rows) { const key = (o.deck || 'box') + '|' + o.cfg + '|' + o.name; if (!G.has(key)) G.set(key, []); G.get(key).push(o); }
const ci = (p, n) => 1.96 * Math.sqrt(Math.max(p * (1 - p), 0.0001) / n) * 100;
const f1 = (x) => x.toFixed(1);
const out = [];
for (const [key, L] of G) { const [deck, cfg, name] = key.split('|'); const N = L.reduce((t, o) => t + o.bouts, 0), hw = L.reduce((t, o) => t + o.hw, 0), early = L.reduce((t, o) => t + o.early, 0);
  const W = {}, PR = {}; for (const o of L) { for (const [id, [w, m]] of Object.entries(o.W)) { W[id] ||= [0, 0]; W[id][0] += w; W[id][1] += m; } for (const [id, [w, m]] of Object.entries(o.PR)) { PR[id] ||= [0, 0]; PR[id][0] += w; PR[id][1] += m; } }
  const styles = Object.fromEntries(Object.entries(W).map(([id, [w, m]]) => [id, [100 * w / m, ci(w / m, m)]]));
  const worst = Object.entries(PR).map(([id, [w, m]]) => { const p = w / m; return [p >= 0.5 ? id : id.split(' v ').reverse().join(' v '), 100 * Math.max(p, 1 - p), ci(p, m)]; }).sort((a, b) => b[1] - a[1])[0];
  const bout = {}; for (const o of L) for (const [k, v] of Object.entries(o.bout)) bout[k] = (bout[k] || 0) + v * o.bouts; for (const k in bout) bout[k] = +(bout[k] / N).toFixed(2);
  const ans = {}; for (const o of L) for (const [k, v] of Object.entries(o.ans || {})) ans[k] = (ans[k] || 0) + v * o.bouts; for (const k in ans) ans[k] = +(ans[k] / N).toFixed(1);
  const st = L[0].ansStand ? L.reduce((t, o) => ({ n: t.n + o.ansStand.n, check: t.check + o.ansStand.check, cover: t.cover + o.ansStand.cover }), { n: 0, check: 0, cover: 0 }) : null;
  const used = L.reduce((t, o) => t + (o.habUsed || 0), 0), fell = L.reduce((t, o) => t + (o.habFell || 0), 0);
  const ew = L.reduce((t, o) => t + (o.hEarlyW || 0), 0), el = L.reduce((t, o) => t + (o.hEarlyL || 0), 0);
  out.push({ deck, cfg, name, seeds: L.map((o) => o.seed).sort().join(''), N, win: 100 * hw / N, wci: ci(hw / N, N), early: 100 * early / N, eci: ci(early / N, N), styles, worst, bout, ans, st, used, fell, ew, el }); }
out.sort((a, b) => (a.deck + a.cfg + a.name).localeCompare(b.deck + b.cfg + b.name));
fs.writeFileSync('agg.json', JSON.stringify(out, null, 1));
for (const r of out) console.log([r.deck, r.cfg, r.name, 'seeds ' + r.seeds, 'N ' + r.N, (r.name === 'base' ? 'styles ' + Object.entries(r.styles).map(([id, [p, c]]) => id + ' ' + f1(p) + '+/-' + f1(c)).join(' / ') + ' | worst ' + r.worst[0] + ' ' + f1(r.worst[1]) + '+/-' + f1(r.worst[2]) : 'win ' + f1(r.win) + '+/-' + f1(r.wci)), 'early ' + f1(r.early) + '+/-' + f1(r.eci), r.st ? 'CHECK ' + f1(100 * r.st.check / r.st.n) + '% COVER ' + f1(100 * r.st.cover / r.st.n) + '% of standing answers' : '', r.used + r.fell ? 'habit used ' + f1(100 * r.used / (r.used + r.fell)) + '%' : '', JSON.stringify(r.bout)].filter(Boolean).join(' | '));
